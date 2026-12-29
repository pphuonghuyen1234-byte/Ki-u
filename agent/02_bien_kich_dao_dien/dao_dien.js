/* dao_dien.js: đội Agent Đạo diễn hình ảnh. Đọc lời thoại và nét mặt rồi viết danh sách cảnh quay, chọn cỡ cảnh, đẩy máy, canh khung theo gương mặt.
     DaoDien      quyết định đoạn nào là của gương mặt, đoạn nào phải thấy cả cảnh
     VietCanhQuay viết từng cú máy: ai, từ lúc nào, cỡ cảnh đầu, cỡ cảnh cuối, vì sao
     CoCanh       trung cảnh (eo trở lên), cận trung (vai trở lên), cận (mặt), đặc tả (mắt và má)
     GocMay       chừa khoảng trống phía nhân vật đang nhìn
     DayMay       cắt vào cú cận rồi đẩy thật chậm, vào ra đều có đà; máy không bao giờ giật
     HamMay       mọi đường máy qua bộ hãm tắt dần tới hạn, không bật, không khựng
     CatCanh      đổi cỡ cảnh bằng cắt cảnh, không phóng ống kính
     BamMat       khung bám theo gương mặt, có độ ì nên không rung theo từng cái gật
     AnhVien      khóc thì viền sáng xiên mạnh hơn để giọt lệ bắt sáng
     GiotLe       lệ chạm hàm thì rơi, theo trọng lực
     NhipTho      nén khóc thì vai và ngực nấc theo nhịp thở
     SoatCuMay    mắt phải nằm trong khung suốt cú cận, máy không vọt */
(function (g) {
  const K = g.KIEU; if (!K || !K.dien || !K.dien.sk) return;
  const S = K.dien.sk, A = (K.daoDien = {}), kep = (v, a, b) => Math.min(b, Math.max(a, v)), tron = (a, b, t) => a + (b - a) * t, em = t => { t = kep(t, 0, 1); return t * t * (3 - 2 * t); };
  /* đường cong (.4, 0, .2, 1) */
  A.cong = x => { x = kep(x, 0, 1); let a = 0, b = 1, t = x; const f = (t, p, q) => 3 * (1 - t) * (1 - t) * t * p + 3 * (1 - t) * t * t * q + t * t * t; for (let i = 0; i < 18; i++) { const v = f(t, .4, .2); if (v < x) a = t; else b = t; t = (a + b) / 2; } return f(t, 0, 1); };
  /* cỡ cảnh tính bằng đơn vị đầu người (đầu cao 219): [bề ngang khung, tâm khung so với ngang mày] cho phim ngang và phim dọc */
  A.CO = { MS: { ngang: [1180, -200], doc: [600, -250], vuong: [760, -240], ten: 'Trung cảnh' }, MCU: { ngang: [720, -58], doc: [365, -112], vuong: [470, -78], ten: 'Cận trung' }, CU: { ngang: [450, -20], doc: [250, -56], vuong: [306, -30], ten: 'Cận cảnh' }, ECU: { ngang: [280, -36], doc: [192, -38], vuong: [218, -40], ten: 'Đặc tả' } };
  const co = (k, kho) => A.CO[k][kho];
  /* BamMat: tâm mặt trong cảnh, lọc mềm */
  const mat = (Q, id) => { const n = Q.nv.find(z => z.id === id); if (!n || !n.D3 || !n.D3.q3 || !n.J) return null; const P = n.D3.diem3([0, 8, 30]), s = n.sT(), hu = n.D3.k * s, X = n.p.x + P[0] * s, Y = n.dat - (P[1] - P[2] * .11) * s, z = (Q.bam = Q.bam || {})[id] || (Q.bam[id] = { x: X, y: Y, t: Q.t }), dt = kep(Q.t - z.t, 0, .2), k = 1 - Math.exp(-dt * 3.2); z.x += (X - z.x) * k; z.y += (Y - z.y) * k; z.t = Q.t; const h = Math.sign(Math.sin(n.J.dauG.yaw)) || 1; z.h = z.h == null ? h : z.h + (h - z.h) * k; return { x: z.x, y: z.y, hu, h: z.h, n }; };
  /* q: cú cận đang quay; trả khung bám theo gương mặt */
  A.xepQuay = c => { /* CatCanh: cú cận sát đầu hay cuối cảnh thì cắt luôn ở chỗ đổi cảnh; hai cú gần nhau thì cắt thẳng sang nhau */ if (c.quayXep) return c.quayXep; const L = (c.quay || []).map(q => ({ ...q, goc: q })).sort((a, b) => a.t0 - b.t0), D = c.dai || 1e3; L.forEach((q, i) => { if (q.t0 < 1.1) q.t0 = -1; if (D - q.t1 < 1.3) q.t1 = D + 9; const s = L[i + 1]; if (s && s.t0 - q.t1 < 1.2) q.t1 = s.t0; }); return (c.quayXep = L); };
  /* HuongMat: lúc máy vào cận, gương mặt ngoảnh về phía máy thêm một chút, còn mắt vẫn nhìn bạn diễn */
  A.huongMat = (c, id, t) => { let e = 0; for (const q of A.xepQuay(c)) if (q.ai === id) e = Math.max(e, em((t - q.t0 + .9) / .8) * (1 - em((t - q.t1) / .8))); return e; };
  A.dang = (Q, t) => { for (const q of A.xepQuay(Q.c)) if (t >= q.t0 && t < q.t1) return q; Q.gan = 0; Q.khoc = 0; return null; };
  A.khung = (Q, q, t) => { const TL = (Q.W || 1280) / (Q.H || 720), doc = TL >= 1.3 ? 'ngang' : TL > .75 ? 'vuong' : 'doc', dau = Math.max(0, q.t0), cuoi = Math.min(q.t1, Q.c.dai || q.t1); if (Q.matCu !== q) { Q.matCu = q; if (Q.bam) delete Q.bam[q.ai]; } const f = mat(Q, q.ai); if (!f) return null;
      /* DayMay: đẩy suốt cú cận, chậm và đều, không quá 16 phần trăm mỗi giây; muốn vào đặc tả thì khởi đầu gần hơn chứ không đẩy nhanh hơn */
      const a = co(q.co, doc), b = co(q.den || q.co, doc), dai = Math.max(1.2, cuoi - dau - .3), u = q.den ? em((t - dau) / dai) : 0, w1 = b[0], w0 = Math.min(a[0], w1 * Math.exp(.16 * dai / 1.5)), v0 = a[0] === w1 ? 0 : Math.log(w0 / w1) / Math.log(a[0] / w1), y0 = tron(b[1], a[1], v0), w = q.den ? w0 * Math.pow(w1 / w0, u) : a[0] * (1 - .035 * em((t - dau) / dai)), y = q.den ? tron(y0, b[1], u) : a[1];
      const trong = .07 * w * f.h * (1 - u * .6), lia = (q.lia || 0) * .5 * ((t - dau) / dai - .5) * w, m = { x: f.x + (trong + lia) * f.hu, y: f.y - (y - 8) * f.hu, w: w * f.hu }; Q.gan = q.den === 'ECU' ? .5 + .5 * u : .5; Q.khoc = q.khoc ? 1 : 0;
      const h = m.w / TL; m.y = kep(m.y, h / 2 + 2, 978 - h / 2); m.x = kep(m.x, m.w / 2 + 4, 1396 - m.w / 2); return m; };
  /* AnhVien */
  A.sang = (Q, h) => { if (!h || !Q.khoc) return h; return { ...h, kv: Math.min(1.15, h.kv * (1 + .55 * (Q.gan || 0)) + .10 * (Q.gan || 0)) }; };
  /* GiotLe, pha rơi: giọt lệ rời viền hàm */
  A.veLe = (x, n) => { const st = n.co; if (!st || !n.D3 || !n.D3.q3) return; const ve = (u, s) => { if (!(u > 0 && u < 1)) return; const q = n.D3.q, y = n.D3.Kh.y, P = n.D3.diem3([s * 40, y(-92), 48]), sT = n.sT(), hu = n.D3.k * sT, X = n.p.x + P[0] * sT, Y = n.dat - (P[1] - P[2] * .11) * sT + u * u * 170 * hu, r = 2.3 * hu; x.save(); x.globalAlpha = Math.min(1, (1 - u) * 4); x.beginPath(); x.moveTo(X, Y - r * 2.4); x.quadraticCurveTo(X + r * 1.05, Y - r * .3, X + r * .9, Y + r * .3); x.arc(X, Y + r * .3, r * .9, 0, Math.PI); x.quadraticCurveTo(X - r * 1.05, Y - r * .3, X, Y - r * 2.4); x.fillStyle = 'rgba(238,240,240,.62)'; x.fill(); x.lineWidth = .35 * hu; x.strokeStyle = 'rgba(150,120,112,.55)'; x.stroke(); x.beginPath(); x.arc(X - r * .28, Y, r * .26, 0, 7); x.fillStyle = 'rgba(255,255,255,.95)'; x.fill(); x.restore(); }; const g1 = st.gan || 1; ve(st.roi, g1); ve(st.roi2, -g1); };
  /* DaoDien, VietCanhQuay: cảnh do máy tự dàn thì tự chọn cú máy theo nét mặt */
  A.viet = c => { if (c.quay || !c.nv) return c; const Q = []; for (const w of c.viec || []) { if (w.viec !== 'sac') continue; const t0 = w.t0, t1 = Math.min(w.t1, c.dai || 99), d = t1 - t0, noi = (c.luot || []).some(l => l.ai === w.ai && l.dau < t1 && l.cuoi > t0); if (!noi || d < 2.2 || !c.nv[w.ai]) continue; if (Q.length && t0 < Q[Q.length - 1].t1 + .4) continue; const a = { ai: w.ai, t0: t0 + .1, t1: t1 + .2 }; if (/^(khoc|nghen|buon)$/.test(w.k)) Q.push({ ...a, co: 'MCU', den: d > 4.4 && w.k !== 'buon' ? 'ECU' : 'CU', dai: 2.6, khoc: 1 }); else if (/^(cuoi|vui)$/.test(w.k)) Q.push({ ...a, co: 'MCU', lia: .08 }); else if (w.k === 'ngac' || w.k === 'so') Q.push({ ...a, co: 'CU', giat: 1 }); else if (/^(nghi|thiet|then)$/.test(w.k)) Q.push({ ...a, co: 'MCU', den: 'CU', dai: 4 }); } /* người còn đang cúi, quỳ hay bước đi thì chưa cắt cận: chờ đứng yên đã, còn lại ngắn quá thì bỏ cú cận */ const yen = Q.filter(q => { for (const w of c.viec || []) if (w.ai === q.ai && /^(cui_tim|quy|lay|cui_chao|di|ngoi|dung_day)/.test(w.viec) && q.t0 > w.t0 - .1 && q.t0 < w.t1 + .85) q.t0 = w.t1 + .85; return q.t1 - q.t0 >= 1.5; }); if (yen.length) c.quay = yen; return c; };
  /* bảng cảnh quay để người đọc duyệt */
  const VI = { khoc: 'thấy lệ đọng, lăn rồi rơi', giat: 'giật mình, máy giữ yên để thấy ánh mắt' };
  A.kichBan = c => (c.quay || []).map(q => ({ ai: q.ai, tu: +q.t0.toFixed(2), den: +q.t1.toFixed(2), co: A.CO[q.co].ten + (q.den && q.den !== q.co ? ' đẩy vào ' + A.CO[q.den].ten.toLowerCase() : ''), may: q.den ? 'cắt vào, đẩy chậm suốt cú máy' : q.giat ? 'cắt vào, giữ yên' : q.lia ? 'lia ngang chậm' : 'giữ yên', ly: q.vi || (q.khoc ? VI.khoc : q.giat ? VI.giat : 'nét mặt là chuyện chính') }));
  A.AGENT = [['DaoDien', 'Agent Đạo diễn hình ảnh'], ['VietCanhQuay', 'Agent Viết cảnh quay'], ['CoCanh', 'Agent Cỡ cảnh'], ['GocMay', 'Agent Góc máy'], ['DayMay', 'Agent Đẩy máy'], ['HamMay', 'Agent Hãm máy'], ['CatCanh', 'Agent Cắt cảnh'], ['BamMat', 'Agent Bám mặt'], ['AnhVien', 'Agent Ánh viền'], ['GiotLe', 'Agent Giọt lệ'], ['NhipTho', 'Agent Nhịp thở'], ['SoatCuMay', 'Agent Soát cú máy']];
})(typeof globalThis !== 'undefined' ? globalThis : window);
