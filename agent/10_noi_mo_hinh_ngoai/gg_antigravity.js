/* gg_antigravity.js: đóng gói thành chuỗi việc tự động cho Google Antigravity.
   Agent trong Antigravity đọc file này qua skill .agents/skills/gg-antigravity và chạy từng lệnh "run" theo depends_on. */
(function (g) {
  const K = (g.KIEU = g.KIEU || {});
  const A = (K.gg_antigravity = {});
  A.lap = ({ shot, ban, giay, lip, track }) => {
    const id = shot.id, lc = K.lipSyncConfig(track, lip), o = `--canh ${id} --ban ${ban}`;
    return [
      { task: `${id}_ve`, depends_on: shot.nv.map(n => `nv_${n}`), skill: 'gemini_image', run: `node kieu_cli.js ve ${o}`, no_key: 'Agent tự vẽ bằng công cụ tạo ảnh có sẵn của Antigravity, dùng gemini.prompt và đính kèm ra/nhan_vat/<nhân vật>.png', outputs: [`ra/keyframe/${id}_dau.png`], pass_when: ['file tồn tại', 'tỉ lệ 16:9'], on_fail: { retry: 2, then: 'bao_nguoi' } },
      { task: `${id}_kiem_nhan_vat`, depends_on: [`${id}_ve`], skill: 'agent_review', inputs: [`ra/keyframe/${id}_dau.png`, ...shot.nv.map(n => `ra/nhan_vat/${n}.png`)], pass_when: ['đúng khuôn mặt, tóc, khăn, áo theo bảng nhân vật agent đã vẽ', 'không có chữ, không có nhân vật khối, không cắt dán ảnh có sẵn', ...(lc.enabled ? ['mặt người nói rõ, miệng khép'] : [])], on_fail: { goto: `${id}_ve`, retry: 2, then: 'bao_nguoi' } },
      { task: `${id}_quay`, depends_on: [`${id}_kiem_nhan_vat`], skill: 'veo3_motion', run: `node kieu_cli.js quay ${o}`, no_key: 'Ghi flow_prompt ra file, báo người dán vào Google Flow', outputs: [`ra/clip/${ban}/${id}.mp4`], duration_seconds: giay, lip_sync_config: lc, pass_when: ['clip đủ số giây', 'áo và mặt không đổi trong shot'], on_fail: { retry: 2, then: 'bao_nguoi' } },
      { task: `${id}_soi`, depends_on: [`${id}_quay`], skill: 'ffmpeg', run: `node kieu_cli.js soi ${o}`, lip_sync_config: lc, pass_when: ['lời không bị cắt ở cuối', 'một cú máy liền', ...(lc.enabled ? [`miệng chuyển động từ ${lc.start_ms} đến ${lc.end_ms} ms, lệch không quá 100 ms`] : [])], on_fail: { if_small_drift: 'post_process_lipsync_fallback', else_goto: `${id}_quay`, retry: 2, then: 'bao_nguoi' } }
    ];
  };
  A.goi = (shots, ban) => ({ schema: 'kieu_antigravity_workflow', version: '2.0', one_command: `node kieu_cli.js chay --doan ${g.KIEU_CANH.dang} --ban ${ban}`, segment: g.KIEU_CANH.dang, language_version: ban, skill: '.agents/skills/gg-antigravity/SKILL.md',
    rules: { read_only: ['kieu_visual_dna_bible.json', 'du_lieu/canh.js'], parallel_shots: 3, no_user_material: 'Không cắt, dán hay dùng ảnh, clip của người dùng làm hình. Agent tự vẽ từ đầu.', human_gate: 'Không dừng giữa chừng. Chỉ báo người khi một shot hỏng quá số lần làm lại hoặc vượt trần chi phí' },
    scene_order: shots.map(s => s.shot_id),
    scene_transitions: shots.slice(0, -1).map((s, i) => ({ from: s.shot_id, to: shots[i + 1].shot_id, type: s.gg_flow.transition.type, start_when: 'cả hai shot đã đạt bước kiểm cuối' })),
    tasks: [...[...new Set(shots.flatMap(s => s.gemini.checklist.dna_locked))].map(n => ({ task: `nv_${n}`, skill: 'gemini_image', run: `node kieu_cli.js nhanvat --ai ${n}`, no_key: 'Agent tự vẽ bằng công cụ tạo ảnh có sẵn, dùng character_sheets.prompt', outputs: [`ra/nhan_vat/${n}.png`], pass_when: ['ba góc cùng một người'], on_fail: { retry: 2, then: 'bao_nguoi' }, selected: true })), ...shots.flatMap(s => s.gg_antigravity.map(t => ({ ...t, selected: s.video_skill === 'gg_antigravity' }))),
      { task: 'ghep_phim', depends_on: shots.map(s => s.gg_antigravity[s.gg_antigravity.length - 1].task), skill: 'ffmpeg', run: `node kieu_cli.js ghep --ban ${ban}`, outputs: [`ra/phim_${ban}.mp4`], pass_when: ['đủ shot theo scene_order'] }] });
  if (typeof module !== 'undefined') module.exports = A;
})(typeof globalThis !== 'undefined' ? globalThis : window);
