/* khung_diem.js: Agent Nối điểm. Đọc các điểm chính trên bản vẽ người mẫu nam, nữ mà nhóm đưa, đổi ra tỷ lệ theo chiều cao đầu,
   rồi tính chiều dài từng đoạn xương và chỗ nối các chi cho diễn viên. Bản vẽ chỉ dùng để lấy số đo, không chép hình.
   Mỗi điểm: [ngang tính từ trục giữa, cao tính từ cằm xuống], đơn vị là một đầu.
   Vòng làm việc: đọc điểm, tính đoạn, nối vào khung, đo lại trên người đã dựng, lệch thì sửa. */
(function (g) {
  const K = g.KIEU; if (!K) return; const A = (K.khungDiem = {}), kc = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), kep = (v, a, b) => v < a ? a : v > b ? b : v;
  A.TEN = { dinh: 'đỉnh đầu', cam: 'cằm', hom: 'hõm cổ', mom: 'mỏm vai', vai: 'khớp vai', khuyu: 'khuỷu', cotay: 'cổ tay', ngon: 'đầu ngón tay', eo: 'eo', hong: 'khớp hông', goi: 'gối', cochan: 'cổ chân', got: 'gót' };
  A.BANVE = {
    nu: { dinh: [0, -1], cam: [0, 0], hom: [0, .47], mom: [.74, .44], vai: [.77, .55], khuyu: [.80, 1.93], cotay: [.95, 3.14], ngon: [1.0, 3.98], eo: [.44, 1.94], hong: [.31, 2.93], goi: [.29, 5.09], cochan: [.25, 7.37], got: [.25, 8.05] },
    nam: { dinh: [0, -1], cam: [0, 0], hom: [0, .36], mom: [.80, .48], vai: [.87, .62], khuyu: [.98, 2.15], cotay: [1.01, 3.41], ngon: [.98, 4.15], eo: [.56, 2.27], hong: [.40, 3.20], goi: [.42, 5.50], cochan: [.36, 7.50], got: [.36, 8.04] } };
  A.NOI = [['dinh', 'cam'], ['cam', 'hom'], ['hom', 'vai'], ['vai', 'khuyu'], ['khuyu', 'cotay'], ['cotay', 'ngon'], ['hom', 'eo'], ['eo', 'hong'], ['hong', 'goi'], ['goi', 'cochan'], ['cochan', 'got']];
  /* Người mẫu thời trang vẽ cao 9 đầu, người trong phim cao chừng 8 đầu nên đầu to hơn: nhân lại cho khớp chiều cao */
  A.HE = { nu: .957, nam: .915 };
  /* tính đoạn xương: dau là chiều cao đầu của diễn viên */
  A.tinh = (nam, dau) => { const k = nam ? 'nam' : 'nu', P = A.BANVE[k], h = A.HE[k] * dau, tron5 = v => Math.round(v); const ban = kc(P.cotay, P.ngon) * h * (nam ? 1.0 : .86); return { canhTay: tron5(kc(P.vai, P.khuyu) * h), cangTay: tron5(kc(P.khuyu, P.cotay) * h), banTay: tron5(ban), vaiNgang: tron5(P.vai[0] * h), momCao: P.mom[1] * h, khuyuCao: P.khuyu[1] * h }; };
  /* đo lại trên diễn viên đã dựng, trả về từng đoạn: cần bao nhiêu, đang bao nhiêu */
  A.do = n => { const J = n.J, B = n.B, S = K.vaiCo && K.vaiCo.SO[n.nam ? 'nam' : 'nu'], d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), can = A.tinh(n.nam, S ? S.dau : 280); if (!J.vaiK) return []; const hang = [['Cánh tay', can.canhTay, d3(J.vaiK[0], J.khuyu[0])], ['Cẳng tay', can.cangTay, d3(J.khuyu[0], J.cotay[0])], ['Bàn tay', can.banTay, B.ban[0] * 1.02 + B.ban[1] + B.ban[3] * .5], ['Hai khớp vai', can.vaiNgang * 2, d3(J.vaiK[0], J.vaiK[1])]]; return hang.map(([ten, c, t]) => ({ ten, can: Math.round(c), co: Math.round(t), lech: Math.round((t / c - 1) * 100) })); };
  A.kiem = n => { const L = A.do(n), sai = L.filter(z => Math.abs(z.lech) > (z.ten === 'Hai khớp vai' ? 16 : 6)); return { dat: !sai.length, hang: L, sai }; };
})(typeof globalThis !== 'undefined' ? globalThis : window);
