const intro = document.querySelector(".intro");
window.addEventListener("load", () => {
  window.setTimeout(() => intro?.classList.add("done"), 1200);
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.10 });
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("visible"));
}

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
menuButton?.addEventListener("click", () => {
  const expanded = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(expanded));
  menuButton.setAttribute("aria-label", expanded ? "Cerrar menú" : "Abrir menú");
  menuButton.textContent = expanded ? "×" : "☰";
});
nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  if (menuButton) menuButton.textContent = "☰";
}));

document.querySelectorAll("[data-plan]").forEach((link) => {
  link.addEventListener("click", () => {
    const service = document.querySelector('select[name="servicio"]');
    if (service) {
      const plan = link.dataset.plan || "";
      service.value = plan.toLowerCase().includes("inicia") ||
        plan.toLowerCase().includes("ordena") ||
        plan.toLowerCase().includes("impulsa")
        ? "Instases Proyectos — acompañamiento y gestión"
        : "Instases Social — gestión de redes";
    }
  });
});

document.querySelector("#contact-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const name = String(data.get("nombre") || "").trim();
  const service = String(data.get("servicio") || "").trim();
  const message = String(data.get("mensaje") || "").trim();
  const text = `Hola, soy ${name}. Me interesa conversar sobre: ${service}.\n\nMi proyecto y lo que necesito:\n${message}`;
  window.open(`https://wa.me/56968959863?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});
