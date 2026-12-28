const intro=document.querySelector('.intro');
window.addEventListener('load',()=>setTimeout(()=>intro?.classList.add('done'),1250));
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
 document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}else{document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'))}
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.navigation');
toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰'});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false');if(toggle)toggle.textContent='☰'}));
// Evita que varias fichas abiertas recarguen visualmente la página: solo una abierta por grupo.
document.querySelectorAll('.plan-list').forEach(group=>group.querySelectorAll('details').forEach(item=>item.addEventListener('toggle',()=>{if(item.open)group.querySelectorAll('details').forEach(other=>{if(other!==item)other.open=false})})));
