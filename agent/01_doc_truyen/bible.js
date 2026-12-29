/* Chép nguyên từ kieu_visual_dna_bible.json để bấm đúp vẫn mở được. */
(function(g){g.KIEU_BIBLE={
 "schema": "kieu_visual_dna_bible",
 "version": "1.2",
 "date": "27 tháng 12 năm 2026",
 "project": "Kiều: Two Shores (翘·两岸)",
 "status": "theo bộ nhận diện nhóm gửi ngày 27/12",
 "reference_sheet": "Bộ nhân vật Truyện Kiều, 12 nhân vật, ảnh nhóm gửi ngày 24 tháng 12 năm 2026",
 "art_direction": {
  "style_en": "Hand painted storybook film in semi realistic watercolor on textured Vietnamese Do paper, fine ink line art of even weight, soft transparent washes, visible paper fibre, natural adult faces with a light blush on the cheeks, delicate cloth patterns, soft pastel palette of jade green, dusty rose, twilight amber and muted gold, clean museum grade illustration.",
  "scenery_en": "Weeping willow leaning in from the upper left, flowering peach branches from the upper right, a calm stream with ripple rings and soft reflections, an arched wooden bridge in the middle distance, pale layered hills, an earth path with small spring flowers.",
  "light_hex": "#E9B872",
  "paper_hex": "#F3E6CF",
  "clean_rule_en": "The picture contains only painted subjects and bare paper: no writing, no letters, no numbers, no labels, no colour swatches, no border, no watermark. Colour codes are guidance for the brush and are never written on the picture."
 },
 "costume_rule": {
  "period": "Thế kỷ 18, Lê Trung Hưng đến Nguyễn sơ",
  "allowed": [
   "áo giao lĩnh",
   "áo đối khâm",
   "yếm",
   "khăn đóng kiểu vấn tay",
   "trâm ngọc hoặc vàng",
   "kiềng bạc"
  ],
  "forbidden": [
   "cổ trang tiên hiệp",
   "cắt dán ảnh hoặc clip có sẵn vào khung hình",
   "Hán phục hiện đại",
   "mũ cánh chuồn cho người không làm quan",
   "dải lụa bay"
  ],
  "note": "Khăn đóng đúc sẵn chỉ phổ biến từ đầu thế kỷ 20, nên prompt tả khăn quấn bằng tay. Truyện đặt bối cảnh năm Gia Tĩnh triều Minh (câu 9); mặc phục trang Việt là lựa chọn chuyển thể của nhóm."
 },
 "color_rule": {
  "hex_locked": "Mã khóa, dùng cho nét đậm và nếp gấp",
  "hex_wash": "Mã khóa pha loãng còn 32 phần trăm trên nền giấy dó, dùng cho mảng áo khi use là wash",
  "check": "Màu đo trên áo phải nằm trong dải từ hex_wash đến hex_locked, lệch ΔE2000 không quá 10 (ngưỡng đề xuất)"
 },
 "age_rule": "Mọi nhân vật được vẽ là người trưởng thành.",
 "negative_constraints_common": [
  "no text, letters, numbers, labels or captions on the picture",
  "no watermark or logo added to the design",
  "no xianxia or immortal fantasy costume",
  "no modern hanfu",
  "no floating ribbons or flying shawls",
  "no chibi, no anime, no block or geometric figures",
  "no 3D render, no photo look, no plastic skin",
  "no change of face, hairstyle or robe colour between views",
  "no extra fingers or broken hands"
 ],
 "text_edition": "Truyện Kiều bản 3254 câu, chữ dùng theo bản quốc ngữ phổ thông; nhóm nên ghi rõ bản in dùng làm chuẩn",
 "characters": [
  {
   "character_id": "thuy_kieu",
   "name_vi": "Thúy Kiều",
   "name_en": "Thuy Kieu",
   "role": "Nhân vật chính, chị cả nhà họ Vương",
   "source_verses": [
    {
     "line": 25,
     "text": "Làn thu thủy, nét xuân sơn,"
    },
    {
     "line": 26,
     "text": "Hoa ghen thua thắm, liễu hờn kém xanh."
    },
    {
     "line": 32,
     "text": "Nghề riêng ăn đứt Hồ cầm một trương."
    }
   ],
   "dna_vi": {
    "guong_mat": "Trái xoan thon, cằm nhỏ tròn mềm, má hồng nhẹ, mặt dài hơn Thúy Vân, môi san hô nhỏ khóe hơi nhếch",
    "anh_mat": "Mắt hạnh nhân dài vừa, tròng đen sâu, viền nâu mềm, phấn hồng ở đuôi, ánh nhìn nghiêng dịu, mày mềm hơi ngang",
    "dang_nguoi": "Mảnh, cổ cao, vai xuôi; người trưởng thành trẻ, khoảng hai mươi",
    "toc": "Đen dài, chải bồng, búi hai thùy lệch sau đỉnh đầu, vài sợi mảnh thả ngoài viền má, phần sau buông qua eo",
    "phuc_trang": [
     "Yếm lụa",
     "Áo giao lĩnh hồng đất dài chấm gót, cổ chéo, vạt trái đè vạt phải, cổ trong màu kem",
     "Áo đối khâm xanh ngọc bạc hà nhạt, tay rộng lót kem, sen trắng vẽ màu nước",
     "Váy cùng màu áo, nếp buông thẳng",
     "Đai hồng đất thắt nơ nhỏ, hai sợi dây mảnh"
    ],
    "phu_kien": [
     "Hoa ngọc năm cánh cài búi, tua chuỗi hạt ngắn",
     "Khuyên tai chuỗi hạt ngọc"
    ],
    "vat_pham": "Quạt giấy gập; đàn tỳ bà bốn dây chỉ trong cảnh gảy đàn"
   },
   "dna_en": {
    "face": "slender oval face with a small soft rounded chin, light rose blush, longer than Thuy Van's, small coral lips with gently lifted corners",
    "eyes": "medium long almond eyes with deep dark irises, soft brown lash line and rose shadow at the outer corner, a gentle sideways gaze, soft nearly level brows",
    "body": "slim young adult woman of about twenty, long neck, sloping shoulders, quiet upright posture",
    "hair": "long black hair combed back softly into a two lobed bun set behind the crown, a few fine strands loose outside the cheek, the rest falling past the waist",
    "garment_layers": [
     "silk yem halter bodice",
     "dusty rose ao giao linh, long cross collar robe with an ivory inner collar, wearer's left panel over right forming the letter y",
     "pale mint jade ao doi kham, open front outer coat with wide sleeves lined in ivory, painted with faint white lotus in watercolor",
     "skirt in the same dusty rose with soft straight folds reaching the heels",
     "dusty rose sash tied in a small bow with two thin cords"
    ],
    "accessories": [
     "pale jade five petal flower hairpin with a short bead tassel",
     "small jade bead drop earrings"
    ],
    "signature_item": "closed paper fan in both hands, a four string ty ba lute only in music scenes"
   },
   "colors": [
    {
     "area_vi": "Áo khoác ngoài",
     "name_vi": "ngọc bạc hà nhạt",
     "name_en": "pale mint jade",
     "hex_locked": "#C6D4C6",
     "hex_wash": "#DCE6DA",
     "use": "full",
     "source": "nhóm khóa lại tối 27/12 theo tranh mẫu"
    },
    {
     "area_vi": "Áo giao lĩnh, váy",
     "name_vi": "hồng đất",
     "name_en": "dusty rose",
     "hex_locked": "#DAA6A7",
     "hex_wash": "#EBCFCC",
     "use": "full",
     "source": "nhóm khóa lại tối 27/12 theo tranh mẫu"
    },
    {
     "area_vi": "Đai nơ",
     "name_vi": "hồng đất đậm",
     "name_en": "deep dusty rose",
     "hex_locked": "#CC8E92",
     "hex_wash": "#E2BDBE",
     "use": "full",
     "source": "nhóm khóa lại tối 27/12 theo tranh mẫu"
    },
    {
     "area_vi": "Cổ trong, lót tay áo",
     "name_vi": "kem",
     "name_en": "ivory",
     "hex_locked": "#F3EAD8",
     "hex_wash": "#F8F2E6",
     "use": "full",
     "source": "nhóm khóa lại tối 27/12 theo tranh mẫu"
    }
   ],
   "corrections_from_sheet": [
    "Khóa lại ngày 27/12 theo bộ nhận diện 12 gương mặt của nhóm. Khối đầu ba chiều của nhân vật nằm trong connectors/dau3.js, màu vải trong connectors/y_phuc.js."
   ]
  },
  {
   "character_id": "thuy_van",
   "name_vi": "Thúy Vân",
   "name_en": "Thuy Van",
   "role": "Em gái Kiều",
   "source_verses": [
    {
     "line": 20,
     "text": "Khuôn trăng đầy đặn, nét ngài nở nang."
    },
    {
     "line": 21,
     "text": "Hoa cười ngọc thốt đoan trang,"
    },
    {
     "line": 22,
     "text": "Mây thua nước tóc, tuyết nhường màu da."
    }
   ],
   "dna_vi": {
    "guong_mat": "Tròn đầy như trăng, má bầu bĩnh, cằm tròn phúc hậu, không góc cạnh",
    "anh_mat": "Mắt bồ câu tròn to hơn Kiều, đuôi hơi cụp, mày ngài dày cong đều, hai đầu mày thoáng rộng",
    "dang_nguoi": "Đầy đặn hơn Kiều, dáng đứng thong thả; trưởng thành trẻ",
    "toc": "Đen dày, búi gọn thấp, ít tóc mai",
    "phuc_trang": [
     "Yếm hồng",
     "Áo giao lĩnh lụa trắng ngà",
     "Áo đối khâm hồng phấn, hoa lá thêu mờ",
     "Thường nâu xếp ly dài chấm gót",
     "Dải thắt eo xanh ngọc nhạt"
    ],
    "phu_kien": [
     "Dải hạt ngọc trắng ôm đỉnh trán",
     "Hoa cài nhỏ bên trái"
    ],
    "vat_pham": "Quạt tròn thêu hoa"
   },
   "dna_en": {
    "face": "full round moon face with plump cheeks and a soft round chin, no sharp angles",
    "eyes": "round dove eyes larger than Kieu's with slightly drooping outer corners, thick evenly curved brows set wide apart",
    "body": "young adult woman, fuller figure than her sister, relaxed posture",
    "hair": "thick black hair in a neat low bun with very few loose strands",
    "garment_layers": [
     "pink yem halter bodice",
     "ivory silk ao giao linh, cross collar robe",
     "powder pink ao doi kham, open front outer coat with faint leaf embroidery",
     "long pleated brown skirt reaching the heels",
     "pale jade cloth sash"
    ],
    "accessories": [
     "band of white pearls across the top of the forehead",
     "small flower pinned on the left"
    ],
    "signature_item": "round silk fan painted with flowers"
   },
   "colors": [
    {
     "area_vi": "Áo khoác ngoài",
     "name_vi": "hồng phấn",
     "name_en": "powder pink",
     "hex_locked": "#E6C0BE",
     "hex_wash": "#EEDACB",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    },
    {
     "area_vi": "Áo giao lĩnh",
     "name_vi": "trắng ngà",
     "name_en": "silk ivory",
     "hex_locked": "#F4E8D3",
     "hex_wash": "#F3E8D2",
     "use": "wash",
     "source": "nhóm khóa ngày 27/12"
    },
    {
     "area_vi": "Dải thắt eo",
     "name_vi": "ngọc nhạt",
     "name_en": "pale jade",
     "hex_locked": "#84AC98",
     "hex_wash": "#CBD2BD",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    }
   ],
   "corrections_from_sheet": [
    "Khóa lại ngày 27/12 theo bộ nhận diện 12 gương mặt của nhóm. Khối đầu ba chiều của nhân vật nằm trong connectors/dau3.js, màu vải trong connectors/y_phuc.js."
   ]
  },
  {
   "character_id": "kim_trong",
   "name_vi": "Kim Trọng",
   "name_en": "Kim Trong",
   "role": "Thư sinh, bạn học của Vương Quan",
   "source_verses": [
    {
     "line": 139,
     "text": "Tuyết in sắc ngựa câu giòn,"
    },
    {
     "line": 140,
     "text": "Cỏ pha màu áo nhuộm non da trời."
    },
    {
     "line": 152,
     "text": "Vào trong phong nhã, ra ngoài hào hoa."
    }
   ],
   "dna_vi": {
    "guong_mat": "Dài chữ điền thanh tú, hàm vuông nhẹ bo gọn, cằm rõ khối, không râu",
    "anh_mat": "Mắt sáng, dài và hẹp, điềm đạm ấm áp, mày kiếm rậm vừa hơi xếch đuôi",
    "dang_nguoi": "Cao, thẳng lưng, cử chỉ nhẹ",
    "toc": "Đen, gọn trong khăn vấn chàm xếp lớp",
    "phuc_trang": [
     "Cổ lót trắng ngà",
     "Áo giao lĩnh xanh chàm trầm, cổ và cửa tay viền chàm đậm, tà xẻ hai bên",
     "Đai lưng vàng đồng mờ",
     "Quần lụa trắng ống rộng, hài vải"
    ],
    "phu_kien": [
     "Khăn vấn chàm xếp lớp gọn, cầm quạt giấy nan tre"
    ],
    "vat_pham": "Dây cương và con ngựa trắng"
   },
   "dna_en": {
    "face": "long refined square face, gently squared rounded jaw, clear chin, clean shaven",
    "eyes": "bright long narrow eyes, calm and warm, medium thick sword brows slightly lifted at the ends",
    "body": "tall upright young adult man, light courteous gestures",
    "hair": "black hair hidden in a neatly layered indigo turban",
    "garment_layers": [
     "ivory white inner collar",
     "deep indigo blue ao giao linh, cross collar robe with darker indigo collar and cuffs, side slits",
     "antique gold sash",
     "wide white silk trousers and cloth shoes"
    ],
    "accessories": [
     "layered indigo turban wrapped by hand, bamboo ribbed paper fan"
    ],
    "signature_item": "leather reins of a white horse with a simple brown bridle"
   },
   "colors": [
    {
     "area_vi": "Áo chính",
     "name_vi": "xanh chàm trầm",
     "name_en": "deep indigo blue",
     "hex_locked": "#7084A6",
     "hex_wash": "#C4C4C2",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    },
    {
     "area_vi": "Cổ, cửa tay, khăn",
     "name_vi": "chàm đậm",
     "name_en": "dark indigo",
     "hex_locked": "#344262",
     "hex_wash": "#AEACAA",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    },
    {
     "area_vi": "Đai lưng",
     "name_vi": "vàng đồng mờ",
     "name_en": "antique gold",
     "hex_locked": "#B8862F",
     "hex_wash": "#DEC597",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    }
   ],
   "corrections_from_sheet": [
    "Khóa lại ngày 27/12 theo bộ nhận diện 12 gương mặt của nhóm. Khối đầu ba chiều của nhân vật nằm trong connectors/dau3.js, màu vải trong connectors/y_phuc.js."
   ]
  },
  {
   "character_id": "vuong_quan",
   "name_vi": "Vương Quan",
   "name_en": "Vuong Quan",
   "role": "Em trai út, học trò",
   "source_verses": [
    {
     "line": 13,
     "text": "Một trai con thứ rốt lòng,"
    },
    {
     "line": 14,
     "text": "Vương Quan là chữ, nối dòng nho gia."
    }
   ],
   "dna_vi": {
    "guong_mat": "Ngắn và tròn hơn Kim Trọng chừng 8 phần trăm, hàm mềm, nét thiếu niên, không râu",
    "anh_mat": "Mắt to sáng, trong trẻo, linh hoạt, mày thẳng thanh mảnh",
    "dang_nguoi": "Thấp hơn Kim Trọng một chút, nhanh nhẹn; trưởng thành trẻ",
    "toc": "Đen, búi nhỏ trong khăn vấn",
    "phuc_trang": [
     "Cổ lót trắng ngà",
     "Áo giao lĩnh vàng hổ phách nhạt, cổ và cửa tay viền xanh ngọc",
     "Thắt lưng xanh ngọc",
     "Quần lụa trắng, hài vải"
    ],
    "phu_kien": [
     "Khăn vấn xanh ngọc gọn nhẹ"
    ],
    "vat_pham": "Cuộn giấy"
   },
   "dna_en": {
    "face": "youthful face about eight percent shorter and rounder than Kim Trong, soft jawline, clean shaven",
    "eyes": "large clear lively eyes, thin straight brows",
    "body": "young adult man, a little shorter than Kim Trong, lively",
    "hair": "black hair in a small bun inside a light turban",
    "garment_layers": [
     "ivory white inner collar",
     "pale amber ao giao linh, cross collar robe with jade green collar and cuffs",
     "jade green sash",
     "white silk trousers and cloth shoes"
    ],
    "accessories": [
     "light jade green turban wrapped by hand"
    ],
    "signature_item": "a paper scroll"
   },
   "colors": [
    {
     "area_vi": "Áo chính",
     "name_vi": "vàng hổ phách nhạt",
     "name_en": "pale amber",
     "hex_locked": "#E6C68C",
     "hex_wash": "#EEDCB9",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    },
    {
     "area_vi": "Viền, thắt lưng, khăn",
     "name_vi": "xanh ngọc",
     "name_en": "soft jade green",
     "hex_locked": "#68927C",
     "hex_wash": "#C1C9B3",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    },
    {
     "area_vi": "Áo lót",
     "name_vi": "ngà",
     "name_en": "ivory",
     "hex_locked": "#F4ECD8",
     "hex_wash": "#F3E9D4",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    }
   ],
   "corrections_from_sheet": [
    "Khóa lại ngày 27/12 theo bộ nhận diện 12 gương mặt của nhóm. Khối đầu ba chiều của nhân vật nằm trong connectors/dau3.js, màu vải trong connectors/y_phuc.js."
   ]
  },
  {
   "character_id": "tu_hai",
   "name_vi": "Từ Hải",
   "name_en": "Tu Hai",
   "role": "Người anh hùng",
   "source_verses": [
    {
     "line": 2167,
     "text": "Râu hùm, hàm én, mày ngài,"
    },
    {
     "line": 2168,
     "text": "Vai năm tấc rộng, thân mười thước cao."
    },
    {
     "line": 2174,
     "text": "Gươm đàn nửa gánh, non sông một chèo."
    }
   ],
   "dna_vi": {
    "guong_mat": "Vuông rộng chữ điền, gò má cao, hàm bạnh, cổ to, râu quai nón tỉa gọn",
    "anh_mat": "Mắt hổ sắc, nhìn thẳng, mày ngài rậm dài xếch mạnh",
    "dang_nguoi": "Rất cao, vai rất rộng, đứng vững",
    "toc": "Đen, búi cao chắc, quấn khăn đỏ gạch",
    "phuc_trang": [
     "Cổ lót trắng ngà",
     "Áo giao lĩnh gấm vàng đồng sẫm, viền đỏ gạch trầm",
     "Đai lưng đỏ gạch bản rộng",
     "Quần xám đá, ủng vải"
    ],
    "phu_kien": [
     "Khăn đỏ gạch quấn trán",
     "Thanh đao chuôi quấn dây, chặn tay vàng đồng"
    ],
    "vat_pham": "Một thanh gươm thẳng"
   },
   "dna_en": {
    "face": "broad square face, high cheekbones, strong flared jaw, thick neck, neatly trimmed full beard",
    "eyes": "sharp tiger eyes with a direct gaze, long thick strongly slanted brows",
    "body": "very tall powerful man, extremely broad shoulders, planted stance",
    "hair": "black hair in a firm high topknot with a brick red band",
    "garment_layers": [
     "ivory white inner collar",
     "dark bronze brocade ao giao linh with deep brick red borders",
     "wide brick red sash",
     "stone grey trousers and cloth boots"
    ],
    "accessories": [
     "brick red headband",
     "sabre with corded grip and bronze guard"
    ],
    "signature_item": "one straight sword"
   },
   "colors": [
    {
     "area_vi": "Áo chính",
     "name_vi": "vàng đồng sẫm",
     "name_en": "dark bronze",
     "hex_locked": "#966E3E",
     "hex_wash": "#D2BC9D",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    },
    {
     "area_vi": "Viền, đai, khăn",
     "name_vi": "đỏ gạch trầm",
     "name_en": "deep brick red",
     "hex_locked": "#8E3B2E",
     "hex_wash": "#CFAA97",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    },
    {
     "area_vi": "Quần",
     "name_vi": "xám đá",
     "name_en": "stone grey",
     "hex_locked": "#5C524A",
     "hex_wash": "#BDB2A1",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    }
   ],
   "corrections_from_sheet": [
    "Khóa lại ngày 27/12 theo bộ nhận diện 12 gương mặt của nhóm. Khối đầu ba chiều của nhân vật nằm trong connectors/dau3.js, màu vải trong connectors/y_phuc.js."
   ]
  },
  {
   "character_id": "thuc_sinh",
   "name_vi": "Thúc Sinh",
   "name_en": "Thuc Sinh",
   "role": "Con nhà buôn, có học",
   "source_verses": [
    {
     "line": 1275,
     "text": "Khách du bỗng có một người,"
    },
    {
     "line": 1276,
     "text": "Kỳ Tâm họ Thúc cũng nòi thư hương."
    }
   ],
   "dna_vi": {
    "guong_mat": "Tròn đầy, hơi ngắn, nét mềm, cằm hơi lùi, không râu",
    "anh_mat": "Mắt hơi nhỏ, dịu, hay do dự, mày cong nhẹ",
    "dang_nguoi": "Tầm thước, vai hơi thu",
    "toc": "Đen, gọn trong khăn vấn nâu trầm",
    "phuc_trang": [
     "Cổ lót trắng ngà",
     "Áo giao lĩnh gấm vàng hổ phách, hoa chìm",
     "Thắt lưng nâu trầm",
     "Quần lụa trắng, hài vải"
    ],
    "phu_kien": [
     "Khăn vấn nâu trầm",
     "Ngọc bội nhỏ"
    ],
    "vat_pham": "Quạt giấy"
   },
   "dna_en": {
    "face": "full rather short soft face with a slightly receding chin, clean shaven",
    "eyes": "rather small gentle hesitant eyes, lightly curved brows",
    "body": "average height adult man, shoulders slightly drawn in",
    "hair": "black hair inside a deep brown turban",
    "garment_layers": [
     "ivory white inner collar",
     "amber brocade ao giao linh with faint tone on tone flowers",
     "deep brown sash",
     "white silk trousers and cloth shoes"
    ],
    "accessories": [
     "deep brown turban wrapped by hand",
     "small jade waist pendant"
    ],
    "signature_item": "folding paper fan"
   },
   "colors": [
    {
     "area_vi": "Áo chính",
     "name_vi": "vàng hổ phách",
     "name_en": "warm amber",
     "hex_locked": "#E2C286",
     "hex_wash": "#EDDAB7",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    },
    {
     "area_vi": "Viền, thắt lưng, khăn",
     "name_vi": "nâu trầm",
     "name_en": "deep brown",
     "hex_locked": "#926436",
     "hex_wash": "#D0B89A",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    },
    {
     "area_vi": "Áo lót",
     "name_vi": "ngà",
     "name_en": "ivory",
     "hex_locked": "#F4ECD8",
     "hex_wash": "#F3E9D4",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    }
   ],
   "corrections_from_sheet": [
    "Khóa lại ngày 27/12 theo bộ nhận diện 12 gương mặt của nhóm. Khối đầu ba chiều của nhân vật nằm trong connectors/dau3.js, màu vải trong connectors/y_phuc.js."
   ]
  },
  {
   "character_id": "hoan_thu",
   "name_vi": "Hoạn Thư",
   "name_en": "Hoan Thu",
   "role": "Vợ cả Thúc Sinh, con quan Lại bộ",
   "source_verses": [
    {
     "line": 1529,
     "text": "Vốn dòng họ Hoạn danh gia,"
    },
    {
     "line": 1815,
     "text": "Bề ngoài thơn thớt nói cười,"
    },
    {
     "line": 1816,
     "text": "Mà trong nham hiểm giết người không dao."
    }
   ],
   "dna_vi": {
    "guong_mat": "Trái xoan hơi dài, hàm có góc nhẹ, lạnh và quyền quý, môi mỏng mím",
    "anh_mat": "Mắt phượng hẹp, đuôi dài xếch rõ, nhìn dò xét, mày mảnh hơi nhướn",
    "dang_nguoi": "Thẳng, sang, cằm hơi nâng",
    "toc": "Đen, búi cao cầu kỳ",
    "phuc_trang": [
     "Yếm vàng nhạt",
     "Áo giao lĩnh tím tro",
     "Áo đối khâm gấm xanh ngọc sẫm, hoa chìm, viền vàng đồng",
     "Thường tím sẫm xếp ly"
    ],
    "phu_kien": [
     "Trâm vàng chạm trổ",
     "Dải thắt eo vàng đồng"
    ],
    "vat_pham": "Chén trà nhỏ"
   },
   "dna_en": {
    "face": "longer oval face with a slightly angular jaw, cold and noble, thin closed lips",
    "eyes": "narrow phoenix eyes with long clearly lifted corners, a probing gaze, thin slightly raised brows",
    "body": "upright aristocratic adult woman, chin slightly raised",
    "hair": "black hair in an elaborate high bun",
    "garment_layers": [
     "pale gold yem halter bodice",
     "ash violet ao giao linh",
     "dark jade brocade ao doi kham outer coat with woven flowers and antique gold borders",
     "long pleated dark violet skirt"
    ],
    "accessories": [
     "finely chased gold hairpins",
     "antique gold sash"
    ],
    "signature_item": "small tea cup"
   },
   "colors": [
    {
     "area_vi": "Áo khoác ngoài",
     "name_vi": "xanh ngọc sẫm",
     "name_en": "dark jade",
     "hex_locked": "#46786C",
     "hex_wash": "#B5C0AD",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    },
    {
     "area_vi": "Viền, trâm",
     "name_vi": "vàng đồng mờ",
     "name_en": "antique gold",
     "hex_locked": "#B8862F",
     "hex_wash": "#DEC597",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    },
    {
     "area_vi": "Áo giao lĩnh",
     "name_vi": "tím tro",
     "name_en": "ash violet",
     "hex_locked": "#B098AC",
     "hex_wash": "#DBCBC4",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    }
   ],
   "corrections_from_sheet": [
    "Khóa lại ngày 27/12 theo bộ nhận diện 12 gương mặt của nhóm. Khối đầu ba chiều của nhân vật nằm trong connectors/dau3.js, màu vải trong connectors/y_phuc.js."
   ]
  },
  {
   "character_id": "giac_duyen",
   "name_vi": "Sư cô Giác Duyên",
   "name_en": "Nun Giac Duyen",
   "role": "Người cưu mang Kiều",
   "source_verses": [
    {
     "line": 2039,
     "text": "Thấy màu ăn mặc nâu sồng,"
    },
    {
     "line": 2040,
     "text": "Giác Duyên sư trưởng lành lòng liền thương."
    }
   ],
   "dna_vi": {
    "guong_mat": "Đầy đặn phúc hậu, chừng năm mươi tuổi, nếp nhăn mảnh ở khóe mắt và rãnh cười",
    "anh_mat": "Hiền từ, hơi khép, mày thanh nhạt",
    "dang_nguoi": "Vững, chậm, vai thả lỏng",
    "toc": "Đội mũ ni nâu, không lộ tóc",
    "phuc_trang": [
     "Áo lót vải nâu nhạt",
     "Áo giao lĩnh vải đũi xám nâu",
     "Áo tràng nâu gụ, mặt vải mờ",
     "Hài vải"
    ],
    "phu_kien": [
     "Tràng hạt gỗ"
    ],
    "vat_pham": "Tràng hạt gỗ"
   },
   "dna_en": {
    "face": "full kindly face of about fifty with fine lines at the eyes and smile folds",
    "eyes": "gentle half closed eyes, pale soft brows",
    "body": "calm steady posture, relaxed shoulders",
    "hair": "brown nun's hood, no hair showing",
    "garment_layers": [
     "light brown cotton inner robe",
     "greyish brown raw silk ao giao linh",
     "matte dark wood brown long outer robe",
     "cloth shoes"
    ],
    "accessories": [
     "wooden prayer beads"
    ],
    "signature_item": "wooden prayer beads"
   },
   "colors": [
    {
     "area_vi": "Áo tràng, mũ",
     "name_vi": "nâu gụ",
     "name_en": "dark wood brown",
     "hex_locked": "#967A60",
     "hex_wash": "#D2C0A9",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    },
    {
     "area_vi": "Áo giao lĩnh",
     "name_vi": "xám nâu",
     "name_en": "greyish brown",
     "hex_locked": "#B8A690",
     "hex_wash": "#DED0BA",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    },
    {
     "area_vi": "Hạt chuỗi",
     "name_vi": "nâu đỏ",
     "name_en": "red brown",
     "hex_locked": "#6E3B28",
     "hex_wash": "#C3AA95",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    }
   ],
   "corrections_from_sheet": [
    "Khóa lại ngày 27/12 theo bộ nhận diện 12 gương mặt của nhóm. Khối đầu ba chiều của nhân vật nằm trong connectors/dau3.js, màu vải trong connectors/y_phuc.js."
   ]
  },
  {
   "character_id": "dam_tien",
   "name_vi": "Đạm Tiên",
   "name_en": "Dam Tien",
   "role": "Hồn ca nhi dưới nấm mồ ven đường",
   "source_verses": [
    {
     "line": 62,
     "text": "Đạm Tiên nàng ấy xưa là ca nhi."
    },
    {
     "line": 189,
     "text": "Sương in mặt, tuyết pha thân,"
    },
    {
     "line": 190,
     "text": "Sen vàng lãng đãng như gần như xa."
    }
   ],
   "dna_vi": {
    "guong_mat": "Trái xoan gầy hơn Kiều, má hơi hóp, mong manh",
    "anh_mat": "Dài, đượm buồn, đồng tử nhạt màu, mày mảnh rủ nhẹ",
    "dang_nguoi": "Mảnh, nhẹ; phần gấu áo tan vào màu nước",
    "toc": "Đen dài xõa một phần, búi lơi",
    "phuc_trang": [
     "Áo giao lĩnh trắng ngà",
     "Áo đối khâm tơ mỏng xanh ngọc rất phai",
     "Thường xám xanh nhạt"
    ],
    "phu_kien": [
     "Không trâm cài"
    ],
    "vat_pham": "Nhành liễu"
   },
   "dna_en": {
    "face": "oval face thinner than Kieu's with faintly hollow cheeks, fragile",
    "eyes": "long sorrowful eyes with pale misty pupils, thin slightly drooping brows",
    "body": "slender weightless young adult woman, lower hem dissolving into wet watercolor",
    "hair": "long black hair partly loose with a slack bun",
    "garment_layers": [
     "ivory white ao giao linh",
     "very pale jade thin silk ao doi kham",
     "long pale grey blue skirt"
    ],
    "accessories": [
     "no hair ornaments"
    ],
    "signature_item": "a willow branch"
   },
   "colors": [
    {
     "area_vi": "Áo khoác",
     "name_vi": "ngọc rất phai",
     "name_en": "very pale jade",
     "hex_locked": "#DEE7E1",
     "hex_wash": "#EBE8D7",
     "use": "wash",
     "source": "nhóm khóa ngày 27/12"
    },
    {
     "area_vi": "Áo giao lĩnh",
     "name_vi": "trắng ngà",
     "name_en": "silk ivory",
     "hex_locked": "#F0ECE2",
     "hex_wash": "#F2E9D8",
     "use": "wash",
     "source": "nhóm khóa ngày 27/12"
    },
    {
     "area_vi": "Thường",
     "name_vi": "xám xanh",
     "name_en": "pale grey blue",
     "hex_locked": "#A8B8B6",
     "hex_wash": "#D8D7C8",
     "use": "wash",
     "source": "nhóm khóa ngày 27/12"
    }
   ],
   "corrections_from_sheet": [
    "Khóa lại ngày 27/12 theo bộ nhận diện 12 gương mặt của nhóm. Khối đầu ba chiều của nhân vật nằm trong connectors/dau3.js, màu vải trong connectors/y_phuc.js."
   ]
  },
  {
   "character_id": "ma_giam_sinh",
   "name_vi": "Mã Giám Sinh",
   "name_en": "Ma Giam Sinh",
   "role": "Kẻ mua Kiều",
   "source_verses": [
    {
     "line": 627,
     "text": "Quá niên trạc ngoại tứ tuần,"
    },
    {
     "line": 628,
     "text": "Mày râu nhẵn nhụi, áo quần bảnh bao."
    }
   ],
   "dna_vi": {
    "guong_mat": "Dài, hẹp trán, hơi bạnh hàm dưới, gò má lộ, da sạm, ngoài bốn mươi, ria mép mỏng nhọn",
    "anh_mat": "Nhỏ, sâu, đảo nhanh, mày rậm lệch hai bên",
    "dang_nguoi": "Tầm thước, bụng hơi phệ, người chồm về trước",
    "toc": "Gọn trong khăn vấn chải chuốt quá mức",
    "phuc_trang": [
     "Cổ lót trắng ngà",
     "Áo giao lĩnh gấm xanh rêu tối, viền nâu",
     "Thắt lưng vàng xỉn",
     "Quần vàng nhạt, hài mới"
    ],
    "phu_kien": [
     "Khăn vấn nâu",
     "Nhẫn to"
    ],
    "vat_pham": "Túi tiền"
   },
   "dna_en": {
    "face": "long face narrow at the forehead and slightly flared at the jaw, visible cheekbones, tanned skin, over forty, thin pointed moustache",
    "eyes": "small deep restless eyes, thick uneven brows",
    "body": "average height, slight belly, leaning forward",
    "hair": "hair inside an overly groomed turban",
    "garment_layers": [
     "ivory white inner collar",
     "dark moss brocade ao giao linh with brown borders",
     "dull gold sash",
     "pale yellow trousers and brand new shoes"
    ],
    "accessories": [
     "brown turban wrapped by hand",
     "a large ring"
    ],
    "signature_item": "money pouch"
   },
   "colors": [
    {
     "area_vi": "Áo chính",
     "name_vi": "xanh rêu tối",
     "name_en": "dark moss",
     "hex_locked": "#7E7A52",
     "hex_wash": "#C9C0A4",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    },
    {
     "area_vi": "Viền, khăn",
     "name_vi": "nâu",
     "name_en": "plain brown",
     "hex_locked": "#544226",
     "hex_wash": "#BAAC94",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    },
    {
     "area_vi": "Thắt lưng",
     "name_vi": "vàng xỉn",
     "name_en": "dull gold",
     "hex_locked": "#B28436",
     "hex_wash": "#DCC49A",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    }
   ],
   "corrections_from_sheet": [
    "Khóa lại ngày 27/12 theo bộ nhận diện 12 gương mặt của nhóm. Khối đầu ba chiều của nhân vật nằm trong connectors/dau3.js, màu vải trong connectors/y_phuc.js."
   ]
  },
  {
   "character_id": "tu_ba",
   "name_vi": "Tú Bà",
   "name_en": "Tu Ba",
   "role": "Chủ lầu xanh",
   "source_verses": [
    {
     "line": 923,
     "text": "Thoắt trông nhờn nhợt màu da,"
    },
    {
     "line": 924,
     "text": "Ăn gì cao lớn đẫy đà làm sao!"
    }
   ],
   "dna_vi": {
    "guong_mat": "Tròn to, gò má cao, hàm cứng, nếp nhăn ở khóe miệng và trán, chừng năm mươi",
    "anh_mat": "Hẹp, sắc, mí trĩu, mày vẽ cao cong gắt",
    "dang_nguoi": "Cao lớn, đẫy đà",
    "toc": "Đen, búi to, nhiều trâm",
    "phuc_trang": [
     "Yếm vàng",
     "Áo giao lĩnh tím thẫm",
     "Áo đối khâm gấm đỏ gạch, viền vàng",
     "Thường nâu sẫm xếp ly"
    ],
    "phu_kien": [
     "Nhiều trâm vàng đồng",
     "Dải thắt eo vàng đồng"
    ],
    "vat_pham": "Tẩu dài"
   },
   "dna_en": {
    "face": "large round face with high cheekbones and a hard jaw, creases at the mouth and forehead, about fifty",
    "eyes": "narrow sharp heavy lidded eyes, high harshly arched painted brows",
    "body": "very tall and stout mature woman, heavy presence",
    "hair": "big black bun with many pins",
    "garment_layers": [
     "yellow yem fully covered by the robe",
     "dark violet ao giao linh",
     "glossy brick red brocade ao doi kham with gold borders",
     "long pleated dark brown skirt"
    ],
    "accessories": [
     "many bronze hairpins",
     "antique gold sash"
    ],
    "signature_item": "long smoking pipe"
   },
   "colors": [
    {
     "area_vi": "Áo khoác ngoài",
     "name_vi": "đỏ gạch",
     "name_en": "glossy brick red",
     "hex_locked": "#923A30",
     "hex_wash": "#D0A998",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    },
    {
     "area_vi": "Viền, trâm",
     "name_vi": "vàng đồng",
     "name_en": "bright bronze",
     "hex_locked": "#CC9A42",
     "hex_wash": "#E5CC9E",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    },
    {
     "area_vi": "Áo giao lĩnh",
     "name_vi": "tím thẫm",
     "name_en": "dark violet",
     "hex_locked": "#744660",
     "hex_wash": "#C5AEA9",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    }
   ],
   "corrections_from_sheet": [
    "Khóa lại ngày 27/12 theo bộ nhận diện 12 gương mặt của nhóm. Khối đầu ba chiều của nhân vật nằm trong connectors/dau3.js, màu vải trong connectors/y_phuc.js."
   ]
  },
  {
   "character_id": "so_khanh",
   "name_vi": "Sở Khanh",
   "name_en": "So Khanh",
   "role": "Kẻ lừa Kiều bỏ trốn",
   "source_verses": [
    {
     "line": 1059,
     "text": "Một chàng vừa trạc thanh xuân,"
    },
    {
     "line": 1060,
     "text": "Hình dong chải chuốt, áo khăn dịu dàng."
    }
   ],
   "dna_vi": {
    "guong_mat": "Dài thon, cằm nhọn hơn Kim Trọng, thiếu nét đĩnh đạc, không râu",
    "anh_mat": "Dài, lả lướt, mày tỉa mảnh",
    "dang_nguoi": "Mảnh, điệu, hơi nghiêng người",
    "toc": "Gọn trong khăn vấn lệch nhẹ, chải mượt",
    "phuc_trang": [
     "Cổ lót trắng ngà",
     "Áo giao lĩnh lụa xanh ngọc nhạt bóng, viền ngọc",
     "Thắt lưng lụa vàng nhạt thả dài",
     "Quần lụa trắng, hài vải"
    ],
    "phu_kien": [
     "Khăn vấn xanh ngọc lệch nhẹ",
     "Dây tua lưng"
    ],
    "vat_pham": "Quạt giấy"
   },
   "dna_en": {
    "face": "long slim face with a chin more pointed than Kim Trong, lacking dignity, clean shaven",
    "eyes": "long flirtatious eyes, thin trimmed brows",
    "body": "slim young adult man, affected graceful pose",
    "hair": "sleek hair inside a slightly tilted turban",
    "garment_layers": [
     "ivory white inner collar",
     "glossy pale jade silk ao giao linh with jade borders",
     "pale gold silk sash hanging long",
     "white silk trousers and cloth shoes"
    ],
    "accessories": [
     "slightly tilted jade turban wrapped by hand",
     "waist tassel"
    ],
    "signature_item": "folding paper fan"
   },
   "colors": [
    {
     "area_vi": "Áo chính",
     "name_vi": "ngọc nhạt",
     "name_en": "light jade",
     "hex_locked": "#D4E2D4",
     "hex_wash": "#E8E6D3",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    },
    {
     "area_vi": "Viền, khăn",
     "name_vi": "ngọc",
     "name_en": "soft jade",
     "hex_locked": "#76A090",
     "hex_wash": "#C6CEBA",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    },
    {
     "area_vi": "Thắt lưng",
     "name_vi": "vàng nhạt",
     "name_en": "pale gold",
     "hex_locked": "#E2CC8E",
     "hex_wash": "#EDDEBA",
     "use": "full",
     "source": "nhóm khóa ngày 27/12"
    }
   ],
   "corrections_from_sheet": [
    "Khóa lại ngày 27/12 theo bộ nhận diện 12 gương mặt của nhóm. Khối đầu ba chiều của nhân vật nằm trong connectors/dau3.js, màu vải trong connectors/y_phuc.js."
   ]
  }
 ]
};if(typeof module!=="undefined")module.exports=g.KIEU_BIBLE})(typeof globalThis!=="undefined"?globalThis:window);
