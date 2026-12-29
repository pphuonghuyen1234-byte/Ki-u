/* Giu tab dang mo nam trong man hinh dien thoai. Khong dung toi phan goi agent. */
(()=>{
 const nav=document.querySelector("#appTop nav.tabs");if(!nav)return;
 const show=()=>requestAnimationFrame(()=>{const a=nav.querySelector('[aria-current="page"]');if(a)nav.scrollLeft=a.offsetLeft-nav.offsetLeft-(nav.clientWidth-a.offsetWidth)/2});
 addEventListener("hashchange",show);show();
})();
