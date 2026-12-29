/* Đoạn mã chạy trên Cloudflare Pages, dự án kieu-twoshores. Vỏ gốc giữ nguyên từng byte trong dự án đó.
     /            lấy vỏ gốc, bỏ phần dữ liệu mẫu, gắn noi.css và noi.js của kho này vào
     /?goc        xem vỏ gốc, chưa nối
     /may/...     chuyển về kho GitHub (bản Vercel tự dựng), nên sửa ở GitHub là trang đổi theo */
const KHO = 'https://kieu2shores.vercel.app';
export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname.startsWith('/may/')) {
      if (req.method !== 'GET' && req.method !== 'HEAD') return new Response(null, { status: 405 });
      const h = new Headers();
      for (const k of ['range', 'if-range', 'if-none-match', 'if-modified-since', 'accept']) { const v = req.headers.get(k); if (v) h.set(k, v); }
      const r = await fetch(KHO + u.pathname.slice(4) + u.search, { method: req.method, headers: h, redirect: 'manual' });
      return new Response(r.body, r);
    }
    const h = new Headers(req.headers);
    h.delete('if-none-match'); h.delete('if-modified-since');
    const r = await env.ASSETS.fetch(new Request(req, { headers: h }));
    if (u.searchParams.has('goc') || !/text\/html/.test(r.headers.get('content-type') || '')) return r;
    const o = new HTMLRewriter()
      .on('head', { element(e) { e.append('<link rel="stylesheet" href="/may/noi/noi.css">', { html: true }); } })
      .on('script', { element(e) { if (!e.getAttribute('src')) e.replace(`<script src="/may/noi/noi.js" onerror="location.replace('/?goc'+location.hash)"></script>`, { html: true }); } })
      .transform(r);
    const ra = new Response(o.body, o);
    ra.headers.delete('etag'); ra.headers.set('cache-control', 'no-cache');
    return ra;
  }
};
