/* veo3_motion.js: biến shot thành prompt video chuẩn Veo 3, có khóa khẩu hình.
   Ba đường chạy:
   1. DÁN TAY vào Google Flow (mặc định, không cần key).
   2. API bằng Gemini key: quayOmni(). Các mã Veo trên Gemini API đã ngừng từ 22/10/2026 nên đường này dùng Gemini Omni Flash.
   3. API Veo 3.1 thật trên Google Cloud: quayVertex(), cần GOOGLE_CLOUD_PROJECT và token (gcloud auth print-access-token). */
(function (g) {
  const K = (g.KIEU = g.KIEU || {});
  const V = (K.veo3_motion = { OMNI: 'gemini-omni-1.2-flash', VEO: 'veo-3.1-generate-001', GIAY: [4, 6, 8], GIA_GIAY: 0.07 });
  /* Đúng nguyên văn nhóm yêu cầu, luôn đính kèm */
  V.NEG = ['no out-of-sync lip movement', 'no frozen mouth during speech', 'no talking off-beat', 'no double mouth', 'no distorted jaw', 'no extra fingers', 'no modern clothing', 'no sudden outfit change', 'no 3D CGI plastic look'];
  /* Thêm từ lỗi đo được trong 4 clip mẫu */
  V.NEG_MAU = ['no speech cut off at the end', 'no object turning into another object', 'no giant petals near the camera', 'no dissolving paint over faces or hats', 'no floating ribbons', 'no text'];
  const hoa = t => t ? t[0].toUpperCase() + t.slice(1) : '';

  /* Cỡ khung: shot có thoại phải thấy rõ mặt, trực diện hoặc nghiêng ba phần tư */
  V.khung = ({ shot, lip, noi, bible }) => lip && noi && !shot.noi_that
    ? { en: `Medium close up, eye level, ${bible.character_dna[noi.speaker_id].ten} in three quarter view, whole face clear, lit and unobstructed`, vi: 'Trung cận, ngang tầm mắt, mặt người nói rõ và nghiêng ba phần tư' } : { en: shot.khung_en, vi: shot.khung_vi };

  /* Câu chỉ đạo dùng chung cho Veo, Flow và Antigravity */
  V.cau = function (x) {
    const { shot, giay, lip, track, noi, bible } = x, ai = noi && bible.character_dna[noi.speaker_id].ten, khac = shot.nv.filter(id => !noi || id !== noi.speaker_id).map(id => bible.character_dna[id].ten), k = V.khung(x);
    /* Cảnh hai người đối đáp trong một cú máy: nói lần lượt, người kia khép môi nghe */
    const luot = shot.doi_thoai ? track.filter(d => d.on_camera) : [], ten = d => bible.character_dna[d.speaker_id].ten, lam = i => (shot.loi.vi[track.indexOf(luot[i])] || {}).lam || '';
    const loi = luot.length > 1 ? 'They talk to each other in turns, never at the same time. ' + luot.map((d, i) => `${i ? 'Then' : 'First'} ${ten(d)} says in ${d.language}, from ${d.start} to ${d.end}: "${d.dialogue_text}" ${lam(i)}`).join(' ') : noi ? `${ai} says one line in ${noi.language}, from ${noi.start} to ${noi.end}: "${noi.dialogue_text}"` : '';
    const mieng = luot.length > 1 ? 'Only the person who is speaking moves the lips, following every syllable. The other keeps the lips closed and reacts with eyes, head and hands. Both mouths are closed at the start and at the end.' : noi && lip ? `Lips, jaw and cheeks follow every syllable, ${shot.mieng_en || 'small natural mouth opening, expression matching the feeling of the line'}. The mouth is closed before ${noi.start} and closed again after ${noi.end}, then a quiet hold until the end.` : '';
    const nghe = luot.length > 1 ? '' : noi ? (shot.nghe_en || (khac.length ? `${khac.join(' and ')} listen${khac.length > 1 ? '' : 's'} with lips closed.` : '')) : shot.nv.length ? 'Nobody speaks, all lips stay closed.' : '';
    const ke = track.filter(d => !d.on_camera);
    return { k, camera: `${k.en}. ${shot.cam}.${lip && noi ? ' The face stays sharp, front lit and unobstructed during the whole line.' : ''} One continuous take, no cut.`,
      action: [luot.length > 1 ? '' : hoa(shot.act) + '.', loi, mieng, nghe, shot.nv.length ? 'Natural blinking, soft breathing in the shoulders.' : ''].filter(Boolean).join(' '), env: hoa(shot.env) + '.', light: `${hoa(shot.light)}, ${shot.sh}.`,
      audio: luot.length > 1 ? `Two clear close voices in ${noi.language}: ${luot.map(d => `${ten(d)}, ${d.tone_en.toLowerCase()}`).join('; ')}. Under them very low: ${shot.amb}. No music under the voices.` : noi ? `Clear close voice of ${ai}, ${noi.tone_en.toLowerCase()}, ${noi.language}. Under it very low: ${shot.amb}. No music under the voice.` : `${hoa(shot.amb)}. No speech.${ke.length ? ' Leave quiet space for a narrator added later.' : ''}`, neg: [...V.NEG, ...V.NEG_MAU], ke };
  };

  V.lap = function (x) {
    const { shot, giay, bible } = x, c = V.cau(x);
    const sections = { 'Camera Movement': c.camera, 'Subject Action': (shot.nv.length ? shot.nv.map(id => bible.character_dna[id].ngan).join('; ') + '. ' : '') + c.action, 'Environment/VFX Motion': c.env, 'Lighting Shift': c.light, 'Audio/Ambient Cue': c.audio };
    const prompt = Object.entries(sections).map(([k, v]) => `[${k}] ${v}`).join('\n') + `\nDuration: ${giay} seconds, starting exactly from the attached first frame.\nStyle: ${bible.style_anchor} The painting itself moves, brush texture stays stable.\nNegative Prompt: ${c.neg.join(', ')}`;
    /* Tham số negativePrompt của Google nên ghi thẳng thứ muốn tránh, nên bản gửi API bỏ chữ "no". */
    return { prompt, sections, duration_seconds: giay, negative_prompt: c.neg.join(', '), api_parameters: { aspectRatio: K.tiLe(), durationSeconds: giay, resolution: '720p', generateAudio: true, seed: 1820 + shot.canh * 10, personGeneration: 'allow_adult', negativePrompt: c.neg.map(n => n.replace(/^no /, '')).join(', ') },
      voice_over: c.ke.map(({ dialogue_text, start_ms, end_ms, tone, speaker_id }) => ({ speaker_id, text: dialogue_text, start_ms, end_ms, tone })) };
  };

  const doi = ms => new Promise(r => setTimeout(r, ms));
  /* Gemini Omni Flash, dùng chung key với phần vẽ ảnh. anh: {mime,b64} khung đầu, anhCuoi tùy chọn. Trả {mime,b64} hoặc {uri}. */
  V.quayOmni = async function ({ apiKey, prompt, giay = 8, anh, anhCuoi, model = V.OMNI, goc = K.gemini.GOC }) {
    if (!apiKey) throw new Error('Chưa có Gemini API key.');
    if (!anh) throw new Error('Cần keyframe trước khi quay.');
    const im = a => ({ type: 'image', data: a.b64, mime_type: a.mime });
    const input = [im(anh), ...(anhCuoi ? [im(anhCuoi)] : []), { type: 'text', text: `<FIRST_FRAME>${anhCuoi ? ' <LAST_FRAME>' : ''} ${prompt}` }];
    const r = await fetch(`${goc}/interactions`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey }, body: JSON.stringify({ model, input, response_format: { type: 'video', duration: giay + 's', resolution: '720p', aspect_ratio: K.tiLe() } }) });
    if (!r.ok) throw await K.gemini.loiHTTP(r);
    const j = await r.json(), v = (j.steps || j.outputs || []).flatMap(s => s.content || [s]).find(c => c && c.type === 'video');
    if (!v) throw new Error('Omni không trả video, trạng thái: ' + (j.status || 'không rõ'));
    return v.data ? { mime: v.mime_type || 'video/mp4', b64: v.data } : { mime: 'video/mp4', uri: v.uri };
  };

  /* Veo 3.1 trên Google Cloud. Token hết hạn sau khoảng một giờ, đừng ghi vào file. */
  V.quayVertex = async function ({ projectId, token, prompt, thamSo, anh, anhCuoi, model = V.VEO, vung = 'us-central1', goc, nghi = 10000, toiDa = 60 }) {
    if (!projectId || !token) throw new Error('Cần GOOGLE_CLOUD_PROJECT và token Google Cloud.');
    if (!anh) throw new Error('Cần keyframe trước khi quay.');
    const u = `${goc || `https://${vung}-aiplatform.googleapis.com/v1`}/projects/${projectId}/locations/${vung}/publishers/google/models/${model}`, h = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };
    const im = a => ({ bytesBase64Encoded: a.b64, mimeType: a.mime });
    let r = await fetch(u + ':predictLongRunning', { method: 'POST', headers: h, body: JSON.stringify({ instances: [{ prompt: prompt.replace(/\nNegative Prompt:.*$/s, ''), image: im(anh), ...(anhCuoi ? { lastFrame: im(anhCuoi) } : {}) }], parameters: { ...thamSo, sampleCount: 1 } }) });
    if (!r.ok) throw await K.gemini.loiHTTP(r);
    const { name } = await r.json();
    for (let i = 0; i < toiDa; i++) {
      await doi(nghi);
      r = await fetch(u + ':fetchPredictOperation', { method: 'POST', headers: h, body: JSON.stringify({ operationName: name }) });
      if (!r.ok) throw await K.gemini.loiHTTP(r);
      const j = await r.json(); if (!j.done) continue;
      if (j.error) throw new Error('Veo báo lỗi: ' + j.error.message);
      const v = (j.response.videos || [])[0]; if (!v) throw new Error('Veo không trả video, có thể bị bộ lọc nội dung chặn.');
      return v.bytesBase64Encoded ? { mime: v.mimeType || 'video/mp4', b64: v.bytesBase64Encoded } : { mime: 'video/mp4', uri: v.gcsUri };
    }
    throw new Error('Veo chạy quá lâu, hãy thử lại.');
  };
  if (typeof module !== 'undefined') module.exports = V;
})(typeof globalThis !== 'undefined' ? globalThis : window);
