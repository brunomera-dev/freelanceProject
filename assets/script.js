const year = document.getElementById("year");
year.textContent = new Date().getFullYear();

const themeBtn = document.getElementById("themeBtn");
const saved = localStorage.getItem("theme");
if (saved === "light") document.body.classList.add("light");
themeBtn.textContent = document.body.classList.contains("light") ? "☀️" : "🌙";

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  localStorage.setItem("theme", isLight ? "light" : "dark");
  themeBtn.textContent = isLight ? "☀️" : "🌙";
});

// Mobile menu simple: muestra/oculta el nav como dropdown
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
menuBtn?.addEventListener("click", () => {
  const showing = menu.style.display === "flex";
  menu.style.display = showing ? "none" : "flex";
  menu.style.flexDirection = "column";
  menu.style.position = "absolute";
  menu.style.right = "20px";
  menu.style.top = "64px";
  menu.style.padding = "10px";
  menu.style.background = "rgba(0,0,0,.55)";
  menu.style.backdropFilter = "blur(12px)";
  menu.style.border = "1px solid rgba(255,255,255,.10)";
  menu.style.borderRadius = "14px";
});

// Fake submit (para demo). Podés cambiarlo por Formspree / WhatsApp.
function handleSubmit(e){
  e.preventDefault();
  const note = document.getElementById("formNote");
  const data = new FormData(e.target);
  const nombre = data.get("nombre");
  const tipo = data.get("tipo");
  note.textContent = `Listo ${nombre}! Recibí tu mensaje por "${tipo}". (Demo)`;
  e.target.reset();
  return false;
}

// ===========================
// Reveal on scroll (IntersectionObserver)
// ===========================
const reveals = document.querySelectorAll(".reveal");

const obs = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      obs.unobserve(entry.target); // animar solo 1 vez (pro)
    }
  });
}, {
  threshold: 0.12,          // cuando entra ~12%
  rootMargin: "0px 0px -8% 0px" // un poquito antes de llegar al centro
});

reveals.forEach((el) => obs.observe(el));

