/* hoa_canh.js: nhóm Agent Hòa cảnh. Người trong tranh phải chịu cùng một thứ ánh sáng với cảnh:
     AnhMoiTruong   ám màu của trời đất phủ nhẹ lên da, tóc, vải
     VienSang       viền sáng mảnh ở cạnh mặt, vai, tay áo phía gần mặt trời, đèn hoặc trăng
     BongChan       bóng dưới đế hài và gấu váy, ngả theo hướng sáng, nhấc chân thì nhạt và giãn, đặt chân thì đậm
     GioCanh        sức gió từng nơi: phòng kín rất nhẹ, bãi sông và doanh trại mạnh
   Bảng dưới là mười ba cảnh của cả truyện; cảnh nào chưa dựng nền vẫn có sẵn thông số để đội vẽ nền dùng. */
(function (g) {
  const K = g.KIEU; if (!K) return;
  const A = (K.hoaCanh = {});
  /* am: màu môi trường, k: phủ bao nhiêu, giam: bớt sáng, vien: màu viền sáng, kv: độ mạnh, huong: phía có nguồn sáng (ngang, lên), bong: màu bóng, dai: bóng ngả bao xa, gio: sức gió */
  const NGAY = { am: [.985, .925, .83], k: .55, giam: .00, vien: [1, .95, .80], kv: .34, huong: [.72, .69], bong: [62, 66, 58], dai: .5, gio: 1 };
  A.CANH = {
    thanh_minh: NGAY, go_dong: NGAY, kieu_gap_kim: NGAY,
    chieu: { am: [.99, .85, .70], k: .60, giam: .04, vien: [1, .82, .54], kv: .60, huong: [.88, .47], bong: [74, 56, 58], dai: 1, gio: 1 },
    mo_dam_tien: { am: [.93, .86, .82], k: .60, giam: .08, vien: [1, .84, .62], kv: .42, huong: [.90, .43], bong: [60, 54, 62], dai: 1.1, gio: 1.3 },
    vuon_khu_kim_kieu: { ...NGAY, am: [.98, .93, .85], k: .5, kv: .38 },
    khue_phong_kieu: { am: [.98, .84, .66], k: .60, giam: .13, vien: [1, .74, .42], kv: .75, huong: [.90, .43], bong: [52, 38, 40], dai: .7, gio: .25 },
    trao_duyen: { am: [.96, .80, .62], k: .65, giam: .16, vien: [1, .72, .40], kv: .85, huong: [.62, .30], bong: [48, 34, 38], dai: .8, gio: .2 },
    lau_xanh_tu_ba: { am: [1, .78, .66], k: .60, giam: .10, vien: [1, .66, .40], kv: .75, huong: [.80, .60], bong: [56, 32, 36], dai: .6, gio: .3 },
    lau_ngung_bich: { am: [.80, .87, .97], k: .60, giam: .12, vien: [.84, .92, 1], kv: .70, huong: [.70, .71], bong: [40, 46, 62], dai: .9, gio: 1.2 },
    phu_hoan_thu_san: { ...NGAY, am: [.95, .92, .86], k: .55, giam: .04 },
    phu_hoan_thu_hau_ruou: { am: [.97, .81, .62], k: .60, giam: .15, vien: [1, .72, .40], kv: .80, huong: [.40, .80], bong: [50, 34, 36], dai: .7, gio: .2 },
    doanh_trai_tu_hai: { am: [.97, .88, .76], k: .55, giam: .03, vien: [1, .88, .64], kv: .50, huong: [.80, .60], bong: [66, 54, 46], dai: .8, gio: 2.2 },
    song_tien_duong: { am: [.72, .80, .96], k: .65, giam: .16, vien: [.86, .92, 1], kv: .85, huong: [.60, .80], bong: [34, 40, 58], dai: .9, gio: 2.4 },
    chua_giac_duyen: { ...NGAY, am: [.99, .92, .80], k: .55, kv: .30, gio: .6 },
    dem_doan_tu: { am: [.98, .82, .64], k: .60, giam: .12, vien: [1, .74, .42], kv: .80, huong: [-.85, .53], bong: [50, 36, 38], dai: .7, gio: .35 },
    dem_trang: { am: [.76, .82, .97], k: .55, giam: .10, vien: [.84, .92, 1], kv: .75, huong: [.10, .99], bong: [36, 40, 60], dai: .7, gio: .7 }
  };
  /* cảnh của phim tự nhận ánh sáng: có tên thì theo tên, không thì theo giờ trong ngày */
  A.cho = c => { if (!c) return NGAY; if (c.dem) return A.CANH.dem_trang; const ng = A.CANH[c.sang] || A.CANH.thanh_minh, ch = A.CANH.chieu, k = Math.max(0, Math.min(1, (c.chieu || 0) * 1.15)); if (!k) return ng; const t = (a, b) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * k) : a + (b - a) * k, o = {}; for (const z in ng) o[z] = t(ng[z], ch[z]); return o; };
})(typeof globalThis !== 'undefined' ? globalThis : window);
