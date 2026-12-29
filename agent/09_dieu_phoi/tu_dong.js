/* tu_dong.js: một lệnh, chạy hết. Dùng chung cho trang web và dòng lệnh.
   Thứ tự: vẽ bảng nhân vật, vẽ khung đầu, tự soát và vẽ lại, vẽ khung cuối, quay, soi clip, thu giọng kể.
   kho: { co(k), lay(k), cat(k, {mime,b64}) }. Khóa: nv:<id>, anh:<shot>, cuoi:<shot>, clip:<ban>:<shot>, giong:<ban>:<shot> */
(function (g) {
  const K = (g.KIEU = g.KIEU || {});
  K.giong = { MODEL: 'gemini-3.8-flash-tts',
    /* Giọng kể. Trả WAV. Có gói miễn phí theo bảng giá của Google. */
    doc: async ({ apiKey, text, style, voice, goc, model = 'gemini-3.8-flash-tts' }) => { const { ps } = await K.gemini.goi({ apiKey, model, goc, parts: [{ text, speech_metadata: { style } }], cfg: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { voice } } } }); const a = ps.map(p => p.inlineData || p.inline_data).filter(Boolean)[0]; if (!a) throw new Error('Không nhận được giọng đọc'); return { mime: 'audio/wav', b64: a.data }; } };

  const nghi = ms => new Promise(r => setTimeout(r, ms));
  K.uocTinh = function (ds, ban, kho) {
    const nv = [...new Set(ds.flatMap(d => d.shot.nv))].filter(id => !kho.co('nv:' + id)).length; let anh = nv, giay = 0;
    for (const { shot, st } of ds) { if (!kho.co('anh:' + shot.id)) anh++; const t = K.kenhThoai(shot, ban, st); if (!K.coNoi(t) && !kho.co('cuoi:' + shot.id)) anh++; if (!kho.co(`clip:${ban}:${shot.id}`)) giay += K.giayCua(shot, ban, st); }
    return { anh, giay, do_la: +(anh * K.gemini.GIA_ANH + giay * K.veo3_motion.GIA_GIAY).toFixed(2) };
  };

  K.tuDong = async function ({ ds, ban, apiKey, kho, bao, dung = () => false, bibleRaw, goc, soiClip, cho = 20000, song = 2, model }) {
    const bible = K.docBible(bibleRaw), kq = { xong: [], hong: [] }, kt = () => { if (dung()) { const e = new Error('Đã dừng theo yêu cầu'); e.dung = true; throw e; } };
    const thu = async fn => { for (let i = 1; ; i++) { kt(); try { return await fn(); } catch (e) { if (e.dung || e.hetFree || i >= 3 || !(e.status === 429 || e.status >= 500)) throw e; bao(`Google bận, đợi rồi thử lại lần ${i + 1}`); await nghi(cho * i); } } };
    const chung = { apiKey, goc };
    /* Bước 0: agent vẽ bảng nhân vật từ chữ */
    for (const id of new Set(ds.flatMap(d => d.shot.nv))) if (!kho.co('nv:' + id)) { bao(`Đội Hình vẽ: vẽ bảng ${g.KIEU_CANH.vai[id].vi}`, 'd2'); await kho.cat('nv:' + id, await thu(() => K.gemini.ve({ ...chung, model, prompt: K.gemini.bangNV(id, bible), tiLe: '16:9' }))); }
    const motShot = async ({ shot, st }) => {
      const id = shot.id, L = K.lapShot(shot, ban, st, bible), kA = 'anh:' + id, kC = `clip:${ban}:${id}`, kG = `giong:${ban}:${id}`;
      try {
        if (L.warnings.some(w => w.muc === 'do')) throw new Error(L.warnings.find(w => w.muc === 'do').loi);
        const bang = await Promise.all(L.gemini.checklist.dna_locked.map(n => kho.lay('nv:' + n)));
        if (!kho.co(kA)) { let sua = '', a, s; for (let i = 1; i <= 3; i++) { bao(`Đội Hình vẽ: shot ${id}, lần ${i}`, 'd2'); a = await thu(() => K.gemini.ve({ ...chung, model, prompt: L.gemini.prompt + sua, thamChieu: bang })); bao(`Quản lý hình soát shot ${id}`, 'd2'); s = await thu(() => K.gemini.soat({ ...chung, anh: a, bang, shot, bible })); if (s.dat) break; sua = '\nCorrections from the checker, fix all of them: ' + s.loi.join('; ') + '.'; } await kho.cat(kA, a); if (!s.dat) throw new Error('Vẽ 3 lần vẫn chưa đạt: ' + s.loi.join('; ')); }
        const dau = await kho.lay(kA), noi = L.lip_sync_config.enabled; let cuoi;
        if (!noi) { if (!kho.co('cuoi:' + id)) { bao(`Đội Hình vẽ: khung cuối shot ${id}`, 'd2'); await kho.cat('cuoi:' + id, await thu(() => K.gemini.ve({ ...chung, model, prompt: L.gemini.last_frame_prompt, thamChieu: [dau] }))); } cuoi = await kho.lay('cuoi:' + id); }
        const ke = L.veo3_motion.voice_over[0];
        if (ke && !kho.co(kG)) { bao(`Đội Lời thoại: thu giọng kể shot ${id}`, 'd4'); const v = g.KIEU_CANH.vai[ke.speaker_id]; await kho.cat(kG, await thu(() => K.giong.doc({ ...chung, text: ke.text, style: v.giong_en, voice: v.voice }))); }
        if (!kho.co(kC)) { let loi = [], c; for (let i = 1; i <= 2; i++) { bao(`Đội Diễn xuất: quay shot ${id}${i > 1 ? ', quay lại' : ''}`, 'd3'); c = await thu(() => K.veo3_motion.quayOmni({ ...chung, prompt: L.gg_flow_prompt || K.gg_flow.lap({ shot, ban, giay: L.duration_seconds, lip: noi, track: L.dialogue_track, noi: K.coNoi(L.dialogue_track), bible }).flow_prompt + ' Avoid: ' + L.veo3_motion.api_parameters.negativePrompt + '.', giay: L.duration_seconds, anh: dau, anhCuoi: cuoi })); if (c.uri) c = await kho.tai(c.uri); bao(`Tổng kiểm tra soi clip ${id}`, 'kt'); loi = soiClip ? await soiClip(c, L) : []; if (!loi.length) break; bao(`Đội Sửa: ${loi[0]}`, 'sua'); } await kho.cat(kC, c); if (loi.length) throw new Error(loi.join(' ')); }
        kq.xong.push(id); bao(`Shot ${id} đạt`, null, id);
      } catch (e) { if (e.dung || e.hetFree) throw e; kq.hong.push({ id, loi: e.message }); bao(`Shot ${id} cần người xem: ${e.message}`, null, id, e.message); }
    };
    const hang = [...ds]; await Promise.all(Array.from({ length: song }, async () => { while (hang.length) await motShot(hang.shift()); }));
    return kq;
  };
  if (typeof module !== 'undefined') module.exports = K;
})(typeof globalThis !== 'undefined' ? globalThis : window);
