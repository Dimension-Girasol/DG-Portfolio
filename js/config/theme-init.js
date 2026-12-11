(() => {
    const key = "dg-theme";
    let saved = null;
    try {
        saved = localStorage.getItem(key);
    } catch {
        // sin localStorage: se usa el modo por defecto
    }

    // En Navidad (1 de diciembre – 6 de enero, mismas fechas que
    // js/components/events/christmas.js) el modo por defecto es el oscuro.
    // Si la persona ya ha elegido un modo con el botón, se respeta.
    const XMAS_ENABLED = false;
    const params = new URLSearchParams(window.location.search);
    const forced = params.get("xmas") || params.get("snow");
    const today = new Date();
    const inSeason = today.getMonth() === 11 || (today.getMonth() === 0 && today.getDate() <= 6);
    const isChristmas = XMAS_ENABLED && (forced === "on" || (inSeason && forced !== "off"));

    const fallback = isChristmas ? "dark" : "light";
    const theme = saved === "light" || saved === "dark" ? saved : fallback;
    document.documentElement.dataset.theme = theme;
})();
