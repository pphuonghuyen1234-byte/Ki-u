/* noi.js: nối cái vỏ kieu-twoshores.pages.dev với đội agent và kho dữ liệu trong GitHub này.
   Vỏ nằm nguyên trên Cloudflare Pages. Một đoạn mã nhỏ ở đó (noi/cloudflare_worker.js) thay phần dữ liệu mẫu bằng tệp này, và chuyển mọi địa chỉ /may/ về kho.
   Sửa ở GitHub xong là trang tự cập nhật, không phải tải gì lên Cloudflare.
   Muốn sửa chữ trên trang: tìm trong bảng S bên dưới, mỗi dòng có ba tiếng Việt, Anh, Trung. */
{
/* ---------- phông chữ: thay phông chữ thường của vỏ bằng Lora ở mọi chỗ đang dùng nó; tựa, tiêu đề và chữ Hán giữ nguyên ---------- */
{
 const d=document,moc=d.querySelector("nav.tabs a")||d.body,l0=d.documentElement.lang;d.documentElement.lang="en";
 const cu=getComputedStyle(moc).fontFamily.split(",")[0].trim().replace(/^["']|["']$/g,"");d.documentElement.lang=l0;
 if(cu&&!/^(lora|noto|cormorant)/i.test(cu)){
  const re=new RegExp(`(["']?)${cu.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\1`,"g");
  const doi=L=>{for(const r of L){if(r.cssRules&&!(r instanceof CSSStyleRule)&&!(r instanceof CSSFontFaceRule))doi(r.cssRules);const t=r instanceof CSSStyleRule&&r.style;if(!t)continue;
   for(const k of [...t])if(k==="font-family"||k.startsWith("--")){const v=t.getPropertyValue(k);if(v.includes(cu))t.setProperty(k,v.replace(re,'"Lora Kieu"'),t.getPropertyPriority(k))}}};
  for(const b of d.styleSheets)try{doi(b.cssRules)}catch(e){}
 }
 /* chữ Kiều trên con dấu: bản phồn thể */
 const di=d.createTreeWalker(d.body,NodeFilter.SHOW_TEXT);for(let n;n=di.nextNode();)if(n.data.trim()==="翘"){n.data="翹";n.parentElement.classList.add("chukieu")}
}
/* ---------- gắn thêm vào vỏ những chỗ nó chưa có ---------- */
{
 const q=s=>document.querySelector(s),them=(noi,e,h)=>e.insertAdjacentHTML(noi,h);
 document.querySelectorAll(".sample[data-i=sample]").forEach((e,i)=>{if(i)e.dataset.i="thatD"});
 const chonDoan=id=>`<div class="ctrl"><div class="fld" style="margin:0"><label for="${id}" data-i="chonD"></label><select id="${id}"></select></div></div>`;
 /* biểu mẫu: gợi ý câu lệnh, giọng nói, phụ đề */
 const pr=q("#prompt"),khoi=pr.closest(".fld")||(pr.parentElement.children.length>6?pr:pr.parentElement);
 for(const e of [khoi,q("#chars"),q("#frames")])if(e)e.insertAdjacentHTML("beforebegin",`<div class="banChon"></div>`);
 q("#prompt").maxLength=300;them("afterend",q("#prompt"),`<div class="chips" id="goiy"></div>`);
 them("beforebegin",q("#runBtn").closest(".acts"),`<div class="row2"><div class="fld"><label for="giong" data-i="bVoice"></label><select id="giong"></select></div><div class="fld"><label for="phude" data-i="bSub"></label><select id="phude"></select></div></div>`);
 them("afterend",q("#runBtn").closest(".acts"),`<p class="rieng" id="mayBao" role="status"></p><p class="rieng" data-i="rieng"></p>`);
 /* cột phải: màn chiếu đứng trên, tiến trình agent đứng dưới */
 const tien=q("#agents").closest(".card"),cot=document.createElement("div");cot.className="cotphai";tien.replaceWith(cot);
 them("beforeend",cot,`<div class="card" id="manchieu"><h3 data-i="outH"></h3><div class="man"><video id="phim" controls playsinline preload="metadata"></video><canvas id="xem" width="960" height="540" hidden></canvas><button type="button" id="choQuay" hidden><canvas width="960" height="540"></canvas><span><i aria-hidden="true"></i><b></b></span></button></div><div class="tranhra" id="tranhRa" hidden></div><div class="tien" id="tien" hidden><div><i></i></div><span></span></div><p class="phimt" id="phimT"></p><div class="acts" id="nutPhim"><a class="btn" id="taiPhim" data-i="taiPhim" hidden></a><button class="btn" id="quayDoan" type="button" data-i="quayDoan" hidden></button><button class="btn ghost" id="quayLai" type="button" data-i="quayLai" hidden></button><button class="btn ghost" id="dung" type="button" data-i="dung" hidden></button></div><h3 id="tapH" class="taph" hidden></h3><div class="eps" id="cacTap"></div></div>`);
 cot.append(tien);q("#nutPhim").before(q("#gate"));q("#gateMsg").setAttribute("role","status");them("afterend",q("#gateMsg"),`<ol id="gateDs"></ol>`);q("#runBtn").parentElement.insertAdjacentHTML("beforebegin",`<label class="dungd"><input type="checkbox" id="dungDuyet"> <span data-i="dungH"></span></label>`);q("#gate").insertAdjacentHTML("beforeend",`<form id="gateSua" hidden><label for="suaChu"></label><textarea id="suaChu" rows="2" maxlength="300"></textarea><p></p><button class="btn" type="submit"></button></form>`);
 /* thanh thu nhỏ: chỉ để ô nhập lệnh, các tùy chỉnh khác mở ra khi cần */
 {const nutChay=q("#runBtn").closest(".acts"),hop=document.createElement("details");hop.className="them";hop.id="themTuy";hop.innerHTML=`<summary><b><span data-i="themMo"></span><span data-i="themThu"></span></b><small id="themTom"></small></summary><div></div>`;let e=khoi.nextElementSibling;while(e&&e!==nutChay){const n=e.nextElementSibling;if(e.id!=="goiy")hop.lastElementChild.append(e);e=n}nutChay.before(hop)}
 /* các mục khác */
 q("#annToggle").closest("label").before(document.createRange().createContextualFragment(chonDoan("chonDich")));
 them("afterend",q("#cRule"),`<div class="card" style="margin-top:20px"><h3 data-i="luatH"></h3><ul class="notes" id="cLuat"></ul></div>`);
 them("afterend",q("#lineage"),`<p class="rule" id="rTom" style="margin:0 0 14px"></p>`);
 them("afterend",q("#rTab"),`<div class="card" style="margin-top:20px"><h3 id="rKhaiH"></h3><p class="rule" id="rKhaiP"></p><ul class="notes" id="rKhai"></ul></div>`);
 them("beforebegin",q("#exps"),chonDoan("chonXuat"));
 /* mục Kinh doanh, có máy tính lợi ích và khung thử MCP */
 them("beforeend",q("nav.tabs"),`<a href="#business" data-i="nBiz"></a>`);
 them("afterend",q("#v-export"),`<section class="view" id="v-business" aria-labelledby="h-biz"><div class="band"><svg class="ridge"><use href="#ridge"/></svg><h2 id="h-biz" data-i="bzH"></h2><p data-i="bzP"></p><span class="sample" data-i="bzS"></span></div>
 <div class="card bzmd"><h3 data-i="bzMH"></h3><p data-i="bzM1"></p><ul class="notes"><li data-i="bzM2"></li><li data-i="bzM3"></li><li data-i="bzM4"></li></ul></div>
 <h3 class="taph" data-i="bzVH"></h3><div class="sum bz3" id="bzSo"></div><p class="rule" data-i="bzVN"></p>
 <h3 class="taph" data-i="bzDoH"></h3><table class="rtab stack" id="bzDo"><thead><tr><th data-i="bzD1"></th><th data-i="bzD2"></th><th data-i="bzD3"></th></tr></thead><tbody></tbody></table><p class="rule" data-i="bzDoN"></p>
 <div class="card bztinh"><div><h3 data-i="bzTH"></h3><p class="rule" data-i="bzTP"></p><div class="bzo" id="bzO"></div></div><div class="bzra"><span data-i="bzTR"></span><b id="bzR"></b><small id="bzRn"></small></div></div>
 <h3 class="taph" data-i="bzKH"></h3><div class="exps" id="bzKhach"></div><p class="rule" data-i="bzKN"></p>
 <h3 class="taph" data-i="bzPH"></h3><p class="bzpp" data-i="bzPP"></p><table class="rtab stack" id="bzCp"><thead><tr><th data-i="bzP1"></th><th data-i="bzP2"></th><th data-i="bzP3"></th><th data-i="bzP4"></th></tr></thead><tbody></tbody></table>
 <div class="bzra bztong"><span data-i="bzPT"></span><b id="bzTong"></b><small data-i="bzPN"></small></div>
 <h3 class="taph" data-i="bzTH2"></h3><div class="exps" id="bzBuoc"></div>
 <div class="bz2"><div class="card"><h3 data-i="bzXH"></h3><ul class="notes" id="bzXa"></ul></div><div class="card"><h3 data-i="bzCH"></h3><ul class="notes" id="bzCan"></ul></div></div>
 <div class="card" id="mcp"><h3 data-i="mcH"></h3><p data-i="mcP"></p><div class="mcdc"><code id="mcDc"></code><button class="btn ghost nho" type="button" id="mcSao" data-i="mcC"></button></div>
 <div class="mcthu"><div><div class="fld"><label for="mcCu" data-i="mcT"></label><select id="mcCu"></select></div><p class="rule" id="mcMo"></p><div class="fld"><label for="mcTham" data-i="mcA"></label><textarea id="mcTham" spellcheck="false" rows="5"></textarea></div><button class="btn" type="button" id="mcChay" data-i="mcR"></button></div><div class="mckq"><div class="rule" id="mcTt" role="status"></div><pre id="mcRa" tabindex="0"></pre></div></div></div></section>`);
 const nut=document.createElement("div");nut.className="acts";q("#toStudio").replaceWith(nut);them("beforeend",nut,`<button class="btn" id="taiHet" type="button" data-i="taiHet"></button><button class="btn ghost" id="toStudio" type="button" data-i="backStudio"></button>`);
}
/* ---------- i18n ---------- */
const S={
langLabel:["Ngôn ngữ","Language","語言"],
t1:["Kim Vân","Kim Vân","金雲"],t2:["Kiều","Kiều","翹"],t3:["Truyện","Truyện","傳"],
a1:["từ trang sách Thanh Tâm","from a Qing-era novel","一卷青心"],
a2:["đến lời thơ Nguyễn Du\nvà ra muôn phương","to Nguyễn Du's verse,\nand out to the world","兩岸詩心 · 共赴天下"],
kicker:["Dự thi Hong Kong AI Agents Challenge","Hong Kong AI Agents Challenge entry","香港AI智能體挑戰賽 · 參賽作品"],
intro:["Hơn hai trăm năm trước, Nguyễn Du chuyển một tiểu thuyết Trung Hoa thành kiệt tác thi ca Việt Nam. Hôm nay, chín tác tử AI tiếp nối hành trình ấy: chỉ từ một câu lệnh, dựng nên thế giới truyện, kịch bản, storyboard Guofeng, bản dịch Trung – Anh có chú giải và báo cáo bản quyền, để Truyện Kiều đi ra thế giới từ Hồng Kông.","Two centuries ago, Nguyễn Du turned a little-known Chinese novel into Vietnam's greatest poem. Now nine AI agents carry the story on: from a single prompt they build its world, scripts, Guofeng storyboards, annotated Chinese–English translations and a rights report, ready to take Kiều to the world from Hong Kong.","兩百年前，阮攸將青心才人的章回小説《金雲翹傳》改寫為喃字長詩，成就越南文學的不朽經典。如今，九個AI智能體接續這段跨越兩岸的旅程：只需一句指令，便能構建世界觀、撰寫劇本、繪製國風分鏡、生成附註釋的中英譯文與版權報告，讓這部經典從香港走向世界。"],
s1:["tác tử AI","AI agents","AI智能體"],s2:["ngôn ngữ","languages","種語言"],s3:["câu lệnh","prompt","句指令"],
enter:["Mở cuộn · vào studio","Unroll · enter the studio","展卷 · 進入工作室"],
coverFoot:["Truyện Kiều · Nguyễn Du (1765–1820) · Kim Vân Kiều truyện · Thanh Tâm Tài Nhân","The Tale of Kiều · Nguyễn Du (1765–1820) · after Jin Yun Qiao Zhuan by Qingxin Cairen","阮攸（1765–1820）《金雲翹傳》 · 源自青心才人同名章回小説"],
nStudio:["Studio","Studio","工作室"],nBible:["Story Bible","Story bible","世界觀"],nBoard:["Storyboard","Storyboard","分鏡"],nTrans:["Bản dịch","Translation","翻譯"],nComp:["Kiểm duyệt","Compliance","合規"],nRights:["Bản quyền","Rights","版權"],nExport:["Xuất hồ sơ","Export","導出"],
sample:["Kết quả thật · đội agent tự làm ngay trong trình duyệt của bạn", "Live output · made by the agents in your own browser", "真實結果 · 由智能體於你的瀏覽器即時生成"],
stH:["Từ một câu lệnh đến cả bộ hồ sơ sản xuất","From one prompt to a full production package","一句指令，生成整套製作文件"],
stP:["Viết yêu cầu, bấm chạy và xem từng tác tử nhận việc. Đội tự vẽ, tự dựng cảnh, tự quay một mạch tới khi có phim.","Write the brief, press run and watch each agent take its task. The agents draw, stage and film in one go until the film is ready.","寫下需求，點擊運行，觀看每個智能體接手任務。智能體自動繪製、佈景、拍攝，一氣呵成直至成片。"],
bH:["Yêu cầu sáng tác","Creative brief","創作需求"],bPrompt:["Câu lệnh","Prompt","指令"],bFmt:["Thể loại","Format","形式"],bEps:["Số tập","Episodes","集數"],bMkt:["Thị trường","Markets","目標市場"],bAge:["Độ tuổi","Age rating","年齡分級"],bStyle:["Phong cách","Visual style","畫風"],
run:["Chạy Agent","Run the agent","運行智能體"],running:["Đang chạy…","Running…","運行中…"],again:["Chạy lại","Run again","重新運行"],reset:["Đặt lại","Reset","重置"],
pH:["Tiến trình Agent","Agent run","運行進度"],approve:["Duyệt và tiếp tục","Approve and continue","批准並繼續"],revise:["Yêu cầu sửa","Ask for changes","要求修改"],suaH:["Bạn muốn sửa gì?","What should change?","你想改哪裡？"],suaV:["Ví dụ: ngắn hơn, dài 20 giây, giọng tiếng Trung, đổi sang đoạn Trao duyên","For example: shorter, 20 seconds, Mandarin voice, switch to Passing on the vow","例如：短一點、20 秒、國語配音、改拍託付情緣"],suaG:["Gửi cho đội","Send to the agents","交給智能體"],suaK:["Để trống thì đội dựng lại kế hoạch theo cách khác.","Leave it empty and the agents plan the scene a different way.","留空則由智能體換一種方式重新編排。"],
gateA:["Điểm duyệt 1: kế hoạch quay đã xong, xem các câu bên dưới rồi duyệt để đội vẽ và quay.", "Checkpoint 1: the shooting plan is ready. Check the lines below, then approve to start drawing and filming.", "審核點一：拍攝方案已備妥，請看下列台詞，批准後開始繪製與拍攝。"],
gateB:["Điểm duyệt 2: bản dựng đã xong, bạn xem thử rồi duyệt để đóng gói hồ sơ.", "Checkpoint 2: your version is ready. Have a look, then approve the package.", "審核點二：成品已完成，請過目後批准打包。"],
stWait:["Chờ","Queued","排隊"],stRun:["Đang chạy","Running","運行中"],stDone:["Xong","Done","完成"],stGate:["Chờ duyệt","Needs approval","待審核"],
doneLog:["Hoàn tất. Bộ hồ sơ của đoạn này đã sẵn ở mục Xuất hồ sơ.", "Finished. The package for this passage is in the Export tab.", "完成。此段檔案已在「導出」頁就緒。"],
k1:["nhất quán nhân vật","character consistency","角色一致性"],k2:["khung hình", "shots", "鏡頭"],k3:["nhãn tuổi", "age label", "年齡標籤"],k4:["tài sản gắn nhãn", "assets tagged", "資產已標註"],
biH:["Story Bible: thế giới truyện đã được khoá","Story bible: the world, locked","世界觀：已鎖定"],
biP:["Mọi tác tử phải tra cứu ở đây trước khi viết hoặc vẽ, nên nhân vật và tình tiết luôn nhất quán qua các tập.","Every agent checks here before it writes or draws, so characters and plot stay consistent across episodes.","每個智能體在寫作或繪畫前都要查閲此處，確保人物與情節在各集之間保持一致。"],
logline:["Một thiếu nữ tài sắc bán mình cứu cha, trôi dạt mười lăm năm qua lầu xanh, ghen tuông và chiến loạn, rồi trở về đoàn viên khi đã thấu cả tài lẫn mệnh.","A gifted young woman sells herself to save her father, drifts for fifteen years through brothels, jealousy and war, and returns home having learned what talent and fate cost.","才貌雙全的少女賣身救父，十五年間輾轉青樓、妒恨與戰亂，終得團圓，看透才與命。"],
arcH:["Mạch 20 hồi", "Twenty chapters", "二十回結構"],setH:["Bối cảnh đã khoá","Locked setting","已鎖定設定"],lockL:["Khoá ngoại hình","Look lock","外形鎖定"],
sbH:["Storyboard Guofeng, mỗi khung có điểm nhất quán","Guofeng storyboards, each frame scored","國風分鏡，每幀附一致性評分"],
sbP:["Điểm là phần mốc mặt, tỉ lệ người và trang phục khớp với thẻ nhận diện đã khoá. Dưới 0,80 thì đội báo lại cho người duyệt.", "The score is the share of face, body and costume marks that match the locked identity card. Below 0.80 the agents report it to the reviewer.", "評分為臉部、體態與服飾量測點與已鎖定識別卡的吻合比例，低於 0.80 即通報審核人。"],
noChar:["không chấm","not scored","未評分"],

trH:["Bản dịch có lớp chú giải điển cố","Translations with a layer of allusions","附典故註釋的譯文"],
trP:["Agent nhận ra các điển cố Trung Hoa nằm sẵn trong thơ Nguyễn Du và chú thích cho khán giả quốc tế.","The agent spots the Chinese allusions inside Nguyễn Du's verse and annotates them for international audiences.","智能體識別阮攸詩中的中國典故，併為國際觀眾加註。"],
trDraft:["Bản dịch mới do máy dịch, nhóm soát · cần người hiệu đính trước khi phát hành", "New translations are machine-made and team-checked · a human editor is needed before release", "新譯文由機器翻譯、小組覆核 · 發行前須經人工校訂"],
annT:["Hiện chú giải","Show annotations","顯示註釋"],termH:["Bộ thuật ngữ khoá","Locked termbase","鎖定術語庫"],
lVi:["Nguyên văn","Original","原文"],lEn:["Tiếng Anh","English","英文"],lZh:["Tiếng Trung","Chinese","中文"],
coH:["Cổng kiểm duyệt theo thị trường và độ tuổi","A compliance gate for each market and age","按市場與年齡分級的合規關卡"],
coP:["Truyện Kiều có buôn người, lầu xanh, bạo lực và tự vẫn. Agent gắn cờ từng cảnh và đề xuất cách xử lý, người duyệt quyết định cuối cùng.","Kiều involves trafficking, brothels, violence and suicide. The agent flags each scene and proposes a treatment; a human reviewer decides.","《金雲翹傳》涉及人口買賣、青樓、暴力與自盡。智能體逐場標記並提出處理建議，由人工審核最終決定。"],
thEp:["Đoạn", "Passage", "段落"],thIssue:["Vấn đề","Issue","問題"],thSev:["Nhãn", "Label", "標籤"],thFix:["Đề xuất xử lý","Suggested treatment","處理建議"],
sumH:["đoạn nhãn 16+", "passages rated 16+", "段 16+"],sumM:["đoạn nhãn 13+", "passages rated 13+", "段 13+"],sumL:["đoạn mọi tuổi xem được", "passages for all ages", "段適合全齡"],
ruleT2:["Phần luật chỉ để tham khảo, cần chuyên gia pháp lý của từng thị trường xác nhận.", "For reference only; needs sign-off from a legal expert in each market.", "法規內容僅供參考，須由各市場法律專家確認。"],
riH:["Phả hệ chuyển thể và nhãn bản quyền","Adaptation lineage and rights tags","改編溯源與版權標籤"],
riP:["Mỗi tài sản được truy vết về nguồn gốc của nó, nên báo cáo cấp phép tự sinh ra thay vì phải rà tay.","Every asset is traced to its source, so the licensing report writes itself instead of being checked by hand.","每項資產都可追溯來源，授權報告自動生成，無需人工排查。"],
thAsset:["Tài sản","Asset","資產"],thSrc:["Nguồn","Source","來源"],thTag:["Nhãn","Tag","標籤"],
exH:["Bộ hồ sơ sản xuất sẵn sàng bàn giao","A production package ready to hand over","可交付的整套製作文件"],
exP:["Production Packager gom mọi đầu ra thành các file studio quen dùng.","The Production Packager turns every output into the files studios already use.","打包智能體將所有產出整理為製片公司常用的文件格式。"],
exBtn:["Tải tệp", "Download", "下載"],
conP:["Tải cả bộ một lần: kịch bản, bảng cảnh, phụ đề, bản quyền, kiểm duyệt và phim của đoạn đang chọn.", "Download everything at once: script, shot list, subtitles, rights, compliance and the film of the chosen passage.", "一次下載全部：所選段落的劇本、鏡頭表、字幕、版權、合規報告與影片。"],
backStudio:["Về Studio","Back to the studio","返回工作室"],
thatD:["Dữ liệu thật · lấy từ kho truyện của dự án", "Real data · from the project's own archive", "真實資料 · 取自本項目故事庫"],
taiHet:["Tải cả bộ hồ sơ", "Download the whole package", "下載整套檔案"],
outH:["Đầu ra", "Output", "產出"],
taiPhim:["Tải về máy", "Download", "下載"],
quayLai:["Dựng cách khác", "Try another version", "換一種拍法"],
quayDoan:["Quay đoạn này", "Film this passage", "拍攝此段"],
dung:["Dừng", "Stop", "停止"],
bVoice:["Giọng nói", "Voice", "配音"],
bSub:["Phụ đề", "Subtitles", "字幕"],themMo:["Xem thêm tùy chỉnh","More options","更多設定"],themThu:["Thu gọn","Show less","收起設定"],
chonD:["Chọn đoạn", "Passage", "選擇段落"],
rieng:["Mọi việc chạy ngay trong trình duyệt của bạn, câu lệnh không gửi đi đâu. Hình và giọng do AI tạo.", "Everything runs in your own browser; your brief is not sent anywhere. Pictures and voices are AI-made.", "全程在你的瀏覽器內運行，指令不會外傳。畫面與配音由 AI 生成。"],khongGl:["Trình duyệt này đang tắt phần đồ họa (WebGL2) nên đội chưa vẽ được. Hãy bật tăng tốc phần cứng trong cài đặt trình duyệt, hoặc mở trang bằng Chrome, Edge, Safari bản mới.","Graphics (WebGL2) are switched off in this browser, so the agents cannot draw. Turn on hardware acceleration in the browser settings, or open the page in a recent Chrome, Edge or Safari.","此瀏覽器已停用圖形功能（WebGL2），智能體無法繪製。請在瀏覽器設定開啟硬體加速，或使用新版 Chrome、Edge、Safari。"],dungH:["Dừng cho tôi duyệt từng chặng","Pause for my approval at each stage","每個階段暫停供我審核"],
daDung:["Đã dừng, chưa có phim mới.","Stopped. No new film yet.","已停止，尚無新片。"],
docLenh:["Đang đọc câu lệnh của bạn.","Reading your brief.","正在閱讀你的指令。"],
mayMo:["Đang mở kho truyện và gọi đội agent, chờ vài giây.", "Opening the archive and calling the agents, a few seconds.", "正在開啟故事庫並召集智能體，請稍候。"],
mayLoi:["Chưa mở được bộ máy quay phim. Kiểm tra mạng rồi tải lại trang.", "The film engine did not open. Check your connection and reload.", "拍片引擎未能開啟，請檢查網絡後重新載入。"],
nBiz:["Kinh doanh","Business","商業"],
bzH:["Ai cần đội agent này?","Who needs these agents?","誰需要這隊智能體？"],
bzP:["Người muốn hiểu Truyện Kiều cần một cách xem dễ hơn. Studio nhỏ cần kịch bản và phim thử trước khi có tiền làm phim.","People who want to understand The Tale of Kiều need an easier way in. Small studios need a script and a test film before they have a budget.","想了解《翹傳》的人，需要更易入門的途徑；小型工作室在取得製作資金前，需要劇本與試製片段。"],
bzS:["Dự án sinh viên, đang thử nghiệm. Chưa có khách trả tiền, chưa nhận đầu tư","Student project in testing. No paying customers and no investment yet","學生項目，現處測試階段，尚無付費客戶，亦未獲投資"],
bzDoH:["Đội agent rút ngắn khâu nào","What the agents shorten","智能體縮短了哪些環節"],bzD1:["Khâu","Step","環節"],bzD2:["Đo được","Measured","實測"],bzD3:["Người vẫn làm","People still do","仍由人完成"],
bzDoN:["Đo ngày 2/1/2027 trên một máy không có card đồ họa, câu lệnh: Kiều gảy đàn cho Kim Trọng. Phim là bản nháp để duyệt, không thay họa sĩ và diễn viên.","Measured on 2 January 2027 on a machine without a graphics card, with the brief: Kiều plays for Kim Trọng. The film is a draft for review, not a replacement for artists and actors.","2027 年 1 月 2 日於一部沒有獨立顯示卡的電腦實測，指令為「翠翹為金重彈琴」。成片為供審核的草稿，不取代畫師與演員。"],
bzTH:["Tính thử cho dự án của bạn","Try your own project","試算你的項目"],bzTP:["Kéo các mức cho khớp dự án. Hai mức cuối là giả định, chưa kiểm chứng với studio thật.","Set the values to match your project. The last two are assumptions, not yet tested with a real studio.","按項目調整數值。最後兩項為假設，尚未經工作室驗證。"],bzTR:["Tiền chuẩn bị có thể đỡ được","Preproduction cost that could be saved","可節省的前期成本"],
banH:["Chọn bản truyện","Choose the edition","選擇版本"],bzMH:["Mục đích của trang web","What this site is for","網站宗旨"],bzM1:["Nhóm chọn chủ đề văn hóa và xây dựng một đội agent AI về Truyện Kiều của Nguyễn Du, cùng nguyên tác Trung Hoa là Kim Vân Kiều truyện.","We chose culture as our theme and built a team of AI agents around Nguyễn Du's The Tale of Kiều and its Chinese source, Jin Yun Qiao Zhuan.","團隊以文化為主題，圍繞阮攸《翹傳》及其中國原著《金雲翹傳》，打造一隊 AI 智能體。"],bzM2:["Nối văn hóa Việt Nam và Trung Hoa qua một câu chuyện chung.","Connect Vietnamese and Chinese culture through one shared story.","以一個共有的故事，連接越南與中國文化。"],bzM3:["Giới thiệu tác phẩm tới bạn bè các nước bằng ba thứ tiếng: Việt, Anh, Trung.","Introduce the work to friends around the world in three languages: Vietnamese, English and Chinese.","以越、英、中三種語言，向各國朋友介紹這部作品。"],bzM4:["Giúp người xem tìm hiểu truyện qua phim hoạt hình ngắn. Gõ yêu cầu, đội agent tự làm phim, lời thoại, hình chuyển động và phụ đề.","Let viewers explore the story through short animated films. Type a request and the agents make the film, dialogue, motion and subtitles.","讓觀眾透過動畫短片認識故事。輸入要求後，智能體即自動製作影片、對白、動畫與字幕。"],
bzVH:["Vì sao studio nhỏ cần","Why small studios need it","小型工作室為何需要"],bzVN:["Hai mức đầu là tiền quỹ dành cho studio làm phim, không phải tiền nhóm đã nhận.","The first two figures are public funds open to film studios, not money we have received.","首兩項為動畫公司可申請的公帑資助，並非本團隊已獲得的款項。"],
bzPH:["Dự kiến chi phí","Projected costs","預計成本"],bzPP:["Trang đang chạy bằng các gói miễn phí. Bảng này cho biết cần thêm bao nhiêu tiền nếu mở bán.","The site runs on free plans today. This table shows what it would cost to start selling.","網站目前以免費方案運行。下表列出若正式推出所需的額外開支。"],bzP1:["Khoản","Item","項目"],bzP2:["Đang chạy","Today","現時"],bzP3:["Khi mở bán","At launch","推出時"],bzP4:["Cách tính","How we got it","計算方法"],bzPT:["Dự kiến cho năm đầu","First year, projected","首年預計"],bzPN:["Gồm 12 tháng máy chủ, thu giọng và hiệu đính. Chưa gồm phí luật sư và công của nhóm. Tính 1 US$ bằng 7,8 HK$.","Covers 12 months of hosting, voice recording and proofreading. Legal fees and our own time are not included. US$1 is taken as HK$7.8.","包括 12 個月伺服器、重錄配音及校訂。未計律師費與團隊工時。以 1 美元兌 7.8 港元計算。"],
bzTH2:["Ba bước tiếp theo","Three next steps","下一步"],
bzKH:["Ai có thể trả tiền sau này","Who could pay later on","日後可能付費的對象"],bzKN:["Đây là dự kiến. Nhóm sẽ chỉnh lại sau khi có người dùng thử.","These are plans. We will adjust them after the first trials.","以上為初步構想，將於首批試用後調整。"],
bzXH:["Giá trị xã hội","Social value","社會價值"],bzCH:["Phải xong trước khi bán","To clear before selling","上市前須完成"],
mcH:["Gọi từng agent qua MCP","Call each agent over MCP","透過 MCP 調用各智能體"],
mcP:["Dán địa chỉ này vào ứng dụng AI có hỗ trợ MCP. Mỗi agent là một công cụ riêng, không cần khóa, không gọi mô hình ngôn ngữ nên cùng câu hỏi luôn ra cùng kết quả.","Paste this address into any AI app that supports MCP. Each agent is a separate tool. No key is needed, and no language model is called, so the same input always gives the same result.","將此地址貼入支援 MCP 的 AI 應用。每個智能體都是獨立工具，無需密鑰；過程不調用語言模型，相同輸入必得相同結果。"],
mcC:["Sao chép","Copy","複製"],mcT:["Công cụ","Tool","工具"],mcA:["Tham số","Arguments","參數"],mcR:["Chạy thử","Run it","試用"],mcDoi:["Bấm Chạy thử để xem kết quả thật.","Press Run it to see a live result.","按「試用」查看真實結果。"],mcLoi:["Chưa gọi được, thử lại sau một phút.","The call failed. Try again in a minute.","調用失敗，請一分鐘後再試。"],mcSai:["Tham số chưa đúng dạng JSON.","The arguments are not valid JSON.","參數並非有效的 JSON。"],
luatH:["Căn cứ từng thị trường và lưu ý văn hoá", "Rules by market and cultural notes", "各市場依據與文化提示"]
};
const LI={vi:0,en:1,zh:2};
let lang="vi";
try{const s=localStorage.getItem("kieu-lang");if(s in LI)lang=s}catch(e){}
const T=k=>(S[k]||["?","?","?"])[LI[lang]];
const L=a=>Array.isArray(a)?a[LI[lang]]:a;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const toast=m=>{const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove("on"),2600)};
/* ---------- lựa chọn trên biểu mẫu ---------- */
/* mỗi thể loại ứng với một kiểu đầu ra thật của đội agent: khung, độ dài */
const FORMATS=[[["Mini-series hoạt hình","Animated mini-series","動畫短劇"],"ngang","38"],[["Truyện tranh","Comic","漫畫"],"tranh","38"],[["Audio drama","Audio drama","廣播劇"],"am","90"],[["Video ngắn","Short video","短影片"],"ngang","22"]];
const STYLES=[["Guofeng trên lụa Việt","Guofeng on Vietnamese silk","明代絹本國風"]];
const VOICES=[["vi",["Tiếng Việt","Vietnamese","越南語"]],["zh",["Tiếng Trung","Mandarin","國語"]],["en",["Tiếng Anh","English","英語"]]];
/* bản 金雲翹傳 chỉ nói tiếng Trung và tiếng Anh */const giongBan=()=>ban()==="kv"?VOICES.filter(z=>z[0]!=="vi"):VOICES;
const SUBS=[["vi",["Tiếng Việt","Vietnamese","越南文"]],["en",["Tiếng Anh","English","英文"]],["zh",["Trung phồn thể","Traditional Chinese","繁體中文"]],["zhs",["Trung giản thể","Simplified Chinese","简体中文"]],["tat",["Tắt","Off","關閉"]]];
/* mã thị trường của vỏ, tên, mã trong hồ sơ kiểm duyệt */
const MARKETS=[["hk",["Hồng Kông","Hong Kong","香港"],"hk"],["cn",["Trung Quốc đại lục","Mainland China","中國內地"],"cn"],["intl",["Quốc tế","International","國際"],"qt"],["vn",["Việt Nam","Vietnam","越南"],"vn"]];
const PROMPT=["Chuyển thể Truyện Kiều thành mini-series hoạt hình 6 tập, phong cách Guofeng trên lụa Việt, cho khán giả Hồng Kông và quốc tế.","Adapt The Tale of Kiều into a 6-episode animated mini-series, Guofeng on Vietnamese silk, for Hong Kong and international audiences.","將《金雲翹傳》改編為6集動畫短劇，明代絹本國風，面向香港及國際觀眾。"];
const GOIY=[["Trao duyên","Passing on the vow","託緣"],["Buồn trông cửa bể","Sorrow gazing at the sea","愁望海門"],["Kiều gặp Kim Trọng ngày xuân","Kiều meets Kim Trọng in spring","翠翹春日初遇金重"],["Hồi 12, quan xử kiện","Chapter 12, before the magistrate","第十二回 公堂"]];
const AGENTS=[
 ["Showrunner",["Điều phối · lập kế hoạch","Orchestrator · plans the job","總控 · 規劃任務"]],
 ["Lore Keeper",["Story Bible · thế giới truyện","Keeps the story bible","世界觀管理"]],
 ["Story Writer",["Dàn ý và kịch bản","Outlines and scripts","大綱與劇本"]],
 ["Storyboard Director",["Phân cảnh và máy quay","Shots and camera","分鏡與鏡頭"]],
 ["Guofeng Artist",["Tạo hình nhất quán","Consistent Guofeng art","國風一致畫面"]],
 ["Bridge Translator",["Dịch Trung và Anh, chú giải","Chinese and English, notes","中英翻譯與注釋"]],
 ["Culture Verifier",["Kiểm chứng văn hoá","Cultural fact-check","文化考證"]],
 ["Compliance Gate",["Cấm kỵ và thị trường","Taboos and markets","禁忌與市場合規"]],
 ["Rights Ledger",["Phả hệ và bản quyền","Lineage and rights","溯源與版權"]],
 ["Production Packager",["Quay, trộn tiếng, đóng gói hồ sơ","Films, mixes, packages","拍攝、混音與打包"]]
];
const LINEAGE=[{z:"金雲翹傳",n:["Kim Vân Kiều truyện","Jin Yun Qiao Zhuan","金雲翹傳"],s:["Thanh Tâm Tài Nhân · tiểu thuyết Trung Hoa","Qingxin Cairen · Chinese novel","青心才人 · 中國小說"]},{z:"阮攸",n:["Truyện Kiều","The Tale of Kiều","《金雲翹傳》（阮攸）"],s:["Nguyễn Du · 3.254 câu lục bát","Nguyễn Du · 3,254 lines of six-eight verse","阮攸 · 3254句六八體詩"]},{z:"翹·兩岸",n:["Kiều: Two Shores","Kiều: Two Shores","翹·兩岸"],s:["Chuyển thể mới · 2026","New adaptation · 2026","新改編 · 2026"],new:1}];
const TAGN={cc:["pd",["Phạm vi công cộng","Public domain","公有領域"]],moi:["or",["Sáng tác mới","New work","全新創作"]],mo:["pd",["Mã nguồn mở","Open licence","開放授權"]],han:["ai",["Dùng có điều kiện","Conditional","附條件使用"]]};
/* đoạn được ưu tiên khi chia cả truyện thành N tập */
const NOIBAT=["trao_duyen","buon_trong","gay_dan_kim","van_noi_duyen","xu_kien","chia_tay_thuc","to_tinh","quan_gia","ban_khoan","tu_biet_giac_duyen","thuc_tham","ke_loi_the","hua_so_khanh","ma_kieu","van","mo_dau","bac_ba","gap_tu_ba","ma_giam_sinh","hau_ruou","thuong_minh","ky_giay","tu_dung_vung"];

/* ---------- bộ máy: đội agent thật, chạy trong một khung ẩn, lấy từ cùng kho GitHub ---------- */
const GOC="/may/",KHOPHIM=GOC; /* /may/ là kho GitHub, do đoạn mã trên Cloudflare chuyển tới */
let M=null,K=null,DC=null,HS=null,J=null,HM=new Map(),KIEU_THE=[],PHIM={},loiMay=false;
const doi=ms=>new Promise(r=>setTimeout(r,ms)),mi=i=>M.document.getElementById(i);
let mayHua=null;
function moMay(){
 if(mayHua)return mayHua;
 return mayHua=(async()=>{
  const f=document.createElement("iframe");f.id="may";f.title="";f.tabIndex=-1;f.setAttribute("aria-hidden","true");f.src=GOC+"?lang=vi";document.body.append(f);
  const thieu=w=>(w.KIEU_THIEU||[]).length>0||[...w.document.scripts].some(q=>{if(!q.src||q.src.indexOf("/agent/")<0)return false;const r=w.performance.getEntriesByName(q.src)[0];return !!r&&r.responseStatus>=400}),du=w=>w.KIEU&&w.KIEU.xuat&&w.KIEU.theLoai&&w.KIEU_CAT&&w.KIEU.dichTrang&&w.KIEU.dungCanh&&w.document.querySelector("#xh_ds .the")&&w.document.querySelector("#bb_ds .nvt");
  /* thiếu dù chỉ một tệp cũng nạp lại, tối đa bảy lần; tệp đã về nằm trong bộ nhớ đệm nên lần sau chỉ xin tệp còn thiếu */
  for(let lan=0;lan<7&&!M;lan++){
   if(lan){await doi(700*lan);try{f.contentWindow.KIEU_CU=1}catch(e){}f.contentWindow.location.reload();await doi(300)}
   for(let i=0,xong=0;i<400;i++){await doi(150);const w=f.contentWindow;try{if(w.KIEU_CU)continue;if(w.document.readyState!=="loading"&&thieu(w))break;if(w.document.readyState!=="loading"&&du(w)){M=w;break}if(w.document.readyState==="complete"&&++xong>20)break}catch(e){}}
  }
  if(!M){loiMay=true;renderAll();return false}
  K=M.KIEU;DC=K.dungCanh;HS=M.KIEU_HO_SO;J=M.KIEU_HOI;HM=new Map(J.hoi.map(h=>[h.id,h]));try{KIEU_THE=M.eval("KIEU_THE")}catch(e){}
  for(const c of M.KIEU_CAT.C)PHIM[c.id]={hoi:c.hoi,ten:c.ten,vi:{tep:c.tep,dai:c.dai,chu:c.chu},...Object.fromEntries(Object.entries(c.ban||{}).map(([b,z])=>[b,{tep:z.tep,dai:z.dai,chu:z.chu}]))};
  M.Element.prototype.scrollIntoView=()=>{};M.scrollTo=()=>{};
  for(const i of ["goc_kqv","goc_v"]){const v=mi(i);v.muted=true;v.play=()=>Promise.resolve()}
  M.KIEU_GIAO_DIEN.doiNgu(lang);
  if(!curPhim)curPhim="trao_duyen";
  renderAll();return true;
 })();
}
/* chữ do bộ máy sinh ra: đổi sang tiếng đang chọn */
/* bản tiếng Anh của Kim Vân Kiều truyện gọi tên người theo âm Hán; đọc câu lệnh thì đổi ngược lại để tìm đúng đoạn */
const TENKV=[["Thúy Kiều","Cuiqiao"],["Thúy Vân","Cuiyun"],["Kim Trọng","Jin Zhong"],["Vương Quan","Wang Guan"],["Thúc Sinh","Shu Shou"],["Hoạn Thư","Lady Huan"],["Từ Hải","Xu Hai"],["Mã Giám Sinh","Ma Jiansheng"],["Sở Khanh","Chu Qing"],["Tú Bà","Madam Xiu"],["Giác Duyên","Jueyuan"],["Đạm Tiên","Liu Danxian"],["Bạc Hạnh","Bo Xing"],["Bạc Bà","Madam Bo"],["Hồ Tôn Hiến","Hu Zongxian"],["Mã Kiều","Ma Jiao"],["Tiền Đường","Qiantang"],["Ngưng Bích","Ningbi"],["Liêu Dương","Liaoyang"],["Lâm Truy","Linzi"],["Hoa the maid","Hua the maid"],["Hoạn","Huan"],["Thúc","Shu"],["Kiều","Cuiqiao"],["Vân","Cuiyun"]],
 enKv=()=>lang==="en"&&banEn==="kv",doiTen=s=>enKv()?TENKV.reduce((t,z)=>t.split(z[0]).join(z[1]),s.replace(/(The )?Tale of Kiều/g,"Jin Yun Qiao Zhuan").replace("on Vietnamese silk","on Ming silk")).replace(/\bKim\b/g,"Jin"):s,tenViet=s=>TENKV.reduce((t,z)=>t.split(z[1]).join(z[0]),s).replace(/\bJin\b(?! Yun)/g,"Kim");
const dt=s=>{s=String(s??"");if(lang==="vi"||!s||!K)return s;return doiTen(K.dichTrang.tra(s,lang)||(K.D?K.D(s):s)||s)};
const tenNv=id=>id==="nguoi_ke"?L(["Người kể","Narrator","旁白"]):lang==="en"&&banEn==="kv"&&K&&K.giapPhuc&&K.giapPhuc.MO_TA_MINH[id]?K.giapPhuc.MO_TA_MINH[id][0]:K.tenNv?K.tenNv(id):DC.TEN[id][0];
const tenHoi=n=>L([`Hồi ${n}`,`Chapter ${n}`,`第${n}回`]);
const phut=s=>{s=Math.round(s);const p=Math.floor(s/60),g=s%60;return s<90?L([`${s} giây`,`${s} seconds`,`${s} 秒`]):L([`${p} phút ${g} giây`,`${p} min ${g} s`,`${p} 分 ${g} 秒`])};
const cau3=A=>A.filter(Boolean).join(L([". ",". ","。"]))+L([".",".","。"]);
const nhan=id=>HS.nhan[id]||null;
/* bộ máy ghi số kiểu Việt (10,2 và 1.017); tiếng Anh và Trung thì đổi lại (10.2 và 1,017) */
const so3=s=>lang==="vi"?s:s.replace(/(\d)[.](\d{3})(?!\d)/g,"$1,$2").replace(/(\d),(\d{1,2})(?!\d)/g,"$1.$2");
const datO=(i,v)=>{const o=mi(i);if(o&&v!=null&&o.value!==v){o.value=v;o.dispatchEvent(new M.Event("change",{bubbles:true}))}};
const nghe=ma=>{const b=M.document.createElement("button");b.type="button";b.dataset.nghe3=ma;M.document.body.append(b);b.click();setTimeout(()=>b.remove(),60000)};

/* ---------- trạng thái ---------- */
let mkSel=new Set(["hk","intl"]),cMk=new Set(["hk","intl"]),curEp=4,curDoan="trao_duyen",curPhim="",curDich="trao_duyen",curXuat="trao_duyen";
/* hai bản truyện: nd là Truyện Kiều của Nguyễn Du, trang phục Việt; kv là 金雲翹傳 của Thanh Tâm Tài Nhân, trang phục nhà Minh.
   Trang tiếng Việt dùng nd, trang tiếng Trung dùng kv, trang tiếng Anh cho người xem chọn. Đang quay thì giữ nguyên bản đã chọn tới khi xong */
let banEn="nd",banCu="";try{if(localStorage.getItem("kieu-ban")==="kv")banEn="kv"}catch(e){}
const ban=()=>lang==="zh"?"kv":lang==="vi"?"nd":banEn,BANS={
 nd:{ten:["Truyện Kiều","The Tale of Kiều","《翹傳》"],ai:["Nguyễn Du, Việt Nam","Nguyễn Du, Vietnam","阮攸，越南"],ao:["Trang phục Việt, thế kỷ 18","Vietnamese dress, 18th century","越南服飾，十八世紀"]},
 kv:{ten:["Kim Vân Kiều truyện","Jin Yun Qiao Zhuan 金雲翹傳","《金雲翹傳》"],ai:["Thanh Tâm Tài Nhân, Trung Hoa","Qingxin Cairen, China","青心才人，中國"],ao:["Trang phục nhà Minh, thế kỷ 16","Ming dynasty dress, 16th century","明代嘉靖服飾，十六世紀"]}};
const anhNv=id=>GOC+"tranh/"+(ban()==="kv"?"minh/":"")+id+".webp",khoBan={};
function datBan(){if(!K||dang)return;const b=ban();K.banTruyen=b;if(banCu&&banCu!==b){khoBan[banCu]=ketQua?{ketQua,curPhim}:null;const c=khoBan[b];ketQua=c&&c.curPhim===curPhim?c.ketQua:null;if(ketQua)chieuMoi()}banCu=b}
function renderBan(){document.querySelectorAll(".banChon").forEach(o=>{const b=ban();o.innerHTML=lang==="en"?`<div class="bh" id="banH">${esc(T("banH"))}</div><div class="bds" role="group" aria-labelledby="banH">${["nd","kv"].map(k=>`<button type="button" data-ban="${k}" aria-pressed="${b===k}"${dang?" disabled":""}><img src="${GOC}tranh/${k==="kv"?"minh/":""}thuy_kieu.webp" alt="" loading="lazy"><span><b>${esc(L(BANS[k].ten))}</b><small>${esc(L(BANS[k].ai))}</small><small>${esc(L(BANS[k].ao))}</small></span></button>`).join("")}</div>`:`<p class="b1"><b>${esc(L(BANS[b].ten))}</b> · ${esc(L(BANS[b].ai))} · ${esc(L(BANS[b].ao))}</p>`})}
document.addEventListener("click",e=>{const n=e.target.closest("[data-ban]");if(!n||dang||lang!=="en")return;banEn=n.dataset.ban;try{localStorage.setItem("kieu-ban",banEn)}catch(x){}const y=n.closest(".view,section");renderAll();const m=(y||document).querySelector(`[data-ban="${banEn}"]`);if(m)m.focus()});
let dang=false,cong="",tt=[],nk=[],ketQua=null,tapPhim=null,lanCuoi=null,nhip=0,dauVet="",daChay=false;
const NUT_TT={run:"stRun",done:"stDone",gate:"stGate",q:"stWait"};
const ST=i=>cong==="B"&&i===7?"gate":cong==="A"&&i===3?"gate":(tt[i]||{}).t||"q";

/* ---------- vẽ giao diện ---------- */
function renderStatic(){
 document.documentElement.lang=lang;
 $$("[data-i]").forEach(el=>{const v=T(el.dataset.i);if(v!=="?")el.textContent=v});
 $$("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===lang));
 document.title=lang==="zh"?"翹·兩岸":"Kiều: Two Shores";
}
const chon=(o,ds,macDinh)=>{const cu=o.value||macDinh;o.innerHTML=ds.map(([v,n])=>`<option value="${esc(v)}">${esc(L(n))}</option>`).join("");o.value=ds.some(z=>z[0]===cu)?cu:ds[0][0]};
function renderBrief(){
 const p=$("#prompt");if(!p.dataset.edited)p.value=doiTen(L(PROMPT));
 chon($("#fmt"),FORMATS.map((f,i)=>[String(i),f[0]]),"0");chon($("#style"),STYLES.map((f,i)=>[String(i),f.map(doiTen)]),"0");
 const g=$("#giong"),d=$("#phude");if(!g.dataset.edited)g.value="";if(!d.dataset.edited)d.value="";
 chon(g,giongBan(),ban()==="kv"&&lang==="vi"?"zh":lang);chon(d,SUBS,lang);
 $("#mkts").innerHTML=MARKETS.map(([id,n])=>`<button type="button" class="chip" data-m="${id}" aria-pressed="${mkSel.has(id)}">${esc(L(n))}</button>`).join("");
 $("#goiy").innerHTML=GOIY.map(z=>`<button type="button" class="chip" data-goiy>${esc(doiTen(L(z)))}</button>`).join("");
 tomThem();
}
/* dòng tóm tắt dưới thanh thu nhỏ: đang chọn gì */
function tomThem(){
 const c=i=>{const o=$(i);return o&&o.selectedOptions[0]?o.selectedOptions[0].textContent.trim():""},n=Math.max(1,+$("#eps").value||6),t=s=>lang==="vi"?s.charAt(0).toLowerCase()+s.slice(1):s;
 $("#themTom").textContent=[c("#fmt"),L([n+" tập",n+(n===1?" episode":" episodes"),n+"集"]),MARKETS.filter(z=>mkSel.has(z[0])).map(z=>L(z[1])).join(L([", ",", ","、"])),c("#age"),L(["giọng ","voice: ","配音："])+t(c("#giong")),L(["phụ đề ","subtitles: ","字幕："])+t(c("#phude"))].filter(Boolean).join(" · ");
}
function renderAgents(){
 $("#agents").innerHTML=AGENTS.map(([n,r],i)=>{const s=ST(i),z=tt[i];return `<li class="agent ${s==="gate"?"wait":s}"><span class="n">${i===0?"◎":i}</span><div><b>${esc(n)}</b><small>${esc(z&&z.s?z.s:L(r))}</small></div><span class="st">${esc(T(NUT_TT[s]))}</span></li>`}).join("");
 const o=$("#log"),cuoi=o.scrollHeight-o.scrollTop-o.clientHeight<40;o.innerHTML=nk.map(l=>`<div><b>${esc(l[0])}</b> · ${esc(l[1])}</div>`).join("");if(cuoi)o.scrollTop=1e6;
}
function renderKpis(){
 const k=$("#kpis"),z=ketQua;k.classList.toggle("on",!!z);if(!z)return;
 k.innerHTML=[[z.nq==null?"100%":z.nq+"%","k1"],[z.cu,"k2"],[z.tuoi?z.tuoi+"+":L(["Mọi tuổi","All ages","全齡"]),"k3"],[z.tep,"k4"]].map(([v,t])=>`<div class="kpi"><b>${esc(v)}</b><span>${esc(T(t))}</span></div>`).join("");
}
/* màn chiếu: lúc chờ là bức tranh đội vừa vẽ cho đoạn đang chọn, lúc quay là hình đang vẽ, lúc xong là phim mới. Trang không chiếu phim quay sẵn */
/* VeCanh: dựng đúng cảnh ấy rồi diễn tới từng thời điểm cần vẽ. Mỗi quãng ngắn lại nhường máy; đội bắt đầu quay phim thì dừng vẽ ngay */
const nhuong=()=>new Promise(r=>setTimeout(r,0)),daVe=new Map();let phienVe=0;const veDuoc=()=>!!K&&K.dien.co3D!==false;
async function veCanh(h,mocs,xong,con){
 const V=K.dien,S=V.sk,c=DC.banMau(h,"vi"),rong=1280,cao=720;for(const d of c.ds)for(const n in d.san.nv)if(!V.NGUOI[n])V.goiVai(n);
 await V.nap();await S.napNen();const F=new S.Phim(c.ds);await F.nenXong;const cv=document.createElement("canvas");cv.width=rong;cv.height=cao;const x=cv.getContext("2d",{alpha:false});let t=0;
 for(let i=0;i<mocs.length;i++){const den=Math.max(.1,Math.min(c.dai-1.25,mocs[i]));let t0=performance.now();while(t<den){if(dang||!con())return false;t=Math.min(den,t+1/15);const cu=V.nhe;V.nhe=true;try{F.den(t)}finally{V.nhe=cu}if(performance.now()-t0>30){await nhuong();t0=performance.now()}}
  if(dang||!con())return false;F.ve(x,rong,cao);xong(i,cv);await nhuong()}
 return true}
const canGiua=id=>{const C=DC.bangCanh(DC.banMau(HM.get(id),"vi")),z=C.find(q=>q.ai)||C[0];return z.t0+(z.t1-z.t0)*.5};
async function veBia(id){if(!veDuoc())return;const o=$("#choQuay canvas"),x=o.getContext("2d"),k=ban()+"bia:"+id;if(daVe.has(k)){x.drawImage(daVe.get(k),0,0,o.width,o.height);return}
 x.fillStyle="#efe3c8";x.fillRect(0,0,o.width,o.height);try{await veCanh(HM.get(id),[canGiua(id)],(i,cv)=>{const b=document.createElement("canvas");b.width=960;b.height=540;b.getContext("2d").drawImage(cv,0,0,960,540);daVe.set(k,b);if(curPhim===id&&k===ban()+"bia:"+id)x.drawImage(b,0,0)},()=>curPhim===id&&!ketQua&&k===ban()+"bia:"+id)}catch(e){}}
function chieuSan(id){
 const h=HM.get(id),v=$("#phim"),o=$("#choQuay");if(!h)return;curPhim=id;ketQua=null;$("#tranhRa").hidden=true;$("#xem").hidden=true;v.pause();v.removeAttribute("src");v.hidden=true;
 o.hidden=dang||!veDuoc();o.dataset.quay=id;o.querySelector("b").textContent=L(["Quay đoạn này","Film this passage","拍攝此段"]);o.setAttribute("aria-label",L(["Quay đoạn ","Film ","拍攝："])+dt(h.ten));
 $("#phimT").textContent=cau3([tenHoi(h.hoi)+L([": ",": ","："])+dt(h.ten),phut(DC.banMau(h,"vi").dai),!veDuoc()?T("khongGl").replace(/[.。]\s*$/,""):L(["Bấm là đội tự vẽ, tự dựng cảnh, tự quay ngay trong trình duyệt của bạn","Press it and the agents draw, stage and film it right here in your browser","按下後，智能體即在你的瀏覽器內繪製、佈景並拍攝"])]);
 $("#taiPhim").hidden=true;$("#quayLai").hidden=true;$("#quayDoan").hidden=true;renderKpis();renderTap();if(!dang)veBia(id);
}
function chieuMoi(){
 const z=ketQua,v=$("#phim");$("#xem").hidden=true;$("#choQuay").hidden=true;$("#tranhRa").hidden=z.loai!=="tranh";v.hidden=z.loai==="tranh";
 if(z.loai==="tranh")$("#tranhRa").innerHTML=z.trang.map((u,i)=>`<img src="${u}" alt="${L(["Trang","Page","頁"])} ${i+1}">`).join("");
 else{v.innerHTML="";v.onerror=null;if(z.bia)v.poster=z.bia;else v.removeAttribute("poster");v.src=z.url;v.play().catch(()=>{})}
 $("#phimT").textContent=z.nhan;const a=$("#taiPhim");a.href=z.url;a.download=String(z.ten||"").replace(/_/g," ");a.hidden=false;$("#quayLai").hidden=false;$("#quayDoan").hidden=true;
}
/* cả truyện chia thành N tập */
function chiaTap(n,tuoi){
 const ra=[];n=Math.max(1,Math.min(12,n));
 for(let i=0;i<n;i++){const a=Math.floor(i*20/n)+1,b=Math.floor((i+1)*20/n),C=NOIBAT.filter(id=>PHIM[id].hoi>=a&&PHIM[id].hoi<=b);
  const muc=id=>(nhan(id)||[0])[0],hop=tuoi==="12"?C.filter(id=>!muc(id)):C.filter(id=>muc(id)<16);ra.push({id:(hop[0]||C[0]),a,b})}
 return ra;
}
function renderTap(){
 const o=$("#cacTap");if(!K||!tapPhim){o.innerHTML="";$("#tapH").hidden=true;return}
 $("#tapH").hidden=false;$("#tapH").textContent=L([`Mùa phim ${tapPhim.length} tập`,`${tapPhim.length}-episode season`,`全季 ${tapPhim.length} 集`]);
 o.innerHTML=tapPhim.map((z,i)=>`<div class="ep${curPhim===z.id?" dang":""}"><span class="no">${i+1}</span><div><b>${esc(dt(HM.get(z.id).ten))}</b><p>${esc(z.a===z.b?tenHoi(z.a):L([`Hồi ${z.a} tới ${z.b}`,`Chapters ${z.a} to ${z.b}`,`第${z.a}至${z.b}回`]))}${z.moi?" · "+esc(L(["vừa quay","just filmed","剛拍好"])):""}</p></div><div class="acts"><button type="button" class="btn nho" data-quaytap="${i}"${dang?" disabled":""}>${esc(L(["Quay tập này","Film it","拍攝"]))}</button></div></div>`).join("");
}
const choMay=()=>`<div class="card empty"><p>${esc(T(loiMay?"mayLoi":"mayMo"))}</p></div>`;
const VAIP={vuong_ong:"Cha Kiều, viên ngoại họ Vương",vuong_ba:"Mẹ Kiều",chung_cong:"Viên lại già có lòng, giúp chạy án",ma_kieu:"Người bạn ở lầu xanh, đứng ra bảo lãnh cho Kiều",thuc_ong:"Cha Thúc Sinh, nhà buôn nghiêm khắc",quan_phu:"Quan xử kiện, quý tài thơ của Kiều",khuyen:"Gia nhân của Hoạn Thư",ung:"Gia nhân của Hoạn Thư",hoan_ba:"Mẹ Hoạn Thư",quan_gia:"Người quản gia già thương Kiều",bac_ba:"Người chủ nhà dọa ép Kiều",bac_hanh:"Cháu Bạc Bà, thề rồi trở mặt",ho_ton_hien:"Quan tổng đốc, lừa Từ Hải ra hàng"};
function renderBible(){
 if(!K){$("#chars").innerHTML=choMay();$("#epList").innerHTML="";$("#setNotes").innerHTML="";return}
 $("#chars").innerHTML=Object.keys(DC.TEN).map(id=>{const c=KIEU_THE.find(z=>z.id===id),kh=M.KIEU_TD.khoa[id],doan=J.hoi.filter(h=>h.nv.some(z=>z[0]===id)).length;
  const mt=ban()==="kv"&&K.giapPhuc&&K.giapPhuc.MO_TA_MINH[id],khoa=mt?L(mt.slice(1)):kh?L(kh):c?dt(`Khóa: ${c.vi.toc}. ${c.vi.phuc_trang[c.vi.phuc_trang.length>2?1:0]}.`).replace(/^(Khóa|Locked|鎖定)[:：]\s*/,""):"",mau=mt?K.giapPhuc.mauMinh(id):kh?kh[3]:c?c.mau.map(m=>m[2]):[];
  const co=!!M.document.querySelector(`[data-nghe3^="vai:${id}:"]`);
  return `<div class="card ch"><img data-chan="${id}" src="${daVe.get(ban()+"chan:"+id)||anhNv(id)}" alt="${esc(tenNv(id))}" loading="lazy"><div><h4>${esc(tenNv(id))}</h4><div class="r">${esc(dt(c?c.vai:VAIP[id]))} · ${esc(L([`${doan} đoạn`,`${doan} passage${doan===1?"":"s"}`,`${doan} 段`]))}</div><div class="lock"><b>${esc(T("lockL"))}:</b> ${esc(khoa)}</div><div class="mau" aria-hidden="true">${mau.map(m=>`<i style="background:${m}"></i>`).join("")}</div>${co?`<div class="nghes">${giongBan().map(z=>[z[0],L(["Nghe","Listen","聆聽"])+" "+({vi:"VI",zh:"中",en:"EN"})[z[0]]]).filter(z=>M.document.querySelector(`[data-nghe3="vai:${id}:${z[0]}"]`)).map(z=>`<button type="button" class="nghe" data-nghe="vai:${id}:${z[0]}">▸ ${esc(z[1])}</button>`).join("")}</div>`:""}</div></div>`}).join("");
 $("#epList").innerHTML=Array.from({length:20},(_,i)=>{const H=J.hoi.filter(h=>h.hoi===i+1),c=HM.get(DC.CHINH[i+1]),t=Math.max(...H.map(h=>(nhan(h.id)||[0])[0])),s=t>=16?3:t?2:1;
  return `<div class="ep"><span class="no">${i+1}</span><div><b>${esc(dt(c.ten))}</b><p>${H.map(h=>`<a href="#studio" data-quay="${h.id}">${esc(dt(h.ten))}</a>`).join(" · ")}</p></div><span class="sev s${s}" title="${t?t+"+":esc(L(["Mọi tuổi","All ages","全齡"]))}" aria-label="${s}/3"><i></i><i></i><i></i></span></div>`}).join("");
 const G=[...M.document.querySelectorAll("#bb_boid tr")].map(r=>[r.querySelector("th").textContent,r.querySelector("td").textContent]);if(ban()==="kv"){for(const z of KVG)G[z[0]]=[L(z[1]),L(z[2])]}
 $("#setNotes").innerHTML=[[L(["Tác giả","Author","作者"]),L(TACGIA[ban()])],...G].map(r=>`<li><b>${esc(r[0])}</b>: ${esc(r[1])}</li>`).join("");
 veChan();
}
const TACGIA={nd:["Nguyễn Du (1765 tới 1820), viết Truyện Kiều bằng chữ Nôm, dựa trên Kim Vân Kiều truyện của Thanh Tâm Tài Nhân","Nguyễn Du (1765 to 1820). He wrote the poem in Nôm script, retelling Jin Yun Qiao Zhuan by Qingxin Cairen","阮攸（1765 至 1820），據青心才人《金雲翹傳》以喃字寫成長詩"],kv:["Thanh Tâm Tài Nhân 青心才人, tiểu thuyết 20 hồi, thế kỷ 17. Đây là bút danh, tên thật đến nay chưa rõ; có thuyết cho là Từ Vị nhưng chưa có bằng chứng chắc chắn","Qingxin Cairen 青心才人, a novel in 20 chapters, 17th century. This is a pen name and the real author is unknown; some credit Xu Wei, without firm proof","青心才人，二十回章回小說，成書於十七世紀。此為筆名，真實姓名不詳；或謂徐渭所作，尚無確證"]},
KVG=[[1,["Phục trang","Costume","服飾"],["Trang phục thời Gia Tĩnh nhà Minh, đúng thời trong truyện: đạo bào, áo dài giao lĩnh, phi phong, váy mã diện, mũ sa. Kiểu áo theo hiện vật thời Minh, màu áo từng người do nhóm chọn","Ming dress of the Jiajing reign, the age of the story: daopao robes, crossed collar long jackets, open coats, horse face skirts, gauze caps. Cuts follow surviving Ming garments; colours are our own choice","依故事所處的明代嘉靖年間：道袍、交領長襖、披風、馬面裙、紗巾。形制參考明代傳世服飾，衣色為本組設計"]],[2,["Không được vẽ","Never drawn","禁止出現"],["Đuôi sam và áo nhà Thanh, sườn xám, kimono, hanbok, cổ trang tiên hiệp, dải lụa bay, chữ trong hình","Qing queues and robes, qipao, kimono, hanbok, fantasy costume, flying ribbons, text in the picture","清代髮辮與服飾、旗袍、和服、韓服、仙俠裝、飄帶、畫面文字"]]];
/* đội vẽ chân dung cả 25 người ngay trên trang, cùng nét với trong phim; vẽ xong người nào thay người đó */
const NAM=new Set(["tu_hai","thuc_sinh","ma_giam_sinh","so_khanh","kim_trong","vuong_quan","vuong_ong","chung_cong","thuc_ong","quan_phu","khuyen","ung","bac_hanh","ho_ton_hien"]),TYV={thuy_kieu:.325,thuy_van:.318,kim_trong:.305,tu_hai:.272,hoan_thu:.29,tu_ba:.3,ho_ton_hien:.29};let phienChan=0;
async function veChan(){const con=()=>p===phienChan&&!dang&&location.hash.slice(1)==="bible";if(!veDuoc()||dang||location.hash.slice(1)!=="bible")return;const p=++phienChan,V=K.dien;try{await V.nap()}catch(e){return}
 for(const id of Object.keys(DC.TEN)){if(!con())return;const o=document.querySelector(`#chars [data-chan="${id}"]`),k=ban()+"chan:"+id;if(!o)continue;if(daVe.has(k)){if(o.src!==daVe.get(k))o.src=daVe.get(k);continue}
  const cu=V.SS;try{if(!V.NGUOI[id])V.goiVai(id);const nam=NAM.has(id),w=nam?440:400,h=789,n=K.tungBuoc.tao(id,K.giapPhuc.chon({nen:"doanh_trai_tu_hai"},id)),c=document.createElement("canvas");c.width=w*1.5;c.height=Math.round(h*1.5);const x=c.getContext("2d"),z=(TYV[id]||.31)/n.sT();x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.setTransform(1.5*z,0,0,1.5*z,1.5*((nam?225:215)-n.p.x*z),1.5*(775-n.dat*z));V.SS=1.4;n.daDo=false;n.ve(x);
   const b=await new Promise(r=>c.toBlob(r,"image/webp",.9));if(b){daVe.set(k,URL.createObjectURL(b));const q=document.querySelector(`#chars [data-chan="${id}"]`);if(q)q.src=daVe.get(k)}}catch(e){}finally{V.SS=cu}await nhuong()}}
addEventListener("hashchange",()=>setTimeout(veChan,60));
function renderBoard(){
 $("#epTabs").innerHTML=Array.from({length:20},(_,i)=>`<button data-ep="${i+1}" aria-pressed="${curEp===i+1}" title="${esc(tenHoi(i+1))}">${i+1}</button>`).join("");
 if(!K){$("#frames").innerHTML=choMay();return}
 const H=J.hoi.filter(h=>h.hoi===curEp);if(!H.some(h=>h.id===curDoan))curDoan=DC.CHINH[curEp]||H[0].id;
 const h=HM.get(curDoan),c=DC.banMau(h,"vi"),C=DC.bangCanh(c),n=nhan(h.id),dn=id=>(K.theLoai.nhatQuan(id)||{diem:null}).diem;
 const LYD={"mở cảnh, máy lia chậm":["opening, slow pan","開場，緩慢橫移"],"lùi máy về toàn cảnh":["pull back to wide","拉回全景"]};
 $("#frames").innerHTML=`<div class="chips doan">${H.map(z=>`<button type="button" class="chip" data-doan="${z.id}" aria-pressed="${z.id===curDoan}">${esc(dt(z.ten))}</button>`).join("")}</div>
 <div class="tomt"><p>${esc(L([`${tenHoi(h.hoi)}: ${C.length} khung, ${c.cau.length} cặp câu, dài ${Math.round(c.dai)} giây.`,`${tenHoi(h.hoi)}: ${C.length} frames, ${c.cau.length} couplets, ${Math.round(c.dai)} seconds.`,`${tenHoi(h.hoi)}：${C.length} 格，${c.cau.length} 聯，${Math.round(c.dai)} 秒。`]))} ${esc(c.nguoi.map(tenNv).join(L([", ",", ","、"])))}${L([".",".","。"])}${n?` <span class="tag or">${n[0]}+</span>`:""}</p><button class="btn" type="button" data-quay="${h.id}">${esc(T("quayDoan"))}</button></div>
 <div class="frames">${C.map(z=>{const D=(z.ai?[z.ai]:c.nguoi).map(dn).filter(v=>v!=null),v=D.length?Math.min(...D)/100:null,co=L(DC.COTEN[z.co])+(z.den!==z.co?" → "+L(DC.COTEN[z.den]).toLowerCase():"");
  return `<article class="fr"><div class="pic"><canvas width="640" height="360" data-khung="${z.so}" role="img" aria-label="${esc(co)}"></canvas></div><div class="meta"><div class="shot"><span>${h.hoi}.${z.so} · ${esc(co)} · ${esc(z.ai?(lang==="vi"?z.vi:tenNv(z.ai)):lang==="vi"?z.vi:(LYD[z.vi]||[dt(z.vi),dt(z.vi)])[LI[lang]-1])}</span><span class="score${v!=null&&v<.8?" low":""}">${v==null?esc(T("noChar")):v.toFixed(2)}</span></div><p>${esc(lang==="vi"?z.chu.vi.join(" "):lang==="en"?z.chu.en:z.chu.zh)}</p></div></article>`}).join("")}</div>`;
 veBang();
}
/* đội vẽ từng khung phân cảnh ngay trên trang, vẽ tới đâu hiện tới đó; đã vẽ thì giữ lại */
async function veBang(){if(!veDuoc()||dang)return;const id=curDoan,p=++phienVe,con=()=>p===phienVe&&curDoan===id&&location.hash.slice(1)==="storyboard";if(!con())return;const h=HM.get(id),C=DC.bangCanh(DC.banMau(h,"vi")),o=n=>document.querySelector(`#frames [data-khung="${n}"]`),dan=(n,b)=>{const q=o(n);if(q)q.getContext("2d").drawImage(b,0,0,q.width,q.height)},cu=daVe.get(ban()+"bang:"+id);
 if(cu&&cu.length===C.length){cu.forEach((b,i)=>dan(i+1,b));return}const ra=[];for(const z of C){const q=o(z.so);if(q){const x=q.getContext("2d");x.fillStyle="#efe3c8";x.fillRect(0,0,640,360)}}
 try{if(await veCanh(h,C.map(z=>z.t0+(z.t1-z.t0)*.55),(i,cv)=>{const b=document.createElement("canvas");b.width=640;b.height=360;b.getContext("2d").drawImage(cv,0,0,640,360);ra.push(b);dan(i+1,b)},con))daVe.set(ban()+"bang:"+id,ra)}catch(e){}}
addEventListener("hashchange",()=>setTimeout(veBang,50));
const nhomHoi=(o,cu)=>{o.innerHTML=Array.from({length:20},(_,i)=>`<optgroup label="${esc(tenHoi(i+1))}">${J.hoi.filter(h=>h.hoi===i+1).map(h=>`<option value="${h.id}">${esc(dt(h.ten))}</option>`).join("")}</optgroup>`).join("");o.value=cu};
function renderTrans(){
 if(!K){$("#trList").innerHTML=choMay();$("#terms").innerHTML="";return}
 nhomHoi($("#chonDich"),curDich);const h=HM.get(curDich),V=J.truyen;
 $("#trList").innerHTML=h.cap.map(c=>{const kv=c[11],A=kv?[]:HS.dienCo.filter(z=>z[0]===c[0]||z[0]===c[0]+1),ng=b=>DC.coTieng(h,b)?`<button type="button" class="nghe" data-nghe="cau:${h.id}:${c[0]}:${b}">▸ ${esc(L(["Nghe","Listen","聆聽"]))}</button>`:"";
  return `<div class="tline"><div><div class="lab">${esc(kv?L(["Lời Việt","Vietnamese","越文"]):T("lVi"))} · ${esc(kv?L([`dịch từ hồi ${c[10]}`,`translated from chapter ${c[10]}`,`譯自第${c[10]}回`]):L([`câu ${c[0]}`,`verse ${c[0]}`,`第${c[0]}句`]))} · ${esc(tenNv(c[1]))}</div><div class="vi" lang="vi">${DC.loiViet(c).map(esc).join("<br>")}</div>${ng("vi")}</div><div><div class="lab">${esc(T("lEn"))}</div><div class="en" lang="en">${esc(c[8])}</div>${ng("en")}</div><div><div class="lab">${esc(T("lZh"))} · <span class="tag ${c[10]?"pd":"or"}">${esc(c[10]?L([`nguyên văn hồi ${c[10]}`,`quoted, chapter ${c[10]}`,`原文 第${c[10]}回`]):L(["dịch mới","new translation","新譯"]))}</span></div><div class="zh" lang="zh-Hant">${esc(c[9])}</div><div class="zh zhs" lang="zh-Hans"><small>${esc(L(["Giản thể","Simplified","简体"]))}</small> ${esc(K.gian(c[9]))}</div>${ng("zh")}</div>${A.length?`<div class="ann">${A.map(z=>`<p><b>${esc(z[1])} ${esc(z[2])}</b>. ${esc(L([z[3],z[4],z[5]]))}</p>`).join("")}</div>`:""}</div>`}).join("");
 $("#terms").innerHTML=HS.thuatNgu.map(t=>`<span class="term">${esc(t[0])}<b>${esc(t[1])}</b>${esc(t[2])}</span>`).join("");
}
function renderComp(){
 $("#cMkt").innerHTML=MARKETS.map(([id,n])=>`<button type="button" class="chip" data-c="${id}" aria-pressed="${cMk.has(id)}">${esc(L(n))}</button>`).join("");
 if(!K){$("#cSum").innerHTML="";$("#cTab tbody").innerHTML=`<tr><td colspan="4">${esc(T(loiMay?"mayLoi":"mayMo"))}</td></tr>`;$("#cRule").textContent="";$("#cLuat").innerHTML="";return}
 const a12=$("#cAge").value==="12",R=J.hoi.filter(h=>nhan(h.id)).sort((a,b)=>a.hoi-b.hoi),n16=R.filter(h=>nhan(h.id)[0]>=16).length,TT=MARKETS.filter(z=>cMk.has(z[0])).map(z=>[L(z[1]),HS.thiTruong[z[2]]]);
 $("#cSum").innerHTML=`<div class="h"><b>${n16}</b><span>${esc(T("sumH"))}</span></div><div class="m"><b>${R.length-n16}</b><span>${esc(T("sumM"))}</span></div><div class="l"><b>${J.hoi.length-R.length}</b><span>${esc(T("sumL"))}</span></div>`;
 const lab=k=>$(`#cTab th[data-i=${k}]`).textContent;
 $("#cTab tbody").innerHTML=R.map(h=>{const n=nhan(h.id),v=n[0]>=16?3:2;return `<tr><td data-l="${esc(lab("thEp"))}">${esc(tenHoi(h.hoi))} · ${esc(dt(h.ten))}</td><td data-l="${esc(lab("thIssue"))}">${esc(dt(n[1]))}</td><td data-l="${esc(lab("thSev"))}"><span class="sev s${v}" aria-label="${v}/3"><i></i><i></i><i></i></span> <b>${n[0]}+</b>${TT.map(z=>`<br><small>${esc(z[0])}: ${esc(dt(z[1].nhan[n[0]]))}</small>`).join("")}</td><td data-l="${esc(lab("thFix"))}">${esc(dt(a12?n[3]:n[2]))}</td></tr>`}).join("");
 $("#cRule").textContent=T("ruleT2");
 $("#cLuat").innerHTML=TT.map(([ten,z])=>`<li><b>${esc(ten)}</b>: ${esc(dt(z.can))}${z.nguon?` <a href="${esc(z.nguon[1])}" target="_blank" rel="noopener">${esc(dt(z.nguon[0]))}</a>`:""}</li>`).join("")+[...M.document.querySelectorAll("#kd_vhb tr")].map(r=>`<li><b>${esc(r.querySelector("th").textContent)}</b>: ${esc(r.querySelector("td").textContent)}</li>`).join("");
}
function renderRights(){
 $("#rKhaiH").textContent=L(["Khai báo mô hình, dữ liệu và công cụ","Models, data and tools used","模型、資料與工具申報"]);$("#rKhaiP").textContent=L(["Những gì do nhóm làm, những gì lấy từ bên ngoài.","What was made for the project and what came from outside.","列明自行製作與外部取得的部分。"]);$("#rKhai").innerHTML=KHAI.map(z=>`<li><b>${esc(L(z[0]))}</b>: ${esc(L(z[1]))}</li>`).join("");
 const arrow=`<div class="arr" aria-hidden="true"><svg width="28" height="14" viewBox="0 0 28 14"><path d="M1 7h25M20 1l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></div>`;
 $("#lineage").innerHTML=LINEAGE.map(n=>`<div class="lnode${n.new?" new":""}"><div class="zh">${esc(n.z)}</div><b>${esc(L(n.n))}</b><span>${esc(L(n.s))}</span></div>`).join(arrow);
 if(!K){$("#rTab tbody").innerHTML=`<tr><td colspan="3">${esc(T(loiMay?"mayLoi":"mayMo"))}</td></tr>`;$("#rTom").textContent="";return}
 $("#rTom").textContent=L(["Bản Nguyễn Du: 466 cặp câu tiếng Việt đều là nguyên văn; lời Trung có 203 câu trích 金雲翹傳, 263 câu dịch mới. Bản Kim Vân Kiều truyện: 466 câu tiếng Trung đều lấy từ nguyên tác của Thanh Tâm Tài Nhân, có câu lược bớt cho vừa cảnh quay; lời Anh và Việt dịch mới.","Nguyễn Du edition: all 466 Vietnamese couplets are his own words; of the Chinese lines 203 are quoted from 金雲翹傳 and 263 are new translations. Jin Yun Qiao Zhuan edition: all 466 Chinese lines are taken from the novel by Qingxin Cairen, some shortened to fit a shot; the English and Vietnamese lines are new translations.","阮攸版：466 聯越文均為原詩；中文 203 句摘自《金雲翹傳》，263 句為新譯。《金雲翹傳》版：466 句中文均取自青心才人原著，部分因鏡頭長度而節錄；英文與越文為新譯。"]);const lab=k=>$(`#rTab th[data-i=${k}]`).textContent;
 $("#rTab tbody").innerHTML=HS.banQuyen.map(r=>`<tr><td data-l="${esc(lab("thAsset"))}">${esc(r[0]==="Phông chữ"?L(["Phông chữ trong phim","Typefaces in the films","影片字體"]):dt(r[0]))}</td><td data-l="${esc(lab("thSrc"))}">${esc(dt(r[1]))}${r[3]?`<br><small>${esc(dt(r[3]))}</small>`:""}</td><td data-l="${esc(lab("thTag"))}"><span class="tag ${TAGN[r[2]][0]}">${esc(L(TAGN[r[2]][1]))}</span></td></tr>`).join("");
}
/* khai báo mô hình, dữ liệu, mã nguồn, dịch vụ theo mục hồ sơ nên nộp của ban tổ chức */
const KHAI=[[["Mô hình","Models","模型"],["Kokoro 82M đọc tiếng Trung và tiếng Anh. Piper VAIS-1000 và ElevenLabs gói miễn phí đọc tiếng Việt. SenseVoice và Zipformer nghe lại để soát giọng. Các mô hình này chỉ dùng lúc thu giọng, không chạy khi bạn mở trang.","Kokoro 82M reads Chinese and English. Piper VAIS-1000 and the free ElevenLabs plan read Vietnamese. SenseVoice and Zipformer listen back to check the voices. They were used only while recording and do not run when you open the site.","Kokoro 82M 負責國語與英語配音；Piper VAIS-1000 與 ElevenLabs 免費方案負責越語配音；SenseVoice 與 Zipformer 負責聽檢。以上模型僅於錄製時使用，瀏覽網站時不會運行。"]],
[["Dữ liệu","Data","資料"],["Truyện Kiều đủ 3.254 câu và 金雲翹傳 đủ 20 hồi, đều thuộc phạm vi công cộng. Bản số của 金雲翹傳 lấy từ Wikisource tiếng Trung; khi quay bản này, agent mở lại đúng hồi để dò câu.","All 3,254 verses of The Tale of Kiều and all 20 chapters of 金雲翹傳, both in the public domain. The digital text of 金雲翹傳 comes from Chinese Wikisource; when filming that edition the agent opens the chapter again to check each line.","《翹傳》全 3254 句與《金雲翹傳》全二十回，均屬公有領域。《金雲翹傳》電子文本取自中文維基文庫；拍攝該版時，智能體會重新開啟原回逐句核對。"]],
[["Mã nguồn","Code","程式碼"],["Phần tìm đoạn, dựng cảnh, vẽ người, trang phục, vẽ nền, máy quay, kiểm định và trộn tiếng viết riêng cho dự án. Thư viện ngoài: Mediabunny (MPL 2.0) để ghép tệp phim.","Passage search, staging, characters, costumes, scenery, camera, checking and sound mixing were written for this project. Outside library: Mediabunny (MPL 2.0), which writes the video file.","搜尋段落、佈景、人物、服飾、背景、鏡頭、核驗與混音均為本項目編寫。外部程式庫：Mediabunny（MPL 2.0），用於封裝影片。"]],
[["Dịch vụ","Services","服務"],["Cloudflare Pages và GitHub, gói miễn phí. Quay phim không cần khóa API và không gọi mô hình ngôn ngữ.","Cloudflare Pages and GitHub, free plans. Filming needs no API key and calls no language model.","Cloudflare Pages 與 GitHub 免費方案。拍攝無需 API 密鑰，亦不調用語言模型。"]],
[["Trợ lý AI","AI assistant","AI 助手"],["Claude của Anthropic viết mã và soạn nháp bản dịch theo yêu cầu của nhóm.","Claude by Anthropic wrote code and drafted translations at the team’s request.","Anthropic 的 Claude 依團隊要求編寫程式碼並草擬譯文。"]],
[["Mốc thời gian","Timeline","時間"],["Lịch sử kho mã trên GitHub bắt đầu từ ngày 29/12/2026, trong thời gian nhận đăng ký của cuộc thi.","The history of the code on GitHub starts on 29 December 2026, within the contest’s registration period.","GitHub 上的程式碼紀錄始於 2026 年 12 月 29 日，處於大賽報名期內。"]]];
function renderExport(){
 if(!K){$("#exps").innerHTML=choMay();return}
 nhomHoi($("#chonXuat"),curXuat);
 $("#exps").innerHTML=[...M.document.querySelectorAll("#xh_ds .the")].map(e=>`<div class="card exp"><span class="ft">${esc(e.querySelector("small").textContent)}</span><h4>${esc(e.querySelector("h3").textContent)}</h4><p>${esc(e.querySelector("p").textContent)}</p><button class="btn ghost" type="button" data-x="${e.querySelector("button").dataset.xuat}">${esc(T("exBtn"))}</button></div>`).join("");
}
/* ---------- mục Kinh doanh ---------- */
const NG=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const BZSO=[["HK$600,000",["Mức hỗ trợ cao nhất một công ty ở Animation Support Program lần 14, cho phim từ 10 phút","Top subsidy per company in the 14th Animation Support Program, for a film of 10 minutes or more","第 14 屆動畫支援計劃每家公司最高資助額，影片須達 10 分鐘"],"https://www.taiwannews.com.tw/en/news/6445442","HKDEA, 2026"],["HK$850,000",["Mức cao nhất một công ty ở chương trình phim hoạt hình có AI, cho phim 15 tới 20 phút","Top subsidy per company in the AI assisted animation scheme, for a film of 15 to 20 minutes","AI 輔助動畫計劃每家公司最高資助額，影片長 15 至 20 分鐘"],"https://www.info.gov.hk/gia/general/202607/17/P2026071700442.htm","info.gov.hk, 2026"],[["5 tuần","5 weeks","5 星期"],["Thời gian vẽ phân cảnh thường thấy cho một tập phim dài 7 tới 11 phút","Typical storyboard time for one episode of 7 to 11 minutes","一集 7 至 11 分鐘動畫的分鏡通常需時"],"https://www.awn.com/animationworld/tradigital-television-digital-tools-and-saturday-morning","AWN, 2001"]];
const BZDO=[[["Đọc yêu cầu, chọn cảnh, lên kế hoạch quay","Read the brief, pick the scene, plan the shots","理解需求、選段、擬定鏡頭"],["Dưới 1 giây","Under 1 second","不足 1 秒"],["Duyệt kế hoạch trước khi vẽ","Approve the plan at checkpoint 1","於審核點一批准方案"]],[["Phim thử có hình, giọng, nhạc, phụ đề","Proof of concept with picture, voice, music, subtitles","含畫面、配音、音樂與字幕的試製片段"],["Phim 30 giây trong 2 phút 30 giây, làm ngay trong trình duyệt","A 30 second film in 2 minutes 30 seconds, made inside the browser","30 秒影片用時 2 分 30 秒，於瀏覽器內生成"],["Xem, yêu cầu dựng lại, chọn bản cuối","Watch, ask for another take, choose the final cut","審看、要求重拍、選定版本"]],[["Kịch bản, bảng cảnh, phụ đề, sổ nhân vật","Script, shot list, subtitles, character sheet","劇本、鏡頭表、字幕、人物表"],["9 loại tệp cho cả 94 đoạn, dưới 1 giây, khi kho truyện đã khóa","9 file types for all 94 passages in under a second, once the archive is locked","故事庫鎖定後，94 段共 9 類文件，不足 1 秒"],["Biên tập lời, hiệu đính bản dịch","Edit the lines, proofread the translation","潤飾台詞、校訂譯文"]],[["Sổ nguồn bản quyền","Rights ledger","版權來源帳冊"],["466 cặp câu, câu nào cũng có nguồn","466 couplets, each with its source","466 聯，逐聯註明來源"],["Luật sư xác nhận trước khi ký","A lawyer confirms before signing","簽約前由律師確認"]],[["Chi phí máy chủ cho một câu lệnh","Server cost of one brief","每次指令的伺服器成本"],["US$0, vì mọi việc chạy trong trình duyệt của người xem","US$0, because everything runs in the viewer's browser","0 美元，全程於觀眾的瀏覽器內運行"],["Theo dõi lượng truy cập","Keep an eye on traffic","留意瀏覽量"]]];
const BZO=[["phut",["Số phút phim","Minutes of film","影片分鐘數"],1,60,1,10,""],["gia",["Chi phí một phút phim, HK$","Cost per minute, HK$","每分鐘成本（港元）"],5000,200000,1000,60000,"$"],["tien",["Khâu chuẩn bị chiếm bao nhiêu","Share of preproduction","前期製作佔比"],15,30,1,20,"%"],["bot",["Agent làm thay bao nhiêu khâu đó","Preproduction work done by agents","由智能體承擔的前期工作"],5,70,5,30,"%"]];
const BZKH=[["01",["Studio hoạt hình nhỏ","Small animation studios","小型動畫工作室"],["Trả theo dự án. Nhận hồ sơ và phim thử để nộp quỹ hoặc gặp nhà đầu tư.","Pay per project. They receive the package and a proof of concept to apply for funding or meet investors.","按項目付費，取得整套文件與試製片段，用於申請資助或洽談投資。"]],["02",["Nhà xuất bản, bảo tàng, trường học","Publishers, museums, schools","出版社、博物館、學校"],["Trả theo bộ truyện. Một tác phẩm hết bản quyền thành phim ngắn, truyện tranh, kịch truyền thanh.","Pay per title. One public domain work becomes a short film, a comic and an audio drama.","按作品付費。一部公共版權作品可化為短片、漫畫與廣播劇。"]],["03",["Nền tảng nội dung và ứng dụng AI","Content platforms and AI apps","內容平台與 AI 應用"],["Trả theo mỗi lần gọi agent. Dùng riêng agent soát văn hóa, kiểm duyệt hoặc bản quyền trong quy trình của họ.","Pay per MCP call. They use only the culture, compliance or rights agent inside their own workflow.","按 MCP 調用次數付費，在自身流程中單獨使用文化、合規或版權智能體。"]]];
const BZXA=[["Một câu chuyện chung của Trung Hoa và Việt Nam đi tới người xem bằng ba thứ tiếng, chữ Trung có cả phồn thể và giản thể.","A story shared by China and Vietnam reaches audiences in three languages, with Chinese in both Traditional and Simplified characters.","中越共有的故事，以三種語言走向觀眾，中文兼備繁體與簡體。"],["Người xem đọc được nguyên văn, điển cố và nguồn, nên học được từ bản gốc.","Viewers can read the original lines, allusions and sources, so they learn from the original text.","觀眾可讀原文、典故與出處，從原典中學習。"],["Bản 12+ cho lớp học; cảnh nhạy cảm được gắn cờ và kể giảm nhẹ.","A 12+ edition for classrooms; sensitive scenes are flagged and softened.","設 12+ 課堂版，敏感情節均予標示並淡化處理。"],["Bật hai cổng duyệt khi cần để con người quyết định cuối cùng.","Two optional checkpoints keep the final decision with people.","可開啟兩道審核關卡，最終決定權在人。"]];
const BZCAN=[["Thu lại 23 đoạn giọng Việt chính bằng gói có quyền thương mại.","Record the 23 main Vietnamese voice tracks again under a commercial licence.","以具商業授權的方案重錄 23 段主要越語配音。"],["Người bản ngữ hiệu đính bản dịch Trung và Anh.","Native editors proofread the Chinese and English lines.","由母語編輯校訂中、英譯文。"],["Luật sư xác nhận sổ bản quyền ở từng thị trường.","A lawyer confirms the rights ledger for each market.","由律師逐一確認各市場的版權帳冊。"]];
/* dự kiến chi phí: số chữ và số ký tự đếm từ kho truyện, đơn giá lấy từ trang giá của từng bên */
const BZCP=[[["Trang web và máy chủ","Website and server","網站與伺服器"],"US$0",["US$5 một tháng","US$5 a month","每月 5 美元"],["Gói miễn phí nhận 100.000 lượt gọi một ngày, vượt mức đó mới cần gói trả tiền. ","The free plan takes 100,000 calls a day; the paid plan is needed only beyond that. ","免費方案每日可處理 100,000 次請求，超出後才需付費方案。"],"https://developers.cloudflare.com/workers/platform/pricing/","Cloudflare"],
[["Vẽ, dựng và quay phim","Drawing, staging and filming","繪圖、佈景與拍攝"],"US$0","US$0",["Phim được làm trong trình duyệt của người xem, không phải thuê máy chủ.","Films are made in the viewer's browser, so no server is rented.","影片於觀眾的瀏覽器內生成，無須租用伺服器。"]],
[["Giọng đọc","Voices","配音"],"US$0",["US$6, một lần","US$6, once","6 美元，一次性"],["Thu lại 23 đoạn, 7.560 ký tự, bằng một tháng gói Starter có quyền thương mại. ","Record 23 passages again, 7,560 characters, with one month of the Starter plan, which includes a commercial licence. ","以一個月 Starter 方案重錄 23 段，共 7,560 字元，該方案含商業授權。"],"https://elevenlabs.io/pricing","ElevenLabs"],
[["Hiệu đính bản dịch","Proofreading the translations","校訂譯文"],["Chưa làm","Not started","未開始"],["US$505, một lần","US$505, once","505 美元，一次性"],["25.256 chữ: lời Anh và Trung dịch mới của bản Nguyễn Du, lời Anh và Việt của bản Kim Vân Kiều truyện, tính US$0,02 một chữ. ","25,256 words and characters: new English and Chinese lines of the Nguyễn Du edition, English and Vietnamese lines of the Jin Yun Qiao Zhuan edition, at US$0.02 each. ","共 25,256 字：阮攸版的新譯英文與中文，以及《金雲翹傳》版的英文與越文，每字以 0.02 美元計。"],"https://reedsy.com/freelancer/proofreading-rates","Reedsy"],
[["Luật sư xem bản quyền","Legal review of rights","律師審核版權"],["Chưa làm","Not started","未開始"],["Chờ báo giá","Quote needed","待報價"],["Chưa có con số chắc chắn. Nhóm sẽ hỏi giá ở từng thị trường.","We have no firm figure yet. We will ask for a quote in each market.","尚無確實數字，將按各市場索取報價。"]],
[["Công của nhóm","Our own time","團隊工時"],["Nhóm tự làm","Unpaid","自行投入"],["Chưa tính","Not counted","未計入"],["Hiện không ai nhận lương từ dự án.","Nobody is paid by the project at present.","現時無人從項目支薪。"]]];
const BZBUOC=[["01",["Nhờ người dùng thử","Ask people to try it","邀請試用"],["Mời 5 tới 10 sinh viên và thầy cô dùng trang, ghi lại chỗ khó hiểu rồi sửa.","Invite 5 to 10 students and teachers, note what confuses them, then fix it.","邀請 5 至 10 名學生與教師試用，記錄難懂之處並改進。"]],["02",["Chạy thử với ba studio","Pilot with three studios","與三家工作室試行"],["Làm miễn phí, đo thời gian tiết kiệm thật và hỏi họ sẵn sàng trả bao nhiêu.","Free of charge. Measure the time really saved and ask what they would pay.","免費試行，實測節省的時間，並了解其願付價格。"]],["03",["Mở bán","Start selling","正式推出"],["Chỉ bán khi giọng đọc, bản dịch và bản quyền đều đã xong.","Only once voices, translations and rights are all cleared.","待配音、譯文與版權全部辦妥後才推出。"]]];
const bzV=Object.fromEntries(BZO.map(o=>[o[0],o[5]])),tien=n=>"HK$"+Math.round(n).toLocaleString("en-US");
function bzTinh(){const t=bzV.phut*bzV.gia,x=t*bzV.tien*bzV.bot/1e4;$("#bzR").textContent=tien(x);$("#bzRn").textContent=L([`trên tổng ${tien(t)}, bằng ${(x/t*100).toFixed(1).replace(".",",")}%`,`of a ${tien(t)} budget, ${(x/t*100).toFixed(1)}%`,`佔總預算 ${tien(t)} 的 ${(x/t*100).toFixed(1)}%`]);for(const o of BZO){const e=$("#bz_"+o[0]+"_v");if(e)e.textContent=o[6]==="$"?tien(bzV[o[0]]):bzV[o[0]]+o[6]}}
function renderBiz(){
 $("#bzSo").innerHTML=BZSO.map(z=>`<div class="l"><b>${esc(L(z[0]))}</b><span>${esc(L(z[1]))}. ${NG(z[2],esc(z[3]))}</span></div>`).join("");
 $("#bzDo tbody").innerHTML=BZDO.map(r=>"<tr>"+r.map((c,i)=>`<td data-l="${esc(T("bzD"+(i+1)))}">${L(c)}</td>`).join("")+"</tr>").join("");
 $("#bzO").innerHTML=BZO.map(o=>`<div class="fld"><label for="bz_${o[0]}">${esc(L(o[1]))}<output id="bz_${o[0]}_v"></output></label><input type="range" id="bz_${o[0]}" data-bz="${o[0]}" min="${o[2]}" max="${o[3]}" step="${o[4]}" value="${bzV[o[0]]}"></div>`).join("");bzTinh();
 $("#bzKhach").innerHTML=BZKH.map(z=>`<div class="card exp"><span class="ft">${z[0]}</span><h4>${esc(L(z[1]))}</h4><p>${esc(L(z[2]))}</p></div>`).join("");
 const o3=c=>Array.isArray(c)?L(c):c;$("#bzCp tbody").innerHTML=BZCP.map(r=>"<tr>"+[esc(o3(r[0])),esc(o3(r[1])),esc(o3(r[2])),esc(o3(r[3]))+(r[4]?NG(r[4],esc(r[5])):"")].map((c,i)=>`<td data-l="${esc(T("bzP"+(i+1)))}">${c}</td>`).join("")+"</tr>").join("");
 const nam=12*5+6+Math.round(25256*.02);$("#bzTong").textContent=L([`US$${nam}, chừng ${tien(Math.round(nam*7.8/100)*100).replace(",",".")}`,`US$${nam}, about ${tien(Math.round(nam*7.8/100)*100)}`,`${nam} 美元，約 ${Math.round(nam*7.8/100)*100} 港元`]);
 $("#bzBuoc").innerHTML=BZBUOC.map(z=>`<div class="card exp"><span class="ft">${z[0]}</span><h4>${esc(L(z[1]))}</h4><p>${esc(L(z[2]))}</p></div>`).join("");
 $("#bzXa").innerHTML=BZXA.map(z=>`<li>${esc(L(z))}</li>`).join("");$("#bzCan").innerHTML=BZCAN.map(z=>`<li>${esc(L(z))}</li>`).join("");
 $("#mcDc").textContent=location.origin+"/mcp";if(!$("#mcRa").textContent)$("#mcTt").textContent=T("mcDoi");renderMcp();
}
$("#v-business").addEventListener("input",e=>{const k=e.target.dataset.bz;if(k){bzV[k]=+e.target.value;bzTinh()}});
/* khung thử MCP: gọi đúng máy chủ mà ứng dụng khác gọi */
const MCVD=[["find_passages",["Showrunner",["Tìm cảnh","Find passages","搜尋段落"]],{query:["từ biệt","farewell","送別"]}],["plan_series",["Showrunner",["Chia mùa phim","Plan a season","規劃全季"]],{episodes:6,max_age:13}],["lore_lookup",["Lore Keeper",["Tra hồ sơ truyện","Look up the story bible","查閱世界觀"]],{character:["Từ Hải","Từ Hải","徐海"]}],["check_continuity",["Lore Keeper",["Soát mạch truyện","Check continuity","檢查連貫性"]],{chapter:4,characters:["Thúy Kiều","Từ Hải"],scene_text:"Kiều in hanfu, holding a smartphone"}],["write_script",["Story Writer",["Viết kịch bản","Write a script","撰寫劇本"]],{passage_id:"trao_duyen",seconds:20}],["storyboard_plan",["Storyboard Director",["Lên phân cảnh","Plan a storyboard","擬定分鏡"]],{passage_id:"trao_duyen"}],["character_look",["Guofeng Artist",["Ngoại hình đã khóa","Get a locked look","取得鎖定造型"]],{character:["Thúy Kiều","Thúy Kiều","翠翹"]}],["translate_passage",["Bridge Translator",["Bản dịch và điển cố","Translate with allusions","譯文與典故"]],{passage_id:"trao_duyen",to:["zh","en"]}],["verify_culture",["Culture Verifier",["Soát văn hóa","Verify culture","文化查核"]],{text:["Kiều mặc kimono, đi ô tô tới lầu Ngưng Bích","Kiều in a kimono takes a car to the tower","翠翹穿和服，乘汽車前往凝碧樓"]}],["review_market",["Compliance Gate",["Duyệt theo thị trường","Review for a market","按市場審查"]],{passage_id:"ma_giam_sinh",markets:["hk","cn"]}],["trace_rights",["Rights Ledger",["Truy nguồn bản quyền","Trace rights","版權溯源"]],{passage_id:"trao_duyen",commercial:true}],["export_file",["Production Packager",["Xuất tệp","Export a file","導出文件"]],{passage_id:"trao_duyen",format:"fountain"}]];
const MCMO={"find_passages":["Tìm trong 94 đoạn có thể quay, theo từ khóa, hồi hoặc nhân vật.","按關鍵詞、回目或人物，搜尋 94 個可拍攝段落。"],"plan_series":["Chia 20 hồi thành 1 tới 12 tập, chọn đoạn mở màn theo độ tuổi.","將二十回分為 1 至 12 集，並按年齡分級建議開場段落。"],"lore_lookup":["Đọc thẻ nhân vật, nguyên văn theo số câu, hoặc một hồi.","查閱人物卡、按句號查原文，或查閱某一回。"],"check_continuity":["Soát nhân vật có đúng hồi không, cảnh có phạm luật trang phục, thời đại không.","核對人物是否屬該回，場景是否違反服飾與年代規則。"],"write_script":["Chọn chuỗi câu liền mạch vừa thời lượng, kèm lời Trung và Anh.","選取符合時長的連續詩句，附中英台詞。"],"storyboard_plan":["Trả bảng cú máy: mã thời gian, cỡ cảnh, động tác, lời và khung hình đã vẽ.","返回鏡頭表：時間碼、景別、動作、台詞與已繪畫格。"],"character_look":["Trả ngoại hình đã khóa, mã màu áo, tranh mẫu và câu lệnh vẽ.","返回已鎖定外形、衣色色碼、參考圖與繪圖提示詞。"],"translate_passage":["Trả lời Việt, Trung, Anh, ghi rõ câu nào trích nguyên văn, kèm điển cố.","返回越、中、英台詞，註明何句引自原著，並附典故。"],"verify_culture":["Quét một đoạn văn bất kỳ, tìm trang phục, đồ vật, cử chỉ không hợp truyện.","掃描任意文字，找出不合故事的服飾、器物與舉止。"],"review_market":["Nhãn tuổi, chỗ nhạy cảm, cách xử lý và căn cứ luật ở bốn thị trường.","四個市場的年齡標籤、敏感點、處理建議與法規依據。"],"trace_rights":["Truy nguồn từng câu, liệt kê giấy phép và việc phải xong trước khi bán.","逐句溯源，列出授權及上市前須完成事項。"],"export_file":["Trả tệp Fountain, Final Draft, bảng cảnh, phụ đề hoặc sổ nguồn.","返回 Fountain、Final Draft、鏡頭表、字幕或來源帳冊。"]};
let mcMoTa=null,mcCuNay=null;const mcLoiMo=t=>lang==="en"?((mcMoTa&&mcMoTa[t])||"").replace(/ \(Agent: .*\)$/,""):MCMO[t][lang==="vi"?0:1];
function mcDien(){const z=MCVD.find(q=>q[0]===$("#mcCu").value),a={};for(const [k,v] of Object.entries(z[2]))a[k]=Array.isArray(v)&&v.length===3&&["query","character","text"].includes(k)?L(v):v;if(!["export_file"].includes(z[0]))a.lang=lang;$("#mcTham").value=JSON.stringify(a,null,1).replace(/\n\s+(?=["\]])/g,m=>m.length>3?" ":m);$("#mcMo").textContent=mcLoiMo(z[0]);mcCuNay=z[0]+lang}
function renderMcp(){const o=$("#mcCu"),cu=o.value;o.innerHTML=MCVD.map(z=>`<option value="${z[0]}">${esc(z[1][0]+" · "+L(z[1][1]))}</option>`).join("");if(cu)o.value=cu;if(mcCuNay!==o.value+lang)mcDien()}
const goiMcp=async(method,params)=>{const r=await fetch("/mcp",{method:"POST",headers:{"content-type":"application/json",accept:"application/json, text/event-stream","mcp-protocol-version":"2026-07-28","mcp-method":method,...(params.name?{"mcp-name":params.name}:{})},body:JSON.stringify({jsonrpc:"2.0",id:1,method,params:{...params,_meta:{"io.modelcontextprotocol/protocolVersion":"2026-07-28","io.modelcontextprotocol/clientInfo":{name:"kieu-web",version:"1.0.0"},"io.modelcontextprotocol/clientCapabilities":{}}}})});return r.json()};
const mcNap=async()=>{if(mcMoTa)return;try{const j=await goiMcp("tools/list",{});mcMoTa=Object.fromEntries(j.result.tools.map(t=>[t.name,t.description]));$("#mcMo").textContent=mcLoiMo($("#mcCu").value)}catch(e){}};
$("#mcCu").addEventListener("change",()=>{mcDien();$("#mcRa").textContent="";$("#mcTt").textContent=T("mcDoi")});
$("#mcSao").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("#mcDc").textContent);toast(L(["Đã sao chép","Copied","已複製"]))}catch(e){const r=document.createRange();r.selectNodeContents($("#mcDc"));getSelection().removeAllRanges();getSelection().addRange(r)}});
$("#mcChay").addEventListener("click",async e=>{let a;try{a=JSON.parse($("#mcTham").value||"{}")}catch(x){$("#mcTt").textContent=T("mcSai");return}const b=e.currentTarget,ten=$("#mcCu").value,t=performance.now();b.disabled=true;$("#mcTt").textContent=T("stRun");$("#mcRa").textContent="";
 try{const j=await goiMcp("tools/call",{name:ten,arguments:a}),ms=Math.round(performance.now()-t),k=j.result&&j.result.structuredContent;$("#mcTt").textContent=ten+" · "+ms+" ms";$("#mcRa").textContent=k?(k.text?k.filename+"\n\n"+k.text:JSON.stringify(k,null,2)):j.error?j.error.message:j.result.content[0].text}catch(x){$("#mcTt").textContent=T("mcLoi")}b.disabled=false});
function renderAll(){
 if(K&&K.ngu()!==lang)M.KIEU_GIAO_DIEN.doiNgu(lang);
 datBan();renderBan();
 renderStatic();renderBrief();renderAgents();renderKpis();renderBible();renderBoard();renderTrans();renderComp();renderRights();renderExport();renderBiz();renderTap();
 $("#mayBao").hidden=veDuoc();$("#mayBao").textContent=veDuoc()?"":T(loiMay?"mayLoi":K?"khongGl":"mayMo");
 $("#runBtn").disabled=dang||!veDuoc();$("#runBtn span").textContent=T(dang?"running":daChay?"again":"run");
 if(K&&!dang&&!ketQua&&curPhim)chieuSan(curPhim);
 if(cong)datCong(cong);
}

/* ---------- chạy đội agent thật ---------- */
const them=(ai,s)=>{nk.push([ai,s]);renderAgents()};
function datCong(c,chu){
 cong=c;const g=$("#gate");g.classList.toggle("on",!!c);if(!c){datCong.daCuon=false;if($("#gateSua"))$("#gateSua").hidden=true;renderAgents();return}
 $("#gateDs").innerHTML="";
 if(c==="A"){const {c:canh,h,b}=K.dangDuyet;$("#gateMsg").textContent=T("gateA")+" "+cau3([tenHoi(h.hoi)+L([", ",", ","："])+dt(h.ten),phut(canh.dai),L(["Giọng ","Voice: ","配音："])+L(VOICES.find(q=>q[0]===b)[1]).replace(/^T/,"t"),canh.nguoi.map(tenNv).join(L([", ",", ","、"]))]);$("#gateDs").innerHTML=canh.chu.map(z=>`<li>${esc([].concat(z[lang]||z.vi).join(" "))} <small>${esc(tenNv(z.ai))}</small></li>`).join("")}
 else $("#gateMsg").textContent=chu||datCong.B||T("gateB");
 if(c==="B"&&chu)datCong.B=chu;renderAgents();
 if(c==="B"&&chu){const m=$("#manchieu"),r=m.getBoundingClientRect();if(r.top<60||g.getBoundingClientRect().bottom>innerHeight)scrollTo({top:r.top+scrollY-76,behavior:"smooth"})}else if(c==="A"&&!datCong.daCuon){const r=g.getBoundingClientRect();if(r.bottom>innerHeight||r.top<70)g.scrollIntoView({behavior:"smooth",block:"center"})}datCong.daCuon=c==="A";
}
/* cứ ba phần mười giây soi bộ máy một lần, chép đúng những gì nó đang làm ra màn hình */
function soi(){
 const T1=[...M.document.querySelectorAll("#ag_ds li")].map(l=>({t:{lam:"run",ok:"done",nhe:"done",sua:"done",loi:"done",thu:"run"}[l.dataset.t]||"q",s:so3(l.querySelector("p").textContent)}));
 const N1=[...mi("goc_nk").children].map(l=>[l.children[0].textContent,so3(l.children[1].textContent)]);
 const o=mi("duyet"),cho=!o.hidden&&o.children.length>0,v=JSON.stringify([T1,N1.length,cho]);
 if(v!==dauVet){dauVet=v;tt=T1;nk=[...soi.dau,...N1];renderAgents();if(cho&&cong!=="A")datCong("A");else if(!cho&&cong==="A")datCong("")}
 const x=mi("goc_x"),y=$("#xem"),t=mi("goc_tien").textContent,p=parseFloat(mi("goc_thanh").style.width)||0,ve=mi("goc_man").classList.contains("cat");
 $("#tien").hidden=!ve;$("#tien i").style.width=p+"%";$("#tien span").textContent=t||mi("log").textContent;
 if(ve){$("#choQuay").hidden=true;if(y.hidden){y.hidden=false;$("#phim").pause();$("#phim").hidden=true;$("#tranhRa").hidden=true}if(x.width&&x.height){const w=Math.min(960,x.width),h=Math.round(w*x.height/x.width);if(y.width!==w||y.height!==h){y.width=w;y.height=h}try{y.getContext("2d").drawImage(x,0,0,w,h)}catch(e){}}}
 $("#phimT").textContent=ve?"":mi("log").textContent;
}
async function quay(cau,{thang=false,dau=[]}={}){
 if(dang)return;if(!await moMay())return toast(T("mayLoi"));if(!veDuoc())return toast(T("khongGl"));
 datBan();dang=true;daChay=true;ketQua=null;tt=[];nk=[];soi.dau=dau;renderBan();dauVet="";cong="";datCong("");renderKpis();lanCuoi={cau,thang,dau};
 $("#phim").pause();$("#choQuay").hidden=true;$("#taiPhim").hidden=$("#quayLai").hidden=$("#quayDoan").hidden=true;$("#dung").hidden=false;$("#runBtn").disabled=true;$("#runBtn span").textContent=T("running");renderTap();
 const F=FORMATS[+$("#fmt").value||0];datO("goc_khung",F[1]);datO("goc_dodai",F[2]);datO("goc_ban",$("#giong").value);datO("goc_pd",$("#phude").value);mi("goc_duyet").checked=!!($("#dungDuyet")&&$("#dungDuyet").checked);
 if(matchMedia("(max-width:900px)").matches)$("#manchieu").scrollIntoView({behavior:"smooth",block:"start"});
 const cu=K.phimCuoi;clearInterval(nhip);nhip=setInterval(soi,300);let loi="";
 try{await M.KIEU_CAT.tuQuay(cau,null,thang)}catch(e){loi=String(e.message||e)}
 clearInterval(nhip);soi();dang=false;renderBan();$("#dung").hidden=true;$("#tien").hidden=true;$("#runBtn").disabled=false;$("#runBtn span").textContent=T("again");
 const p=K.phimCuoi;if(!p||p===cu||!p.canh){cong="";datCong("");$("#phimT").textContent=loi||mi("log").textContent||T("daDung");const loiNhan=$("#phimT").textContent;chieuSan(lanCuoi&&curPhim||"trao_duyen");$("#phimT").textContent=loiNhan;$("#quayLai").hidden=false;return}
 const h=p.canh.hoi,c=p.canh,loai=F2(p),nq=c.nguoi.map(i=>(K.theLoai.nhatQuan(i)||{}).diem).filter(v=>v!=null),n=nhan(h.id);
 ketQua={loai,url:URL.createObjectURL(p.blob),ten:p.ten,bia:loai==="am"?mi("goc_kqv").poster:"",trang:loai==="tranh"?[...mi("goc_tranh").querySelectorAll("img")].map(i=>i.src):[],nhan:mi("goc_kqt").textContent,nq:nq.length?Math.round(nq.reduce((a,b)=>a+b,0)/nq.length):null,cu:DC.bangCanh(c).length,tuoi:n?n[0]:0,tep:HS.banQuyen.length,id:h.id};
 curPhim=h.id;curEp=h.hoi;curDoan=curDich=curXuat=h.id;if(tapPhim){const z=tapPhim.find(z=>z.id===h.id);if(z)z.moi=1}
 chieuMoi();renderBoard();renderTrans();renderExport();renderTap();
 const cho=MARKETS.filter(z=>mkSel.has(z[0])).map(z=>`${L(z[1])} ${dt(HS.thiTruong[z[2]].nhan[n?n[0]:0])}`).join(L([", ",", ","、"])),non=$("#age").value==="12"&&n&&n[0]>12;
 const tomTat=cau3([n?`${n[0]}+, ${dt(n[1])}`:L(["Đoạn này mọi tuổi xem được","Suitable for all ages","適合所有年齡"]),cho,n?(non?L(["Bạn chọn bản 12+, đề xuất: ","You chose the 12+ cut; suggested change: ","你選擇了 12+ 版，建議："]):"")+dt(non?n[3]:n[2]):""]);
 if($("#dungDuyet")&&$("#dungDuyet").checked)datCong("B",T("gateB")+" "+tomTat);
 else{tt=AGENTS.map((_,i)=>({...(tt[i]||{}),t:"done"}));them("Production Packager",T("doneLog"));renderKpis();$("#phimT").textContent=tomTat}
}
const F2=p=>/\.zip$|\.png$/i.test(p.ten)?"tranh":/\.(m4a|wav)$/i.test(p.ten)?"am":"phim";
/* đọc câu lệnh: xin cả loạt tập thì chia truyện, xin một đoạn thì quay đúng đoạn ấy */
async function nhanLenh(){
 const cau=tenViet($("#prompt").value.trim());if(!cau)return $("#prompt").focus();if(!await moMay())return toast(T("mayLoi"));
 const m=cau.match(/(\d{1,2})\s*[- ]?\s*(tập|tap\b|episodes?|eps?\b|集)/i),q=DC.tim(cau),loat=m||/mini.?series|cả truyện|toàn truyện|whole (story|tale)|season|全劇|全剧|整部/i.test(cau)||q.la&&/kiều|kieu|翹|翘/i.test(cau)&&!/[?？]/.test(cau);
 if(!loat){tapPhim=null;renderTap();return quay(cau)}
 if(m)$("#eps").value=Math.max(1,Math.min(12,+m[1]));
 const n=Math.max(1,Math.min(12,+$("#eps").value||6)),tuoi=$("#age").value,dau=[];tapPhim=chiaTap(n,tuoi);
 dang=true;ketQua=null;nk=[];tt=[{t:"run",s:T("docLenh")}];datCong("");renderKpis();$("#runBtn").disabled=true;$("#runBtn span").textContent=T("running");let kh=null;
 try{kh=await K.truongDoan(cau,(a,s)=>dau.push([K.tenAi?K.tenAi(a):a,so3(K.dich?K.dich(s,a):dt(s))]))}catch(e){}
 dang=false;const h=kh?!kh.la&&kh.hoi:!q.la&&/^(đúng tên|câu|theo người|hồi)/.test(q.ly||"")&&q.hoi;let k=0;
 if(h&&!(tuoi==="12"&&nhan(h.id))){k=tapPhim.findIndex(z=>h.hoi>=z.a&&h.hoi<=z.b);tapPhim[k].id=h.id}
 dau.push(["Showrunner",L([`Câu lệnh xin cả loạt ${n} tập. Chia 20 hồi thành ${n} phần, quay trước tập ${k+1}, các tập khác bấm Quay tập này.`,`The brief asks for a ${n}-episode season. Twenty chapters are split into ${n} parts; episode ${k+1} is filmed first, the others on demand.`,`指令要求 ${n} 集。二十回分為 ${n} 部分，先拍第 ${k+1} 集，其餘可逐集拍攝。`])],["Lore Keeper",tapPhim.map((z,i)=>`${i+1}. ${dt(HM.get(z.id).ten)}`).join("; ")+"."]);
 return h&&tapPhim[k].id===h.id?quay(cau,{dau}):quay(HM.get(tapPhim[0].id).ten,{thang:true,dau});
}
$("#brief").addEventListener("submit",e=>{e.preventDefault();nhanLenh()});
for(const k of ["change","input","click"])$("#brief").addEventListener(k,()=>setTimeout(tomThem));
$("#approve").addEventListener("click",()=>{
 if(cong==="A"){const b=mi("duyet").querySelector("[data-d=ok]");datCong("");if(b)b.click()}
 else if(cong==="B"){datCong("");tt=AGENTS.map((_,i)=>({...(tt[i]||{}),t:"done"}));them("Production Packager",T("doneLog"));renderKpis();toast(T("doneLog"))}
});
/* Yêu cầu sửa: mở ô chữ cho người duyệt gõ. Có chữ thì đội lập lại kế hoạch theo lời ấy, để trống thì dựng cách khác */
const suaDong=()=>{$("#gateSua").hidden=true;$("#revise").setAttribute("aria-expanded","false")};
$("#revise").addEventListener("click",()=>{const o=$("#gateSua"),mo=o.hidden;if(!mo)return suaDong();
 o.querySelector("label").textContent=T("suaH");$("#suaChu").placeholder=T("suaV");o.querySelector("p").textContent=T("suaK");o.querySelector("button").textContent=T("suaG");o.hidden=false;$("#revise").setAttribute("aria-expanded","true");$("#suaChu").focus({preventScroll:true});o.scrollIntoView({behavior:"smooth",block:"nearest"})});
$("#gateSua").addEventListener("submit",async e=>{e.preventDefault();const y=$("#suaChu").value.trim().replace(/\s+/g," "),c0=cong,dai=c0==="A"?K.dangDuyet.c.dai:c0==="B"&&K.phimCuoi&&K.phimCuoi.canh?K.phimCuoi.canh.dai:0;if(!c0||!lanCuoi)return;suaDong();$("#suaChu").value="";
 if(!y){if(c0==="A"){const b=mi("duyet").querySelector("[data-d=khac]");datCong("");if(b)b.click()}else{datCong("");quay(lanCuoi.cau,lanCuoi)}return}
 /* ngắn hơn, dài hơn: đổi thành số giây cụ thể; nêu đoạn khác thì theo đoạn mới, không thì giữ đoạn đang duyệt */
 const ngan=/ngắn|rút gọn|shorter|brief|短/i.test(y),daiHon=/dài hơn|thêm câu|longer|extend|長一|长一|加長/i.test(y),so=/\d{1,3}\s*(giây|giay|phút|phut|sec|秒|分)/i.test(y),g=so||!dai?"":ngan?Math.max(10,Math.round(dai*.6)):daiHon?Math.min(90,Math.round(dai*1.5)):"",khac=DC.tim(y),doi=!khac.la&&/^(đúng tên|câu thơ|câu \d|theo người)/.test(khac.ly||""),goc=doi?"":(c0==="A"?K.dangDuyet.h:K.phimCuoi.canh.hoi).ten;
 const lenh=[goc,y,g?g+" giây":""].filter(Boolean).join(", "),ghi=[["Showrunner",L([`Người duyệt yêu cầu: “${y}”. Lập lại kế hoạch${g?`, dài chừng ${g} giây`:""}.`,`The reviewer asks: “${y}”. Planning again${g?`, about ${g} seconds`:""}.`,`審核人要求：「${y}」。重新編排${g?`，約 ${g} 秒`:""}。`])]];
 if(c0==="A"){const b=mi("duyet").querySelector("[data-d=thoi]");datCong("");if(b)b.click();for(let i=0;i<60&&dang;i++)await new Promise(r=>setTimeout(r,100))}else datCong("");
 $("#prompt").value=lenh;quay(lenh,{dau:ghi})});
const dungLai=()=>{if(!dang)return;if(cong==="A"){const b=mi("duyet").querySelector("[data-d=thoi]");if(b)b.click()}else mi("goc_dung").click()};
$("#dung").addEventListener("click",dungLai);
$("#quayLai").addEventListener("click",()=>{if(lanCuoi)quay(lanCuoi.cau,lanCuoi)});
$("#resetBtn").addEventListener("click",()=>{dungLai();tt=[];nk=[];cong="";datCong("");ketQua=null;tapPhim=null;daChay=false;for(const i of ["#prompt","#giong","#phude"])delete $(i).dataset.edited;$("#eps").value=6;$("#fmt").value="0";curPhim="trao_duyen";$("#xem").hidden=true;$("#tranhRa").hidden=true;renderAll()});
$("#prompt").addEventListener("input",e=>e.target.dataset.edited=1);
for(const i of ["#giong","#phude"])$(i).addEventListener("change",e=>{e.target.dataset.edited=1;if(K&&!dang&&!ketQua)chieuSan(curPhim)});
$("#goiy").addEventListener("click",e=>{const b=e.target.closest("[data-goiy]");if(!b)return;const p=$("#prompt");p.value=b.textContent;p.dataset.edited=1;p.focus()});
$("#mkts").addEventListener("click",e=>{const b=e.target.closest("[data-m]");if(!b)return;const m=b.dataset.m;mkSel.has(m)?mkSel.delete(m):mkSel.add(m);b.setAttribute("aria-pressed",mkSel.has(m));cMk=new Set(mkSel);renderComp()});
$("#cMkt").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(!b)return;const m=b.dataset.c;cMk.has(m)?cMk.delete(m):cMk.add(m);renderComp()});
$("#cAge").addEventListener("change",renderComp);
$("#epTabs").addEventListener("click",e=>{const b=e.target.closest("[data-ep]");if(!b)return;curEp=+b.dataset.ep;renderBoard()});
$("#frames").addEventListener("click",e=>{const b=e.target.closest("[data-doan]");if(!b)return;curDoan=b.dataset.doan;renderBoard()});
$("#chonDich").addEventListener("change",e=>{curDich=e.target.value;renderTrans()});
$("#chonXuat").addEventListener("change",e=>{curXuat=e.target.value});
$("#annToggle").addEventListener("change",e=>$("#trList").classList.toggle("showAnn",e.target.checked));
$("#cacTap").addEventListener("click",e=>{const q=e.target.closest("[data-quaytap]");if(q&&!dang){quay(HM.get(tapPhim[+q.dataset.quaytap].id).ten,{thang:true})}});
/* quay một đoạn từ bất cứ mục nào, và nghe giọng */
document.addEventListener("click",e=>{
 const q=e.target.closest("[data-quay]");if(q){e.preventDefault();if(dang)return toast(T("running"));const h=HM.get(q.dataset.quay);if(!h)return;const p=$("#prompt");p.value=dt(h.ten);p.dataset.edited=1;tapPhim=null;location.hash="studio";quay(h.ten,{thang:true});return}
 const n=e.target.closest("[data-nghe]");if(n&&K)nghe(n.dataset.nghe);
});
/* tải hồ sơ */
const taiVe=(ten,b)=>{const u=URL.createObjectURL(b),a=document.createElement("a");a.href=u;a.download=ten.replace(/_/g," ");document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)};
const datXuat=()=>{mi("xh_chon").value=curXuat;const o=mi("xh_ban");if(o)o.value=$("#giong").value||"vi"};
$("#exps").addEventListener("click",e=>{const b=e.target.closest("[data-x]");if(!b||!K)return;datXuat();const F=K.xuat.chuan(K.xuat.TEP[b.dataset.x][5](K.xuat.goi()));if(F.length===1)taiVe(F[0][0],new Blob([F[0][1]]));else taiVe(F[0][0].replace(/_vi\.srt|\.csv/,"")+".zip",K.xuat.zip(F));toast(F.map(z=>z[0]).join(", "))});
$("#taiHet").addEventListener("click",async e=>{if(!K)return;const b=e.currentTarget;b.disabled=true;datXuat();try{const L1=await K.xuat.caBo();toast(L([`Đã gói ${L1.length} tệp`,`Packed ${L1.length} files`,`已打包 ${L1.length} 個檔案`]))}catch(x){toast(String(x.message||x))}b.disabled=false});
$$("[data-lang]").forEach(b=>b.addEventListener("click",()=>{lang=b.dataset.lang;try{localStorage.setItem("kieu-lang",lang)}catch(e){}renderAll()}));
/* bìa hiện xong mới nạp bộ máy, để bìa mở nhanh; bấm vào studio thì nạp ngay */
addEventListener("load",()=>setTimeout(moMay,location.hash.length>1?0:3600));$("#enterBtn").addEventListener("click",moMay);

/* ---------- routing: cover <-> studio ---------- */
/* cuộn giấy treo: trục trên đứng yên, trục dưới lăn xuống và giấy lộ ra theo đúng mép trục.
   Khe che, tờ giấy và trục dưới chỉ dùng phép dời với cùng nhịp, nên trình duyệt chạy chúng trên cùng một lớp: máy bận tới đâu ba thứ cũng không tách rời nhau */
function cuonGiay(mo){
 const hg=$(".hanger"),to=hg&&hg.querySelector(".sheet"),bot=hg&&hg.querySelector(".rod.bot");if(!to||!bot||!to.animate)return;
 let khe=to.parentElement;if(!khe.classList.contains("khe")){khe=document.createElement("div");khe.className="khe";to.before(khe);khe.append(to)}
 hg.classList.add("san");for(const e of [khe,to,bot])e.getAnimations().forEach(a=>{if(a.id==="cuon")a.cancel()});
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const h=khe.offsetHeight,o=mo?{duration:Math.min(2400,1100+h*1.6),delay:250,easing:"cubic-bezier(.45,0,.2,1)",fill:"both"}:{duration:820,easing:"cubic-bezier(.6,0,.3,1)",fill:"both"},ch=(e,d)=>{const k=[{transform:`translate3d(0,${d}px,0)`},{transform:"translate3d(0,0,0)"}],a=e.animate(mo?k:k.reverse(),o);a.id="cuon";if(mo)a.onfinish=()=>a.cancel()};
 ch(khe,-h);ch(to,h);ch(bot,-h);
}
Promise.race([document.fonts?document.fonts.ready:0,new Promise(r=>setTimeout(r,900))]).then(()=>{const hg=$(".hanger");if(hg&&!hg.classList.contains("closing"))cuonGiay(true)});
const VIEWS=["studio","bible","storyboard","translation","compliance","rights","export","business"];
const cover=$("#cover");let coverTimer=0;
function hideCover(instant){
 clearTimeout(coverTimer);
 if(instant){cover.classList.add("gone","off");cover.style.display="none";return}
 cover.classList.add("gone");coverTimer=setTimeout(()=>{cover.classList.add("off");cover.style.display="none"},1150);
}
function showCover(){
 {const hg=$(".hanger");if(hg&&hg.classList.contains("closing")){hg.classList.remove("closing");cuonGiay(true)}}
 clearTimeout(coverTimer);cover.style.display="";cover.classList.remove("off");
 void cover.offsetWidth;cover.classList.remove("gone");startPetals();
}
function route(first){
 const h=location.hash.slice(1);
 if(VIEWS.includes(h)){
  if(h==="business")mcNap();
  $("#appTop").hidden=false;$("#app").hidden=false;
  $$(".view").forEach(v=>v.classList.toggle("on",v.id==="v-"+h));
  $$("nav.tabs a").forEach(a=>{if(a.getAttribute("href")==="#"+h)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  if(cover.style.display!=="none")hideCover(first===true);
  window.scrollTo(0,0);
 }else showCover();
}
$("#enterBtn").addEventListener("click",()=>{const hg=$(".hanger");if(still||hg.classList.contains("closing")){location.hash="studio";return}hg.classList.add("closing");cuonGiay(false);setTimeout(()=>{location.hash="studio"},900)});
$("#toCover").addEventListener("click",()=>{history.pushState(null,"",location.pathname+location.search);route()});
$("#toStudio").addEventListener("click",()=>{location.hash="studio"});
addEventListener("hashchange",()=>route());

/* ---------- cover animation: WebGL sways painted layers by hand-made masks; birds and petals drawn as vectors ---------- */
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const art=$("#art"),glc=$("#gl");
const IMGS={bg:"assets/bg.jpg",bgm:"assets/bgmask.png",roof:"assets/roof.jpg",roofm:"assets/roofmask.png",lotus:"assets/lotus.jpg",tits:"assets/tits.png",lan:"assets/lantern.jpg",lanm:"assets/lanternmask.png"};
const IM={};
let gl=null,prog=null,tex={},uni={},GW=0,GH=0,TT=0;
const measureTitle=()=>{const t=$(".title");if(t)TT=t.getBoundingClientRect().top-(parseFloat(getComputedStyle(t).transform.split(",")[5])||0)};
const VS="attribute vec2 a;uniform vec4 r;uniform vec2 res;varying vec2 v;void main(){v=a;vec2 p=(r.xy+a*r.zw)/res;gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);}";
const FS=`precision mediump float;varying vec2 v;uniform sampler2D tx;uniform sampler2D mk;uniform float t;uniform float md;uniform float amp;uniform vec4 cr;
void main(){vec2 uv=cr.xy+v*cr.zw;vec2 d=vec2(0.);
 float w1=sin(t*.72+uv.y*5.+uv.x*2.6)*.55+sin(t*1.53+uv.x*9.+uv.y*3.)*.3+sin(t*.31+uv.x*4.)*.3;
 float w2=sin(t*1.05+uv.x*6.3+uv.y*2.);
 if(md<.5){vec4 m=texture2D(mk,uv);d=vec2(w1,w2*.45)*amp*m.r;d.x+=m.g*.0017*sin(uv.y*150.-t*1.4);}
 else if(md<1.5){float h=1.-uv.y;d.x=.016*h*h*sin(t*1.1+uv.x*7.5)+.005*h*sin(t*2.1+uv.x*16.);d.y=.003*h*sin(t*1.4+uv.x*5.);d.x+=smoothstep(.55,1.,uv.y)*.0035*sin(uv.y*80.-t*1.7);}
 else if(md<2.5){d.y=amp*uv.x*(sin(t*1.2+uv.x*3.)*.8+sin(t*2.6+uv.x*7.)*.2);d.x=amp*.35*uv.x*sin(t*.9+uv.y*4.);}
 else{vec4 m=texture2D(mk,uv);d=vec2(w1,w2*.5)*amp*m.r;
  float a=.05*sin(t*1.2)+.015*sin(t*2.7);vec2 p=vec2(.437,.62);vec2 q=(uv-p)*vec2(.93,1.);
  vec2 qr=vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a));d+=m.g*((qr/vec2(.93,1.)+p)-uv);}
 vec4 c=texture2D(tx,clamp(uv+d,.002,.998));
 if(md>.5&&(md<1.5||md>2.5)){c.rgb=mix(c.rgb,vec3(1.),smoothstep(.9,.975,min(c.r,min(c.g,c.b))));}
 if(md>1.5&&md<2.5){gl_FragColor=c;}else if(md>2.5){gl_FragColor=mix(vec4(1.),c,.97);}else if(md>.5){gl_FragColor=mix(vec4(1.),c,.95);}else{gl_FragColor=c;}}`;
function sh(type,src){const o=gl.createShader(type);gl.shaderSource(o,src);gl.compileShader(o);return o}
function mkTex(img,alpha){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(p=>gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);const f=alpha?gl.RGBA:gl.RGB;gl.texImage2D(gl.TEXTURE_2D,0,f,f,gl.UNSIGNED_BYTE,img);return t}
function initGL(){
 try{gl=glc.getContext("webgl",{alpha:false,antialias:false,premultipliedAlpha:false,powerPreference:"low-power"})}catch(e){gl=null}
 if(!gl)return;
 prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);
 if(!gl.getProgramParameter(prog,gl.LINK_STATUS)){gl=null;return}
 gl.useProgram(prog);
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);
 const al=gl.getAttribLocation(prog,"a");gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
 ["r","res","t","md","cr","tx","mk","amp"].forEach(n=>uni[n]=gl.getUniformLocation(prog,n));
 gl.uniform1i(uni.tx,0);gl.uniform1i(uni.mk,1);
 for(const k in IM)tex[k]=mkTex(IM[k],k==="tits");
 art.classList.add("gl");
}
function glSize(){if(!gl)return;const r=Math.min(devicePixelRatio||1,1.5);GW=glc.clientWidth;GH=glc.clientHeight;glc.width=GW*r|0;glc.height=GH*r|0;gl.viewport(0,0,glc.width,glc.height)}
/* where each painted layer sits, in CSS pixels */
function layout(W,H){const m=W<860,L={};
 const rh=m?H*.6:H,rw=rh*IM.roof.width/IM.roof.height;L.roof=[W-rw*(m?.72:.9),0,rw,rh];
 const lw=m?W*.96:Math.min(W*.42,640),lh=lw*IM.lotus.height/IM.lotus.width;L.lotus=[m?W-lw:W*.25,H-lh+H*.035,lw,lh];
 const tw=m?W*.32:Math.min(W*.15,240);L.tits=m?[W/2-tw/2,54,tw,tw]:[W*.41,-H*.03,tw,tw];
 const tt=Math.max(H*.16,(TT||H*.25)-6),th=Math.min(H*.62,tt*2.6),tl=th*IM.lan.width/IM.lan.height;L.lan=[-tl*.1,tt-th*.86,tl,th];
 return L}
function quad(k,mode,r,amp,mask,blend){
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex[k]);
 if(mask){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tex[mask])}
 if(blend==="mul"){gl.enable(gl.BLEND);gl.blendFunc(gl.DST_COLOR,gl.ZERO)}else if(blend==="alpha"){gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA)}else gl.disable(gl.BLEND);
 gl.uniform1f(uni.md,mode);gl.uniform1f(uni.amp,amp);gl.uniform4f(uni.r,...r);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
}
function glDraw(t){
 if(!gl||!GW)return;
 gl.uniform2f(uni.res,GW,GH);gl.uniform1f(uni.t,t);
 const ia=IM.bg.width/IM.bg.height,sa=GW/GH;
 gl.uniform4f(uni.cr,...(sa>ia?[0,(1-ia/sa)/2,1,ia/sa]:[(1-sa/ia)/2*1.25,0,sa/ia,1]));
 quad("bg",0,[0,0,GW,GH],.0075,"bgm");
 gl.uniform4f(uni.cr,0,0,1,1);
 const L=layout(GW,GH);
 if(GW>=860)quad("roof",0,L.roof,.006,"roofm","mul");
 quad("lotus",1,L.lotus,0,null,"mul");
 if(GW>=860)quad("lan",3,L.lan,.008,"lanm","mul");
 if(GW>=860)quad("tits",2,L.tits,.012,null,"alpha");
}

/* ---------- petals and blossoms: pre-painted sprites ---------- */
const cv=$("#petals"),cx=cv.getContext("2d");
const SPR=[["#ffffff","#f3d4dc"],["#ffffff","#e9eef0"],["#fff8fa","#f1c3cf"],["#fffbe8","#f1d27a"]].map(([c1,c2],i)=>{
 const o=document.createElement("canvas");o.width=o.height=48;const g=o.getContext("2d");g.translate(24,24);
 const gr=g.createRadialGradient(-3,-4,2,0,0,22);gr.addColorStop(0,c1);gr.addColorStop(.7,c1);gr.addColorStop(1,c2);
 g.fillStyle=gr;g.globalAlpha=.92;g.beginPath();
 if(i%2){g.moveTo(0,-20);g.bezierCurveTo(17,-17,18,10,0,20);g.bezierCurveTo(-15,12,-18,-14,0,-20)}else{g.moveTo(0,-19);g.bezierCurveTo(19,-12,14,16,2,19);g.bezierCurveTo(-3,14,-8,17,-12,15);g.bezierCurveTo(-19,4,-14,-16,0,-19)}
 g.fill();g.globalAlpha=.35;g.strokeStyle=c2;g.lineWidth=1.4;g.stroke();
 g.globalAlpha=.25;g.fillStyle=c2;g.beginPath();g.ellipse(-2,6,6,4,.4,0,7);g.fill();return o});
function blossom(petal,edge,dots,n){const o=document.createElement("canvas");o.width=o.height=64;const g=o.getContext("2d");g.translate(32,32);
 for(let j=0;j<n;j++){g.save();g.rotate(j*6.283/n);const gr=g.createRadialGradient(0,-12,1,0,-12,13);gr.addColorStop(0,petal[0]);gr.addColorStop(.75,petal[1]);gr.addColorStop(1,edge);g.fillStyle=gr;g.globalAlpha=.95;g.beginPath();g.ellipse(0,-12,9.5,12,0,0,7);g.fill();g.globalAlpha=.3;g.strokeStyle=edge;g.lineWidth=1;g.stroke();g.restore()}
 g.globalAlpha=1;for(let j=0;j<9;j++){const a=j*.7,r=4+((j*7)%4);g.fillStyle=dots[j%2];g.beginPath();g.arc(Math.cos(a)*r,Math.sin(a)*r,1.3,0,7);g.fill()}return o}
function leafSpr(c1,c2,len){const o=document.createElement("canvas");o.width=24;o.height=64;const g=o.getContext("2d");g.translate(12,32);
 const gr=g.createLinearGradient(-6,-len,6,len);gr.addColorStop(0,c1);gr.addColorStop(1,c2);g.fillStyle=gr;g.globalAlpha=.9;
 g.beginPath();g.moveTo(0,-len);g.bezierCurveTo(7,-len*.4,6,len*.5,0,len);g.bezierCurveTo(-5,len*.5,-6,-len*.4,0,-len);g.fill();
 g.globalAlpha=.35;g.strokeStyle=c2;g.lineWidth=.8;g.beginPath();g.moveTo(0,-len*.85);g.quadraticCurveTo(1.5,0,0,len*.9);g.stroke();return o}
SPR.push(leafSpr("#b9dd8c","#6fa651",26),leafSpr("#cfe8a6","#8bbd63",22),leafSpr("#a7cf7f","#5f9446",28));
function willowLeaf(c1,c2){const o=document.createElement("canvas");o.width=24;o.height=64;const g=o.getContext("2d");g.translate(12,32);const gr=g.createLinearGradient(-6,0,6,0);gr.addColorStop(0,c2);gr.addColorStop(.5,c1);gr.addColorStop(1,c2);g.fillStyle=gr;g.globalAlpha=.9;g.beginPath();g.moveTo(0,-28);g.bezierCurveTo(7,-14,6,14,0,28);g.bezierCurveTo(-6,14,-7,-14,0,-28);g.fill();g.globalAlpha=.35;g.strokeStyle=c2;g.lineWidth=.8;g.beginPath();g.moveTo(0,-24);g.lineTo(0,24);g.stroke();return o}
SPR.push(blossom(["#ffffff","#fbfdfc"],"#e3c9d0",["#b8475f","#8f3a4c"],5),blossom(["#fff7d6","#ffe58a"],"#e0b43c",["#c98a12","#a8700c"],4),blossom(["#fff3a8","#ffd84a"],"#d9a520",["#b77a10","#8f5e0a"],5),willowLeaf("#b5d77a","#7fae4f"),willowLeaf("#9fcd6a","#5f8f3a"),willowLeaf("#cfe59a","#8fb85c"));
let W=0,H=0,P=[],raf=0,last=0,rr=1,t0=performance.now();
function mk(top){const r=Math.random();return{x:Math.random()*W,y:top?-20:Math.random()*H,s:.26+Math.random()*.34,vy:18+Math.random()*34,vx:8+Math.random()*26,a:Math.random()*6.28,va:(Math.random()-.5)*1.6,ph:Math.random()*6.28,i:r<.28?4+(Math.random()*3|0):r<.5?7+(Math.random()*3|0):Math.random()*4|0}}

/* ---------- birds: hand-drawn in vector so they stay crisp at any size ---------- */
let B=[],nextCrane=1.5,nextFlock=5,clock=0,craneDir=1;
function wing(c,f,light,shade,far){
 c.save();c.translate(0,-4);c.scale(1,Math.max(-.8,Math.min(1,f)));
 const g=c.createLinearGradient(0,0,-20,-90);g.addColorStop(0,light);g.addColorStop(1,shade);
 c.fillStyle=g;c.beginPath();c.moveTo(16,0);c.bezierCurveTo(18,-42,4,-74,-24,-90);c.bezierCurveTo(-34,-70,-38,-36,-26,0);c.closePath();c.fill();
 c.strokeStyle="rgba(90,80,70,.25)";c.lineWidth=.8;c.stroke();
 for(let k=0;k<5;k++){const u=k/4,x=-6-20*u,y=-58-30*u;c.save();c.translate(x,y);c.rotate(-2.05+u*.35);c.fillStyle=far?"#e7e1d4":"#fdfbf6";c.globalAlpha=.92;c.beginPath();c.ellipse(9,0,13,4.6,0,0,7);c.fill();c.globalAlpha=1;c.strokeStyle="rgba(80,70,60,.3)";c.lineWidth=.6;c.stroke();c.restore()}
 for(let k=0;k<6;k++){const u=k/5,x=-24-9*u,y=-6-42*u;c.save();c.translate(x,y);c.rotate(2.75-u*.5);c.fillStyle=far?"rgba(40,40,44,.75)":"rgba(22,22,26,.9)";c.beginPath();c.ellipse(8,0,12,4.4,0,0,7);c.fill();c.restore()}
 c.strokeStyle="rgba(90,80,70,.22)";c.lineWidth=.6;for(let k=1;k<4;k++){c.beginPath();c.moveTo(8-8*k,-2);c.quadraticCurveTo(4-10*k,-40,-14-4*k,-70);c.stroke()}
 c.restore();
}
let BA=1;
function crane(c,f){
 c.globalAlpha=.16*BA;c.fillStyle="#cfd8cf";c.beginPath();c.ellipse(-6,2,52,20,-.1,0,7);c.fill();c.globalAlpha=BA;
 c.strokeStyle="#4a3f35";c.lineWidth=2;c.lineCap="round";c.beginPath();c.moveTo(-20,6);c.lineTo(-80,13);c.moveTo(-18,8);c.lineTo(-78,18);c.stroke();
 c.save();c.translate(7,-3);c.globalAlpha=.9*BA;wing(c,f*.9+.08,"#ece6da","#cfc6b3",true);c.restore();c.globalAlpha=BA;
 const g=c.createLinearGradient(0,-13,0,13);g.addColorStop(0,"#fdfbf6");g.addColorStop(1,"#e6dece");c.fillStyle=g;c.beginPath();c.ellipse(0,0,36,12.5,-.12,0,7);c.fill();c.strokeStyle="rgba(80,70,60,.3)";c.lineWidth=.8;c.stroke();
 c.fillStyle="#1d1d1f";c.beginPath();c.moveTo(-26,-6);c.quadraticCurveTo(-44,-10,-54,2);c.quadraticCurveTo(-42,8,-28,6);c.closePath();c.fill();
 c.strokeStyle="#1b1b1d";c.lineWidth=5;c.beginPath();c.moveTo(27,-5);c.quadraticCurveTo(46,-14,63,-21);c.stroke();
 c.fillStyle="#1b1b1d";c.beginPath();c.arc(66,-22,4.8,0,7);c.fill();
 c.fillStyle="#c8283a";c.beginPath();c.arc(67,-25.5,2.5,0,7);c.fill();
 c.strokeStyle="#b8a27a";c.lineWidth=2.2;c.beginPath();c.moveTo(70,-22);c.lineTo(88,-19);c.stroke();
 wing(c,f,"#fffdf8","#e6ddcb",false);
}
/* én nhìn nghiêng: mỏ ở phía trước (+x), đuôi chẻ kéo sau; f từ -1 (cánh hạ) tới 1 (cánh giương) */
function swallow(c,f){
 const u=f*.82+.2,canh=(x0,dai,lui,mau)=>{const y=-dai*u,x=x0-lui-4*(1-Math.abs(u));c.fillStyle=mau;c.beginPath();c.moveTo(x0+5,-2.2);c.quadraticCurveTo(x0+5,y*.62-2,x,y);c.quadraticCurveTo(x0-4,y*.42,x0-8,.6);c.closePath();c.fill()};
 c.lineCap="round";c.lineJoin="round";c.globalAlpha=.55*BA;canh(5,23,9,"#5f7f7b");c.globalAlpha=.86*BA;
 c.fillStyle="#2f4b49";c.beginPath();c.moveTo(-9,-1.6);c.quadraticCurveTo(-20,-3.4,-33,-6.5);c.quadraticCurveTo(-22,-.6,-15,.6);c.quadraticCurveTo(-22,2.6,-31,6.2);c.quadraticCurveTo(-18,4.6,-8,2.6);c.closePath();c.fill();
 c.beginPath();c.moveTo(20,-.9);c.quadraticCurveTo(16.5,-2.4,14.6,-3.6);c.quadraticCurveTo(9,-6.2,1,-4);c.quadraticCurveTo(-7,-2.4,-12,0);c.quadraticCurveTo(-4,4.6,5,4);c.quadraticCurveTo(13,3.2,15.6,.4);c.closePath();c.fill();
 c.fillStyle="#f1e9da";c.beginPath();c.moveTo(11,2.1);c.quadraticCurveTo(4,4.9,-9,1.7);c.quadraticCurveTo(1,2.3,11,2.1);c.closePath();c.fill();
 c.fillStyle="#b4553f";c.beginPath();c.ellipse(13.4,.2,2.3,1.5,-.25,0,7);c.fill();
 canh(1,27,13,"#3b5a57");c.globalAlpha=BA;
}
function spawn(dt){
 clock+=dt;
 if(clock>nextCrane){craneDir*=-1;const s=W<700?.5:.62+Math.random()*.35;B.push({k:"c",dir:craneDir,x:craneDir>0?-140:W+140,y0:H*(.1+Math.random()*.25),v:W*(.045+Math.random()*.02),s,ph:Math.random()*6,fs:2.1,off:Math.random()*6});nextCrane=clock+10+Math.random()*7}
 if(clock>nextFlock){const d=Math.random()<.5?1:-1,n=W<700?2+(Math.random()*2|0):3+(Math.random()*3|0),y0=H*(W<700?.04+Math.random()*.06:.12+Math.random()*.3),s=W<700?.85+Math.random()*.3:.55+Math.random()*.45;for(let i=0;i<n;i++)B.push({k:"s",dir:d,x:(d>0?-40:W+40)-d*i*(44+Math.random()*26),y0:y0+(i%2?1:-1)*i*11,v:W*(.08+Math.random()*.02),s:s*(.8+Math.random()*.4),ph:Math.random()*6,fs:9+Math.random()*3,off:Math.random()*6});nextFlock=clock+(W<700?14:8)+Math.random()*6}
}
function drawBirds(dt){
 for(const b of B){b.x+=b.dir*b.v*dt;b.ph+=b.fs*dt;b.off+=dt}
 B=B.filter(b=>b.x>-260&&b.x<W+260);
 for(const b of B){const hac=b.k==="c",glide=hac?.6+.4*Math.sin(b.off*.35):Math.max(0,Math.min(1,.5+1.6*Math.sin(b.off*1.15))),f=hac?.12+Math.sin(b.ph)*.85*glide:Math.sin(b.ph)*glide+.22*(1-glide);
  /* đường lượn và độ dốc của nó: thân nghiêng đúng theo hướng đang bay */
  const w=hac?.5:1.25,bien=H*(hac?.025:.02),y=b.y0+Math.sin(b.off*w)*bien-(hac?Math.sin(b.ph)*2:0),doc=Math.atan2(Math.cos(b.off*w)*w*bien,b.v)*(hac?.8:1),co=Math.cos(doc)*b.s*rr,si=Math.sin(doc)*b.s*rr;
  BA=Math.max(0,Math.min(1,(Math.min(b.x,W-b.x)-40)/(W*.12)));if(BA<=0)continue;
  cx.setTransform(b.dir*co,si,-b.dir*si,co,b.x*rr,y*rr);if(hac)crane(cx,f);else swallow(cx,f)}
 cx.globalAlpha=1;
}

function size(){measureTitle();rr=Math.min(devicePixelRatio||1,1.25);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*rr|0;cv.height=H*rr|0;glSize();if(still)frame(0,0)}
function drawPetals(){for(const p of P){const k=.5+.5*Math.abs(Math.sin(p.ph)),c=Math.cos(p.a)*p.s,s=Math.sin(p.a)*p.s;cx.setTransform(c*rr,s*rr,-s*k*rr,c*k*rr,p.x*rr,p.y*rr);const sp=SPR[p.i];cx.drawImage(sp,-sp.width/2,-sp.height/2)}}
let lvl=0,glLast=-1,fN=0,fSum=0;
function frame(t,dt){const gap=lvl>=2?1e9:lvl?60:32;if(t-glLast>=gap||t===0){glLast=t;glDraw(t/1000)}
 cx.setTransform(rr,0,0,rr,0,0);cx.clearRect(0,0,W,H);if(!still)drawBirds(dt);drawPetals()}
function watch(dt){if(lvl>=2||still)return;fN++;fSum+=dt;if(fN>=90){const avg=fSum/fN;fN=0;fSum=0;if(avg>.034){lvl++;cover.classList.add("lite");if(lvl===1){P.length=Math.ceil(P.length*.6)}glLast=-1}}}
function tick(now){
 const dt=Math.min(.05,(now-(last||now))/1000);last=now;
 for(const p of P){p.ph+=dt*1.6;p.y+=p.vy*dt;p.x+=(p.vx+Math.sin(p.ph)*26)*dt;p.a+=p.va*dt;if(p.y>H+20||p.x>W+20)Object.assign(p,mk(true),{x:Math.random()*W*1.1-W*.2})}
 spawn(dt);watch(dt);frame(now-t0,dt);
 raf=(cover.style.display==="none"||document.hidden)?0:requestAnimationFrame(tick);
}
function startPetals(){if(still||raf)return;last=0;raf=requestAnimationFrame(tick)}
const ro=new ResizeObserver(size);ro.observe(cv);
const load=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
Promise.all(Object.entries(IMGS).map(([k,s])=>load(s).then(i=>IM[k]=i))).then(()=>{if(Object.values(IM).every(Boolean))initGL();size();if(still)frame(0,0)});
size();
P=Array.from({length:W<700?60:135},()=>mk(false));
document.fonts&&document.fonts.ready.then(()=>{measureTitle();glLast=-1});addEventListener("resize",measureTitle);
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&cover.style.display!=="none")startPetals()});
if(still)frame(0,0);else startPetals();

{const hg=$(".hanger"),sh=$(".sheet");const setH=()=>hg.style.setProperty("--sh",sh.offsetHeight+"px");setH();addEventListener("resize",setH)}
renderAll();route(true);
}
