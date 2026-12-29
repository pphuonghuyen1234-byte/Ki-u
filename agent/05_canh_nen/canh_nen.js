/* canh_nen.js: tranh do đội Hình vẽ của dự án vẽ, dùng cho khung chưa quay. */
(function (g) {
  const HO = ['nen_ho', 'Tranh nền bờ hồ do Agent vẽ'], TUONG = ['nen_tuong', 'Tranh nền tường vườn đào do Agent vẽ'], W = { 16: TUONG, 17: TUONG, 18: TUONG, 11: HO, 12: HO, 13: HO, 14: HO, 15: HO };
  g.KIEU_NEN = id => { const a = W[id]; return a ? `<img src="${g.KIEU_TRANH[a[0]]}" alt="${a[1]}">` : `<img src="${g.KIEU_TRANH[HO[0]]}" alt="" style="opacity:.4">`; };
  g.KIEU_NEN.co = id => !!W[id];
  const B = [['thuy_kieu_can', 'Thúy Kiều', 1], ['thuy_van', 'Thúy Vân', 1], ['kim_trong', 'Kim Trọng', 1], ['vuong_quan', 'Vương Quan', 1], ['tu_hai', 'Từ Hải', 1], ['thuc_sinh', 'Thúc Sinh', 1], ['hoan_thu', 'Hoạn Thư', 1], ['giac_duyen', 'Giác Duyên', 1], ['dam_tien', 'Đạm Tiên', 1], ['ma_giam_sinh', 'Mã Giám Sinh', 1], ['tu_ba', 'Tú Bà', 1], ['so_khanh', 'Sở Khanh', 1], ['vuong_ong', 'Vương Ông', 1], ['vuong_ba', 'Vương Bà', 1], ['chung_cong', 'Chung Công', 1], ['ma_kieu', 'Mã Kiều', 1], ['thuc_ong', 'Thúc Ông', 1], ['quan_phu', 'Quan phủ', 1], ['khuyen', 'Khuyển', 1], ['ung', 'Ưng', 1], ['hoan_ba', 'Hoạn phu nhân', 1], ['quan_gia', 'Bà quản gia', 1], ['bac_ba', 'Bạc Bà', 1], ['bac_hanh', 'Bạc Hạnh', 1], ['ho_ton_hien', 'Hồ Tôn Hiến', 1], ['nen_ho', 'Bờ hồ có cầu gỗ'], ['nen_tuong', 'Tường vườn dưới gốc đào']];
  g.KIEU_BO = B; g.KIEU_HINH = i => { const b = B[i % B.length]; return `<img class="${b[2] ? 'giay' : ''}" src="${g.KIEU_TRANH[b[0]] || g.KIEU_TRANH_NV[b[0]]}" alt="${b[1]}, tranh Agent vẽ">`; };
})(window);
