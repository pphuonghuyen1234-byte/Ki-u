/* ty_le_co.js: nhóm Agent Đầu cổ. Giữ cho đầu, cằm, cổ, gáy và chân tóc của 12 nhân vật đúng một bảng tỷ lệ
   đo từ bản vẽ khối đầu nối cổ (chỉ lấy số đo, không dùng hình).
     DoMau        bảng số đo của bản mẫu
     DoCo         đo từng nhân vật theo đúng các mốc ấy
     NanTruCo     bề ngang và chiều dài trụ cổ: chỉnh từng bước tới khi vừa mẫu
     NanGocCam    dưới cằm đi ngang về sau rồi mới gấp xuống cổ
     NanGay       gáy thắt vào ngang chân mũi rồi đổ dần ra sau
     VeChanToc    chân tóc ôm sau tai, vuốt nhọn dọc lưng cổ
     VeChiTietCo  cơ ức đòn chũm, yết hầu, ngấn cổ, hõm cổ, bóng dưới hàm; không vẽ xương quai xanh
     SoatDauCo    đo lại, mốc nào còn lệch thì trả về đúng agent phụ trách */
(function (g) {
  const K = g.KIEU; if (!K || !K.dau3 || !K.vaiCo) return;
  const A = (K.tyLeCo = {}), R = 96, MAY = 16.3, kep = (v, a, b) => Math.min(b, Math.max(a, v)), so = v => String(Math.round(v * 100) / 100).replace('.', ',');
  /* [mã, tên, mẫu nữ, mẫu nam, biên cho phép, agent phụ trách, cách đo trên bản vẽ] */
  A.MOC = [
    ['coDau', 'Bề ngang cổ so với bề ngang đầu', .49, .56, .035, 'NanTruCo', 'nhìn thẳng, đo ngay dưới cằm'],
    ['coHam', 'Bề ngang cổ so với hàm ngang miệng', .68, .74, .11, 'NanTruCo', 'nhìn thẳng, ngang khe môi'],
    ['daiCo', 'Cằm xuống hõm cổ so với chiều cao đầu', .335, .345, .02, 'NanTruCo', 'chừng một phần ba đầu'],
    ['camCo', 'Mũi cằm về tới đường trước cổ so với bề sâu đầu', .24, .24, .05, 'NanGocCam', 'nhìn nghiêng, ngang đáy cằm'],
    ['gocCo', 'Đường trước cổ nghiêng, độ', 15, 15, 7, 'NanGocCam', 'nhìn nghiêng, dưới cằm trở xuống'],
    ['dayCo', 'Bề dày cổ nhìn nghiêng so với bề sâu đầu', .50, .50, .06, 'NanGocCam', 'nhìn nghiêng, ngang đáy cằm'],
    ['gayThat', 'Chỗ gáy thắt nhất cách trục dọc, theo bán kính sọ', .62, .62, .05, 'NanGay', 'nhìn nghiêng'],
    ['gayCao', 'Chỗ gáy thắt nhất dưới chân mày, theo bán kính sọ', .78, .78, .16, 'NanGay', 'giữa chân mũi và khe môi'],
    ['gayDoc', 'Lưng cổ đổ ra sau, độ', 24, 24, 9, 'NanGay', 'từ chỗ thắt xuống vai'],
    ['tocGay', 'Chân tóc gáy dưới chân mày, theo bán kính sọ', .84, .84, .10, 'VeChanToc', 'nhìn nghiêng, mép dưới mảng tóc'],
    ['tocTai', 'Chân tóc cách mép sau tai, theo bán kính sọ', .05, .05, .10, 'VeChanToc', 'ngang giữa tai'],
    ['tocDay', 'Độ dày tóc ở sau gáy, theo bán kính sọ', .05, .05, .04, 'VeChanToc', 'mỏng dần về mép'] ];
  A.AGENT = { NanTruCo: 'Agent Nắn trụ cổ', NanGocCam: 'Agent Nắn góc cằm', NanGay: 'Agent Nắn gáy', VeChanToc: 'Agent Vẽ chân tóc', VeChiTietCo: 'Agent Vẽ chi tiết cổ', SoatDauCo: 'Agent Soát đầu cổ' };
  const GO = { nu: 1.7, nam: 2.5 }, DOI = 180 / Math.PI, nam = id => !!K.dau3.NGUOI[id].nam;
  /* DoCo: v là bộ số đang thử { co: bán kính cổ theo đơn vị khối đầu, nang: đầu nâng lên bao nhiêu } */
  A.do = (id, v) => { const q = K.dau3.NGUOI[id], Kh = K.dau3.khoi(q), n = nam(id), S = K.vaiCo.SO[n ? 'nam' : 'nu'], C = K.vaiCo.CAM, k = q.to, y = Kh.y, W = Math.max(...[-10, 0, 10, 20, 30, 40, 50].map(z => Kh.W(z))), ngang = 2 * (v.co + GO[n ? 'nam' : 'nu']), z = Y => Kh.diem(0, Y)[2]; let truoc = -1e9, sau = 1e9, cam = -1e9; for (let Y = -10; Y <= 60; Y += 2) { truoc = Math.max(truoc, z(Y)); sau = Math.min(sau, Kh.Bz(Y)); } for (let Y = y(-102); Y <= y(-92); Y += 1) cam = Math.max(cam, z(Y));
    const sauDau = truoc - sau; let gz = -1e9, gy = 0; const mep = K.dau3.chan(q)(.5)[1] - Kh.cam, tran = q.mu ? 42 : mep; for (let d = 6; d <= tran; d++) { const s = C.sau(d); if (s > gz + .05) { gz = s; gy = d; } } const cao = A.CAO[n ? 'nam' : 'nu'], camCao = cao.dau + v.nang - (n ? 27 : 5), H = (115 - Kh.cam) * k, ch = K.dau3.chan(q), gay = ch(.5)[1], tai = 27 + 14 * (n ? 1 : .90);
    return { coDau: ngang / (2 * W), coHam: ngang / (2 * Kh.W(y(-70))), daiCo: (camCao - S.quai) / H, camCo: (cam - C.truoc(-5) + (q.coLui || 0)) / sauDau, gocCo: Math.atan((C.truoc(-14) - C.truoc(-54)) / 40) * DOI, dayCo: (C.truoc(-12) - (q.coLui || 0) - C.sau(-12)) / sauDau, gayThat: -gz / R, gayCao: (MAY - (Kh.cam + gy)) / R, gayDoc: Math.atan((C.sau(-8) - C.sau(-52)) / 44) * DOI, tocGay: (MAY - gay) / R, tocTai: K.dau3.sauTai ? (K.dau3.sauTai(q) - tai) / R : .05, tocDay: q.mu ? .05 : (1 + 4.2) / R }; };
  /* thân: chỗ đặt tâm đầu của khung nam và nữ, cùng số với nguoi3.js */
  A.CAO = { nu: { dau: 1934, co: 1898 }, nam: { dau: 1984, co: 1930 } };
  /* NanTruCo: thử, đo, chỉnh, đo lại. Trả về bộ số dùng để dựng và nhật ký từng vòng */
  const KHO = {};
  A.RIENG = { tu_hai: { coDau: .62, coHam: .68 }, thuc_sinh: { coDau: .57 }, tu_ba: { coDau: .52, coHam: .62 }, dam_tien: { coDau: .47 }, thuy_kieu: { coDau: .48 }, kim_trong: { coDau: .54 }, so_khanh: { coDau: .52 }, giac_duyen: { tocGay: 1.54, tocTai: -1.0 } }; /* người vạm vỡ, người đậm, người mảnh */
  A.chuan = (id, m) => (A.RIENG[id] && A.RIENG[id][m[0]]) || m[nam(id) ? 3 : 2];
  A.nan = id => { if (KHO[id]) return KHO[id]; const n = nam(id), q = K.dau3.NGUOI[id], moc = k => A.chuan(id, A.MOC.find(m => m[0] === k)), v = { co: n ? 40 : 34, nang: -25 }, nk = []; for (let i = 1; i <= 8; i++) { const d = A.do(id, v), a = d.coDau - moc('coDau'), b = d.daiCo - moc('daiCo'); nk.push({ vong: i, co: +v.co.toFixed(1), nang: +v.nang.toFixed(1), coDau: +d.coDau.toFixed(3), daiCo: +d.daiCo.toFixed(3) }); if (Math.abs(a) < .004 && Math.abs(b) < .003) break; const Kh = K.dau3.khoi(q), W = Math.max(...[-10, 0, 10, 20, 30, 40, 50].map(z => Kh.W(z))); v.co = kep(v.co - a * W * .85, 30, 58); v.nang = kep(v.nang - b * (115 - Kh.cam) * q.to * .85, -60, 30); }
    const c = A.CAO[n ? 'nam' : 'nu'], S = K.vaiCo.SO[n ? 'nam' : 'nu'], yA = c.co - 58, cam = c.dau + v.nang - (n ? 27 : 5); /* T0, T1: đổi chỗ đứng trên trụ cổ ra độ cao so với đáy cằm */ return (KHO[id] = { ...v, T0: -(cam - yA) / q.to, T1: (S.tren - yA) / q.to, nk }); };
  /* SoatDauCo */
  A.soat = id => { const d = A.do(id, A.nan(id)); return A.MOC.map(m => ({ k: m[0], ten: m[1], mau: A.chuan(id, m), do: d[m[0]], dat: Math.abs(d[m[0]] - A.chuan(id, m)) <= m[4] + 1e-9, ai: A.AGENT[m[5]], cach: m[6] })); };
  A.ke = id => { const z = A.nan(id), a = z.nk[0], b = z.nk[z.nk.length - 1]; return `cổ trên đầu ${so(a.coDau)} thành ${so(b.coDau)}, cổ dài ${so(a.daiCo)} thành ${so(b.daiCo)} đầu, ${z.nk.length} vòng`; };
})(typeof globalThis !== 'undefined' ? globalThis : window);
