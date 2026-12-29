/* gemini_image.js: agent họa sĩ. Tự vẽ bảng nhân vật, tự vẽ khung hình, tự soát.
   KHÔNG dùng ảnh hay clip của người dùng làm hình. Ảnh tham chiếu duy nhất là bảng nhân vật do chính agent vẽ ở bước 0.
   Chế độ DÁN TAY: lap() và bangNV() trả prompt. Chế độ API: ve() và soat(), key điền trên trang hoặc biến GEMINI_API_KEY. */
(function (g) {
  const K = (g.KIEU = g.KIEU || {});
  const G = (K.gemini = { GOC: 'https://generativelanguage.googleapis.com/v1beta', MODEL: 'gemini-nano-banana-3', MODELS: ['gemini-nano-banana-3', 'gemini-3-pro-image', 'gemini-3.1-flash-image'], SOAT: 'gemini-3.8-flash', GIA_ANH: 0.0504 });
  const tranh = bible => 'Avoid: ' + [...bible.neg.filter(x => !/^no (text|watermark)/.test(x)), 'no modern Chinese or Korean period drama look', 'no torn or dissolving paint edges over hats, hair or faces', 'no giant petals near the camera'].map(x => x.replace(/\bno /g, '')).join('; ') + '.';

  /* Bước 0: bảng ba góc, vẽ từ chữ, không cần ảnh nào */
  G.bangNV = (id, bible) => { const c = bible.character_dna[id]; if (!c) throw new Error('Bible chưa có DNA của ' + id);
    return [`Character turnaround sheet of one single character on clean plain Do paper: front view, three quarter view, side profile, all full body, side by side. Same face, hair, clothes and height in all three views, neutral standing pose, empty hands.`, bible.style_anchor, bible.costume, `Character DNA, locked, copy exactly:\n${c.dna}`, bible.clean, tranh(bible)].join('\n'); };

  G.lap = function ({ shot, lip, noi, bible }) {
    /* KHÓA DNA: style_anchor và character_dna luôn được nhúng, không có đường nào bỏ qua. */
    const nv = [...shot.nv].sort((a, b) => (noi && b === noi.speaker_id) - (noi && a === noi.speaker_id));
    const dna = nv.map(id => { if (!bible.character_dna[id]) throw new Error('Bible chưa có DNA của ' + id); return bible.character_dna[id].dna; });
    const x = K.veo3_motion.khung({ shot, lip, noi, bible });
    const ngoai = shot.nv.length && !/house|gate|wall/.test(shot.noi_en) ? bible.scenery : '';
    const prompt = [`Film keyframe, ${K.tiLe()}${K.doc() ? ' vertical' : ''}. ${bible.style_anchor}`, `Place: ${shot.noi_en}. ${ngoai}`.trim(), `Framing: ${x.en}.${lip ? ' Lips closed and relaxed, because this picture is the first frame of a speaking shot.' : ''}`,
      `Depth in three layers. Foreground: ${shot.fg}. Midground: ${shot.mg.replace(/\.$/, '')}. Background: ${shot.bg}.`, `Cinematic natural light: ${shot.light}.`, shot.props ? `Period details: ${shot.props}, all Vietnamese.` : '',
      nv.length ? bible.costume : 'No people in the picture.', nv.length ? `Character DNA, locked, copy exactly:\n${dna.join('\n')}` : '', nv.length ? 'Attached are the approved character sheets. Copy face, hair and clothes from them, one person per sheet.' : '', bible.clean, tranh(bible)].filter(Boolean).join('\n');
    return { prompt, last_frame_prompt: `Use the attached first frame. Paint the same shot at its last moment. Keep faces, hairstyles, robe colours, place and brush style identical. Only this changes: ${shot.end}`,
      checklist: { aspect_ratio: K.tiLe(), image_size: '2K', seed: 1820 + shot.canh * 10, seed_note: 'Ứng dụng Gemini không có ô seed. Số này để ghi hồ sơ và dùng cho Veo trên Google Cloud.', camera_angle: x.vi, reference_images: nv.map(id => 'Bảng ' + ((g.KIEU_CANH.vai[id] || {}).vi || id)), dna_locked: nv } };
  };

  G.loiHTTP = async function (r) {
    let m = ''; try { const j = await r.json(); m = ((j.error && j.error.message) || JSON.stringify(j)); m = m.length > 1500 ? m.slice(0, 1500) : m; } catch { m = r.statusText; }
    /* Key miễn phí: Google đặt hạn mức bằng 0 cho model ảnh và video, đợi bao lâu cũng không chạy */
    if (r.status === 429 && /limit:\s*0\b|free[_ ]tier/i.test(m)) { const e = new Error('Key này thuộc gói miễn phí, mà Google không cho vẽ ảnh hay quay clip miễn phí qua API. Đợi thêm cũng không hết lỗi. Hãy bật thanh toán cho key trong Google AI Studio, hoặc chuyển sang Dán tay để vẽ miễn phí trong Google Flow hay ứng dụng Gemini.'); e.status = 429; e.chiTiet = m; e.hetFree = true; return e; }
    const giai = { 400: 'yêu cầu hoặc key chưa đúng', 401: 'key hoặc token hết hạn', 403: 'key không có quyền dùng model này', 404: 'tên model không còn hoạt động', 429: 'gọi quá nhanh hoặc hết hạn mức' }[r.status] || 'máy chủ báo lỗi';
    const e = new Error(`Lỗi ${r.status}, ${giai}. ${m.length > 220 ? m.slice(0, 220) + '…' : m}`); e.status = r.status; e.chiTiet = m; return e;
  };
  G.goi = async function ({ apiKey, model, parts, cfg, goc = G.GOC }) {
    if (!apiKey) throw new Error('Chưa có Gemini API key. Hãy dùng chế độ dán tay hoặc điền key.');
    const r = await fetch(`${goc}/models/${model}:generateContent`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey }, body: JSON.stringify({ contents: [{ role: 'user', parts }], generationConfig: cfg }) });
    if (!r.ok) throw await G.loiHTTP(r);
    const j = await r.json(), ps = (((j.candidates || [])[0] || {}).content || {}).parts || []; return { ps: ps.filter(p => !p.thought), j };
  };
  const anhP = a => ({ inline_data: { mime_type: a.mime, data: a.b64 } });

  /* Vẽ. thamChieu là ảnh do agent vẽ trước đó: bảng nhân vật hoặc khung đầu. */
  G.ve = async function ({ apiKey, prompt, thamChieu = [], model = G.MODEL, tiLe = K.tiLe(), co = '2K', goc }) {
    const parts = [...thamChieu.map(anhP), { text: prompt }], thu = cfg => G.goi({ apiKey, model, parts, goc, cfg: { responseModalities: ['TEXT', 'IMAGE'], ...cfg } }); let k;
    try { k = await thu({ imageConfig: { aspectRatio: tiLe, imageSize: co } }); } catch (e) { if (e.status !== 400 || !/imageConfig|image_config/i.test(e.chiTiet || '')) throw e; k = await thu({ responseFormat: { image: { aspectRatio: tiLe, imageSize: co } } }); } /* tài liệu Google đang ghi hai tên trường khác nhau */
    const a = k.ps.map(p => p.inlineData || p.inline_data).filter(Boolean).pop();
    if (!a) throw new Error('Gemini không trả ảnh. ' + (k.ps.map(p => p.text).filter(Boolean).join(' ') || (k.j.promptFeedback && k.j.promptFeedback.blockReason) || ''));
    return { mime: a.mimeType || a.mime_type, b64: a.data };
  };

  /* Agent kiểm hình: so khung hình với bảng nhân vật và DNA. Trả {dat, loi[]} */
  G.soat = async function ({ apiKey, anh, bang = [], shot, bible, goc, model = G.SOAT }) {
    const hoi = `You are the strict art checker of a hand painted film. The last picture is a keyframe. ${bang.length ? `The first ${bang.length} pictures are the approved character sheets.` : ''}
Check only these points: 1 each character has the same face, hair, headwear and robe colours as the sheet. 2 costume is eighteenth century Vietnamese, no fantasy ribbons. 3 no writing. 4 hands have five fingers, no object melts into another. 5 watercolor on paper, not 3D, not photo, no block figures. 6 the people in the picture are exactly: ${shot.nv.map(id => bible.character_dna[id].ten).join(', ') || 'nobody'}. 7 faces are clear and in three quarter or front view.
Character DNA:\n${shot.nv.map(id => bible.character_dna[id].dna).join('\n')}
Answer JSON only: {"dat": true or false, "loi": ["short English correction for the painter"]}`;
    const { ps } = await G.goi({ apiKey, model, goc, parts: [...bang.map(anhP), anhP(anh), { text: hoi }], cfg: { responseMimeType: 'application/json' } });
    try { const o = JSON.parse(ps.map(p => p.text || '').join('').replace(/^```json|```$/g, '')); return { dat: !!o.dat, loi: (o.loi || []).map(String).slice(0, 5) }; } catch { return { dat: false, loi: ['checker gave no readable answer'] }; }
  };
  if (typeof module !== 'undefined') module.exports = G;
})(typeof globalThis !== 'undefined' ? globalThis : window);
