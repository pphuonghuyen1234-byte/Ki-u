/* can_ti_le.js: Agent Cân tỷ lệ. Đo đầu, cổ, vai trên chính khối người đang dựng, so với tỷ lệ cơ thể người, chỉnh từng bước tới khi nằm trong khoảng cho phép.
   Số liệu chuẩn: cao 7,5 tới 8 lần đầu; cổ rộng gần nửa mặt (nữ) hoặc hơn nửa mặt (nam); từ cằm tới cổ áo bằng một phần tư đầu; vai rộng hơn hai lần bề ngang đầu (tính cả tóc), theo bản vẽ người mẫu nam và nữ. */
(function (g) {
  const K = g.KIEU, V = K.dien, kep = (v, a, b) => Math.min(b, Math.max(a, v)), so = v => (Math.round(v * 100) / 100).toString().replace('.', ','), T = (K.canTiLe = {});
  T.CHUAN = {
    nu: { co_mat: [.47, .53], ho_co: [.165, .205], vai_dau: [2.00, 2.16], cao_dau: [7.7, 8.3] },
    nam: { co_mat: [.55, .61], ho_co: [.15, .20], vai_dau: [2.34, 2.66], cao_dau: [7.4, 8.1] },
    /* em út, học trò: vai nhỏ hơn người lớn */
    vuong_quan: { co_mat: [.51, .57], ho_co: [.15, .20], vai_dau: [2.14, 2.36], cao_dau: [7.4, 8.1] } };
  T.TEN = { co_mat: 'cổ so với mặt', ho_co: 'khoảng cằm tới cổ áo', vai_dau: 'vai so với đầu', cao_dau: 'chiều cao theo đầu' };
  /* m: số đo gốc của khối người {dau_cao, dau_ngang, mat_ngang, co_r, cam, co_ao, vai, vai_day, goc_dau}; t: hệ số đang dùng */
  T.do = (m, t) => { const cam = m.goc_dau + t.nang + (m.cam - m.goc_dau) * t.dau; return { co_mat: 2 * m.co_r * t.co / (m.mat_ngang * t.dau * t.mat), ho_co: (cam - m.co_ao) / (m.dau_cao * t.dau), vai_dau: 2 * (m.vai * t.vai + m.vai_day) / (m.dau_ngang * t.dau * t.mat), cao_dau: (cam + m.dau_cao * t.dau) / (m.dau_cao * t.dau) }; };
  T.can = (id, nam, m) => { const C = T.CHUAN[id] || T.CHUAN[nam ? 'nam' : 'nu'], t = { dau: 1, mat: nam ? .95 : .92, co: 1, nang: 0, vai: 1 }, nk = [], giua = k => (C[k][0] + C[k][1]) / 2, sai = (d, k) => d[k] < C[k][0] || d[k] > C[k][1];
    for (let v = 1; v <= 8; v++) { const d = T.do(m, t), loi = Object.keys(C).filter(k => sai(d, k)); nk.push({ vong: v, do: d, loi }); if (!loi.length) break;
      if (loi.includes('cao_dau')) t.dau = kep(t.dau * Math.pow(d.cao_dau / giua('cao_dau'), .9), .84, 1.08); if (loi.includes('vai_dau')) { const can = giua('vai_dau') / d.vai_dau; t.dau = kep(t.dau / Math.pow(can, .45), .84, 1.08); t.vai = kep(t.vai * Math.pow(can, .55), .84, 1.10); } if (loi.includes('co_mat')) t.co = kep(t.co * giua('co_mat') / d.co_mat, .8, 1.6); if (loi.includes('ho_co')) t.nang = kep(t.nang + (giua('ho_co') - d.ho_co) * m.dau_cao * t.dau, -60, 40); }
    const c = nk[nk.length - 1]; return { ...t, nk, dat: !c.loi.length, cuoi: c.do, chuan: C }; };
  T.ke = r => Object.keys(r.chuan).map(k => `${T.TEN[k]} ${so(r.nk[0].do[k])} thành ${so(r.cuoi[k])}`);
})(typeof globalThis !== 'undefined' ? globalThis : window);
