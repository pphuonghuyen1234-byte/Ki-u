/* vai_co.js: nhóm Agent Vai cổ. Da cổ, gáy và bả vai là một lớp da liền từ dưới hàm xuống ngực,
   áo lót và áo trong là lớp vải riêng nằm ngoài lớp da, áo khoác là lớp ngoài cùng.
     KhungNguoi    số đo theo người tám đầu: khuỷu ngang eo, cổ tay ngang háng, đầu ngón tay tới giữa đùi
     CoThon        trụ cổ thon, nở dần ra vai bằng đường cong, không có góc gãy
     Gay           sau gáy chảy xuống lưng, chân tóc phủ mềm
     BaVai         cơ thang thoải từ cổ ra mỏm vai, đầu vai tròn
     CauVai        cầu vai cao gần ngang, đầu cánh tay nằm sát bả vai nên tay không xệ
     DaMem         da cổ và ngực trên trơn mềm, chỉ có bóng cằm và khối tròn, không vẽ xương quai xanh
   Tệp này nạp trước nguoi3.js. */
(function (g) {
  const K = g.KIEU; if (!K) return;
  const PI = Math.PI, TAU = PI * 2, sin = Math.sin, cos = Math.cos, kep = (v, a, b) => v < a ? a : v > b ? b : v, tron = (a, b, t) => a + (b - a) * t, em = t => { t = kep(t, 0, 1); return t * t * (3 - 2 * t); };
  const A = (K.vaiCo = {});
  /* KhungNguoi: chiều dài xương tay và bàn tay, mặt cắt vai cổ [cao, nửa rộng, nửa dày, lệch] từ cổ, qua cầu vai, ngực, tới eo và hông; ngực, eo lấy theo bản vẽ người mẫu cộng bề dày vải */
  A.SO = {
    nu: { dau: 274, vaiR: 194, tay: [362, 320], ban: [94, 90, 66, 9.4], rTay: [40, 34, 23], than: [[1914, 54, 54, 0], [1890, 58, 58, 0], [1862, 74, 68, 0], [1842, 114, 82, 0], [1825, 157, 95, 0], [1752, 163, 108, 6], [1670, 158, 118, 14], [1600, 145, 110, 10], [1535, 131, 98, 4], [1472, 122, 92, 0], [1425, 132, 100, 0]], yCo: 1918, khoac: 1874, vaiLen: 22, vaiGan: 8, tren: 1994, day: 1684, quai: 1826, tai: 1934 },
    nam: { dau: 301, vaiR: 246, tay: [410, 338], ban: [108, 102, 80, 11.8], rTay: [48, 40, 28], than: [[1952, 64, 63, 0], [1926, 70, 69, 0], [1896, 88, 78, 0], [1872, 142, 94, 0], [1850, 194, 110, 0], [1756, 196, 126, 4], [1660, 196, 132, 8], [1570, 184, 126, 6], [1480, 170, 118, 2], [1392, 160, 110, 0], [1340, 168, 116, 0]], yCo: 1957, khoac: 0, vaiLen: 24, vaiGan: 10, tren: 2076, day: 1664, quai: 1856, tai: 1990 }
  };
  A.sua = (B, nam) => { const S = A.SO[nam ? 'nam' : 'nu']; if (K.khungDiem) { /* chiều dài xương lấy từ các điểm chính trên bản vẽ */ const d = K.khungDiem.tinh(nam, S.dau), t = d.banTay / (S.ban[0] * 1.02 + S.ban[1] + S.ban[3] * .5); S.tay = [d.canhTay, d.cangTay]; S.ban = S.ban.map((v, i) => Math.round(v * (i < 2 ? t : Math.sqrt(t)) * 10) / 10); } B.vaiR = S.vaiR; B.tay = S.tay; B.ban = S.ban; B.rTay = S.rTay; S.than.forEach((v, i) => { B.than[i] = v; }); };

  /* Lớp da trải phẳng: ngang là góc quanh cổ, dọc là độ cao. Vẽ nét cọ mềm, không có đường cứng. */
  A.veDa = (M, nam, ngau, vaiMoi, loang) => vaiMoi(1280, 960, (x, w, h) => {
    const S = A.SO[nam ? 'nam' : 'nu'], R = ngau(nam ? 41 : 43), X = th => (.5 + th / TAU) * w, Y = y => (S.tren - y) / (S.tren - S.day) * h, d = M.da, k = nam ? .62 : .80, toi = nam ? '150,98,72' : '206,132,116', sang = nam ? '255,238,216' : '255,249,243';
    loang(x, w, h, d, R, .55);
    /* mỗi vệt là nhiều lượt cọ rộng dần nên mép tan vào da */
    const vet = (P, rong, mau, dam, lech = 0) => { x.lineCap = 'round'; x.lineJoin = 'round'; for (let q = 9; q >= 1; q--) { x.strokeStyle = `rgba(${mau},${dam / 9})`; x.lineWidth = rong * q / 9; x.beginPath(); P.forEach(([th, y], i) => { const a = X(th), b = Y(y) + lech; i ? x.lineTo(a, b) : x.moveTo(a, b); }); x.stroke(); } };
    const cong = (P, n = 26) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], e = P[Math.min(P.length - 1, i + 2)]; for (let q = 0; q < n; q++) { const t = q / n, t2 = t * t, t3 = t2 * t; o.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - e[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + e[j]) * t3))); } } o.push(P[P.length - 1]); return o; };
    const q = S.quai;
    /* bóng cằm đổ xuống cổ, bóng sau gáy */
    const bc = x.createLinearGradient(0, 0, 0, Y(S.tai - 34)); bc.addColorStop(0, `rgba(${toi},${.60 * k})`); bc.addColorStop(.5, `rgba(${toi},${.38 * k})`); bc.addColorStop(1, `rgba(${toi},0)`); x.fillStyle = bc; x.fillRect(0, 0, w, Y(S.tai - 34));
    for (const z of [-1, 1]) {
      const b = f => cong(f.map(([t, y]) => [t * z, y]));
      /* BaVai: chỗ cơ thang gặp cổ lõm nhẹ, sườn vai sáng */
      vet(b([[1.50, q + 34], [1.42, q + 22], [1.28, q + 10]]), 58, toi, .16 * k);
      vet(b([[1.80, q + 36], [1.72, q + 22], [1.62, q + 6]]), 54, sang, .26);
      /* da ngực trên phớt hồng */
      vet(b([[.18, q - 46], [.42, q - 40]]), 120, nam ? '222,160,126' : '244,186,176', .12);
    }
    /* mọi nét dưới đây đặt theo chỗ đứng so với cằm: d là cao hơn (dương) hay thấp hơn (âm) điểm thấp nhất của cằm */
    const [T0, T1] = M.co3 ? [M.co3.T0, M.co3.T1] : nam ? [-64, 156] : [-53, 128], n0 = nam ? 1872 : 1840, yd = d => n0 + (d - T0) / T1 * (S.tren - n0), am = nam ? '156,96,74' : '196,122,108';
    /* BongHam: bóng hàm đổ xuống cổ, mép dưới là đường cong song song với viền hàm, sát hàm đậm rồi tan dần */
    for (let q = 14; q >= 1; q--) { const e = q / 14; x.fillStyle = `rgba(${am},${(nam ? .034 : .030)})`; x.beginPath(); for (let i = 0; i <= 60; i++) { const th = -2.1 + 4.2 * i / 60, u = Math.abs(th) / 2.1, dd = tron(-6 - 30 * e, 44 - 18 * e, Math.pow(u, 1.25)) - (th > 0 ? 5 * e * (1 - u) : 0); i ? x.lineTo(X(th), Y(yd(dd))) : x.moveTo(X(th), Y(yd(dd))); } x.lineTo(X(2.1), Y(yd(90))); x.lineTo(X(-2.1), Y(yd(90))); x.closePath(); x.fill(); }
    /* cham: nét cọ ướt, là một dải chấm tròn tan mép nên không bao giờ hiện thành đường kẻ. rộng tính theo đơn vị cao thấp */
    const cham = (P, r, mau, dam) => { const Q = cong(P.map(([t, d]) => [t, yd(d)]), 30), rx = r / T1 * (S.tren - n0) / (S.tren - S.day) * h, n = Q.length; let ds = 0; for (let i = 1; i < n; i++) { const a = Q[i - 1], b = Q[i], x0 = X(a[0]), y0 = Y(a[1]), x1 = X(b[0]), y1 = Y(b[1]), l = Math.hypot(x1 - x0, y1 - y0); ds += l; while (ds > rx * .22) { ds -= rx * .22; const u = i / n, k = em(u / .22) * (1 - em((u - .70) / .30)), px = x1, py = y1, g1 = x.createRadialGradient(px, py, 0, px, py, rx); g1.addColorStop(0, `rgba(${mau},${dam * k * .20})`); g1.addColorStop(.5, `rgba(${mau},${dam * k * .10})`); g1.addColorStop(1, `rgba(${mau},0)`); x.fillStyle = g1; x.fillRect(px - rx, py - rx, rx * 2, rx * 2); } } };
    for (const z of [-1, 1]) { const b = f => f.map(([t, d]) => [t * z, d]);
      /* CoUcDonChum: bụng cơ sáng, hai bên là vệt tối rất mềm, tan trước khi tới cổ áo */
      cham(b([[1.62, 28], [1.26, 5], [.88, -19], [.52, -42], [.32, -58]]), 13, sang, nam ? .34 : .16);
      cham(b([[1.36, 20], [1.00, -2], [.64, -25], [.34, -47], [.18, -60]]), 11, am, nam ? .32 : .18);
      cham(b([[1.94, 14], [1.62, -11], [1.26, -34], [.94, -54]]), 13, am, nam ? .28 : .16); }
    if (nam) { /* YetHau: đỉnh sáng, bóng mềm ở dưới */ cham([[-.10, -21], [0, -23], [.10, -21]], 9, sang, .42); cham([[-.24, -30], [-.08, -35], [.08, -35], [.24, -30]], 8, am, .40); }
    else { /* NganCo: hai ngấn cổ rất nhạt, chỉ thấy ở phía trước */ for (const [d, a] of [[-27, .16], [-42, .10]]) cham([[-.80, d + 6], [-.35, d + .5], [0, d - 1], [.35, d + .5], [.80, d + 6]], 4.4, am, a); }
    /* nếp cổ của người có tuổi: sợi dọc mảnh dưới cằm, ngấn ngang rõ hơn */
    if (M.nhanCo && M.nhanCo.co) for (const z of [-1, 1]) for (const [t, d0, d1, a] of [[.12, -10, -38, .34], [.44, -6, -46, .30], [.86, 6, -36, .20]]) cham([[t * z, d0], [t * z * 1.06, (d0 + d1) / 2], [t * z * .92, d1]], 2.4, nam ? am : '146,98,78', a * M.nhanCo.co);
    if (M.nhanCo && M.nhanCo.nganCo) for (const [d, a] of [[-24, .62], [-40, .50]]) cham([[-.95, d + 7], [-.4, d + .5], [0, d - 1], [.4, d + .5], [.95, d + 7]], 3.0, '150,92,80', a);
    /* HomCo: chỗ trũng nông ở giữa chân cổ */
    cham([[-.12, -61], [0, -64], [.12, -61]], 11, am, nam ? .5 : .4);
    /* TocGay: chân tóc sau gáy ôm theo lưng cổ, dày sát đáy sọ rồi vuốt nhọn xuống, ngắn dần về phía sau tai */
    if (M.tocGay) { const m = M.tocGay.map(v => v | 0), G = 1.16, tren = g => tron(48, 58, g / G), lon = [0, 1, 2, 3].map(() => R() * TAU), /* mép dưới lượn tròn, hai bên gợn nhẹ như chân tóc thật, không nhọn thành mũi tên */ dai = (g, z) => (nam ? 27 : 23) * Math.sqrt(Math.max(0, 1 - Math.pow(g / G, 1.7))) + 3 + 1.8 * sin(g * 9 + lon[z > 0 ? 0 : 1]) + 1.1 * sin(g * 17 + lon[z > 0 ? 2 : 3]); x.lineCap = 'round';
      for (const z of [-1, 1]) for (let q = 0; q < 16; q++) { const e = Math.pow(1 - q / 16, 1.7); x.fillStyle = `rgba(${m},.12)`; x.beginPath(); for (let i = 0; i <= 40; i++) { const g = G * i / 40, y = Y(yd(tren(g) - dai(g, z) * .92 * e)); i ? x.lineTo(X(z * (PI - g)), y) : x.moveTo(X(z * PI), y); } x.lineTo(X(z * (PI - G)), Y(yd(76))); x.lineTo(X(z * PI), Y(yd(76))); x.closePath(); x.fill(); }
      for (let i = 0; i < 5200; i++) { const z = R() < .5 ? -1 : 1, g = R() * G, th = z * (PI - g), u = R(), l = dai(g, z) * (.55 + .62 * u * u), d0 = tren(g) - R() * 8, vao = z * (.02 + .10 * g) * (.4 + R()), a0 = [X(th), Y(yd(d0))], b0 = [X(kep(th + vao, -PI, PI)), Y(yd(d0 - l))]; x.strokeStyle = `rgba(${m},${.16 + R() * .42})`; x.lineWidth = .7 + R() * 1.3; x.beginPath(); x.moveTo(...a0); x.quadraticCurveTo(a0[0], (a0[1] + b0[1]) / 2, ...b0); x.stroke(); } }
    /* giữa cổ sáng nhẹ cho trụ cổ tròn, không vẽ xương */
    vet([[0, S.tai + 4], [0, q + 34], [0, q - 10]], 150, sang, .22);
  });

  /* NepNguc: nếp vải mềm ở ngực và vai. Mỗi nếp là một gờ thấp chạy theo đường cong, tỏa từ nách vào ngực, từ đầu vai xuống,
     và dọc theo mép cổ; tay giơ lên thì nếp ở nách sâu thêm. Trả về độ nhô của mặt vải tại một điểm [ngang, cao], tính từ trục giữa. */
  const NEP = { nu: [[142, 1712, 66, 1768, -10, 13, 5.2], [146, 1694, 74, 1706, -14, 15, 6.0], [144, 1674, 84, 1640, -10, 16, 5.0], [138, 1650, 100, 1572, -6, 15, 3.8], [150, 1808, 128, 1738, 7, 15, 3.6], [112, 1836, 86, 1752, 8, 14, 3.4], [84, 1852, 72, 1790, 5, 12, 2.6]],
    nam: [[172, 1700, 84, 1764, -12, 16, 6.2], [178, 1680, 92, 1692, -16, 18, 7.0], [174, 1656, 104, 1612, -12, 19, 6.0], [166, 1626, 124, 1528, -8, 18, 4.6], [186, 1826, 158, 1742, 8, 18, 4.2], [140, 1862, 108, 1764, 9, 17, 4.0]] };
  A.nep = (nam, X, Y, gio) => { const d = X < 0 ? 1 : 0, x = Math.abs(X), L = NEP[nam ? 'nam' : 'nu']; let o = 0; for (let i = 0; i < L.length; i++) { const [x0, y0, x1, y1, cg, w, a] = L[i], dx = x1 - x0, dy = y1 - y0, dd = dx * dx + dy * dy; let t = ((x - x0) * dx + (Y - y0) * dy) / dd; if (t < -.12 || t > 1.15) continue; const dl = Math.sqrt(dd), h = ((x - x0) * -dy + (Y - y0) * dx) / dl - cg * 4 * t * (1 - t), r = h / w; if (r > 2.6 || r < -2.6) continue; const dau = em((t + .12) / .22) * (1 - em((t - .45) / .70)), nach = i < 4 ? .72 + .75 * gio[d] : 1; o += a * nach * dau * (Math.exp(-r * r) - .55 * Math.exp(-(r - 1.25) * (r - 1.25) * 1.3)); } return o; };

  /* vẽ nếp bằng nét cọ lên tấm vải: bụng nếp tối, sống nếp sáng, hai đầu tan dần. cho([ngang, cao]) đổi ra tọa độ trên vải, k là số điểm ảnh cho một đơn vị */
  A.veNep = (x, nam, cho, k, mau, dam = 1) => { const ct = (z, a) => `rgba(${mau.map(v => v * z | 0)},${a})`, M = 22; x.save(); x.lineCap = 'butt'; x.lineJoin = 'round'; for (const d of [-1, 1]) for (const [x0, y0, x1, y1, cg, w, a] of NEP[nam ? 'nam' : 'nu']) { const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l, dg = (t, lech) => { const o = cg * 4 * t * (1 - t) + lech; return cho([d * (x0 + dx * t + nx * o), y0 + dy * t + ny * o]); }; for (const [lech, m, al, W] of [[w * .55, ct(.60, 1), .17, 1.5], [-w * .35, ct(1.22, 1), .16, 1.1]]) for (let q = 1; q <= 5; q++) for (let i = 0; i < M; i++) { const t = -.05 + i / M * 1.15, da = em((t + .05) / .16) * (1 - em((t - .35) / .80)); if (da < .02) continue; x.globalAlpha = al * da * dam * a / 5 / 5 * 1.5; x.strokeStyle = m; x.lineWidth = w * W * k * q / 5 * (.55 + .75 * t); x.beginPath(); x.moveTo(...dg(t, lech)); x.lineTo(...dg(t + 1.15 / M * 1.04, lech)); x.stroke(); } } x.restore(); };

  /* DuoiCam: khối thịt dưới cằm. Nhìn nghiêng, mặt dưới cằm đi ngang về tới giữa xương hàm rồi mới gấp xuống cổ, lấp đầy khoảng giữa viền hàm và cổ.
     Số đo lấy theo bản vẽ mẫu, gốc là điểm thấp nhất của cằm: [cao thấp, ra trước] và [cao thấp, ra sau], đơn vị của khối đầu. */
  const noi = P => v => { if (v >= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (v >= P[i][0]) { const a = P[i - 1], b = P[i], t = (v - b[0]) / (a[0] - b[0]); return tron(b[1], a[1], t); } return P[P.length - 1][1]; };
  A.CAM = { truoc: noi([[34, 0], [20, 9], [12, 19], [6, 29], [3, 34.5], [0, 37], [-2, 36.6], [-4.5, 35], [-8, 33], [-13, 31.2], [-20, 29], [-30, 26], [-42, 22.6], [-56, 18.6], [-70, 13]]), sau: noi([[76, -40], [62, -51], [50, -57.5], [41, -59.5], [32, -60], [18, -62], [4, -65.5], [-10, -70], [-24, -75.5], [-40, -82], [-56, -88], [-70, -93]]) };
  /* ChiTietCo: những khối nhỏ làm cổ ra cổ thật. dC là cao thấp so với điểm thấp nhất của cằm, th là góc quanh cổ.
     Cơ ức đòn chũm chạy chéo từ sau tai xuống hõm cổ thành một gờ thấp; nam có yết hầu; hõm cổ chỉ là chỗ trũng nông, không vẽ xương quai xanh. */
  A.chiTietCo = (nam, dC, th) => { const a = Math.abs(th), u = kep((34 - dC) / 100, 0, 1), v = em((34 - dC) / 16) * (1 - em((-60 - dC) / 14)), t0 = tron(1.72, .26, Math.pow(u, .86)), r = (a - t0) / tron(.30, .17, u), co = (nam ? 2.5 : 1.7) * Math.exp(-r * r) * v, h = (a - t0 + .42) / .30, lom = -(nam ? 1.5 : 1.0) * Math.exp(-h * h) * v * em((-6 - dC) / 14), yh = nam ? 4.4 * Math.exp(-Math.pow((dC + 25) / 8.5, 2)) * Math.exp(-Math.pow(th / .30, 2)) + 1.5 * Math.exp(-Math.pow((dC + 38) / 8, 2)) * Math.exp(-Math.pow(th / .26, 2)) : .7 * Math.exp(-Math.pow((dC + 27) / 12, 2)) * Math.exp(-Math.pow(th / .30, 2)), ho = -(nam ? 3.2 : 2.6) * Math.exp(-Math.pow((dC + 66) / 9, 2)) * Math.exp(-Math.pow(th / .22, 2)); return co + lom + yh + ho; };
  /* CoThon, Gay, BaVai: lưới da. Trụ cổ và phần vai được nối bằng độ rộng nào lớn hơn thì theo, chuyển tiếp mềm. */
  A.dat = function (n, L, M, A0, coDinh, cr) {
    const nam = n.nam, D3 = n.D3 && n.D3.q3 ? n.D3 : null, yCam = D3 ? D3.Kh.y(-104) : 0, D3k = D3 ? D3.k : 1, co3 = (n.TL && n.TL.co3) || (nam ? { T0: -64, T1: 156 } : { T0: -53, T1: 128 }), S = A.SO[nam ? 'nam' : 'nu'], yA = n.B.cao.co - 58, F = n.J.vai, R = M.R, C = M.C;
    for (let r = 0; r <= R; r++) {
      const y = tron(S.tren, S.day, r / R), t = (y - yA) / (S.tren - yA), tk = kep(t, 0, 1), w = cr * (1 + .26 * Math.pow(1 - tk, 2.2) + .05 * tk * tk);
      const c0 = [0, 1, 2].map(i => tron(A0.c[i], coDinh[i], tk) + (t < 0 ? n.nut[4].u[i] * t * (S.tren - yA) : 0)), yT = Math.min(y, S.than[0][0]), [a, b, d] = n.banThan(yT), T0 = n.tai(yT), /* chỗ đứng trên cổ tính theo phần đường từ chân cổ lên sọ, nên quỳ, cúi, nhón vẫn liền */ dC = co3.T0 + co3.T1 * kep(t, -.2, 1), yL = yCam + dC, BD = D3 ? em((dC + 56) / 34) : 0, zT = A.CAM.truoc(dC) - (D3 && D3.q.coLui || 0) * em((5 - dC) / 9), zS = A.CAM.sau(dC);
      for (let c = 0; c <= C; c++) {
        const th = (c / C - .5) * TAU, s = sin(th), k = cos(th), /* TruCo: nhìn nghiêng, cổ dày hơn nửa đầu, ngả về trước khi lên cao, sau gáy đầy */ vot = 1 - .55 * em((tk - .70) / .30), zq = em(tk / .34), zb = w * (tron(-.24, -.42, zq) + tron(1.10, 1.32, zq) * k), ct = D3 ? A.chiTietCo(nam, dC, th) : 0; let P1 = [0, 1, 2].map(i => c0[i] + F.l[i] * s * (w + ct * D3k) * vot + F.f[i] * (zb + k * ct * D3k) * vot); /* phần trên của cổ và khối dưới cằm quay, ngước, cúi cùng đầu */ if (BD > .001) { const Q = D3.diem3([s * (w / D3.k + ct) * vot, yL, (zT + zS) / 2 + k * ((zT - zS) / 2 + ct)]); P1 = P1.map((v, i) => tron(v, Q[i], BD)); }
        const V = n.vongThan(yT, a, b, th, -5), dt = d * Math.max(0, k), P2 = [0, 1, 2].map(i => V[i] + T0.f[i] * dt), ra = Math.hypot(P2[0] - T0.c[0], P2[1] - T0.c[1], P2[2] - T0.c[2]), W = y > S.than[0][0] ? 0 : em((ra - w + 6) / 40) * em((S.than[0][0] - y) / 26);
        L.dat(M, r, c, tron(P1[0], P2[0], W), tron(P1[1], P2[1], W), tron(P1[2], P2[2], W));
      }
    }
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
