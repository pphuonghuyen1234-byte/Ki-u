/* bien_kich.js: agent Biên kịch. Tự viết lời đối đáp kiểu phim ngắn dọc, bám cốt truyện gốc, rồi đổi kịch bản thành cảnh cho đội vẽ và quay.
   lenh() là đề bài cho mô hình viết, kiem() soát kịch bản, nap() đưa tập phim vào KIEU_CANH để mọi đội khác dùng như thường. */
(function (g) {
  const K = (g.KIEU = g.KIEU || {}), B = (K.bienKich = {});
  /* Nơi quay: tả cho họa sĩ, ánh sáng, tranh nền có sẵn */
  B.NOI = {
    dong_co: { vi: 'Đồng cỏ tháng ba', en: 'a wide spring meadow of young grass running to the horizon, a white pear branch, a winding earth path', fg: 'young grass and small wild flowers', bg: 'misty hills, festival flags and tiny walkers far away', light: 'clear morning light', nen: 'nen_ho', env: 'grass ripples in waves, white petals fall', amb: 'breeze in grass, swallows' },
    go_ma: { vi: 'Gò mả ngoài đồng', en: 'low grassy grave mounds on a spring meadow, a stone incense bowl with offerings', fg: 'grass tufts and scattered gold votive paper', bg: 'more low mounds, misty hills', light: 'soft noon light', nen: 'nen_ho', env: 'incense smoke curls, paper ash drifts up', amb: 'wind, small fire crackle' },
    suoi: { vi: 'Ven suối có cầu nhỏ, chiều', en: 'an earth path beside a quiet stream with willow and a small wooden bridge, a low neglected grave mound by the road', fg: 'grass and small white flowers', bg: 'stream, small bridge, pale hills', light: 'low amber evening light', nen: 'nen_ho', env: 'water ripples, willow threads sway', amb: 'running water, evening birds' },
    tuong: { vi: 'Tường vườn dưới gốc đào', en: 'a low mossy brick garden wall under a flowering peach tree', fg: 'top edge of the mossy garden wall, one blossom twig', bg: 'peach blossom, willow threads, soft mist', light: 'soft morning light on the faces', nen: 'nen_tuong', env: 'a few small petals drift down, willow threads sway', amb: 'light breeze in leaves, one bird' },
    vuon: { vi: 'Vườn nhà Kiều', en: 'the inner garden of a Vietnamese family house beside a mossy brick wall and a flowering peach tree', fg: 'garden grass with fallen petals', bg: 'mossy wall, tiled roof edge, peach blossom', light: 'soft morning light', nen: 'nen_tuong', env: 'petals drift down, leaf shadows tremble on the ground', amb: 'morning birds, light breeze' },
    ho: { vi: 'Bờ hồ có cầu gỗ', en: 'a lakeside path with willow, an arched wooden bridge and pale hills far away', fg: 'grass and small white flowers', bg: 'lake ripples, arched bridge, pale hills', light: 'warm late afternoon light', nen: 'nen_ho', env: 'willow threads sway, rings spread on the water', amb: 'water lapping, breeze in willow' },
    phong: { vi: 'Phòng Kiều, đêm', en: 'a quiet wooden bedroom of an old Vietnamese house at night with an oil lamp on a low table', fg: 'edge of a low lacquer table with an oil lamp', bg: 'carved wooden window with moonlight, hanging bamboo blind', light: 'warm oil lamp light from the side, cool moonlight behind', env: 'the lamp flame flickers, the blind moves slightly', amb: 'night insects, a soft lamp crackle' },
    thu_phong: { vi: 'Thư phòng Kim Trọng, đêm trăng', en: 'a scholar study in an old Vietnamese house at night, books, brushes and an oil lamp on a low desk, moon outside the round window', fg: 'books and a brush stand on the desk', bg: 'round window with a full moon, bamboo shadow', light: 'warm lamp light with cool moonlight', env: 'bamboo shadow sways, the lamp flame trembles', amb: 'night insects, faint wind' },
    nha_kieu: { vi: 'Gian giữa nhà Kiều', en: 'the middle hall of an old Vietnamese wooden house, carved pillars, altar and low wooden bench', fg: 'edge of a wooden bench with a tea tray', bg: 'carved pillars, open door with daylight', light: 'daylight from the open door', env: 'thin smoke rises from the incense, dust floats in the light', amb: 'quiet room, distant street' },
    trung_quan: { vi: 'Trướng quân Từ Hải', en: 'a commander pavilion with cloth curtains, a carved seat on a low platform, lances and plain flags without writing', fg: 'edge of a carved armrest', bg: 'cloth curtains, soft rows of guards far away', light: 'strong daylight through cloth', env: 'curtains and plain flags move in the wind', amb: 'cloth flapping, distant drum' },
    chua: { vi: 'Am bên sông', en: 'a small thatched hermitage by a wide river with bamboo and a stone path', fg: 'bamboo leaves', bg: 'wide calm river, thatched roof', light: 'clear early sunlight after mist', env: 'bamboo leaves sway, mist thins over the river', amb: 'river, a far temple bell' }
  };
  /* Khung chuẩn đo từ clip mẫu: hai người cùng trong khung, ngang đùi, đầu cao một phần năm khung, máy gần như đứng yên */
  B.KHUNG = {
    doi: (a, b) => [`Two shot from the thighs up, eye level, wide 16:9, ${a} on the left third and ${b} on the right third, bodies turned three quarters to each other, both whole faces clear and unobstructed, all hands and props visible, open landscape between and behind them, heads about one fifth of the picture height`, 'Hai người cùng khung, ngang đùi, mặt rõ cả hai'],
    mot: a => [`Medium shot from the thighs up, eye level, wide 16:9, ${a} a little off centre, whole face clear in three quarter view, both hands visible, the place open around`, 'Một người, ngang đùi'],
    toan: () => ['Wide shot, full bodies head to feet, the place clearly seen around them', 'Toàn cảnh']
  };
  B.VAI = { tu_hai: ['Từ Hải', '徐海', 'Tu Hai', 'Charon', 'Deep powerful male voice, slow and calm'], thuc_sinh: ['Thúc Sinh', '束生', 'Thuc Sinh', 'Puck', 'Soft hesitant male voice'], hoan_thu: ['Hoạn Thư', '宦氏', 'Hoan Thu', 'Kore', 'Elegant sharp female voice, controlled'], giac_duyen: ['Giác Duyên', '覺緣', 'Giac Duyen', 'Gacrux', 'Gentle mature female voice'], dam_tien: ['Đạm Tiên', '淡仙', 'Dam Tien', 'Aoede', 'Breathy distant female voice'], ma_giam_sinh: ['Mã Giám Sinh', '馬監生', 'Ma Giam Sinh', 'Fenrir', 'Oily flattering middle aged male voice'], tu_ba: ['Tú Bà', '秀媽', 'Tu Ba', 'Autonoe', 'Harsh middle aged female voice'], so_khanh: ['Sở Khanh', '楚卿', 'So Khanh', 'Zephyr', 'Smooth young male voice'] };
  B.LUAT = [
    'Phim ngắn 10 đến 14 cảnh, cả tập khoảng 60 đến 90 giây. Mỗi cảnh là một cú máy liền 3 đến 9 giây, không cắt.',
    'Quay như hai người đang nói chuyện thật: cả hai cùng trong khung, người này nói xong người kia đáp ngay trong cùng cảnh. Phần lớn cảnh có 2 lượt thoại, được phép 3 lượt nếu câu rất ngắn.',
    'Mỗi lượt một người nói một câu 3 đến 14 từ, tự nhiên như đối đáp ngoài đời, không kể lể, không đọc văn. Cả cảnh không quá 26 từ.',
    'Cảnh 1 là câu móc, nghe là muốn biết tiếp. Cứ 3 đến 4 cảnh phải có một chuyện mới: bị bắt gặp, một bí mật lộ ra, một câu hỏi khó, một món đồ đổi chủ.',
    'Câu sau đáp thẳng vào câu trước: hỏi, né, vặn lại, trêu, ngập ngừng, đồng ý.',
    'Người nói có cử chỉ chạm vào vật hoặc không gian: đưa, giấu, giật lại, quay đi, bước lùi, níu tay áo. Người nghe khép môi nhưng không đứng im: chớp mắt, quay đầu, đổi nét mặt, đưa tay.',
    'Ai đứng bên trái, ai bên phải thì giữ nguyên suốt các cảnh cùng nơi.',
    'Lời mang hơi xưa mà dễ hiểu: ta, nàng, chàng, công tử, tiểu thư. Cấm từ thời nay, tiếng lóng, tiếng Anh.',
    'Mọi việc phải nằm trong cốt truyện gốc. Được gộp ngày, thêm câu đùa, thêm phản ứng. Không thêm sự kiện lớn, không đổi tính cách, không đổi kết cục.',
    'Cài đúng một câu thơ gốc của Nguyễn Du vào chỗ đắt nhất, giữ nguyên văn.',
    'Mọi nhân vật là người trưởng thành, giữ lễ: không ôm hôn, không cảnh thân mật, không máu me.',
    'Cảnh cuối để lửng, khiến người xem muốn coi tập sau.' ];
  const PHAM = /\b(ok|okay|crush|hello|bye|sorry|chill|trend|video|tiktok)\b|anh yêu|em yêu|vợ yêu|cưng ơi|bạn trai|bạn gái|hôn môi|lên giường|cởi áo/i, demTu = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;
  const MAU = { ten: 'Tên tập', hoi: 'thoa', canh: [{ noi: 'tuong', khung: 'doi', nv: ['người bên trái', 'người bên phải'], mo: 'English. Opening pose: who is on the left, who is on the right, what each one holds and does.', viec: 'Một câu tiếng Việt tả việc trong cảnh', vat: 'gold hairpin with small pearls', thoai: [{ ai: 'kim_trong', loi: 'Câu thoại tiếng Việt', en: 'English subtitle', zh: '繁體字幕', sac: 'cảm xúc và cách nói', lam: 'English. What the speaker does while speaking and how the listener reacts.', cu_chi: ['dua', 'nghieng_dau'], dap: ['giat_minh', 'che_mat'], mat: 'am', mat_nghe: 'ngac' }] }] };
  /* Mã cử chỉ mà đoàn diễn viên vẽ tay diễn được */
  B.NET_MAT = { thuong: 'bình thản', am: 'ấm áp', vui: 'mừng', cuoi: 'cười tươi', tinh: 'tinh nghịch', lo: 'lo lắng', ngac: 'ngạc nhiên', so: 'hốt hoảng', then: 'e thẹn', buon: 'buồn', nghiem: 'nghiêm', thiet: 'tha thiết', hoi: 'dò hỏi', nghi: 'nghĩ ngợi', ngo: 'cảnh giác', chac: 'quả quyết' };
  B.CU_CHI = { cui_chao: 'chắp tay cúi chào', gat: 'gật đầu', lac: 'lắc đầu', nghieng_dau: 'nghiêng đầu', dua: 'đưa tay ra trước', dua_hai_tay: 'dâng bằng hai tay', rut_ve: 'rụt tay về', om_nguc: 'ôm vào ngực', dat_tim: 'đặt tay lên tim', cham_toc: 'chạm búi tóc', che_mat: 'nâng tay áo che mặt', che_cuoi: 'che miệng cười', suyt: 'ngón tay lên môi', chi: 'chỉ tay', vay: 'vẫy tay', niu: 'níu tay áo', cui_tim: 'cúi xuống tìm', giat_minh: 'giật mình lùi lại', ngoai: 'ngoái nhìn phía sau', nhin_len: 'ngước nhìn', nhin_xuong: 'nhìn xuống', cui_mat: 'cúi mặt đỏ má', ngam: 'giơ vật lên ngắm', nga: 'nghiêng người tới', nhon_chan: 'kiễng chân' };

  /* Đề bài cho mô hình viết */
  B.lenh = function (hoi, yeuCau = '') { const h = g.KIEU_COT[hoi], v = g.KIEU_CANH.vai;
    return `Bạn là agent Biên kịch của đội làm phim ngắn Truyện Kiều. Viết một tập phim ngắn dọc, nhân vật đối đáp qua lại như phim người ta hay xem trên TikTok.\n\nHỒI: ${h.ten}\nTrước đó: ${h.truoc}\nViệc xảy ra trong truyện gốc, theo thứ tự:\n${h.viec.map((x, i) => `${i + 1}. ${x}`).join('\n')}\nBắt buộc giữ: ${h.giu.join('; ')}.\nCâu thơ gốc phải cài nguyên văn: "${h.tho}"\nKết tập: ${h.ket}\n\nNHÂN VẬT được dùng: ${h.nv.map(id => `${id} (${(v[id] || {}).vi || B.VAI[id][0]})`).join(', ')}, và nguoi_ke (người kể, tối đa 1 câu ở cảnh cuối).\nNƠI QUAY được dùng: ${h.noi.map(n => `${n} (${B.NOI[n].vi})`).join(', ')}.\nKHUNG HÌNH: doi (hai người cùng khung, dùng cho mọi cảnh nói chuyện), mot (một người, chỉ cho cảnh mở và cảnh kết), toan (toàn cảnh, tối đa một lần).\n\nLUẬT\n${B.LUAT.map((x, i) => `${i + 1}. ${x}`).join('\n')}\n\nCỬ CHỈ: mỗi lượt thoại ghi cu_chi (người nói, 1 đến 3 mã) và dap (người nghe, 1 đến 2 mã), chọn trong: ${Object.entries(B.CU_CHI).map(([k, z]) => `${k} (${z})`).join(', ')}. Đổi cử chỉ liên tục, không lặp một mã hai lượt liền.\nNÉT MẶT: mỗi lượt ghi mat (nét mặt người nói) và mat_nghe (nét mặt người nghe), mỗi ô đúng một mã trong: ${Object.entries(B.NET_MAT).map(([k, z]) => `${k} (${z})`).join(', ')}.\nXƯNG HÔ: theo lễ xưa và độ thân. Trai gái mới gặp: chàng gọi tiểu thư, xưng tiểu sinh; nàng gọi công tử, xưng tôi. Thân rồi mới ta với nàng, chàng với thiếp hoặc em. Chị em ruột gọi chị, em. Cha mẹ gọi con. Không dùng anh yêu, bạn, tớ, mình.\n${yeuCau ? `\nNGƯỜI XEM MUỐN: ${yeuCau}\n` : ''}\nNgười nói phải có mặt trong nv. Nếu tiếng vọng từ ngoài khung thì thêm "ngoai": true vào lượt đó và không ghi người đó vào nv. Trong mo và lam gọi người bằng dáng và màu áo, không gọi tên.\nChỉ trả về một JSON đúng dạng này, không thêm chữ nào khác:\n${JSON.stringify(MAU)}`; };
  B.lenhSua = (tap, loi) => `Kịch bản dưới đây còn lỗi. Sửa đúng các lỗi, giữ phần còn lại, trả về trọn JSON.\nLỖI:\n${loi.map(x => '* ' + x).join('\n')}\nLUẬT:\n${B.LUAT.join('\n')}\nKỊCH BẢN:\n${JSON.stringify(tap)}`;
  B.docJSON = s => { const t = String(s), a = t.indexOf('{'), b = t.lastIndexOf('}'); if (a < 0 || b < a) throw new Error('Biên kịch chưa trả về kịch bản'); return JSON.parse(t.slice(a, b + 1)); };

  /* Đội Kiểm lời: trả danh sách lỗi bằng tiếng Việt, rỗng là đạt */
  B.kiem = function (tap) {
    const l = [], c = (tap && tap.canh) || [], h = g.KIEU_COT[tap && tap.hoi], bible = K.docBible(g.KIEU_BIBLE).character_dna; if (!h) return ['Không rõ hồi nào trong truyện gốc'];
    if (c.length < 8 || c.length > 16) l.push(`Có ${c.length} cảnh, cần 10 đến 14`);
    let luot = 0, doi = 0; const nguoi = new Set(), ben = {};
    c.forEach((x, i) => { const n = `Cảnh ${i + 1}`, th = x.thoai || [], nv = Array.isArray(x.nv) ? x.nv : []; luot += th.length;
      if (!B.NOI[x.noi]) l.push(`${n}: nơi quay ${x.noi} không có`); if (!B.KHUNG[x.khung]) l.push(`${n}: khung ${x.khung} không có`); if (!nv.length || nv.length > 3 || nv.some(id => !bible[id] || !h.nv.includes(id))) l.push(`${n}: nhân vật trong khung chưa đúng`);
      if (x.khung === 'doi' && nv.length < 2) l.push(`${n}: khung đôi phải có hai người`); if (x.khung === 'mot' && nv.length !== 1) l.push(`${n}: khung một người chỉ có một người`); if (!x.mo) l.push(`${n}: chưa tả tư thế mở cảnh`);
      if (nv.length === 2) { const k = x.noi + [...nv].sort().join(); if (ben[k] && ben[k] !== nv[0]) l.push(`${n}: hai người đổi bên trái phải so với cảnh trước`); ben[k] = nv[0]; }
      if (!th.length) l.push(`${n}: chưa có thoại`); if (th.length > 3) l.push(`${n}: ${th.length} lượt thoại, tối đa 3`); if (th.reduce((s, z) => s + demTu(z.loi), 0) > 26) l.push(`${n}: quá nhiều lời cho một cú máy`);
      if (new Set(th.filter(z => !z.ngoai && z.ai !== 'nguoi_ke').map(z => z.ai)).size > 1) doi++;
      th.forEach((z, j) => { const t = demTu(z.loi), m = `${n}, lượt ${j + 1}`; if (z.ai !== 'nguoi_ke') nguoi.add(z.ai); if (!t || t > 16) l.push(`${m}: câu ${t} từ, cần 3 đến 14`); if (!z.en || !z.zh) l.push(`${m}: thiếu phụ đề Anh hoặc Trung`); if (PHAM.test(z.loi)) l.push(`${m}: có từ không hợp thời hoặc không giữ lễ`); if ([].concat(z.cu_chi || [], z.dap || []).some(q => !B.CU_CHI[q])) l.push(`${m}: có mã cử chỉ ngoài danh sách`); if (demTu(z.lam) < 8) l.push(`${m}: chưa tả đủ cử chỉ`); if (z.ai !== 'nguoi_ke' && !z.ngoai && !nv.includes(z.ai)) l.push(`${m}: người nói không có trong khung`); if (j && th[j - 1].ai === z.ai) l.push(`${m}: một người nói hai lượt liền`); }); });
    if (nguoi.size < 2) l.push('Cần ít nhất hai người đối đáp'); if (doi < c.length * .45) l.push(`Mới ${doi} cảnh có hỏi đáp qua lại, cần hơn một nửa`); if (c[0] && c[0].thoai && c[0].thoai[0] && demTu(c[0].thoai[0].loi) > 13) l.push('Câu mở màn quá dài');
    const chuan = s => String(s || '').toLowerCase().normalize('NFC').replace(/[^\p{L}\s]/gu, '').replace(/\s+/g, ' ').trim(); if (!c.some(x => (x.thoai || []).some(z => chuan(z.loi).includes(chuan(h.tho)) || (demTu(z.loi) >= 6 && chuan(h.tho).includes(chuan(z.loi)))))) l.push('Chưa cài câu thơ gốc');
    return l;
  };

  /* Đưa tập phim vào kho cảnh chung. Mã cảnh là tiền tố cộng số, ví dụ T01. */
  B.nap = function (tap, ma) {
    const C = g.KIEU_CANH, bible = K.docBible(g.KIEU_BIBLE).character_dna, tt = (ma || 'T').toUpperCase(), k = 'tap_' + tt.toLowerCase(), TA = id => (K.comfy && K.comfy.TA[id]) || bible[id].ten;
    for (const [id, v] of Object.entries(B.VAI)) if (!C.vai[id]) C.vai[id] = { vi: v[0], zh: v[1], en: v[2], voice: v[3], giong: { vi: v[4], en: v[4], zh: v[4] }, giong_en: v[4] };
    C.shot = C.shot.filter(s => s.tap !== k);
    const hoa = z => z[0].toUpperCase() + z.slice(1);
    const ids = tap.canh.map((x, i) => { const id = tt + String(i + 1).padStart(2, '0'), n = B.NOI[x.noi], nv = x.nv, [ken, kvi] = B.KHUNG[x.khung](TA(nv[0]), nv[1] ? TA(nv[1]) : ''), d = p => x.thoai.map(z => ({ speaker_id: z.ai, text: z[p], lam: z.lam, ...(z.cu_chi ? { cu_chi: z.cu_chi } : {}), ...(z.dap ? { dap: z.dap } : {}), ...(z.sac ? { sac: z.sac } : {}), ...(z.mat ? { mat: z.mat } : {}), ...(z.mat_nghe ? { mat_nghe: z.mat_nghe } : {}), ...(z.ngoai ? { ngoai: true } : {}) }));
      C.shot.push({ id, tap: k, doi_thoai: true, canh: i + 1, cau: null, ten: hoa((x.viec || id).split(/[,.]/)[0]).slice(0, 34), noi: n.vi, nv, giay: 8, loi: { vi: d('loi'), en: d('en'), zh: d('zh') }, noi_en: n.en, khung_en: ken, khung_vi: kvi, fg: n.fg, mg: x.mo, bg: n.bg, light: n.light, props: x.vat || '', noi_that: true, hanh: x.viec || '', tt: x.thoai.map(z => z.sac).join('; '), act: x.thoai.map(z => z.lam).join(' ').replace(/\.$/, ''), env: n.env, env_vi: '', cam: 'The camera is almost still, only a very slow push in', cam_vi: 'Máy gần như đứng yên', sh: 'light stays even', amb: n.amb, amb_vi: '', end: 'The last line is finished, lips closed, eyes still on each other.', end_vi: 'Nói xong, môi khép, mắt vẫn nhìn nhau', noi_canh: 'cut_on_action', cx: [x.thoai[0] ? x.thoai[0].sac : '', .6], mieng_en: 'natural conversational mouth movement', mo: x.mo, nen: n.nen, vao: x.vao || .3, duoi: x.duoi || .5, it: 2.6 });
      return id; });
    /* Chuyển mờ đặt ở cuối cảnh trước chỗ đổi nơi */
    ids.forEach((id, i) => { const s = C.shot.find(z => z.id === id), sau = tap.canh[i + 1]; s.noi_canh = sau && sau.noi !== tap.canh[i].noi ? 'dissolve' : 'cut_on_action'; s.giay = K.giayVua(K.kenhThoai(s, 'vi'), 'vi', true); });
    const ng = `Lời do agent Biên kịch viết, bám cốt truyện Nguyễn Du, hồi ${g.KIEU_COT[tap.hoi].ten}`;
    C.doan[k] = { ten: tap.ten, phim_ngan: true, ban: { vi: { ten: 'Bản Việt', nguon: ng, thu_tu: ids }, zh: { ten: 'Bản Trung', nguon: ng, thu_tu: ids }, en: { ten: 'Bản Anh', nguon: ng, thu_tu: ids } } }; return k;
  };

  /* Vòng làm việc: viết, soát, sửa tối đa 3 lần. hoi_may(prompt) trả chữ của mô hình. */
  B.viet = async function ({ hoi, yeuCau, may, bao = () => {} }) {
    bao(`Đọc cốt truyện hồi ${g.KIEU_COT[hoi].ten}, viết lời đối đáp`); let tap = B.docJSON(await may(B.lenh(hoi, yeuCau))), loi = [];
    for (let i = 1; i <= 3; i++) { tap.hoi = hoi; loi = B.kiem(tap); if (!loi.length) break; bao(`Soát thấy ${loi.length} chỗ, viết lại lần ${i}`); if (i < 3) tap = B.docJSON(await may(B.lenhSua(tap, loi))); }
    if (loi.length) throw new Error('Kịch bản chưa đạt: ' + loi.slice(0, 3).join('; ')); return tap;
  };
  if (typeof module !== 'undefined') module.exports = B;
})(typeof globalThis !== 'undefined' ? globalThis : window);
