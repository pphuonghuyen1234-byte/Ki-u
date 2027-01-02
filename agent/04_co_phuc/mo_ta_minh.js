/* mo_ta_minh.js: hồ sơ ngoại hình đã khóa của 25 nhân vật ở bản 金雲翹傳, ba thứ tiếng, khớp với nét vẽ trong minh_phuc.js.
   Mỗi người: [tên phiên âm, tả tiếng Việt, tả tiếng Anh, tả tiếng Trung] */
(function (g) {
  const K = g.KIEU, A = K && K.giapPhuc; if (!A || !A.MINH) return;
  A.MO_TA_MINH = {
    thuy_kieu: ['Wang Cuiqiao', 'Áo khoác phi phong màu ngọc thêu mai và bướm, áo dài trong cổ lót trắng, váy mã diện đỏ hai dải chỉ vàng, búi cao, trâm đá xanh', 'Jade open coat (pifeng) with plum blossom and butterflies, inner jacket with a white collar guard, red horse face skirt with two gold woven bands, high bun with blue stone pins', '玉色披風，繡梅花蝴蝶；內著長襖，綴白護領；紅色馬面裙，織金雙襴；高髻，插藍石簪'],
    thuy_van: ['Wang Cuiyun', 'Áo dài giao lĩnh hồng đào khép kín dệt mẫu đơn, cổ tay viền gấm, váy mã diện xanh lục, búi cao, trâm vàng', 'Closed peach long jacket woven with peonies, brocade cuffs, green horse face skirt, high bun with gold pins', '桃色交領長襖，織牡丹，袖口鑲錦；綠色馬面裙；高髻金簪'],
    kim_trong: ['Jin Zhong', 'Đạo bào xanh nhạt tay rộng, lụa dệt chìm mây, cổ lót trắng, dây tơ, ngọc bội, mũ sa đen', 'Pale blue scholar’s robe (daopao) with wide sleeves and woven clouds, white collar guard, silk cord, jade pendant, black gauze cap', '淺藍道袍，大袖暗雲紋，白護領，絲絛佩玉，戴黑紗飄飄巾'],
    vuong_quan: ['Wang Guan', 'Đạo bào vàng rơm tay rộng, cổ lót trắng, dây tơ nâu, mũ sa nâu đen', 'Straw coloured scholar’s robe with wide sleeves, white collar guard, brown silk cord, dark gauze cap', '秋香色道袍，大袖，白護領，褐色絲絛，戴紗巾'],
    thuc_sinh: ['Shu Shou', 'Đạo bào tím khói, cổ lót trắng, dây tơ vàng, mũ vuông nóc bằng', 'Smoky purple robe, white collar guard, gold silk cord, flat topped square cap', '煙紫道袍，白護領，金色絲絛，戴方巾'],
    hoan_thu: ['Lady Huan', 'Phi phong đỏ thêu mẫu đơn vàng, áo trong trắng ngà, váy mã diện chàm, chụp búi lưới vàng, trâm đá đỏ', 'Red open coat with gold peonies, ivory inner jacket, indigo horse face skirt, gold mesh hair cap (diji), red stone pins', '大紅披風繡金牡丹，內著象牙色長襖，靛青馬面裙，戴金絲䯼髻，紅寶石簪'],
    tu_hai: ['Xu Hai', 'Áo duệ tát đỏ xếp ly từ eo, dải hoa chỉ vàng ở vai, gối và gấu, đai đầu hổ, mũ vành rộng; ra trận mặc giáp vảy', 'Red yesa robe pleated from the waist, gold woven bands at shoulder, knee and hem, tiger head belt, wide brimmed hat; scale armour in battle', '大紅曳撒，腰下打褶，肩膝下襬織金襴，虎頭革帶，戴大帽；臨陣則披鱗甲'],
    ma_giam_sinh: ['Ma Jiansheng', 'Đạo bào màu rêu, cổ lót trắng, dây tơ đỏ, mũ vuông cao, giả dáng người có học', 'Moss green robe, white collar guard, red cord, tall square cap; a trader posing as a scholar', '苔綠道袍，白護領，紅絲絛，戴高方巾，假充斯文'],
    so_khanh: ['Chu Qing', 'Đạo bào tím hồng nhạt, dây tơ mận, giày tím, mũ sa tím', 'Pale mauve robe, plum silk cord, purple shoes, purple gauze cap', '淺藕荷色道袍，梅紅絲絛，紫履，戴紫紗巾'],
    tu_ba: ['Madam Xiu', 'Phi phong tím hoa san hô, áo trong vàng nghệ, váy mã diện lục, hoa đỏ và trâm vàng', 'Purple open coat with coral flowers, turmeric inner jacket, green horse face skirt, red flower and gold pins', '紫色披風繡珊瑚色花，內著薑黃長襖，綠色馬面裙，紅花金簪'],
    giac_duyen: ['Jueyuan', 'Áo ni xám nâu trơn, cổ chéo, tay rộng, khăn trùm đầu', 'Plain grey brown nun’s robe, crossed collar, wide sleeves, head covering', '灰褐素面僧衣，交領寬袖，戴頭巾'],
    dam_tien: ['Liu Danxian', 'Áo dài xanh trắng hoa mai nhạt, váy mã diện cùng tông, búi cao, trâm đá xanh', 'Pale blue white long jacket with faint plum blossom, matching horse face skirt, high bun, blue stone pins', '淡青白長襖，隱現梅花，同色馬面裙，高髻藍石簪'],
    vuong_ong: ['Squire Wang', 'Đạo bào nâu xám, cổ lót trắng, dây tơ vàng, mũ vuông, râu bạc', 'Grey brown robe, white collar guard, gold cord, square cap, white beard', '灰褐道袍，白護領，金色絲絛，戴方巾，白鬚'],
    vuong_ba: ['Lady Wang', 'Áo dài nâu hoa mai, váy mã diện xanh chàm xám, chụp búi lưới vàng, trâm vàng', 'Brown long jacket with plum blossom, slate blue horse face skirt, gold mesh hair cap, gold pins', '褐色長襖織梅花，青灰馬面裙，戴金絲䯼髻，金簪'],
    chung_cong: ['Constable Zhong', 'Áo dài chàm tay vừa, dây lưng đỏ, mũ sa đen của nha lại', 'Indigo robe with moderate sleeves, red cord, black gauze cap of a yamen clerk', '靛藍直身，窄袖，紅絲絛，戴黑紗巾'],
    ma_kieu: ['Ma Jiao', 'Phi phong hồng sen, áo trong trắng, váy mã diện xanh lam, búi cao, trâm vàng', 'Lotus pink open coat, white inner jacket, blue horse face skirt, high bun with gold pins', '藕粉披風，白色長襖，藍色馬面裙，高髻金簪'],
    thuc_ong: ['Old Master Shu', 'Đạo bào nâu đất, dây tơ vàng, ngọc bội, mũ vuông nâu', 'Earth brown robe, gold cord, jade pendant, brown square cap', '赭褐道袍，金色絲絛，佩玉，戴褐色方巾'],
    quan_phu: ['The Prefect', 'Áo cổ tròn xanh lam có bổ tử hình chim trước ngực, đai ngọc, mũ cánh chuồn', 'Blue round collared official robe with a bird rank badge, jade belt, winged black hat', '藍色團領衫，胸前禽鳥補子，玉帶，戴烏紗帽'],
    khuyen: ['Huan Quan, servant', 'Áo ngắn nâu đất quá gối, tay hẹp, dây lưng đỏ, mũ nhỏ sáu múi', 'Knee length brown robe, narrow sleeves, red cord, small six panel cap', '褐色短衣，窄袖，紅帶，戴小帽'],
    ung: ['Huan Ying, servant', 'Áo ngắn chàm bạc quá gối, tay hẹp, mũ nhỏ sáu múi', 'Knee length faded blue robe, narrow sleeves, small six panel cap', '灰藍短衣，窄袖，戴小帽'],
    hoan_ba: ['Lady Dowager Huan', 'Phi phong tía thêu hoa vàng, áo trong vàng, váy mã diện đỏ nâu, chụp búi lưới vàng đủ trâm', 'Deep purple open coat with gold flowers, golden inner jacket, russet horse face skirt, gold mesh hair cap with full pins', '深紫披風繡金花，內著黃色長襖，赭紅馬面裙，戴金絲䯼髻，滿插簪釵'],
    quan_gia: ['The housekeeper', 'Áo vải xám lục trơn, váy nâu, khăn vải quấn đầu', 'Plain grey green cloth jacket, brown skirt, cloth head wrap', '灰綠素布襖，褐裙，布帕包頭'],
    bac_ba: ['Madam Bo', 'Phi phong lam tím, áo trong vàng nhạt, váy mã diện đỏ mận', 'Blue violet open coat, pale yellow inner jacket, plum red horse face skirt', '藍紫披風，淡黃長襖，梅紅馬面裙'],
    bac_hanh: ['Bo Xing', 'Áo dài xanh rêu tay vừa của lái buôn, dây lưng cam, mũ nhỏ', 'Merchant’s moss green robe with moderate sleeves, orange cord, small cap', '苔綠直身，窄袖，橙色帶，戴小帽'],
    ho_ton_hien: ['Hu Zongxian', 'Áo quan đỏ cổ tròn có bổ tử, đai ngọc, mũ cánh chuồn', 'Red round collared official robe with a rank badge, jade belt, winged black hat', '大紅團領衫，胸背補子，玉帶，戴烏紗帽']
  };
  const hex = m => '#' + m.map(z => Math.max(0, Math.min(255, z | 0)).toString(16).padStart(2, '0')).join('');
  A.mauMinh = id => { const b = A.BO[A.MINH[id] || (id === 'quan_phu' ? 'moi_quan_phu' : '')]; if (!b || !b.mau) return []; const m = b.mau; return [m.ngoai, m.thuong || m.dai, m.trong && String(m.trong) !== String(m.ngoai) ? m.trong : m.lot].filter(Boolean).map(hex); };
})(typeof globalThis !== 'undefined' ? globalThis : window);
