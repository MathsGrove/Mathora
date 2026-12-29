(function(){
"use strict";
const button=document.getElementById("mobile-toggle"),nav=document.getElementById("primary-nav");
if(!button||!nav)return;
const isOpen=()=>button.getAttribute("aria-expanded")==="true";
const mobile=window.matchMedia("(max-width: 800px)");
function setOpen(open,restoreFocus=false){
 nav.classList.toggle("show",open);
 button.setAttribute("aria-expanded",String(open));
 button.setAttribute("aria-label",open?"Close navigation":"Open navigation");
 button.textContent=open?"✕":"☰";
 if(restoreFocus)button.focus();
}
button.addEventListener("click",()=>setOpen(!isOpen()));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setOpen(false)));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&isOpen()){e.preventDefault();setOpen(false,true)}});
document.addEventListener("pointerdown",e=>{if(isOpen()&&!nav.contains(e.target)&&!button.contains(e.target))setOpen(false)});
mobile.addEventListener?.("change",e=>{if(!e.matches)setOpen(false)});
setOpen(false);
})();
