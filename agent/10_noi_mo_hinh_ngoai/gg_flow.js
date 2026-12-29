/* gg_flow.js: prompt dán thẳng vào Google Flow và JSON nối cảnh.
   Mỗi shot có đủ: shot_id, first_frame_ref, last_frame_ref, transition, lip_sync_config, flow_prompt, negative_prompt. */
(function (g) {
  const K = (g.KIEU = g.KIEU || {});
  const F = (K.gg_flow = {});
  F.NOI = { cut_on_action: ['Cut on action', 0], match_cut: ['Match cut', 0], dissolve: ['Dissolve', 600], pan: ['Pan', 400] };
  F.STYLE = 'semi realistic watercolor on textured Vietnamese Do paper, fine ink line art, authentic eighteenth century Le Trung Hung to early Nguyen attire (ao giao linh, ao doi kham, yem, hairpins, hand wrapped headcloths), soft pastel palette of jade green, dusty rose, twilight amber and muted gold';
  F.lap = function (x) {
    const { shot, giay, lip, track, noi, bible } = x, c = K.veo3_motion.cau(x), [ten, ms] = F.NOI[shot.noi_canh];
    const nguoi = shot.nv.map(id => bible.character_dna[id].ngan).join('; ');
    const flow_prompt = `Animate the attached first frame as ${giay === 8 ? 'an' : 'a'} ${giay} second hand painted film shot in ${F.STYLE}. The scene is ${shot.noi_en}. ${nguoi ? `On screen: ${nguoi}. ` : ''}${c.camera} ${c.action} ${c.env} ${c.light} Sound: ${c.audio} The shot ends like this: ${shot.end} Keep faces, hair, robes and brush texture identical to the first frame from start to finish.`;
    return { shot_id: shot.id, scene: shot.canh, title: shot.ten, duration_seconds: giay, aspect_ratio: K.tiLe(), flow_mode: 'Frames to Video', camera: c.k,
      first_frame_ref: `ra/keyframe/${shot.id}_dau.png`, last_frame_ref: `ra/keyframe/${shot.id}_cuoi.png`, last_frame_desc: shot.end, last_frame_use: lip && noi ? 'optional, skip it if the lips drift' : 'recommended',
      transition: { type: ten, duration_ms: ms }, emotion_beat: { label_vi: shot.cx[0], intensity: shot.cx[1] }, dialogue_track: track, lip_sync_config: K.lipSyncConfig(track, lip), flow_prompt, negative_prompt: c.neg.join(', ') };
  };
  F.goi = (shots, ban) => ({ schema: 'kieu_storyboard_to_flow', version: '2.0', segment: g.KIEU_CANH.dang, language_version: ban, aspect_ratio: K.tiLe(), scene_order: shots.map(s => s.shot_id), shots: shots.map(s => ({ ...s.gg_flow, selected: s.video_skill === 'gg_flow' })) });
  if (typeof module !== 'undefined') module.exports = F;
})(typeof globalThis !== 'undefined' ? globalThis : window);
