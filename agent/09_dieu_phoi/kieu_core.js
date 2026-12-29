/* kieu_core.js: lõi chung cho trang web và lệnh Node.
   Việc của file này: đọc bible, khóa DNA, lập kênh thoại có mốc giờ, khóa khẩu hình, cảnh báo, đóng gói. */
(function (g) {
  const K = (g.KIEU = g.KIEU || {});

  /* Đọc bible. Nhận cả kieu_visual_dna_bible.json lẫn bible/kieu_bible.json (tên trường khác nhau vẫn tìm ra).
     Kết quả luôn có style_anchor và character_dna. */
  K.docBible = function (raw) {
    const ad = raw.art_direction || {};
    const style = raw.style_anchor || ad.style_en || raw.global_art_style || raw.style;
    if (!style) throw new Error('Bible thiếu phần phong cách (style_anchor hoặc art_direction.style_en)');
    const ds = Array.isArray(raw.characters) ? raw.characters
      : Object.entries(raw.characters || raw.nhan_vat || {}).map(([id, v]) => ({ character_id: id, ...(typeof v === 'string' ? { character_dna: v } : v) }));
    const character_dna = {};
    for (const c of ds) {
      const id = c.character_id || c.id, e = c.dna_en || c.dna_locked_traits;
      let dna = c.character_dna || c.dna || c.visual_dna;
      if (e && e.face) {
        const mau = (c.colors || []).map(m => `${m.name_en} ${m.use === 'wash' ? m.hex_wash + ' as a pale wash with ' + m.hex_locked + ' in the folds' : m.hex_locked}`).join(', ');
        dna = `${c.name_en || id}: ${e.face}; ${e.eyes}; ${e.body}; hair: ${e.hair}; clothing: ${e.garment_layers.join(', ')}; accessories: ${e.accessories.join(', ')}${mau ? '; colours: ' + mau : ''}`;
      }
      if (dna) character_dna[id] = { ten: c.name_en || id, dna, ngan: e && e.face ? `${c.name_en} (${e.face}; ${e.hair}; ${e.garment_layers.slice(1, 3).join(', ')})` : dna };
    }
    return { style_anchor: style, scenery: ad.scenery_en || '', clean: ad.clean_rule_en || 'No writing and no logo in the picture.', character_dna, neg: raw.negative_constraints_common || [],
      costume: 'Costume lock: Vietnam, eighteenth century, late Le to early Nguyen. Ao giao linh cross collar robes, ao doi kham open front coats, yem bodice, hairpins, hand wrapped headcloths.' };
  };

  /* Chọn đoạn đang dựng: 'kim_trong' hoặc 'thanh_minh' */
  K.chonDoan = id => { const C = g.KIEU_CANH; if (!C.doan[id]) throw new Error('Không có đoạn ' + id + '. Chọn: ' + Object.keys(C.doan).join(', ')); C.dang = id; C.ban = C.doan[id].ban; };

  /* Đếm độ dài lời: Việt và Anh đếm từ, Trung đếm chữ Hán. */
  K.demTu = (t, ban) => ban === 'zh' ? (t.match(/[\u3400-\u9fff]/g) || []).length : (t.trim().match(/[\p{L}\p{N}’']+/gu) || []).length;
  /* Ngưỡng cho mỗi giây. Việt và Anh: 12 đến 15 từ trong 5 giây. Trung: 16 đến 20 chữ trong 5 giây. */
  K.NGUONG = { vi: [2.4, 3], en: [2.4, 3], zh: [3.2, 4] };
  /* Tốc độ đọc dự tính (đơn vị mỗi giây) để tự đặt mốc giờ. Có tiếng thật thì thay bằng độ dài đo được. */
  K.TOC_DO = { vi: { noi: 2.7, ke: 2.5 }, en: { noi: 2.8, ke: 2.7 }, zh: { noi: 3.6, ke: 3.3 } };
  K.NGON_NGU = { vi: 'Vietnamese, northern accent', zh: 'Mandarin Chinese', en: 'English' };
  const p2 = n => String(n).padStart(2, '0');
  K.moc = ms => `${p2(Math.floor(ms / 60000))}:${p2(Math.floor(ms / 1000) % 60)}.${Math.floor(ms / 100) % 10}`;

  /* Lời gốc của một shot trong bản đang chọn. st là phần người dùng chỉnh trên thẻ cảnh. */
  K.loiCua = (shot, ban, st = {}) => ((st.loi && st.loi[ban]) || shot.loi[ban] || []).map(d => ({ ...d, speaker_id: d.speaker_id === 'nguoi_ke' && st.nguoi_doc ? st.nguoi_doc : d.speaker_id }));

  /* dialogue_track: ai nói, nguyên văn, giọng, tốc độ, mốc bắt đầu và kết thúc. */
  K.kenhThoai = function (shot, ban, st = {}) {
    const vai = g.KIEU_CANH.vai; let t = 500;
    return K.loiCua(shot, ban, st).map(d => {
      const v = vai[d.speaker_id] || vai.nguoi_ke, trong = d.speaker_id !== 'nguoi_ke' && !d.ngoai, tu = K.demTu(d.text, ban), toc = K.TOC_DO[ban][trong ? 'noi' : 'ke'];
      const a = t, b = a + Math.round(tu / toc * 10) * 100; t = b + 400;
      return { speaker_id: d.speaker_id, speaker_name: v[ban], on_camera: trong, dialogue_text: d.text, omitted_tag: d.loi_dan || undefined, language: K.NGON_NGU[ban], tone: v.giong[ban], tone_en: v.giong_en,
        length: tu, pace_per_second: toc, start_ms: a, end_ms: b, start: K.moc(a), end: K.moc(b) };
    });
  };
  K.coNoi = track => track.find(d => d.on_camera);
  /* Nhịp một cảnh: lặng trước lời, lặng sau lời, ngắn nhất. Phim ngắn cắt nhanh hơn phim thơ. */
  K.nhip = shot => ({ vao: shot.vao || .5, duoi: shot.duoi || .85, it: shot.it || 3.6 });
  K.doc = () => { const d = g.KIEU_CANH.doan[g.KIEU_CANH.dang]; return !!(d && d.kho === '9:16'); };
  K.tiLe = () => K.doc() ? '9:16' : '16:9';

  /* Kiểm lời với thời lượng. Trả về danh sách {muc:'do'|'vang', loi, tach?} */
  K.kiemThoai = function (track, giay, ban, lip, doi) {
    const r = [], tu = track.reduce((s, d) => s + d.length, 0), [v, d] = K.NGUONG[ban], dv = ban === 'zh' ? 'chữ' : 'từ', cuoi = track.length ? track[track.length - 1].end_ms : 0;
    if (tu > d * giay) r.push({ muc: 'do', loi: `Lời dài ${tu} ${dv}, shot ${giay} giây chỉ nên tối đa ${Math.floor(d * giay)}. Hãy tách cảnh hoặc tăng thời lượng.`, tach: true });
    else if (tu > v * giay) r.push({ muc: 'vang', loi: `Lời ${tu} ${dv} hơi sát với ${giay} giây, dễ nói vội.`, tach: true });
    /* 3 trên 4 clip mẫu bị cắt lời ở khung cuối, nên luôn chừa 0,6 giây im lặng */
    if (cuoi > giay * 1000 - 600 && !r.some(x => x.muc === 'do')) r.push({ muc: 'do', loi: `Câu thoại kết thúc ở ${K.moc(cuoi)}, quá sát cuối shot ${giay} giây. Cần chừa ít nhất 0,6 giây để không bị cắt lời.`, tach: true });
    const noi = track.filter(x => x.on_camera);
    if (noi.length > 1 && !doi) r.push({ muc: 'do', loi: 'Mỗi shot chỉ một câu thoại trên hình. Hãy tách cảnh.', tach: true });
    if (noi.length && !lip) r.push({ muc: 'vang', loi: 'Nhân vật có nói nhưng đang tắt khóa khẩu hình.' });
    return r;
  };

  /* Tách lời ở dấu câu gần giữa nhất. */
  K.tachLoi = function (text) {
    const cho = [...text.matchAll(/[,，;；.。!?？！:：]\s*/g)].map(m => m.index + m[0].length).filter(i => i < text.length);
    let i = cho.sort((a, b) => Math.abs(a - text.length / 2) - Math.abs(b - text.length / 2))[0];
    if (!i) { i = text.indexOf(' ', Math.floor(text.length / 2)) + 1; if (!i) i = Math.ceil(text.length / 2); }
    return [text.slice(0, i).trim(), text.slice(i).trim()];
  };

  /* Đuôi lời: so 0,25 giây cuối với đoạn to nhất. Đo thử trên clip mẫu: clip bị cắt lời còn cách dưới 16 dB, clip kết thúc êm thì xa hơn. */
  K.duoiLoi = (m, sr, chia = 1) => { const n = Math.floor(sr / 10), db = (a, b) => { let t = 0; for (let i = a; i < b; i++) t += (m[i] / chia) ** 2; return Math.round(10 * Math.log10(t / Math.max(1, b - a) + 1e-9)); }; let to = -90; for (let i = 0; i + n <= m.length; i += n) to = Math.max(to, db(i, i + n)); const duoi = db(Math.max(0, m.length - Math.floor(sr / 4)), m.length); return { to, duoi, cat: to > -34 && duoi > -34 && to - duoi < 16 }; };

  /* Thời lượng ngắn nhất trong 4, 6, 8 giây mà lời vẫn vừa */
  K.giayVua = (track, ban, doi) => (doi ? [4, 6, 8, 10, 12, 15] : [4, 6, 8]).find(g_ => !K.kiemThoai(track, g_, ban, true, doi).some(w => w.muc === 'do')) || (doi ? 15 : 8);

  K.lipSyncConfig = function (track, lip) {
    const d = K.coNoi(track);
    if (!d) return { enabled: false, reason: track.length ? 'voice_over_only' : 'no_speech' };
    return { enabled: !!lip, speaker_id: d.speaker_id, dialogue_text: d.dialogue_text, start_ms: d.start_ms, end_ms: d.end_ms, shot_framing_rule: 'clear_face_visible', post_process_lipsync_fallback: true };
  };

  /* Mốc thật của từng lượt thoại trong file giọng đã thu, tính từ đầu file */
  K.mocThoai = (ban, id) => (((g.KIEU_MOC || {})[ban] || {})[id]) || null;

  /* Bốn trạng thái của một shot */
  K.TRANG_THAI = ['Chờ vẽ', 'Đã có keyframe', 'Sẵn sàng render video', 'Hoàn tất'];
  K.trangThai = s => s.clip ? 3 : s.anh ? (s.duyet && !s.loiDo ? 2 : 1) : 0;

  /* Số giây của shot: người dùng chọn, rồi tới số riêng từng bản, rồi số chung */
  K.giayCua = (shot, ban, st = {}) => st.giay || (shot.giay_ban && shot.giay_ban[ban]) || shot.giay;

  /* Gom mọi thứ của một shot */
  K.lapShot = function (shot, ban, st, bible) {
    const giay = K.giayCua(shot, ban, st), lip = st.lip !== false, track = K.kenhThoai(shot, ban, st), noi = K.coNoi(track), warnings = K.kiemThoai(track, giay, ban, lip, shot.doi_thoai);
    const x = { shot, ban, giay, lip: lip && !!noi, track, noi, bible };
    return { shot_id: shot.id, scene: shot.canh, title: shot.ten, verse_lines: shot.cau, duration_seconds: giay, image_engine: 'Gemini Watercolor (Detailed Cổ Trang)', video_skill: st.engine || 'gg_flow',
      gemini: K.gemini.lap(x), dialogue_track: track, lip_sync_config: K.lipSyncConfig(track, lip), veo3_motion: K.veo3_motion.lap(x), gg_flow: K.gg_flow.lap(x), gg_antigravity: K.gg_antigravity.lap(x), warnings };
  };

  const srtT = ms => `${p2(Math.floor(ms / 3600000))}:${p2(Math.floor(ms / 60000) % 60)}:${p2(Math.floor(ms / 1000) % 60)},${String(ms % 1000).padStart(3, '0')}`;
  /* Phụ đề: tiếng của bản đang dựng theo đúng mốc thoại, hai tiếng còn lại hiện trọn khoảng lời của shot. */
  K.phuDe = function (ds, ban) {
    const ra = {};
    for (const pd of ['vi', 'en', 'zh']) {
      let t0 = 0, n = 0, s = '';
      for (const { shot, st } of ds) {
        const giay = K.giayCua(shot, ban, st), tr = K.kenhThoai(shot, ban, st);
        if (pd === ban) for (const d of tr) s += `${++n}\n${srtT(t0 + d.start_ms)} --> ${srtT(t0 + d.end_ms)}\n${d.dialogue_text}\n\n`;
        else { const lo = (shot.loi[pd] || []).map(d => d.text).join(' '); if (lo) s += `${++n}\n${srtT(t0 + 500)} --> ${srtT(t0 + giay * 1000 - 300)}\n${lo}\n\n`; }
        t0 += giay * 1000;
      }
      ra[pd] = s;
    }
    return ra;
  };

  /* Gói bàn giao trọn bộ. ds: [{shot, st, trang_thai}] theo thứ tự phim. */
  K.dongGoi = function (ds, ban, bibleRaw) {
    const bible = K.docBible(bibleRaw), b = g.KIEU_CANH.ban[ban];
    const shots = ds.map(({ shot, st, trang_thai }) => ({ ...K.lapShot(shot, ban, st, bible), status: K.TRANG_THAI[trang_thai || 0] }));
    return { schema: 'kieu_pipeline_package', version: '3.0', project: 'Kiều: Two Shores (翘·两岸)', segment: g.KIEU_CANH.dang, segment_name: g.KIEU_CANH.doan[g.KIEU_CANH.dang].ten, language_version: ban, source_text: b.nguon, aspect_ratio: K.tiLe(), total_seconds: shots.reduce((s, x) => s + x.duration_seconds, 0), dna_source: 'kieu_visual_dna_bible.json',
      character_sheets: [...new Set(ds.flatMap(d => d.shot.nv))].map(id => ({ character_id: id, save_as: `ra/nhan_vat/${id}.png`, drawn_by: 'agent', prompt: K.gemini.bangNV(id, bible) })),
      shots: shots.map(({ gg_flow, gg_antigravity, ...x }) => x),
      gg_flow: K.gg_flow.goi(shots, ban), gg_antigravity: K.gg_antigravity.goi(shots, ban), subtitles_srt: K.phuDe(ds, ban) };
  };

  K.raMD = function (p) {
    const o = [`# ${p.segment_name}, ${g.KIEU_CANH.ban[p.language_version].ten}`, '', `Nguồn lời: ${p.source_text}`, `Tổng: ${p.shots.length} shot, ${p.total_seconds} giây`, ''];
    o.push('## Bước 0: agent vẽ bảng nhân vật', ''); for (const c of p.character_sheets) o.push(`### ${g.KIEU_CANH.vai[c.character_id].vi}`, '', '```', c.prompt, '```', '');
    for (const s of p.shots) {
      o.push(`## Shot ${s.shot_id}: ${s.title}`, '', `Trạng thái: ${s.status}. Skill video: ${s.video_skill}. Thời lượng: ${s.duration_seconds} giây.`, '');
      if (s.dialogue_track.length) for (const d of s.dialogue_track) o.push(`${d.on_camera ? 'Thoại trên hình' : 'Giọng kể ngoài hình'}, ${d.speaker_name}, ${d.start} đến ${d.end}: ${d.dialogue_text}`, '');
      else o.push('Không lời, chỉ có âm thanh cảnh.', '');
      s.warnings.forEach(w => o.push(`Cảnh báo: ${w.loi}`, ''));
      o.push('### 1. Dán vào Gemini', '', '```', s.gemini.prompt, '```', '', `Tỉ lệ ${s.gemini.checklist.aspect_ratio}, cỡ ${s.gemini.checklist.image_size}, góc máy: ${s.gemini.checklist.camera_angle}. Ảnh đính kèm: ${s.gemini.checklist.reference_images.join(', ') || 'không cần'}.`, '', '### 2. Khung cuối', '', '```', s.gemini.last_frame_prompt, '```', '', '### 3. Dán vào Google Flow', '', '```', p.gg_flow.shots.find(f => f.shot_id === s.shot_id).flow_prompt, '```', '', 'Negative prompt:', '', '```', s.veo3_motion.negative_prompt, '```', '', '### 4. lip_sync_config', '', '```json', JSON.stringify(s.lip_sync_config, null, 2), '```', '');
    }
    return o.join('\n');
  };
  if (typeof module !== 'undefined') module.exports = K;
})(typeof globalThis !== 'undefined' ? globalThis : window);
