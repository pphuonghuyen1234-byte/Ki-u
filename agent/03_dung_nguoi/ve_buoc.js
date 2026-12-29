/* ve_buoc.js: bảng "Vẽ người từng bước" trên trang. Mười hai agent dựng một nhân vật ngay trong trình duyệt, bấm vào bước nào thì xem bước ấy. */
{
  const K = globalThis.KIEU, V = K.dien, T = K.tungBuoc, $ = i => document.getElementById(i), c = $('vb_man'), x = c.getContext('2d'), A = {}; let id = 'thuy_kieu', b = 0, p = 1, chay = false, cho = 0, truoc = 0, san = false, B = [];
  const ten = { thuy_kieu: 'Thúy Kiều', kim_trong: 'Kim Trọng' }, ds = $('vb_ds'), DAI = [1.1, 1.7, 1.5, 1.7, 1.3, 1, 1.2, 1.1, 1.2, 1.2, 1.2, 1.1];
  const nguoi = () => { if (!A[id]) { const S = V.sk, cu = S.dangDien, g0 = V.gioThem; A[id] = T.tao(id); S.dangDien = cu; V.gioThem = g0; } return A[id]; };
  const ve = () => { if (san) T.ve(x, nguoi(), b, p); };
  const chu = () => { ds.querySelectorAll('button').forEach((q, i) => { q.setAttribute('aria-current', i + 1 === b ? 'step' : 'false'); q.dataset.t = i + 1 < b || (i + 1 === b && p >= 1) ? 'xong' : i + 1 === b ? 'lam' : 'cho'; }); const z = B[b - 1], n = z && nguoi(); $('vb_noi').innerHTML = z ? `<h3>${b}. ${z.ten}</h3><dl><dt>Mục tiêu</dt><dd>${z.mt}</dd><dt>Gọi công cụ</dt><dd><code>${z.cc}</code></dd><dt>Kiểm</dt><dd>${z.do(n)}</dd><dt>Sửa</dt><dd>${z.sua(n)}</dd></dl>` : '<h3>Tờ giấy trắng</h3><p>Bấm Vẽ từ đầu để đội bắt tay vào việc.</p>'; c.setAttribute('aria-label', z ? `${ten[id]}, bước ${b}: ${z.ten}` : 'Tờ giấy trắng'); };
  const lap = () => { B = T.BUOC(nguoi().nam); ds.innerHTML = B.map((z, i) => `<li><button data-b="${i + 1}"><i>${i + 1}</i>${z.ten}</button></li>`).join(''); };
  const dung = () => { chay = false; $('vb_chay').textContent = 'Vẽ từ đầu'; };
  const nhip = t => { if (!chay) return; const dt = Math.min(.05, (t - truoc) / 1000 || 0); truoc = t; if (p < 1) { p = Math.min(1, p + dt / DAI[b - 1]); ve(); if (p >= 1) { cho = .75; chu(); } } else { cho -= dt; if (cho <= 0) { if (b >= 12) { dung(); return; } b++; p = 0; T.hinh(nguoi(), b); truoc = performance.now(); chu(); } } requestAnimationFrame(nhip); };
  const batDau = () => { if (!san) return; if (chay) { dung(); p = 1; ve(); chu(); return; } if (matchMedia('(prefers-reduced-motion: reduce)').matches) { b = 12; p = 1; ve(); chu(); return; } chay = true; $('vb_chay').textContent = 'Dừng'; b = 1; p = 0; T.hinh(nguoi(), 1); chu(); truoc = performance.now(); requestAnimationFrame(nhip); };
  const chon = m => { if (m === id && san) return; dung(); T.xoaNho(id); id = m; document.querySelectorAll('[data-vb]').forEach(q => q.setAttribute('aria-pressed', q.dataset.vb === id)); lap(); b = 12; p = 1; ve(); chu(); };
  const mo = async () => { if (san) return; try { await V.nap(); } catch { $('vb_noi').innerHTML = '<p>Máy này chưa vẽ được bảng. Mở bằng trình duyệt mới hơn giúp đội.</p>'; return; } san = true; lap(); b = 12; p = 1; ve(); chu(); };
  document.addEventListener('click', e => { const q = e.target.closest('#vb_ds button'); if (q && san) { dung(); b = +q.dataset.b; p = 1; ve(); chu(); } const m = e.target.closest('[data-vb]'); if (m && san) chon(m.dataset.vb); }); $('vb_chay').addEventListener('click', batDau);
  if ('IntersectionObserver' in globalThis) new IntersectionObserver((E, o) => { if (E.some(z => z.isIntersecting)) { o.disconnect(); mo(); } }, { rootMargin: '300px' }).observe(c); else mo();
  globalThis.KIEU_VE = { mo, batDau, chon, get trang() { return { id, b, p, chay, san }; } };
}
