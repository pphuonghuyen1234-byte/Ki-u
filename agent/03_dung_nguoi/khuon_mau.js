/* khuon_mau.js: nhóm Agent Khuôn đầu. Bảng tỉ lệ học từ bản vẽ mẫu (chỉ lấy số đo), để mọi agent vẽ mặt cùng nhớ một khuôn.
     HocMau      R là bán kính vòng tròn sọ; đường chân mày đi qua tâm vòng tròn; mọi mốc tính theo R
     DoKhuon     đo lại khối đầu thật của từng vai theo đúng các mốc ấy
     NanKhuon    mốc nào lệch quá biên thì ghi rõ lệch bao nhiêu và chỉnh số nào trong hồ sơ của vai */
(function (g) {
  const K = g.KIEU; if (!K || !K.dau3) return; const D = K.dau3, A = (K.khuonMau = {}), PI = Math.PI;
  /* [mã, tên, số mẫu theo R, biên cho phép, chỉnh ở đâu] */
  A.MOC = [
    ['dinh', 'Chân mày lên đỉnh đầu', 1.00, .06, 'đường sọ F, Bz, W'], ['mat', 'Chân mày xuống giữa mắt', .17, .06, 'mat.y'], ['mui', 'Chân mày xuống chân mũi', .61, .09, 'mui.dai, khung.dai'], ['moi', 'Chân mày xuống khe môi', .85, .12, 'moi.y, khung.dai'], ['cam', 'Chân mày xuống cằm', 1.28, .14, 'khung.dai'],
    ['tran', 'Trục dọc ra trán', .89, .06, 'đường F'], ['dauMui', 'Trục dọc ra đầu mũi', 1.06, .10, 'mui.cao'], ['camTruoc', 'Trục dọc ra mặt trước cằm', .79, .10, 'khung.camNho'], ['sauSo', 'Trục dọc ra sau sọ', 1.08, .07, 'đường Bz'], ['gocHam', 'Góc hàm cách trục dọc', .06, .16, 'đường Bz dưới tai'],
    ['taiTren', 'Đỉnh tai so với chân mày', .0, .10, 'tâm tai'], ['taiDuoi', 'Dái tai so với chân mày', -.65, .12, 'cỡ tai'], ['taiTruoc', 'Mép trước tai sau trục dọc', .13, .10, 'tâm tai'], ['rong', 'Bề ngang sọ trên bề cao đầu', .72, .10, 'khung.ma, khung.tran'], ['motMat', 'Khoảng giữa hai mắt trên bề ngang một mắt', 1.05, .34, 'mat.x, mat.w'] ];
  A.do = id => { const q = D.NGUOI[id], Kh = D.khoi(q), R = 96, may = 16.3, y = Kh.y, z = (Y, x = 0) => { const P = Kh.diem(Math.asin(Math.min(1, x / Kh.W(Y))), Y); return P[2]; }, dm = -(q.mui.dai || 0), to = q.nam ? 1 : .90, m = q.mat, W = Math.max(...[-10, 0, 10, 20, 30, 40, 50].map(v => Kh.W(v))), quet = (a, b) => { let v = -1e9; for (let Y = a; Y <= b; Y += .5) v = Math.max(v, z(Y)); return v; };
    return { dinh: (115 - may) / R, mat: (may - m.y) / R, mui: (may - y(-43 + dm)) / R, moi: (may - y(q.moi.y)) / R, cam: (may - Kh.cam) / R, tran: z(30) / R, dauMui: quet(y(-46 + dm), y(-28 + dm)) / R, camTruoc: quet(y(-100), y(-90)) / R, sauSo: -Math.min(...[10, 20, 30, 40].map(Y => Kh.Bz(Y))) / R, gocHam: -Kh.Bz(y(-77)) / R, taiTren: (y(-12) + 26 * to - may) / R, taiDuoi: (y(-12) - 26 * to - may) / R, taiTruoc: (27 - 14 * to + 1.6) / R, rong: 2 * W / (115 - Kh.cam), motMat: (2 * m.x - 2 * m.w) / (2 * m.w) }; };
  A.soat = id => { const v = A.do(id); return A.MOC.map(([k, ten, mau, bien, chinh]) => ({ k, ten, mau, do: +v[k].toFixed(2), dat: Math.abs(v[k] - mau) <= bien, chinh })); };
})(typeof globalThis !== 'undefined' ? globalThis : window);
