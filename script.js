const toggle=document.querySelector('.menu-button');
const nav=document.querySelector('.navigation');
if(toggle&&nav){
  toggle.addEventListener('click',()=>{
    const opened=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(opened));
    toggle.textContent=opened?'×':'☰';
  });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
    toggle.textContent='☰';
  }));
}
const revealItems=document.querySelectorAll('.section-label,.intro-grid,.audience-grid article,.method-heading,.method-list article,.services-intro-grid,.service-links a,.plan-heading,.plan-card,.closing-band p,.contact-main');
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}
  }),{threshold:.1});
  revealItems.forEach(item=>{item.classList.add('reveal');observer.observe(item);});
}else{revealItems.forEach(item=>item.classList.add('is-visible'));}
