/* thuy_mac.js: đội Agent Mặt mềm. Vẽ mặt, da và tóc bằng mực nước mềm: gần như không viền đen, da phẳng mịn, tóc một mảng mực mượt, áo màu trầm với nếp loang.
     NetNhat    nét viền mảnh, lấy màu của chính mảng nó ôm, không kẻ đen
     DaPhang    da ngà mịn, bớt sáng tối, hồng loang nhẹ
     TocMuc     tóc gần đen, ít sáng, chân tóc mờ dần vào da
     AoTram     màu áo giữ đúng hồ sơ từng người nhưng lắng xuống, ngả ngà xám
     NepLoang   nếp gấp là bóng nước xám loang mềm, không hạt, không vệt gắt
     NenTram    nền cảnh lắng màu theo để người và cảnh cùng một bức
   Chỉ học lối vẽ. Mặt, dáng, y phục vẫn là của nhân vật Kiều. K.loiVe = 'mat_mem' là bản đã duyệt: áo, màu, cảnh giữ lối cũ, chỉ mặt, da và tóc vẽ mềm. 'thuy_mac' là cả bức trầm màu, 'mau_nuoc' là lối cũ hoàn toàn. */
(function (g) {
  const K = g.KIEU; if (!K) return; const A = (K.thuyMac = {}); /* bản đã duyệt: áo và cảnh giữ màu nước, riêng mặt, da, tóc vẽ mềm */ if (!K.loiVe) K.loiVe = 'tranh_lua';
  /* tranh_lua: trải màu phẳng, nét mực đều, không dựng khối */ A.phang = () => K.loiVe === 'tranh_lua' ? 1 : 0; A.muc = () => K.loiVe === 'thuy_mac' ? 1 : 0; A.mat = () => K.loiVe === 'mau_nuoc' ? 0 : 1;
  A.nen = (ctx, W, H) => { const m = A.muc(); if (!m) return; ctx.save(); ctx.globalCompositeOperation = 'saturation'; ctx.globalAlpha = .50 * m; ctx.fillStyle = 'rgb(128,128,128)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = .13 * m; ctx.fillStyle = 'rgb(236,230,218)'; ctx.fillRect(0, 0, W, H); ctx.restore(); };
  A.AGENT = [['NetNhat', 'Agent Nét nhạt'], ['DaPhang', 'Agent Da phẳng'], ['TocMuc', 'Agent Tóc mực'], ['AoTram', 'Agent Áo trầm'], ['NepLoang', 'Agent Nếp loang'], ['NenTram', 'Agent Nền trầm']];
})(typeof globalThis !== 'undefined' ? globalThis : window);
