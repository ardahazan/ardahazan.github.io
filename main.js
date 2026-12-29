if (location.pathname.endsWith('.html')) {
 const cleanPath = location.pathname.replace(/(?:index)?\.html$/, '');
 history.replaceState(history.state, '', cleanPath + location.search + location.hash);
}
const menu=document.querySelector('button'), header=document.querySelector('header');
function toggle(open){
 document.body.classList.toggle('open',open);
 document.querySelectorAll('main,.pager,footer').forEach(el=>el.inert=open);
 menu.setAttribute('aria-expanded',open);
 menu.setAttribute('aria-label',open?'Menüyü kapat':'Menüyü aç');
 header.classList.remove('hide');
}
menu.onclick=()=>toggle(!document.body.classList.contains('open'));
addEventListener('keydown',e=>{
 if(e.key==='Escape' && document.body.classList.contains('open')){toggle(false);menu.focus()}
});
matchMedia('(max-width:767px)').onchange=()=>toggle(false);
let last=scrollY;
addEventListener('scroll',()=>{
 header.classList.toggle('hide',scrollY>last && scrollY>header.offsetHeight && !header.matches(':focus-within'));
 last=scrollY;
});
header.onfocusin=()=>header.classList.remove('hide');
const films=document.querySelectorAll('video');
for(const v of films)v.onplay=()=>films.forEach(other=>{if(v!==other)other.pause()});
addEventListener('pagehide',()=>{toggle(false);films.forEach(v=>v.pause())});
