/* canh_13.js: mục "14 cảnh" trên trang. Đoàn diễn viên diễn thật trong nền nhiều lớp, kéo thanh để xem từng lớp ghép vào. */
{
  const K = globalThis.KIEU, V = K.dien, S = V.sk, $ = i => document.getElementById(i), C = $('cx_man'), X = C.getContext('2d'), D = globalThis.KIEU_13, LOP = ['Trời', 'Thêm núi xa', 'Thêm nhà cửa', 'Thêm sàn, đất', 'Thêm người', 'Đủ các lớp'];
  let id = 'trao_duyen', Q = null, t = 0, truoc = 0, chay = true, thay = false, dang = 0, lan = 0, lop = 6;
  const d = () => D.find(z => z.id === id), cho = s => { $('cx_cho').hidden = !s; $('cx_cho').textContent = s || ''; };
  const canh = () => { const a = S.dangDien, b = V.gioThem; Q = new S.Canh(d().c, 3); S.dangDien = a; V.gioThem = b; t = 0; };
  const ve = () => { if (!Q) return; const ss = V.SS, tc = V.tienCanh, as = V.anhSang; V.SS = 1; S.LOP13 = lop; try { Q.ve(X, C.width, C.height); } finally { V.SS = ss; V.tienCanh = tc; V.anhSang = as; S.LOP13 = 0; } };
  const vong = h => { dang = 0; if (!Q || !thay) return; const dt = Math.min(.066, (h - truoc) / 1000 || .016); truoc = h; if (chay) { t += dt; if (t > d().c.dai) canh(); Q.den(t); } ve(); if (chay) dang = requestAnimationFrame(vong); };
  const di = () => { if (!dang && thay && Q) { truoc = performance.now(); dang = requestAnimationFrame(vong); } };
  const chon = async i => { id = i; const m = ++lan, q = d(); document.querySelectorAll('[data-cx]').forEach(b => b.setAttribute('aria-pressed', b.dataset.cx === id)); { const b = document.querySelector(`[data-cx=${id}]`), k = $('cx_nut'); k.scrollLeft = b.offsetLeft - k.offsetLeft - (k.clientWidth - b.offsetWidth) / 2; } $('cx_tho').innerHTML = q.tho.join('<br>'); C.setAttribute('aria-label', `Cảnh ${q.ten}`); const nhieu = !!S.C13[id]; $('cx_lop').disabled = !nhieu; if (!nhieu) { lop = 6; $('cx_lop').value = 6; } $('cx_lopten').textContent = nhieu ? LOP[lop - 1] : 'Nền một lớp'; if (!thay) return; cho('Đang trải nền'); Q = null; try { await V.nap(); await S.napNen(); await S.nap13(id); if (m !== lan) return; for (const n in q.c.nv) if (!V.NGUOI[n]) V.goiVai(n); canh(); if (!chay) { Q.den(2.6); t = 2.6; } cho(''); di(); } catch { cho('Máy này chưa diễn được cảnh ba chiều'); } };
  $('cx_nut').innerHTML = D.map(z => `<button data-cx="${z.id}">${z.ten}</button>`).join('');
  $('cx_nut').addEventListener('click', e => { const b = e.target.closest('[data-cx]'); if (b) chon(b.dataset.cx); });
  $('cx_lop').addEventListener('input', e => { lop = +e.target.value; $('cx_lopten').textContent = LOP[lop - 1]; if (!chay) ve(); });
  $('cx_phat').addEventListener('click', () => { chay = !chay; $('cx_phat').textContent = chay ? 'Dừng' : 'Diễn'; $('cx_phat').setAttribute('aria-pressed', chay); di(); });
  chon(id); new IntersectionObserver(e => { const co = e.some(z => z.isIntersecting); if (co === thay) return; thay = co; if (thay) { if (Q) di(); else chon(id); } }, { rootMargin: '80px' }).observe(C);
}
