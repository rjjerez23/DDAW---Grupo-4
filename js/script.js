// Inicialización de las funciones comunes de UniCore.
document.addEventListener("DOMContentLoaded", () => {
  console.info("UniCore: script.js cargado correctamente");

  const app = document.querySelector(".app");
  const navToggle = document.querySelector("[data-nav-toggle]");

  // El menú solo se inicializa en las páginas que lo contienen.
  if (!app || !navToggle) return;

  navToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    app.dataset.nav = app.dataset.nav === "open" ? "closed" : "open";
  });

  app.addEventListener("click", (event) => {
    if (app.dataset.nav === "open" && !event.target.closest(".sidebar")) {
      app.dataset.nav = "closed";
    }
  });
});