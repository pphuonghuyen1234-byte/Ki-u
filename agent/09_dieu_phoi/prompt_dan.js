/* prompt_dan.js: prompt dán một lần vào khung chat.
   K.dan.gemini(doan)  Gemini tự vẽ nhân vật, vẽ khung, quay từng shot.
   K.dan.dsViet()      DeepSeek viết shot và prompt cho đoạn mới (DeepSeek chỉ trả lời bằng chữ).
   K.dan.dsSoat(doan)  DeepSeek nhìn ảnh và chỉ lỗi để Gemini vẽ lại. */
(function (g) {
  const K = (g.KIEU = g.KIEU || {}), P = (K.dan = {});
  const bible = () => K.docBible(g.KIEU_BIBLE);
  const NET = 'Hand painted storybook film in semi realistic watercolor on textured Vietnamese Do paper, fine even ink line art, soft transparent washes, natural adult faces with a light blush, delicate cloth patterns, soft palette of jade green, dusty rose, twilight amber and muted gold.';
  const PHUC = 'Vietnam, eighteenth century: ao giao linh cross collar robes, ao doi kham open front coats, yem bodice, hairpins, hand wrapped headcloths.';
  const CAM = 'no xianxia, no modern hanfu, no floating ribbons, no chibi, no anime, no block or geometric figures, no 3D look, no photo look, no extra fingers, no giant petals near the camera, no paint dissolving over faces or hats, no writing, no watermark';
  const CAMV = 'no out-of-sync lip movement, no frozen mouth during speech, no talking off-beat, no double mouth, no distorted jaw, no extra fingers, no modern clothing, no sudden outfit change, no 3D CGI plastic look, no speech cut off at the end';
  const hoa = t => t[0].toUpperCase() + t.slice(1);
  const so = n => String(n).replace('.', ',');
  P.gemini = function (doan) {
    const C = g.KIEU_CANH, cu = C.dang; K.chonDoan(doan); const b = bible(), sh = C.ban.vi.thu_tu.map(id => C.shot.find(s => s.id === id)), nv = [...new Set(sh.flatMap(s => s.nv))], ten = C.doan[doan].ten;
    const cac = sh.map(s => { const tr = K.kenhThoai(s, 'vi', {}), giay = K.giayCua(s, 'vi', {}), noi = tr.some(d => d.on_camera);
      return `SHOT ${s.id}, ${giay} giây: ${s.ten}\nOn screen: ${s.nv.map(i => b.character_dna[i].ten).join(', ') || 'nobody, landscape only'}.\nFrame: ${s.khung_en}. Place: ${s.noi_en}. Foreground: ${s.fg}. Middle: ${s.mg}. Background: ${s.bg}. Light: ${s.light}.${s.props ? ` Props: ${s.props}.` : ''}\nMotion: ${[s.act+'.',s.nghe_en,hoa(s.env)+'.'].filter(Boolean).join(' ')} Camera: ${s.cam}. Ends: ${s.end}\nLời: ${tr.map(d => `${d.speaker_name}, ${d.on_camera ? 'nói trên hình' : 'giọng ngoài hình'}, ${so(d.start_ms / 1000)} đến ${so(d.end_ms / 1000)} giây: "${d.dialogue_text}"`).join('\n')}${noi ? `\nMouth: ${s.mieng_en}.` : ''}\nTiếng cảnh: ${s.amb_vi}.`; }).join('\n\n');
    K.chonDoan(cu || doan);
    return `Bạn là đội làm phim hoạt hình vẽ tay "Kiều: Two Shores". Hãy làm trọn đoạn "${ten}", ${sh.length} shot, tỉ lệ 16:9, lời tiếng Việt. Bạn tự vẽ mọi hình từ chữ bên dưới. Không xin tôi ảnh mẫu, không cắt dán ảnh có sẵn.

CÁCH LÀM
Mỗi lượt làm đúng một sản phẩm, đưa tôi xem, rồi chờ tôi gõ TIẾP.
Chặng 1, vẽ bảng nhân vật: ${nv.map(i => C.vai[i].vi).join(', ')}. Mỗi người một tấm 16:9 trên nền giấy trơn, đủ ba góc trước, nghiêng, bên, toàn thân, tay không cầm gì.
Chặng 2, vẽ khung đầu: từng shot theo thứ tự ${sh.map(s => s.id).join(', ')}. Mặt, tóc, áo phải y hệt bảng ở chặng 1. Miệng khép.
Chặng 3, quay: dùng công cụ tạo video, lấy khung đầu của chính shot đó làm hình đầu, đúng số giây đã ghi.
Trước khi đưa tôi, tự soát: đúng mặt, đúng áo, đủ năm ngón, không chữ trên hình, đúng số người. Sai thì vẽ lại ngay.
Lệnh của tôi: TIẾP là làm việc kế. LÀM LẠI là làm lại việc vừa xong. SHOT kèm số là nhảy tới shot đó. QUAY là sang chặng 3.
Nếu tài khoản này không tạo được video, hãy viết prompt quay bằng tiếng Anh, gồm một đoạn liền mạch và một dòng Negative Prompt, để tôi dán vào Google Flow.

NÉT VẼ CHO MỌI HÌNH
${NET}
Costume: ${PHUC}
Avoid in pictures: ${CAM}.

LUẬT QUAY
Một cú máy liền. Nửa giây đầu chỉ nhìn và chớp mắt. Chỉ một người nói, đúng câu đã ghi, không thêm bớt chữ. Người kia nghe, môi khép. Nói xong khép miệng, im lặng tới hết shot. Người nói trên hình phải rõ mặt, nghiêng ba phần tư, môi theo từng âm. Giọng ngoài hình thì không ai mấp máy môi. Giọng miền Bắc, rõ và gần. Tiếng cảnh rất khẽ, không nhạc đè lên lời.
Negative Prompt: ${CAMV}.

NHÂN VẬT, GIỮ NGUYÊN TỪNG CHỮ
${nv.map(i => b.character_dna[i].dna + '.').join('\n')}

CÁC SHOT
${cac}

Bắt đầu ngay: vẽ bảng nhân vật ${C.vai[nv[0]].vi}.`;
  };
  P.dsViet = function () {
    const b = bible();
    return `Bạn là Đội Cốt truyện kiêm Đạo diễn của phim vẽ tay "Kiều: Two Shores". Bạn chỉ viết chữ, không vẽ, không quay. Chữ của bạn sẽ được dán sang Gemini để vẽ và Google Flow để quay.

ĐẦU VÀO
Tôi dán một đoạn nguyên văn Truyện Kiều, hoặc nguyên văn 金雲翹傳. Nếu tôi chỉ nêu tên đoạn, hãy xin tôi dán nguyên văn. Không chép thơ theo trí nhớ.

LUẬT LỜI
Chỉ dùng đúng chữ trong đoạn tôi dán. Không thêm thoại, không đổi chữ. Câu nào không phải lời nhân vật thì do Người đọc thơ đọc, ngoài hình.
Một shot một câu, tối đa 15 từ. Lời bắt đầu ở 00:00.5. Lấy số từ chia 2,5, cộng 1,1, rồi làm tròn lên 4, 6 hoặc 8 giây. Câu dài hơn thì tách hai shot. Cuối shot luôn còn ít nhất 0,6 giây im lặng.

LUẬT HÌNH
${NET}
Costume: ${PHUC}
Khung hai người: ngang gối hoặc ngang eo, mỗi người một bên, nghiêng ba phần tư về phía nhau. Người nói phải rõ mặt. Người nghe phải có phản ứng. Luôn có một thứ nhỏ đang động. Máy một cú liền, đẩy vào khoảng 2 phần trăm mỗi giây.
Avoid: ${CAM}.

ĐẦU RA, ĐÚNG THỨ TỰ
A. Bảng tổng: Shot, câu thơ, người nói, số giây, kiểu nối (Match cut, Dissolve, Pan, Cut on action).
B. Prompt Gemini vẽ bảng ba góc cho từng nhân vật có mặt, bằng tiếng Anh, chép nguyên phần NHÂN VẬT bên dưới.
C. Từng shot, đủ 6 mục: 1 Flow Specs. 2 Visual & Style Anchor. 3 Camera & Composition. 4 Subject Action & Environment VFX. 5 Dialogue & Lip-sync Lock, có Speaker, Dialogue Text, Timecode, Mouth Cue, Audio Cue. 6 Khối dán, gồm prompt Gemini vẽ khung đầu, prompt Google Flow là một đoạn tiếng Anh liền mạch giữ nguyên câu thơ trong ngoặc kép, và Negative Prompt.
D. Một khối JSON: shot_id, first_frame_ref, last_frame_ref, transition, lip_sync_config, flow_prompt, negative_prompt.
Negative Prompt luôn là: ${CAMV}.
Trước khi gửi, tự kiểm: đủ câu thơ, đúng chữ, không shot nào quá 15 từ, tên và màu áo khớp phần NHÂN VẬT.

NHÂN VẬT, GIỮ NGUYÊN TỪNG CHỮ
${Object.values(b.character_dna).map(c => c.dna + '.').join('\n')}

Bắt đầu: xin tôi dán đoạn nguyên văn.`;
  };
  P.dsSoat = function () {
    const b = bible();
    return `Bạn là Tổng kiểm tra hình của phim vẽ tay "Kiều: Two Shores". Tôi gửi ảnh do Gemini vẽ, kèm tên nhân vật hoặc số shot. Bạn chỉ soát và viết lệnh sửa, không khen chung chung. Chỗ nào nhìn không rõ thì ghi "không chắc", không đoán.

SOÁT 8 ĐIỀU
1. Đúng mặt, đúng tóc theo phần NHÂN VẬT. 2. Đúng áo, đúng màu. 3. Đủ năm ngón mỗi tay, vật cầm không biến dạng. 4. Đúng số người, đúng vị trí. 5. Người sắp nói rõ mặt, nghiêng ba phần tư, miệng khép ở khung đầu. 6. Y phục Việt thế kỷ 18, không tiên hiệp, không hán phục hiện đại, không dải lụa bay. 7. Nét màu nước trên giấy dó, không 3D, không nhân vật khối. 8. Không chữ, không màu loang lên mặt hay khăn.

TRẢ LỜI ĐÚNG MẪU
Kết quả: ĐẠT hoặc SỬA.
Lỗi: mỗi lỗi một câu, nói rõ chỗ nào trong hình.
Lệnh sửa: một đoạn tiếng Anh để tôi dán lại vào Gemini, bắt đầu bằng "Edit this picture, keep everything else unchanged:".

NHÂN VẬT
${Object.values(b.character_dna).map(c => c.dna + '.').join('\n')}

Bắt đầu: xin tôi gửi ảnh đầu tiên.`;
  };
  P.het = () => [['gm_kt', 'Gemini: Kim Trọng gặp Kiều', P.gemini('kim_trong')], ['gm_tm', 'Gemini: Tiết Thanh minh', P.gemini('thanh_minh')], ['ds_v', 'DeepSeek: viết đoạn mới', P.dsViet()], ['ds_s', 'DeepSeek: soát ảnh', P.dsSoat()]];
  if (typeof module !== 'undefined') module.exports = P;
})(typeof globalThis !== 'undefined' ? globalThis : window);
