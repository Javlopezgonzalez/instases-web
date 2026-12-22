const intro=document.querySelector(".intro");
window.addEventListener("load",()=>setTimeout(()=>intro?.classList.add("done"),1250));
const observer=new IntersectionObserver((entries)=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
document.querySelectorAll(".details-toggle").forEach(button=>button.addEventListener("click",()=>{const panel=button.nextElementSibling;const open=panel.classList.toggle("open");button.setAttribute("aria-expanded",String(open));button.querySelector("span").textContent=open?"−":"＋"}));
const menuButton=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
menuButton?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"Cerrar menú":"Abrir menú")});
nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuButton?.setAttribute("aria-expanded","false")}));
document.querySelector("#contactForm")?.addEventListener("submit",event=>{event.preventDefault();const data=new FormData(event.currentTarget);const subject=encodeURIComponent("Consulta desde la web de Instases");const body=encodeURIComponent(`Nombre: ${data.get("name")}\nCorreo: ${data.get("email")}\nInterés: ${data.get("interest")}\n\n${data.get("message")}`);window.location.href=`mailto:?subject=${subject}&body=${body}`});
