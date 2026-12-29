# Kiều: Two Shores (翹．兩岸)

Trang chính: https://kieu-twoshores.pages.dev

* `agent/` mã của đội agent, `nen/` `tranh/` `phim/` bối cảnh, nhân vật, phim và giọng
* `noi/` phần nối kho này với giao diện trên Cloudflare Pages
  * `noi.js` chữ và cách hiển thị của bảy mục, ba thứ tiếng
  * `noi.css` kiểu dáng của những phần thêm vào
  * `doan.json` danh mục 94 đoạn cho agent Trưởng đoàn
  * `cloudflare_worker.js` đoạn mã chạy trên Cloudflare
  * `mcp/` lời khai công cụ và dữ liệu của máy chủ MCP

## MCP

Địa chỉ: https://kieu-twoshores.pages.dev/mcp (Streamable HTTP, không cần khóa, bản giao thức 2026-07-28 và các bản cũ từ 2025-03-26).

Mười hai công cụ, mỗi agent gọi riêng được: `find_passages`, `plan_series` (Showrunner); `lore_lookup`, `check_continuity` (Lore Keeper); `write_script` (Story Writer); `storyboard_plan` (Storyboard Director); `character_look` (Guofeng Artist); `translate_passage` (Bridge Translator); `verify_culture` (Culture Verifier); `review_market` (Compliance Gate); `trace_rights` (Rights Ledger); `export_file` (Production Packager).

Sửa tệp trong kho này là trang chính tự đổi theo: chữ và mã sau chừng một phút, ảnh và phim sau chừng mười phút.
