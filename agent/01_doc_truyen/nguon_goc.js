/* nguon_goc.js: agent Nguồn gốc văn hóa (cultural_mode_agent). Giữ cờ origin_mode cho cả dây chuyền.
     nguyen_du_vn    mặc định: cổ phục Việt thế kỷ 18, theo bản Nôm của Nguyễn Du
     original_ming   chỉ mở cho cảnh đối chiếu với Kim Vân Kiều truyện đời Minh, cảnh phải ghi doi_chieu
   Phim, ảnh, bảng phân cảnh nào ra khỏi dây chuyền cũng mang theo lời chú thích của cờ đang dùng. */
(function (g) {
  const K = (g.KIEU = g.KIEU || {}), A = (K.nguonGoc = {});
  A.origin_mode = 'nguyen_du_vn';
  A.CHE = {
    nguyen_du_vn: { ten: 'Bản Việt của Nguyễn Du', thoi: 'Lê Trung Hưng tới đầu Nguyễn, thế kỷ 18', ao: ['giao lĩnh', 'đối khâm', 'thường xếp ly', 'yếm', 'khăn vấn'],
      vi: 'Truyện gốc lấy bối cảnh đời Minh. Phim chọn cổ phục Việt thế kỷ 18, thời Nguyễn Du sống và viết, để kể Truyện Kiều bằng hình dáng của người Việt. Đây là chủ ý, không phải nhầm bối cảnh.',
      en: 'The source novel is set in Ming China. We dress the story in 18th century Vietnamese clothing, the era of Nguyen Du, on purpose.',
      zh: '原著背景為明代。本片有意採用十八世紀越南服飾，即阮攸所處的時代，以越南人的形貌講述翹傳。' },
    original_ming: { ten: 'Bản đối chiếu đời Minh', thoi: 'Gia Tĩnh, thế kỷ 16', ao: ['áo đạo bào', 'bối tử', 'mã diện quần'],
      vi: 'Cảnh đối chiếu: dựng theo bối cảnh đời Minh của Kim Vân Kiều truyện để người xem so với bản Việt.', en: 'Comparison scene, set in the Ming dynasty of the source novel.', zh: '對照場景，依原著《金雲翹傳》之明代背景。' }
  };
  /* cảnh nào muốn dùng chế độ đời Minh thì phải tự khai là cảnh đối chiếu, nếu không thì giữ bản Việt */
  A.cho = canh => canh && canh.origin_mode === 'original_ming' && canh.doi_chieu ? 'original_ming' : A.origin_mode;
  A.chuThich = (tieng = 'vi', canh) => A.CHE[A.cho(canh)][tieng];
  A.the = canh => ({ origin_mode: A.cho(canh), chu_thich: { vi: A.chuThich('vi', canh), en: A.chuThich('en', canh), zh: A.chuThich('zh', canh) } });
  A.kiem = ds => { const L = (ds || []).map(c => A.cho(c)); return { mac_dinh: A.origin_mode === 'nguyen_du_vn', minh: L.filter(z => z === 'original_ming').length, chu: ['vi', 'en', 'zh'].every(t => A.chuThich(t).length > 40) }; };
})(typeof globalThis !== 'undefined' ? globalThis : window);
