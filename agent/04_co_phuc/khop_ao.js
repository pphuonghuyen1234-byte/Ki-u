/* khop_ao.js: nhóm Agent Khớp nhỏ. Tay và tay áo là một khối liền từ vai tới cổ tay, không còn là mảnh vải ghép vào người.
   Mỗi agent giữ đúng một chỗ, chạy nối tiếp nhau ở từng khung hình:
     KhopVai     vòng nách khít thân áo, xoay dần theo cánh tay
     KhopKhuyu   đường tim tay lượn cong qua khuỷu, ngoài khuỷu tròn, trong khuỷu dồn nếp
     KhopCoTay   miệng ống trùm qua cổ tay, cánh tay nằm trọn trong áo, chỉ bàn tay chui ra
     CanhTay, CangTay, NoiBanTay   da thịt là một khối liền từ cẳng tay qua cổ tay thon tới gốc ngón; ống áo ôm theo nên đọc được khuỷu và cẳng tay
     DoRu        túi tay áo nặng dần về miệng, rủ theo trọng lực, trễ nhịp và lắc nhẹ khi tay đổi hướng
     NepVai      nếp vải chạy từ khuỷu tỏa xuống mép, nếp ở trong khuỷu, mép tay áo lượn sóng
     ApThan      ống tay nằm sát ngoài thân áo và váy, không chìm vào người
     PhuTay      ống tay đang ở trước phủ lên cánh tay kia
     TachOng     hai ống tay chồng nhau thì nằm trước sau rõ ràng, không xiên qua nhau
   Hình tay áo tính thẳng từ khung xương nên luôn trơn, chỉ phần rủ là có quán tính. */
(function (g) {
  const K = g.KIEU, V = K.dien; if (!V || !V.Vai || !V.Vai.prototype.vaiRoi) return;
  const PI = Math.PI, TAU = PI * 2, sin = Math.sin, cos = Math.cos, kep = (v, a, b) => v < a ? a : v > b ? b : v, tron = (a, b, t) => a + (b - a) * t, em = t => { t = kep(t, 0, 1); return t * t * (3 - 2 * t); };
  const cg = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], hi = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], nh = (a, k) => [a[0] * k, a[1] * k, a[2] * k], vh = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], tich = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dl = a => Math.hypot(a[0], a[1], a[2]), cv = a => { const d = dl(a) || 1; return [a[0] / d, a[1] / d, a[2] / d]; }, tb = (a, b, t = .5) => [tron(a[0], b[0], t), tron(a[1], b[1], t), tron(a[2], b[2], t)], vuong = (v, t) => cg(v, t, -vh(v, t));
  const A = (K.khopAo = {}), P = V.Vai.prototype;
  /* Số đo tay áo: bề sâu ở nách, khuỷu, miệng; bề dày; lo âm là miệng ống trùm qua cổ tay chừng ấy */
  A.SO = { nu: { vai: [-3, -15], goc: [-62, 0], tron: 20, tren: [20, 49, 47, 42], ra: 42, sau: [44, 54, 58, 206], day: [22, 47, 42, 15], lo: 20, nep: 22, khuyu: 54 }, nam: { vai: [1, -30], goc: [-82, 2], tron: 24, tren: [26, 58, 57, 51], ra: 51, sau: [56, 66, 72, 236], day: [28, 57, 50, 18], lo: 19, nep: 26, khuyu: 64 } };

  /* KhopKhuyu và KhopVai: đường tim tay đi từ cầu vai, vòng qua đầu vai, xuống khuỷu rồi ra cổ tay; hai góc đều được lượn tròn */
  A.duongTay = (D, G, q) => { let q0 = q; for (let i = 0; i < D.length - 1; i++) { const u = hi(D[i + 1], D[i]), l = dl(u), u1 = nh(u, 1 / l), cuoi = i === D.length - 2, g2 = cuoi ? 0 : G[i], g1 = i ? G[i - 1] : 0; if (q0 < g1 && i) break; if (q0 <= l - g2 || cuoi) return [cg(D[i], u1, q0), u1]; if (q0 < l + g2) { const w = hi(D[i + 2], D[i + 1]), w1 = cv(w), t = (q0 - l + g2) / (2 * g2), a = cg(D[i + 1], u1, -g2), b = cg(D[i + 1], w1, g2), x = tb(a, D[i + 1], t), y = tb(D[i + 1], b, t); return [tb(x, y, t), cv(hi(y, x))]; } q0 -= l; } const n = D.length; return [D[n - 1], cv(hi(D[n - 1], D[n - 2]))]; };

  P.mayTay = function (t, k, dt, nong) {
    const B = this.B, J = this.J, nam = this.nam, D = A.soCua ? A.soCua(this) : A.SO[nam ? 'nam' : 'nu'], JT = this.JT, I = this.IT, F = J.vai, ngoai = nh(F.l, k ? -1 : 1), o = 1 - k, E = J.khuyu[k], W = J.cotay[k];
    /* KhopVai: gốc ống nằm chìm trong cầu vai, đầu vai tròn */
    const S = cg(cg(J.vaiK[k], ngoai, D.vai[0]), F.u, D.vai[1]), G0 = cg(cg(cg(S, ngoai, D.goc[0]), F.u, D.goc[1]), F.f, -30), u1 = cv(hi(E, S)), f1 = cv(hi(W, E)), L0 = dl(hi(S, G0)), L1 = dl(hi(E, S)), L2 = dl(hi(W, E)), LK = L0 + L1;
    const N = this.khopN || (this.khopN = [{}, {}]), z = N[k], moi = nong || !z.h || !dt;
    /* hướng đáy ống tay ở cẳng tay: theo trọng lực, theo mặt phẳng gập khuỷu, có nhớ để không lật đột ngột */
    const g0 = [0, -1, 0], du = cg(nh(ngoai, .22), F.f, -.10); let bF = cg(cg(vuong(g0, f1), vuong(u1, f1), .8), vuong(du, f1), 1); const lc = [vh(bF, F.l), vh(bF, F.u), vh(bF, F.f)]; if (moi || !z.b) z.b = lc; else { const w = Math.min(1, dt * 9); z.b = tb(z.b, lc, w); } bF = cv(vuong(cg(cg(nh(F.l, z.b[0]), F.u, z.b[1]), F.f, z.b[2]), f1)); const bU = cv(cg(cg(vuong(nh(f1, -1), u1), vuong(ngoai, u1), .35), vuong(F.f, u1), -.12));
    /* KhopCoTay: miệng ống trùm qua cổ tay; tay giơ cao thì vải chỉ tuột xuống một chút */
    const tuot = em((f1[1] - .10) / .75), dai = LK + L2 - D.lo - tuot * L2 * .07, ho = kep(Math.acos(kep(vh(u1, f1), -1, 1)) / 1.6, 0, 1), p = t.p, q0 = t.q; if (!moi) q0.set(p);
    const tam = [], huong = [], len = [], H = z.h || (z.h = []), Hv = z.v || (z.v = []), sauQ = [], dayQ = [], rtQ = [], gio = this.gioVec(), nhip = this.t, Dg = [G0, S, E, W], Gg = [Math.min(D.tron, L0 * .9), Math.min(D.khuyu, L1 * .6, L2 * .7)]; z.D = Dg; z.G = Gg; z.LK = LK;
    /* DoRu: càng về miệng ống càng rủ thẳng xuống đất chứ không đứng vuông góc với cẳng tay.
       Từ khuỷu ngược lên vai, hướng đáy ống được chuyển song song dọc đường tim nên bắp tay không bị xoắn, cầu vai không bị thắt. */
    const DT = [], XU = []; for (let j = JT; j >= 0; j--) { const q = dai * j / JT, D1 = (DT[j] = A.duongTay(Dg, Gg, q)), T = D1[1]; if (q < LK - 100 && XU[j + 1]) { XU[j] = cv(vuong(XU[j + 1], T)); continue; } const qua = em((q - LK + 100) / 200), y = kep((q - LK) / (dai - LK), 0, 1), b = cv(vuong(tb(bU, bF, qua), T)), wR = .70 * em((q - LK + 130) / 190) + .10 * em(y * 1.2), V0 = cv(cg(nh(b, 1 - wR), g0, wR)); XU[j] = cv(cg(V0, T, -vh(V0, T) * .35)); }
    for (let j = 0; j <= JT; j++) {
      const s = j / JT, q = dai * s, x = kep((q - L0) / L1, 0, 1), y = kep((q - LK) / (dai - LK), 0, 1), v0 = em(q / (L0 * .68)), [a, T] = DT[j], xuong = XU[j];
      const sau = y > 0 ? tron(D.sau[2], D.sau[3], Math.pow(y, .84)) * (1 - .03 * em((y - .82) / .18)) * (1 - .34 * tuot) : q < L0 ? tron(D.sau[0], D.sau[1], v0) : tron(D.sau[1], D.sau[2], em(x));
      sauQ[j] = sau; dayQ[j] = y > 0 ? tron(D.day[2], D.day[3], em(y)) : q < L0 ? tron(D.day[0], D.day[1], v0) : tron(D.day[1], D.day[2], em(x)); rtQ[j] = y > 0 ? tron(D.tren[2], D.tren[3], em(y * 3)) : q < L0 ? tron(D.tren[0], D.tren[1], v0) : tron(D.tren[1], D.tren[2], em(x)); tam[j] = a; huong[j] = T; len[j] = xuong;
      /* quán tính của đáy ống */
      const dich = cg(a, xuong, sau); if (D.lui) { /* miệng tay rộng buông về phía khuỷu, đáy tay áo rủ thẳng dưới cùi chỏ như tranh */ const lz = D.lui * sau * em(y * 1.1) * (1 - tuot); dich[0] -= f1[0] * lz; dich[2] -= f1[2] * lz; } if (moi || !H[j]) { H[j] = dich; Hv[j] = [0, 0, 0]; } else { const s1 = em((q - L0) / (dai - L0) * 1.05), w = tron(26, D.w || 7.2, s1), zt = tron(1, D.giam || .44, s1), gk = .10 * s1; for (let m = 0; m < 3; m++) { Hv[j][m] += ((dich[m] - H[j][m]) * w * w - 2 * zt * w * Hv[j][m] + gio[m] * gk) * dt; H[j][m] += Hv[j][m] * dt; } const e = hi(H[j], dich), le = dl(e), lon = sau * .30 * s1 + .01; if (le > lon) H[j] = cg(dich, e, lon / le); }
    }
    /* ApThan: mặt giữa của ống tay (chưa có bề dày) được đẩy ra ngoài thân và váy trước, nhờ vậy bề dày và nếp vải còn nguyên */
    const M = I / 2 + 1, L = this.khopM || (this.khopM = { n: (JT + 1) * M, p: new Float32Array((JT + 1) * M * 3), w: new Float32Array((JT + 1) * M).fill(1) }), m0 = L.p, SD = Array.from({ length: M }, (_, i) => (1 - cos(i / I * TAU)) / 2);
    for (let j = 0; j <= JT; j++) { const rt = rtQ[j], lech = hi(H[j], cg(tam[j], len[j], sauQ[j])); for (let i = 0; i < M; i++) { const P0 = cg(cg(tam[j], len[j], -rt + (sauQ[j] + rt) * SD[i]), lech, SD[i] * SD[i]), n = (j * M + i) * 3; m0[n] = P0[0]; m0[n + 1] = P0[1]; m0[n + 2] = P0[2]; } }
    const F0 = this.nut[0], lun = J.lun, tu = Math.ceil((L0 - 10) / dai * JT) * M, dayVay = them => { const h = J.hong, l = F0.l, f = F0.f; for (let n = tu; n < L.n; n++) { const m = n * 3, y = m0[m + 1]; if (y > B.cao.eo + lun + 20) continue; const u = kep((B.cao.eo + lun - y) / B.cao.eo, 0, 1), ra = tron(B.than[9][1] + 14, B.gauVay * .93, Math.pow(u, .85)) + 18 + them, rb = ra * .84, x = m0[m] - h[0], zz = m0[m + 2] - h[2], X = (x * l[0] + zz * l[2]) / ra, Z = (x * f[0] + zz * f[2]) / rb, d = Math.sqrt(X * X + Z * Z) + 1e-4; if (d < 1) { const e = (1 / d - 1) * em((B.cao.eo + lun + 20 - y) / 60); m0[m] += l[0] * X * e * ra + f[0] * Z * e * rb; m0[m + 2] += l[2] * X * e * ra + f[2] * Z * e * rb; } } };
    const goc0 = this.goc0 || (this.goc0 = new Float32Array(m0.length)); goc0.set(m0);
    this.dayThan(L, tu, this.nam ? 46 : D.lui ? 38 : 52); dayVay(D.lui ? 66 : 30); this.memLuoi(L, JT, M, 3); this.dayThan(L, tu, this.nam ? 38 : D.lui ? 32 : 44);
    /* CauVai: lực đẩy ra khỏi thân tăng dần từ mỏm vai xuống khuỷu nên phía ngoài là một đường cong liền, phía trong chìm vào thân áo thành nách */
    for (let j = 0; j <= JT; j++) { const w = em((dai * j / JT - L0 + 10) / (L1 * .98)); if (w >= 1) break; for (let i = 0; i < M; i++) { const n = (j * M + i) * 3; for (let c = 0; c < 3; c++) m0[n + c] = goc0[n + c] + (m0[n + c] - goc0[n + c]) * w; } }
    /* PhuTay: ống tay đang ở phía trước phủ lên cánh tay kia */
    const cao = W[1] - J.cotay[o][1], sauO = vh(hi(J.cotay[o], W), J.vai.l) * (k ? -1 : 1), dau = cg(J.cotay[o], J.tay[o].d, (B.ban[0] + B.ban[1]) * .95), sauM = L2 - D.lo - vh(hi(dau, E), f1), /* đầu ngón tay kia thò qua miệng ống này bao sâu */ chap = k === J.T ? 0 : em((sauM + 14) / 34) * em((cao + 72) / 44),
      kDich = Math.max(em((cao - 45) / 60) * em((sauO + 60) / 80), em((sauO - 5) / 45) * em((cao + 70) / 60), chap), kP = this.kPhu || (this.kPhu = [0, 0]), kPhu = (kP[k] = moi ? kDich : kP[k] + (kDich - kP[k]) * Math.min(1, dt * 9));
    if (kPhu > .01) { const A1 = tb(J.khuyu[o], J.cotay[o], .25), B1 = cg(J.cotay[o], J.tay[o].d, B.ban[0] + B.ban[1] * .9), bx = B1[0] - A1[0], by = B1[1] - A1[1], bb = bx * bx + by * by + 1e-6, R = 185; for (let n = tu; n < L.n; n++) { const m = n * 3, x = m0[m] - A1[0], yy = m0[m + 1] - A1[1], u = kep((x * bx + yy * by) / bb, 0, 1), dx = x - bx * u, dy = (yy - by * u) * (yy < by * u ? .36 : 1), d = (dx * dx + dy * dy) / (R * R); if (d >= 1) continue; const zt = A1[2] + (B1[2] - A1[2]) * u + 80 * (1 - d * d); if (m0[m + 2] < zt) m0[m + 2] += (zt - m0[m + 2]) * kPhu * em((1 - Math.sqrt(d)) * 1.9); } this.memLuoi(L, JT, M, 3); }
    const lay = (j, i) => { const n = (kep(j, 0, JT) * M + kep(i, 0, M - 1)) * 3; return [m0[n], m0[n + 1], m0[n + 2]]; };
    for (let j = 0; j <= JT; j++) {
      const s = j / JT, q = dai * s, y = kep((q - LK) / (dai - LK), 0, 1), day = dayQ[j], vN0 = cv(tich(huong[j], nh(len[j], -1)));
      /* NepVai: nếp chạy từ khuỷu tỏa xuống mép, hai tay lệch pha, trôi rất chậm; vải dồn ở trong khuỷu */
      const pha = 1.1 + k * 1.9 + sin(nhip * .55 + k) * .22; z.nep = [LK / dai, pha, 1, ho]; const amN = D.nep * em(y / .20) * tron(1, 1.25, y), trongK = ho * Math.exp(-Math.pow((q - LK) / 74, 2));
      for (let i = 0; i < I; i++) {
        const ii = i < M ? i : I - i, sd = SD[ii], sn = sin(i / I * TAU), doc = -rtQ[j] + (sauQ[j] + rtQ[j]) * sd, rong = Math.sign(sn) * Math.max(tron(day, day * tron(.86, .55, y), sd) * Math.pow(Math.abs(sn), .88), Math.sqrt(Math.max(0, D.ra * D.ra - doc * doc)) * Math.min(1, Math.abs(sn) * 3) * em((q - L0) / 160)), C0 = lay(j, ii), T1 = hi(lay(j + 1, ii), lay(j - 1, ii)), D1 = hi(lay(j, ii + 1), lay(j, ii - 1)); let vN = tich(T1, nh(D1, -1)); vN = dl(vN) > 1 ? cv(vN) : vN0; if (vh(vN, vN0) < 0) vN = nh(vN, -1); vN = cv(tb(vN0, vN, .7 * em((q - L0) / 80)));
        const lan = y + (sd - .5) * .16 * (1 - y), song = sin(lan * TAU * 2.1 + pha) * .74 + sin(lan * TAU * 3.7 + pha * 1.7) * .30;
        let P0 = cg(C0, vN, rong + song * amN * Math.pow(sd, 1.1) + 9 * trongK * sin(sd * 11 + (q - LK) * .055 + k) * (1 - sd));
        P0 = cg(P0, len[j], trongK * (sd > .5 ? 10 * (sd - .5) * 2 : -9 * (1 - sd * 2)));
        const n0 = (j * I + i) * 3;
        p[n0] = P0[0]; p[n0 + 1] = P0[1]; p[n0 + 2] = P0[2];
      }
    }
    z.so = { vai: Math.acos(kep(-u1[1], -1, 1)), lo: Math.max(0, D.lo + tuot * L2 * .07), tre: dl(hi(H[JT], cg(tam[JT], len[JT], sauQ[JT]))), phu: kPhu, ho };
    this.mem2(t, 1);
    /* CauVai: đường viền từ mỏm vai xuống bắp tay được là phẳng theo chiều dài, không còn chỗ gãy */
    { const b = this._mem, W = I * 3, h = Math.round(JT * .62); for (let l = 0; l < 3; l++) { b.set(p); for (let j = 2; j <= h; j++) { const w = .30 * em((h - j) / 4 + .1) * em((j - 1) / 2); for (let i = 0; i < W; i++) { const n = j * W + i; p[n] = b[n] * (1 - 2 * w) + (b[n - W] + b[n + W]) * w; } } } }
    /* NoiKhung: hình tay áo so với xương được nối êm từ khung này sang khung kia, vải không nảy khi tay đổi hướng gấp */
    { const n3 = p.length, o1 = z.o1 && z.o1.length === n3 ? z.o1 : (z.o1 = new Float32Array(n3)), o2 = z.o2 && z.o2.length === n3 ? z.o2 : (z.o2 = new Float32Array(n3)), a1 = moi || !z.co ? 1 : 1 - Math.exp(-dt * 30); z.co = 1; for (let j = 0; j <= JT; j++) { const c1 = tam[j]; for (let i = 0; i < I; i++) for (let m = 0; m < 3; m++) { const n = (j * I + i) * 3 + m, v = p[n] - c1[m]; o1[n] += (v - o1[n]) * a1; o2[n] += (o1[n] - o2[n]) * a1; p[n] = c1[m] + o2[n]; } } }
    if (moi) q0.set(p);
    /* đo thật trên lưới đã vẽ: mép trên của miệng ống cách cổ tay bao nhiêu, dương là cổ tay lộ ra ngoài áo */
    { const n = JT * I * 3; z.so.cach = vh(hi(W, [p[n], p[n + 1], p[n + 2]]), f1); }
    if (k === 1) this.tachTay();
  };
  /* TachOng: hai ống tay chồng nhau thì ống ở phía người xem nằm trước trọn vẹn, ống kia nằm hẳn phía sau, không xiên qua nhau.
     Bản đồ bề sâu của ống trước được dựng theo ô 14 đơn vị trên mặt tranh, đỉnh nào của ống sau nhô qua thì lùi về sau mặt ấy. */
  /* lưới số dùng lại giữa các lần dựng (kết quả y như bảng tra cũ, chỉ nhanh hơn): mỗi chiều 512 ô, ô ngoài lưới thì gập lại và ghi kèm khóa thật */
  const BD_N = 1 << 18, bdVong = [0, 1, 2, 3].map(() => ({ z: new Float64Array(BD_N), k: new Int32Array(BD_N), d: new Uint32Array(BD_N), so: 0 })); let bdI = 0;
  A.banDo = (p, JT, I, truoc) => { const O = 14, L = bdVong[bdI = (bdI + 1) & 3], { z: LZ, k: LK, d: LD } = L, so = ++L.so, M = I / 2, them = new Map(), W = M + 1, G = A._bdG && A._bdG.length >= (JT + 1) * W * 3 ? A._bdG : (A._bdG = new Float64Array((JT + 1) * W * 3)), dat = (X, Y, e) => { const m = X * 4096 + Y, h = ((X & 511) << 9) | (Y & 511); if (LD[h] !== so) { LD[h] = so; LK[h] = m; LZ[h] = e; } else if (LK[h] === m) { if (truoc ? e > LZ[h] : e < LZ[h]) LZ[h] = e; } else { const c = them.get(m); if (c === undefined || (truoc ? e > c : e < c)) them.set(m, e); } }, lay = m => { const X = Math.round(m / 4096), Y = m - X * 4096, h = ((X & 511) << 9) | (Y & 511); return LD[h] === so && LK[h] === m ? LZ[h] : them.size ? them.get(m) : undefined; };
    for (let j = 4; j <= JT; j++) for (let i = 0; i <= M; i++) { const a = (j * I + i) * 3, b = (j * I + (I - i) % I) * 3, n = (j * W + i) * 3; if (truoc) { const c = p[a + 2] > p[b + 2] ? a : b; G[n] = p[c]; G[n + 1] = p[c + 1]; G[n + 2] = p[c + 2]; } else { G[n] = (p[a] + p[b]) / 2; G[n + 1] = (p[a + 1] + p[b + 1]) / 2; G[n + 2] = (p[a + 2] + p[b + 2]) / 2; } }
    const dai = (a, b) => { const x = G[a] - G[b], y = G[a + 1] - G[b + 1], z = G[a + 2] - G[b + 2]; return Math.sqrt(x * x + y * y + z * z); };
    for (let j = 4; j < JT; j++) for (let i = 0; i < M; i++) { const a = (j * W + i) * 3, b = a + W * 3, c = a + 3, d = b + 3, n = Math.min(8, 1 + Math.ceil(Math.max(dai(a, b), dai(a, c), dai(d, a)) / O)); for (let u = 0; u <= n; u++) { const U = u / n, x0 = G[a] + (G[b] - G[a]) * U, y0 = G[a + 1] + (G[b + 1] - G[a + 1]) * U, z0 = G[a + 2] + (G[b + 2] - G[a + 2]) * U, x1 = G[c] + (G[d] - G[c]) * U, y1 = G[c + 1] + (G[d + 1] - G[c + 1]) * U, z1 = G[c + 2] + (G[d + 2] - G[c + 2]) * U; for (let v = 0; v <= n; v++) { const Q = v / n; dat(Math.round((x0 + (x1 - x0) * Q) / O), Math.round((y0 + (y1 - y0) * Q) / O), z0 + (z1 - z0) * Q); } } }
    return (x, y) => { const X = Math.round(x / O), Y = Math.round(y / O); let z; const R0 = truoc ? 1 : 2; for (let a = -R0; a <= R0; a++) for (let b = -R0; b <= R0; b++) { const c = lay((X + a) * 4096 + Y + b); if (c !== undefined && (z === undefined || (truoc ? c > z : c < z))) z = c; } return z; }; };
  P.tachTay = function () { const T = this.J.T, o = 1 - T, kP = this.kPhu || [0, 0], w = Math.max(kP[o], em(1 - kP[T] * 1.4)); this.chongTay = 0; this.banXa = kP[o] < .35 ? A.banDo(this.vtay[o].p, this.JT, this.IT, 1) : null; if (w < .01) return; const D = A.banDo(this.vtay[o].p, this.JT, this.IT), p = this.vtay[T].p; for (let n = this.IT * 7; n < p.length / 3; n++) { const m = n * 3, z = D(p[m], p[m + 1]); if (z === undefined) continue; const zt = z - 26; if (p[m + 2] > zt) p[m + 2] += (zt - p[m + 2]) * w; if (w > .9) this.chongTay = Math.max(this.chongTay, p[m + 2] - zt); } };
  /* CangTay, CoTay, LongTay: da thịt là một khối liền từ cẳng tay qua cổ tay tới gốc ngón. Cổ tay thon, gập thì lượn cong,
     gò ngón cái nhô về phía ngón cái, đầu lòng bàn tay vê tròn để ngón mọc ra gọn. */
  A.chiTay = function (n, L, m) {
    const B = n.B, J = n.J, [pl, , pw] = B.ban, R = 26, C = 20;
    const RT = [[-150, .52, .47], [-90, .46, .41], [-50, .39, .345], [-20, .35, .29], [0, .355, .285], [pl * .16, .42, .285], [pl * .34, .485, .28], [pl * .58, .53, .255], [pl * .80, .53, .225], [pl * .92, .50, .20], [pl * .985, .44, .165], [pl * 1.02, .33, .10], [pl * 1.035, .05, .02]];
    const lay = q => { let i = 0; while (i < RT.length - 2 && q > RT[i + 1][0]) i++; const a = RT[i], b = RT[i + 1], t = kep((q - a[0]) / (b[0] - a[0]), 0, 1), s = t * t * (3 - 2 * t) * .5 + t * .5; return [tron(a[1], b[1], s), tron(a[2], b[2], s)]; };
    for (const k of [0, 1]) {
      const W = J.cotay[k], tay = J.tay[k], f1 = J.cang[k], E = cg(W, f1, -B.tay[1]), H = cg(W, tay.d, pl * 1.3), g = Math.min(44, pl * .5), ng = tay.trai ? -1 : 1, S1 = cv(vuong(tay.s, f1)), Lw = B.tay[1];
      for (let r = 0; r <= R; r++) {
        const u = r / R, q = u < .42 ? tron(-150, -8, u / .42) : u < .86 ? tron(-8, pl * .92, (u - .42) / .44) : tron(pl * .92, pl * 1.035, em((u - .86) / .14 * .5 + .5) * 2 - 1), [o, T] = A.duongTay([E, W, H], [g], Lw + q), kx = em((q + 40) / 70), s = cv(vuong(tb(S1, tay.s, kx), T)), n1 = tich(s, T), [a, b] = lay(q), go = Math.exp(-Math.pow((q - pl * .30) / (pl * .26), 2)), lui = 34 * (1 - em((q + 44) / 30));
        for (let c = 0; c <= C; c++) { const th = -c / C * TAU, cs = cos(th), sn = sin(th), ben = cs * ng > 0 ? cs * ng : 0, P0 = cg(cg(o, s, cs * pw * a * (1 + .16 * go * ben)), n1, sn * pw * b * (1 + .22 * go * ben * (sn > 0 ? 1 : .2))); L.dat(m.canh[k], r, c, P0[0], P0[1] - lui * .11, P0[2] - lui); }
      }
    }
  };
  P.memLuoi = function (L, JT, M, lan) { const p = L.p, b = L.b || (L.b = new Float32Array(p.length)); for (let l = 0; l < lan; l++) { b.set(p); for (let j = 1; j <= JT; j++) for (let i = 0; i < M; i++) { const n = (j * M + i) * 3, u = ((j - 1) * M + i) * 3, d = (Math.min(JT, j + 1) * M + i) * 3, a1 = (j * M + Math.max(0, i - 1)) * 3, c = (j * M + Math.min(M - 1, i + 1)) * 3; for (let m = 0; m < 3; m++) { const doc = j === JT ? b[n + m] * 2 : b[u + m] + b[d + m], ng = i === 0 || i === M - 1 ? b[n + m] * 2 : b[a1 + m] + b[c + m]; p[n + m] = b[n + m] * .4 + (doc + ng) * .15; } } } };
  /* làm mềm nhẹ, giữ vòng nách */
  P.mem2 = function (t, lan) { const I = this.IT, JT = this.JT, p = t.p, b = this._mem || (this._mem = new Float32Array(p.length)); for (let l = 0; l < lan; l++) { b.set(p); for (let j = 2; j <= JT; j++) for (let i = 0; i < I; i++) { const n = (j * I + i) * 3, a = (j * I + (i + 1) % I) * 3, c = (j * I + (i + I - 1) % I) * 3, u = ((j - 1) * I + i) * 3, d = (Math.min(JT, j + 1) * I + i) * 3; for (let m = 0; m < 3; m++) p[n + m] = j === JT ? b[n + m] * .6 + (b[a + m] + b[c + m]) * .2 : b[n + m] * .4 + (b[a + m] + b[c + m] + b[u + m] + b[d + m]) * .15; } } };
})(typeof globalThis !== 'undefined' ? globalThis : window);
