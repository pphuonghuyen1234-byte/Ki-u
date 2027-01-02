/* xuong.js: xưởng dựng trên trang. Hai cách chạy:
   'api' (Tự động): một nút, Agent tự vẽ, tự soát, tự quay, tự thu giọng. Cần Gemini API key đã bật thanh toán.
   'tay' (Dán tay): sao chép prompt sang Gemini hoặc Google Flow.
   API KEY: điền ở ô "Gemini API key" khi chọn Tự động. Key chỉ nằm trong bộ nhớ của tab, không lưu lại. */
{
  const K = globalThis.KIEU, C = globalThis.KIEU_CANH, $ = i => document.getElementById(i), x = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const KHOA = 'kieu_xuong_v4', moi = () => ({ doan: C.doan.tap_t ? 'tap_t' : 'kim_trong', ban: 'vi', che_do: 'api', st: {}, thu_tu: {}, them: {} });
  let S = moi(), apiKey = '', mayRieng = '', model = K.gemini.MODEL, MEDIA = {}, loiShot = {}, chay = null, nhat = [];
  try { S = { ...moi(), ...JSON.parse(localStorage.getItem(KHOA) || '{}') }; } catch { /* không có bộ nhớ thì chạy như mới */ }
  /* Tập do Biên kịch viết trong web được giữ lại trên máy này */
  const TAP = 'kieu_tap_v1'; try { for (const [k, v] of Object.entries(JSON.parse(localStorage.getItem(TAP) || '{}'))) K.bienKich.nap(v, k); } catch { /* bỏ qua */ }
  const themTap = t => { let d = {}; try { d = JSON.parse(localStorage.getItem(TAP) || '{}'); } catch { /* bỏ qua */ } let i = 0, m; do m = 'ABCDEFGH'[i++ % 8] + (i > 8 ? Math.floor(i / 8) : ''); while (d[m] && i < 40); d[m] = t; try { localStorage.setItem(TAP, JSON.stringify(d)); } catch { /* bỏ qua */ } return K.bienKich.nap(t, m); };
  if (S.thay_tap !== 1 && C.doan.tap_t) { S.doan = 'tap_t'; S.thay_tap = 1; }
  if (!C.doan[S.doan]) S.doan = 'kim_trong'; K.chonDoan(S.doan);
  const luu = () => { try { localStorage.setItem(KHOA, JSON.stringify(S)); } catch { /* bỏ qua */ } };
  const trongClaude = 'claude' in window;

  /* Kho ảnh, clip, giọng do Agent làm ra, nằm trong trình duyệt */
  const db = new Promise(r => { try { const q = indexedDB.open('kieu_xuong_v4', 1); q.onupgradeneeded = () => q.result.createObjectStore('m'); q.onsuccess = () => r(q.result); q.onerror = () => r(null); } catch { r(null); } });
  const cat = async (k, blob) => { if (MEDIA[k]) URL.revokeObjectURL(MEDIA[k].url); if (blob) MEDIA[k] = { blob, url: URL.createObjectURL(blob) }; else delete MEDIA[k]; const d = await db; if (d) try { const t = d.transaction('m', 'readwrite').objectStore('m'); blob ? t.put(blob, k) : t.delete(k); } catch { /* bỏ qua */ } };
  const nap = async () => { const d = await db; if (!d) return; await new Promise(r => { const q = d.transaction('m').objectStore('m').openCursor(); q.onsuccess = () => { const c = q.result; if (!c) return r(); MEDIA[c.key] = { blob: c.value, url: URL.createObjectURL(c.value) }; c.continue(); }; q.onerror = r; }); };
  const b64 = blob => new Promise((r, j) => { const f = new FileReader(); f.onload = () => r(f.result.split(',')[1]); f.onerror = j; f.readAsDataURL(blob); });
  const raBlob = a => { const s = atob(a.b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return new Blob([u], { type: a.mime }); };
  const bao = () => { if (globalThis.KIEU_DUNG) KIEU_DUNG.capNhat(); };
  const kho = { co: k => !!MEDIA[k], lay: async k => ({ mime: MEDIA[k].blob.type || 'image/png', b64: await b64(MEDIA[k].blob) }), cat: async (k, a) => { await cat(k, raBlob(a)); if (k.startsWith('anh:')) { st(k.slice(4)).duyet = true; luu(); } veHet(); bao(); },
    tai: async uri => { const q = await fetch(uri, { headers: { 'x-goog-api-key': apiKey } }); if (!q.ok) throw new Error('Clip đã quay nhưng chưa tải được: ' + uri); return { mime: 'video/mp4', b64: await b64(await q.blob()) }; } };

  /* Máy riêng (ComfyUI): tranh mẫu và giọng của đội, đọc ngay trong trình duyệt */
  const tuURL = async u => { const b = u.startsWith('data:') ? raBlob({ mime: u.slice(5, u.indexOf(';')), b64: u.split(',')[1] }) : await (await fetch(u)).blob(); return { mime: b.type, b64: await b64(b) }; };
  const nghe = async id => { const m = MEDIA[kG(id)], u = m ? m.url : ((globalThis.KIEU_GIONG_MAU || {})[S.ban] || {})[id]; if (!u) { if ((lay(id).loi[S.ban] || []).length) throw new Error(`Chưa có giọng cho cảnh ${id}, ${C.ban[S.ban].ten.toLowerCase()}. Thu bằng may_rieng/giong.py hoặc sổ Kaggle.`); return null; } const d = await tuURL(u); return new OfflineAudioContext(1, 1, 48000).decodeAudioData(await raBlob(d).arrayBuffer()); };
  const khoRieng = { ...kho, nen: t => tuURL(globalThis.KIEU_TRANH[t]), net: () => tuURL(globalThis.KIEU_TRANH.thuy_kieu), dai: async id => { const b = await nghe(id); return b ? b.duration : 0; },
    tieng: async (id, giay) => { const b = await nghe(id), o = new OfflineAudioContext(1, Math.round(giay * 48000), 48000); if (b) { const n = o.createBufferSource(); n.buffer = b; n.connect(o.destination); n.start(K.nhip(lay(id)).vao); } const f = (await o.startRendering()).getChannelData(0); return { mime: 'audio/wav', b64: await b64(new Blob([K.raWav(f, 48000)], { type: 'audio/wav' })) }; } };

  const bible = K.docBible(globalThis.KIEU_BIBLE), kTT = () => S.doan + '.' + S.ban;
  const lay = id => C.shot.find(s => s.id === id) || S.them[id], tt = () => S.thu_tu[kTT()] || C.ban[S.ban].thu_tu, st = id => (S.st[id] = S.st[id] || {});
  const stBan = id => { const a = st(id), b = (a.b && a.b[S.ban]) || {}; return { ...b, loi: a.loi }; };
  const dat = (id, k, v) => { const a = st(id); a.b = a.b || {}; a.b[S.ban] = { ...a.b[S.ban], [k]: v }; luu(); };
  const kA = id => 'anh:' + id, kC = id => `clip:${S.ban}:${id}`, kG = id => `giong:${S.ban}:${id}`;
  const goiShot = id => K.lapShot(lay(id), S.ban, stBan(id), bible);
  const mucTT = (id, g) => K.trangThai({ anh: MEDIA[kA(id)], clip: MEDIA[kC(id)], duyet: st(id).duyet, loiDo: g.warnings.some(w => w.muc === 'do') });
  const dsPhim = () => tt().map(id => ({ shot: lay(id), st: stBan(id), trang_thai: mucTT(id, goiShot(id)) }));
  const goiPhim = () => K.dongGoi(dsPhim(), S.ban, globalThis.KIEU_BIBLE), dienVien = () => [...new Set(tt().flatMap(id => lay(id).nv))];

  /* Soi clip: đủ giây, lời không bị cắt ở khung cuối */
  async function soi(blob, giay, coLoi) {
    const loi = []; try { const v = document.createElement('video'); v.preload = 'metadata'; v.src = URL.createObjectURL(blob); await new Promise((r, j) => { v.onloadedmetadata = r; v.onerror = j; }); if (Math.abs(v.duration - giay) > .6) loi.push(`Clip dài ${v.duration.toFixed(1)} giây, shot đặt ${giay} giây.`); URL.revokeObjectURL(v.src); } catch { return ['Không mở được clip này.']; }
    if (coLoi) try { const c = new OfflineAudioContext(1, 1, 16000), a = await c.decodeAudioData(await blob.arrayBuffer()), k = K.duoiLoi(a.getChannelData(0), a.sampleRate); if (k.cat) loi.push('Lời bị cắt ở khung cuối. Tăng thời lượng rồi quay lại.'); } catch { /* clip không có tiếng */ }
    return loi;
  }

  const SKILL = { gg_flow: 'Google Flow', veo3_motion: 'Veo 3', gg_antigravity: 'Google Antigravity' };
  const TIEP = { tay: ['Bấm Xem prompt, dán vào Gemini hoặc Flow cho Agent vẽ, rồi gắn ảnh.', 'So ảnh với bảng nhân vật, đúng thì bấm Duyệt hình.', 'Dán prompt Flow, quay xong thì gắn clip.', 'Shot này đã xong.'], api: ['Agent sẽ tự vẽ khi bấm Chạy tự động.', 'Đang chờ soát hình.', 'Agent sẽ tự quay.', 'Shot này đã xong.'] };

  function phanDong(id, g) {
    const m = mucTT(id, g), wd = g.warnings, kc = (st(id).kc || {})[S.ban] || [];
    return `<div class="tt4" role="status"><div>${K.TRANG_THAI.map((_, i) => `<i class="${i <= m ? 'c' : ''}"></i>`).join('')}</div><b>${K.TRANG_THAI[m]}</b><span class="gio">${m === 1 && st(id).duyet ? 'Còn lỗi lời thoại bên dưới, sửa xong mới quay được.' : TIEP[S.che_do === 'api' && !trongClaude ? 'api' : 'tay'][m]}</span></div>`
      + wd.map((w, i) => `<div class="cb ${w.muc}"><span>${x(w.loi)}</span>${w.tach && wd.findIndex(z => z.tach) === i ? `<button data-v="tach" data-id="${id}">Tách làm hai shot</button>` : ''}</div>`).join('') + kc.map(l => `<div class="cb vang">${x(l)}</div>`).join('') + (loiShot[id] ? `<div class="cb do"><span>${x(loiShot[id])}</span></div>` : '');
  }
  const mocGio = g => g.dialogue_track.map(d => `${x(d.speaker_name)}${d.on_camera ? ' nói trên hình' : ' đọc ngoài hình'}, ${d.start} đến ${d.end}, ${d.length} ${S.ban === 'zh' ? 'chữ' : 'từ'}`).join('<br>');
  const goc = id => (S.them[id] ? S.them[id].loi : lay(id).loi)[S.ban] || [];
  const khac = id => { const l = st(id).loi; return !!(l && l[S.ban]) && JSON.stringify(l[S.ban].map(d => d.text)) !== JSON.stringify(goc(id).map(d => d.text)); };
  const nhanGoc = id => S.ban === 'en' ? 'Bản dịch nháp, chờ nhóm duyệt.' : khac(id) ? 'Lời đã khác nguyên tác.' : 'Đúng nguyên văn ' + (S.ban === 'vi' ? 'Nguyễn Du.' : '金雲翹傳.');

  function theHTML(id) {
    const s = lay(id), g = goiShot(id), b = stBan(id), a = MEDIA[kA(id)], c = MEDIA[kC(id)], loi = K.loiCua(s, S.ban, { loi: st(id).loi }), coKe = loi.length === 1 && loi[0].speaker_id === 'nguoi_ke' && s.nv.length, noi = g.dialogue_track.some(d => d.on_camera), m = mucTT(id, g), api = S.che_do === 'api' && !trongClaude;
    return `<div class="san">${c ? `<video src="${c.url}" controls playsinline preload="metadata"></video>` : a ? `<img src="${a.url}" alt="Khung hình Agent vẽ cho shot ${x(id)}">` : KIEU_NEN(id.replace(/x+$/, '')) + `<span class="chua">${KIEU_NEN.co(id.replace(/x+$/, '')) ? 'Đã vẽ nền, chờ quay' : 'Chưa vẽ'}</span>`}</div>
<div class="nd"><div><h3>Shot ${x(id)}: ${x(s.ten)}</h3><p class="gio">${s.cau ? `Câu ${s.cau[0]} đến ${s.cau[1]}, ` : ''}${x(s.noi)}. ${x(g.gg_flow_khung || K.veo3_motion.khung({ shot: s, lip: g.lip_sync_config.enabled, noi: K.coNoi(g.dialogue_track), bible }).vi)}.</p></div>
<div data-dong="${id}" style="display:grid;gap:10px">${phanDong(id, g)}</div>
<p>${x(s.hanh)} <b>Tương tác:</b> ${x(s.tt)}.</p>
<div class="lt">${loi.length ? `${coKe ? `<label class="o">Ai đọc câu này<select data-s="nguoi_doc" data-id="${id}" id="nd_${id}"><option value="">Người đọc thơ, ngoài hình</option>${s.nv.map(n => `<option value="${n}"${b.nguoi_doc === n ? ' selected' : ''}>${x(C.vai[n][S.ban === 'zh' ? 'zh' : 'vi'])} ngâm trên hình</option>`).join('')}</select></label>` : ''}${loi.map((d, i) => `<textarea data-t="${i}" data-id="${id}" id="t_${id}_${i}" lang="${S.ban}" aria-label="Lời shot ${x(id)}">${x(d.text)}</textarea>`).join('')}<span class="gio" data-moc="${id}">${mocGio(g)}</span><span class="gio" data-goc="${id}">${nhanGoc(id)}</span>${MEDIA[kG(id)] ? `<audio controls src="${MEDIA[kG(id)].url}" style="width:100%"></audio>` : ''}` : S.ban === 'zh' ? 'Nguyên tác Trung không có đoạn này. Giữ hình và tiếng cảnh, không thêm lời.' : 'Shot này không có lời.'}</div>
<label class="o">Vẽ ảnh bằng<select id="ia_${id}"><option>Gemini Watercolor (Detailed Cổ Trang)</option></select></label>
<div class="hai2"><label class="o">Quay video bằng<select data-s="engine" data-id="${id}" id="ev_${id}">${Object.entries(SKILL).map(([k, v]) => `<option value="${k}"${(b.engine || 'gg_flow') === k ? ' selected' : ''}>${v}</option>`).join('')}</select></label><label class="o">Thời lượng<select data-s="giay" data-id="${id}" id="gy_${id}">${K.veo3_motion.GIAY.map(n => `<option value="${n}"${g.duration_seconds === n ? ' selected' : ''}>${n} giây</option>`).join('')}</select></label></div>
<label class="gat"><input type="checkbox" role="switch" data-s="lip" data-id="${id}" id="lip_${id}"${noi && b.lip !== false ? ' checked' : ''}${noi ? '' : ' disabled'}><span>Khóa khẩu hình<small>${noi ? (b.lip !== false ? 'Mặt rõ, nghiêng ba phần tư, miệng khớp mốc giờ.' : 'Đang tắt, miệng có thể lệch tiếng.') : loi.length ? 'Giọng ngoài hình, không cần khớp miệng.' : 'Không có lời.'}</small></span></label>
<div class="nut2"><button class="phu" data-v="xem" data-id="${id}">Xem prompt</button>${api ? (a || c ? `<button data-v="lamlai" data-id="${id}"${chay ? ' disabled' : ''}>Làm lại shot này</button>` : '') : `<label>${a ? 'Đổi ảnh Agent vẽ' : 'Gắn ảnh Agent vẽ'}<input type="file" accept="image/*" data-f="anh" data-id="${id}" id="fa_${id}"></label>${a && !st(id).duyet ? `<button data-v="duyet" data-id="${id}">Duyệt hình</button>` : ''}${m >= 2 ? `<label>${c ? 'Đổi clip' : 'Gắn clip'}<input type="file" accept="video/*" data-f="clip" data-id="${id}" id="fc_${id}"></label>` : ''}`}</div></div>`;
  }
  const veThe = id => { const e = document.querySelector(`[data-the="${id}"]`); if (e) e.innerHTML = theHTML(id); veThanh(); };
  const veHet = () => { $('canh').innerHTML = tt().map(id => `<article class="kh" data-the="${id}">${theHTML(id)}</article>`).join(''); veThanh(); };

  function veThanh() {
    const f = document.activeElement && document.activeElement.id; if (f === 'key') return veDem();
    const nut = (n, v, t, on) => `<button data-v="${n}" data-g="${v}" aria-pressed="${on}"${chay ? ' disabled' : ''}>${t}</button>`, api = S.che_do === 'api';
    $('xb').innerHTML = `<div class="hang"><div class="seg" role="group" aria-label="Đoạn">${Object.entries(C.doan).map(([k, d]) => nut('doan', k, d.ten, S.doan === k)).join('')}</div><div class="seg" role="group" aria-label="Bản tiếng">${['vi', 'zh', 'en'].map(b => nut('ban', b, C.ban[b].ten, S.ban === b)).join('')}</div><div class="seg" role="group" aria-label="Cách chạy">${nut('che_do', 'api', 'Đội tự làm', api)}${nut('che_do', 'tay', 'Làm tay', !api)}</div></div>
<span class="gio">Lời: ${x(C.ban[S.ban].nguon)}.</span>
${api ? (trongClaude ? `<div class="cb vang"><span>Bấm một nút là đội tự vẽ, soát, quay, thu giọng và ghép phim, không phải dán prompt vào đâu. Trang xem trong Claude không gọi ra ngoài được, nên hãy mở index.html trong gói đã tải về máy để chạy.</span></div>` : `<div class="hai2"><label class="o gio">Gemini API key<input id="key" type="password" autocomplete="off" placeholder="Dán key của bạn" value="${x(apiKey)}"></label><label class="o gio">Model vẽ<select id="model">${K.gemini.MODELS.map(z => `<option${z === model ? ' selected' : ''}>${z}</option>`).join('')}</select></label></div><span class="gio">Lấy key tại aistudio.google.com/apikey và bật thanh toán, vì Google không cho vẽ ảnh hay quay clip miễn phí qua API. Key chỉ giữ trong tab này.</span><div class="hang"><button class="to" data-v="${chay ? 'dung' : 'chay'}">${chay ? (chay.dung ? 'Đang dừng' : 'Dừng') : 'Chạy tự động'}</button><span class="gio" id="uoc"></span></div><div class="nhat" id="nhat" aria-live="polite">${nhat.map(x).join('<br>')}</div>`) : ''}
<div class="dem" id="dem"></div>
<div class="bangnv">${dienVien().map(id => { const a = MEDIA['nv:' + id], m = (D.C.find(c => c.id === id) || {}).mau || []; return `<div>${a ? `<img src="${a.url}" alt="Bảng ${x(C.vai[id].vi)} do Agent vẽ">` : `<span class="dai">${m.map(z => `<i style="background:${z[3] || z[2]}"></i>`).join('')}</span>`}<b>${x(C.vai[id].vi)}</b><span class="gio">${a ? 'Agent đã vẽ bảng' : 'Chưa vẽ bảng'}</span><div class="nut2"><button class="phu" data-v="xemnv" data-id="${id}">Prompt</button>${api && !trongClaude ? '' : `<label>${a ? 'Đổi' : 'Gắn'}<input type="file" accept="image/*" data-f="nv" data-id="${id}" id="fn_${id}"></label>`}</div></div>`; }).join('')}</div>
<div class="hang"><button class="phu" data-v="phim">Xem cả phim</button><button class="phu" data-v="ghi">Xuất phim</button><button data-v="xuat" data-g="flow">JSON cho Flow</button><button data-v="xuat" data-g="json">Trọn gói JSON</button><button data-v="xuat" data-g="md">Trọn gói MD</button><button data-v="lai" id="lai">Đặt lại</button></div>`; veDem();
  }
  function veDem() { const d = [0, 0, 0, 0]; let giay = 0; for (const id of tt()) { const g = goiShot(id); d[mucTT(id, g)]++; giay += g.duration_seconds; } $('dem').innerHTML = K.TRANG_THAI.map((t, i) => `<div><b>${d[i]}</b>${t}</div>`).join(''); const u = $('uoc'); if (u && !chay) { const e = K.uocTinh(dsPhim(), S.ban, kho); u.textContent = e.anh || e.giay ? `Còn ${e.anh} ảnh và ${e.giay} giây clip, khoảng ${String(e.do_la).replace('.', ',')} đô, chưa tính làm lại.` : 'Đã đủ mọi shot.'; } }
  const ghiNhat = m => { nhat.push(m); nhat = nhat.slice(-6); const n = $('nhat'); if (n) n.innerHTML = nhat.map(x).join('<br>'); };

  /* Một nút, chạy hết */
  async function chayHet(chiId) {
    if (chay) return; if (!apiKey && !mayRieng) { ghiNhat('Hãy nối máy riêng hoặc dán Gemini API key trước.'); return; }
    chay = { dung: false }; nhat = []; loiShot = {}; veHet(); let tb;
    const baoTin = (m, doi, id, loi) => { ghiNhat(m); if (globalThis.KIEU_SANG) KIEU_SANG(doi); if (globalThis.KIEU_TIN) KIEU_TIN(doi, m); if (id && loi) loiShot[id] = loi; };
    try { const kq = mayRieng ? await K.tuDongRieng({ ds: dsPhim().filter(d => !chiId || chiId.includes(d.shot.id)), ban: S.ban, kho: khoRieng, bibleRaw: globalThis.KIEU_BIBLE, goc: mayRieng.split(',').map(u => u.trim().replace(/\/$/, '')).filter(Boolean), dung: () => chay.dung, nhip: globalThis.KIEU_CHO_MS, soat: apiKey ? a => K.gemini.soat({ apiKey, ...a }) : undefined, soiClip: (c, L) => soi(raBlob(c), L.duration_seconds, false), bao: baoTin }) : await K.tuDong({ ds: dsPhim().filter(d => !chiId || chiId.includes(d.shot.id)), ban: S.ban, apiKey, kho, bibleRaw: globalThis.KIEU_BIBLE, model, dung: () => chay.dung, soiClip: (c, L) => soi(raBlob(c), L.duration_seconds, L.lip_sync_config.enabled), cho: globalThis.KIEU_CHO_MS || 20000, bao: baoTin });
      tb = kq.hong.length ? `Đạt ${kq.xong.length} shot, còn ${kq.hong.length} shot cần xem lại.` : 'Xong hết. Bấm Xem cả phim hoặc Xuất phim.'; }
    catch (e) { tb = e.message === 'Failed to fetch' ? 'Không gọi được máy chủ Google. Kiểm tra mạng rồi bấm chạy lại, phần đã xong được giữ.' : e.message; }
    chay = null; if (globalThis.KIEU_SANG) KIEU_SANG(null); luu(); veHet(); ghiNhat(tb);
  }

  /* Xem liền cả phim, hoặc ghi ra file ngay trong trình duyệt */
  async function phim(ghi) {
    const ds = dsPhim(), co = ds.filter(d => MEDIA[kC(d.shot.id)]), thieu = ds.length - co.length;
    const khung = t => { $('hop_n').innerHTML = `<div style="display:flex;justify-content:space-between;gap:10px;align-items:center"><h3 id="hop_t">${x(C.doan[S.doan].ten)}, ${C.ban[S.ban].ten}</h3><button data-v="dong">Đóng</button></div>${t}`; if (!$('hop').open) $('hop').showModal(); };
    if (!co.length || (ghi && thieu)) return khung(`<p>${co.length ? `Còn thiếu ${thieu} clip nên chưa xuất được phim.` : 'Chưa có clip nào để xem.'}</p>`);
    khung(`<canvas id="man" width="1280" height="720" style="width:100%;border-radius:12px;background:#f3e6cf"></canvas><p class="gio" id="pt" style="margin:0"></p><label class="o">Phụ đề<select id="pd"><option value="vi">Tiếng Việt</option><option value="zh">Tiếng Trung</option><option value="en">Tiếng Anh</option></select></label>`); $('pd').value = S.ban;
    const cv = $('man'), c = cv.getContext('2d'), ac = new AudioContext(), ra = ac.createGain(); ra.connect(ac.destination); await ac.resume(); let rec, kh = [], mime;
    if (ghi) { const dich = ac.createMediaStreamDestination(); ra.connect(dich); mime = ['video/mp4;codecs=avc1.42E01F,mp4a.40.2', 'video/webm;codecs=vp9,opus', 'video/webm'].find(m => MediaRecorder.isTypeSupported(m)); rec = new MediaRecorder(new MediaStream([...cv.captureStream(24).getVideoTracks(), ...dich.stream.getAudioTracks()]), { mimeType: mime, videoBitsPerSecond: 8e6 }); rec.ondataavailable = e => kh.push(e.data); rec.start(1000); }
    const con = () => $('hop').open && $('man') === cv;
    for (const [n, d] of co.entries()) {
      if (!con()) break; const s = d.shot, dai = K.giayCua(s, S.ban, d.st) * 1000, v = document.createElement('video'); v.src = MEDIA[kC(s.id)].url; v.playsInline = true; await new Promise(r => { v.oncanplay = r; v.onerror = r; v.load(); });
      const g = ac.createGain(), giong = MEDIA[kG(s.id)]; try { ac.createMediaElementSource(v).connect(g); } catch { /* clip không tiếng */ } g.connect(ra);
      const tr = K.kenhThoai(s, S.ban, d.st); let au; if (giong) { g.gain.value = .35; au = ac.createBufferSource(); au.buffer = await ac.decodeAudioData(await giong.blob.arrayBuffer()); au.connect(ra); au.start(ac.currentTime + (tr[0] ? tr[0].start_ms / 1000 : .5)); }
      if ($('pt')) $('pt').textContent = `${ghi ? 'Đang ghi' : 'Đang phát'} shot ${s.id}, ${n + 1} trên ${co.length}`; await v.play().catch(() => {}); const t0 = performance.now();
      await new Promise(r => { const ve = () => { const t = performance.now() - t0; if (!con() || t >= dai) return r(); if (v.videoWidth) c.drawImage(v, 0, 0, 1280, 720); const p = $('pd').value, dong = p === S.ban ? (tr.find(z => t >= z.start_ms - 100 && t <= z.end_ms + 400) || {}).dialogue_text : t > 400 && t < dai - 300 ? (s.loi[p] || []).map(z => z.text).join(' ') : ''; if (dong) chu(c, dong, p); setTimeout(ve, 1000 / 24); }; ve(); });
      v.pause(); if (au) try { au.stop(); } catch { /* đã hết */ }
    }
    if (rec) { rec.stop(); await new Promise(r => { rec.onstop = r; }); if (con()) { const f = new Blob(kh, { type: mime.split(';')[0] }), ten = `phim_${S.doan}_${S.ban}.${mime.includes('mp4') ? 'mp4' : 'webm'}`; await taiVe(ten, f); if ($('pt')) $('pt').textContent = 'Đã xuất ' + ten; } } else if (con() && $('pt')) $('pt').textContent = 'Hết phim' + (thieu ? `, còn thiếu ${thieu} shot` : '');
    ac.close();
  }
  function chu(c, t, p) { c.font = `600 34px "Be Vietnam Pro","PingFang TC","Noto Sans TC",sans-serif`; c.textAlign = 'center'; const tu = p === 'zh' ? [...t] : t.split(' '), noi = p === 'zh' ? '' : ' ', d = []; let l = ''; for (const w of tu) { const m = l ? l + noi + w : w; if (c.measureText(m).width > 1080) { d.push(l); l = w; } else l = m; } d.push(l); d.forEach((q, i) => { const y = 676 - (d.length - 1 - i) * 46; c.lineJoin = 'round'; c.lineWidth = 7; c.strokeStyle = 'rgba(30,22,16,.85)'; c.strokeText(q, 640, y); c.fillStyle = '#fff8ea'; c.fillText(q, 640, y); }); }

  /* Xem trước prompt */
  let hop = null;
  function moHop(tab) {
    if (tab) hop.tab = tab; const g = goiShot(hop.id), e = stBan(hop.id).engine || 'gg_flow', phimG = goiPhim(), F = phimG.gg_flow.shots.find(s => s.shot_id === hop.id);
    const T = { gemini: ['1. Vẽ khung đầu', g.gemini.prompt], cuoi: ['2. Khung cuối', g.gemini.last_frame_prompt], flow: ['3. Google Flow', F.flow_prompt + '\n\nNegative prompt: ' + F.negative_prompt] };
    if (e === 'veo3_motion') T.veo = ['Veo 3', g.veo3_motion.prompt]; T.json = ['JSON', JSON.stringify(F, null, 2)]; if (e === 'gg_antigravity') T.eng = ['Antigravity', JSON.stringify(phimG.gg_antigravity.tasks.filter(t => t.task.startsWith(hop.id + '_')), null, 2)];
    if (!T[hop.tab]) hop.tab = 'gemini'; const c = g.gemini.checklist;
    $('hop_n').innerHTML = `<div style="display:flex;justify-content:space-between;gap:10px;align-items:center"><h3 id="hop_t">Shot ${x(hop.id)}: prompt đã lắp ráp</h3><button data-v="dong">Đóng</button></div><div class="seg">${Object.entries(T).map(([k, v]) => `<button data-v="tab" data-g="${k}" aria-pressed="${k === hop.tab}">${v[0]}</button>`).join('')}</div>${hop.tab === 'gemini' ? `<p style="font-size:15px;margin:0">Tỉ lệ ${c.aspect_ratio}, cỡ ${c.image_size}. ${c.reference_images.length ? 'Đính kèm bảng Agent đã vẽ: ' + x(c.reference_images.join(', ')) + '.' : 'Không cần ảnh kèm.'}</p>` : hop.tab === 'flow' ? `<p style="font-size:15px;margin:0">Frames to Video, 16:9, ${g.duration_seconds} giây. ${g.lip_sync_config.enabled ? 'Chỉ đặt khung đầu, để miệng không lệch.' : 'Đặt cả khung đầu và khung cuối.'} Nối cảnh: ${F.transition.type}.</p>` : ''}<pre id="hop_p" tabindex="0">${x(T[hop.tab][1])}</pre><button class="phu" data-v="chep">Sao chép</button>`;
    if (!$('hop').open) $('hop').showModal();
  }
  async function taiVe(ten, blob) {
    if (trongClaude) { let d = null; try { d = await claude.use('downloads'); } catch { /* không có */ } if (d) try { await d.save({ filename: ten.replace(/_/g, ' '), data: blob }); return true; } catch { /* người xem từ chối */ } return false; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = ten.replace(/_/g, ' '); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); return true;
  }
  async function xuat(k) {
    const p = goiPhim(), ten = k === 'flow' ? `flow_${S.doan}_${S.ban}.json` : `goi_${S.doan}_${S.ban}.${k}`, nd = k === 'md' ? K.raMD(p) : JSON.stringify(k === 'flow' ? p.gg_flow : p, null, 2);
    if (await taiVe(ten, new Blob([nd], { type: k === 'md' ? 'text/markdown' : 'application/json' }))) return;
    $('hop_n').innerHTML = `<h3 id="hop_t">${ten}</h3><pre id="hop_p" tabindex="0">${x(nd)}</pre><div style="display:flex;gap:8px"><button class="phu" data-v="chep">Sao chép</button><button data-v="dong">Đóng</button></div>`; $('hop').showModal();
  }

  /* Tách một shot thành hai */
  function tach(id) {
    const s = lay(id), loi = K.loiCua(s, S.ban, { loi: st(id).loi }); let a, b;
    if (loi.length > 1) { a = loi.slice(0, -1); b = loi.slice(-1); } else { const [p, q] = K.tachLoi(loi[0].text); if (!q) return; a = [{ ...loi[0], text: p }]; b = [{ ...loi[0], text: q }]; }
    let m = id + 'x'; while (lay(m)) m += 'x';
    S.them[m] = { ...s, id: m, ten: s.ten + ', phần sau', loi: { vi: [], zh: [], en: [], [S.ban]: b } };
    st(id).loi = { ...st(id).loi, [S.ban]: a }; const o = stBan(id); S.st[m] = { b: { [S.ban]: { ...o, loi: undefined, giay: undefined } } };
    for (const k of [id, m]) dat(k, 'giay', K.giayVua(K.kenhThoai(lay(k), S.ban, stBan(k)), S.ban));
    const t = [...tt()]; t.splice(t.indexOf(id) + 1, 0, m); S.thu_tu[kTT()] = t; luu(); veHet();
  }

  document.addEventListener('click', async e => {
    const b = e.target.closest('button[data-v]'); if (!b) return; const { v, id, g } = b.dataset;
    if (v === 'doan' || v === 'ban') doi(v, g); else if (v === 'che_do') { S.che_do = g; loiShot = {}; luu(); veHet(); }
    else if (v === 'chay') chayHet(); else if (v === 'dung') { chay.dung = true; ghiNhat('Sẽ dừng sau bước đang chạy.'); b.textContent = 'Đang dừng'; }
    else if (v === 'xem') { hop = { id, tab: 'gemini' }; moHop(); } else if (v === 'tab') moHop(g); else if (v === 'dong') $('hop').close(); else if (v === 'phim') phim(false); else if (v === 'ghi') phim(true);
    else if (v === 'xemnv') { $('hop_n').innerHTML = `<div style="display:flex;justify-content:space-between;gap:10px;align-items:center"><h3 id="hop_t">Bảng nhân vật ${x(C.vai[id].vi)}</h3><button data-v="dong">Đóng</button></div><p style="margin:0;font-size:15px">Agent vẽ từ chữ, không cần ảnh kèm. Vẽ xong dùng bảng này làm ảnh kèm cho mọi shot.</p><pre id="hop_p" tabindex="0">${x(K.gemini.bangNV(id, bible))}</pre><button class="phu" data-v="chep">Sao chép</button>`; $('hop').showModal(); }
    else if (v === 'chep') { try { await navigator.clipboard.writeText($('hop_p').textContent); b.textContent = 'Đã sao chép'; } catch { getSelection().selectAllChildren($('hop_p')); b.textContent = 'Đã bôi đen, hãy chép tay'; } setTimeout(() => { if (b.isConnected) b.textContent = 'Sao chép'; }, 1800); }
    else if (v === 'xuat') xuat(g); else if (v === 'tach') tach(id); else if (v === 'duyet') { st(id).duyet = true; luu(); veThe(id); }
    else if (v === 'lamlai') { for (const k of [kA(id), 'cuoi:' + id, kC(id), kG(id)]) await cat(k, null); st(id).duyet = false; delete loiShot[id]; luu(); veHet(); }
    else if (v === 'lai') { if (b.dataset.chac) { for (const k of Object.keys(MEDIA)) await cat(k, null); const { ban, che_do, doan } = S; S = { ...moi(), ban, che_do, doan }; loiShot = {}; nhat = []; luu(); veHet(); } else { b.dataset.chac = 1; b.textContent = 'Bấm lần nữa để xóa hết ảnh, clip, chỉnh sửa'; setTimeout(() => { if (b.isConnected) { delete b.dataset.chac; b.textContent = 'Đặt lại'; } }, 4000); } }
  });
  document.addEventListener('change', async e => {
    const { s, f, id } = e.target.dataset; if (e.target.id === 'model') { model = e.target.value; return; }
    if (s) { const v = s === 'giay' ? +e.target.value : s === 'lip' ? e.target.checked : e.target.value; dat(id, s, v || (s === 'lip' ? false : undefined)); veThe(id); const n = $(e.target.id); if (n) n.focus(); }
    const tep = f && e.target.files[0]; if (!tep) return;
    if (f === 'nv') { await cat('nv:' + id, tep); veThanh(); return; }
    delete loiShot[id]; await cat(f === 'anh' ? kA(id) : kC(id), tep); if (f === 'anh') st(id).duyet = false; else { const g = goiShot(id); st(id).kc = { ...st(id).kc, [S.ban]: await soi(tep, g.duration_seconds, g.lip_sync_config.enabled) }; } luu(); veThe(id);
  });
  document.addEventListener('input', e => {
    if (e.target.id === 'key') { apiKey = e.target.value.trim(); return; }
    const { t, id } = e.target.dataset; if (t === undefined) return;
    const loi = K.loiCua(lay(id), S.ban, { loi: st(id).loi }); loi[t] = { ...loi[t], text: e.target.value }; st(id).loi = { ...st(id).loi, [S.ban]: loi }; if (!khac(id)) delete st(id).loi[S.ban]; luu();
    const g = goiShot(id); document.querySelector(`[data-dong="${id}"]`).innerHTML = phanDong(id, g); document.querySelector(`[data-moc="${id}"]`).innerHTML = mocGio(g); document.querySelector(`[data-goc="${id}"]`).textContent = nhanGoc(id); veDem();
  });
  $('hop').addEventListener('click', e => { if (e.target === $('hop')) $('hop').close(); });
  for (const [id, u] of Object.entries(globalThis.KIEU_TRANH_NV || {})) { if (!u.startsWith('data:')) { fetch(u).then(r => r.ok ? r.blob() : null).then(b => { if (b) MEDIA['nv:' + id] = { blob: b, url: u }; }).catch(() => {}); continue; } const [a, b] = u.split(','); MEDIA['nv:' + id] = { blob: raBlob({ b64: b, mime: a.slice(5, a.indexOf(';')) }), url: u }; }
  veHet(); nap().then(() => { veHet(); bao(); });
  const doi = (k, v) => { S[k] = v; if (k === 'doan') K.chonDoan(v); luu(); veHet(); if (globalThis.KIEU_DUNG) KIEU_DUNG.moi(); };
  globalThis.KIEU_XUONG = { get S() { return S; }, get MEDIA() { return MEDIA; }, trongClaude, lay, st, stBan, kC, kG, dsPhim, goiShot, chayHet, taiVe, doi, key: () => apiKey || mayRieng, keyG: () => apiKey, themTap, datKey: v => { apiKey = v; veThanh(); }, datMay: v => { mayRieng = v; veThanh(); }, thuMay: async v => { const u = v.split(',')[0].trim().replace(/\/$/, ''); const t = await K.comfy.kiemMay(u); return t; },
    datClip: async (id, tep) => { await cat(kC(id), tep); const g = goiShot(id); st(id).duyet = true; st(id).kc = { ...st(id).kc, [S.ban]: await soi(tep, g.duration_seconds, g.lip_sync_config.enabled) }; luu(); veHet(); }, xoaClip: async id => { await cat(kC(id), null); veHet(); } };
}
