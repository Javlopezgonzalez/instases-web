const intro = document.querySelector(".intro");
window.addEventListener("load", () => {
  window.setTimeout(() => intro?.classList.add("done"), 1400);
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

document.querySelectorAll(".details-button").forEach((button) => {
  button.addEventListener("click", () => {
    const panel = button.nextElementSibling;
    const expanded = panel.classList.toggle("open");
    button.setAttribute("aria-expanded", String(expanded));
    button.querySelector("span").textContent = expanded ? "−" : "＋";
  });
});

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
menuButton?.addEventListener("click", () => {
  const expanded = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(expanded));
  menuButton.setAttribute("aria-label", expanded ? "Cerrar menú" : "Abrir menú");
});
nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));

