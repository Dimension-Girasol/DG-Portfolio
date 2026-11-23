// Se carga en el <head> de index.html, antes de pintar nada.
// La pantalla de carga solo se muestra cuando hay que pedir los datos a la API: si los
// proyectos ya están guardados de esta sesión (y no han caducado), se oculta desde el
// primer pintado para que no aparezca ni un instante.
(() => {
  // Configuración compartida con js/config/projectsService.js
  window.DG_PROJECTS_CACHE = { key: "dg-projects-cache", ttl: 10 * 60 * 1000 };

  try {
    const cached = JSON.parse(sessionStorage.getItem(window.DG_PROJECTS_CACHE.key) || "null");
    if (cached && Date.now() - cached.savedAt < window.DG_PROJECTS_CACHE.ttl) {
      document.documentElement.classList.add("dg-skip-loader");
      document.documentElement.classList.remove("dg-loading");
    }
  } catch {
    // sin sessionStorage: se muestra la pantalla de carga como siempre
  }
})();
