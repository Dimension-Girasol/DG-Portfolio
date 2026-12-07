// Navidad: guirnalda de luces bajo el menú, favicon e icono del filtro "Todos" navideños,
// Papá Noel con el trineo bajo el logo del footer (al pulsarlo, a Rudolf se le
// enciende la nariz roja) (style/events/christmas/christmas.css) y nieve.
//  · Solo del 1 de diciembre al 6 de enero: después la web vuelve a ser la de siempre
//  · Con "reducir movimiento" se quedan la guirnalda y los adornos, quietos, sin nieve
//  · Nada de esto bloquea clics (pointer-events: none)
// Para probarlo fuera de temporada: ?xmas=on (o ?xmas=off para quitarlo; ?snow= también vale).
(function () {
  const XMAS_ENABLED = false;
  if (!XMAS_ENABLED) return;
  if (window.DGChristmasStarted) return;

  const params = new URLSearchParams(window.location.search);
  const forced = params.get("xmas") || params.get("snow");
  const today = new Date();
  const inSeason = today.getMonth() === 11 || (today.getMonth() === 0 && today.getDate() <= 6);
  if (forced === "off" || (!inSeason && forced !== "on")) return;
  window.DGChristmasStarted = true;

  const root = document.documentElement;
  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  root.classList.add("dg-christmas");

  /* ================= GUIRNALDA DE LUCES ================= */
  const SVG_NS = "http://www.w3.org/2000/svg";
  const COLORS = ["red", "gold", "green", "blue", "orange"];
  const SPACING = 56; // distancia entre bombillas (px)

  const buildGarland = (holder) => {
    const width = Math.round(holder.getBoundingClientRect().width);
    if (!width) return;
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${width} 26`);
    svg.setAttribute("preserveAspectRatio", "none");

    // Cable que cuelga entre ganchos, y una bombilla en cada punto bajo
    let wire = "M0 2";
    const bulbs = [];
    for (let x = 0, i = 0; x < width; x += SPACING, i++) {
      const mid = x + SPACING / 2;
      wire += ` Q${mid} 14 ${x + SPACING} 2`;
      if (mid < width - 4) bulbs.push({ x: mid, color: COLORS[i % COLORS.length] });
    }
    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("class", "dg-garland__wire");
    path.setAttribute("d", wire);
    svg.appendChild(path);

    bulbs.forEach(({ x, color }) => {
      const cap = document.createElementNS(SVG_NS, "rect");
      cap.setAttribute("class", "dg-garland__cap");
      Object.entries({ x: x - 2, y: 7, width: 4, height: 3.5, rx: 1 }).forEach(([k, v]) => cap.setAttribute(k, v));
      const bulb = document.createElementNS(SVG_NS, "ellipse");
      bulb.setAttribute("class", `dg-garland__bulb dg-garland__bulb--${color}`);
      Object.entries({ cx: x, cy: 15, rx: 3.6, ry: 5 }).forEach(([k, v]) => bulb.setAttribute(k, v));
      bulb.style.setProperty("--delay", `${(-Math.random() * 2.4).toFixed(2)}s`);
      svg.append(cap, bulb);
    });

    const garland = holder.querySelector(".dg-garland") || document.createElement("div");
    garland.className = "dg-garland";
    garland.setAttribute("aria-hidden", "true");
    garland.replaceChildren(svg);
    if (!garland.parentNode) holder.appendChild(garland);
  };

  // El menú y el footer se inyectan con fetch: se espera a que existan
  const whenElement = (selector, callback) => {
    const found = document.querySelector(selector);
    if (found) return callback(found);
    const observer = new MutationObserver(() => {
      const element = document.querySelector(selector);
      if (!element) return;
      observer.disconnect();
      callback(element);
    });
    observer.observe(document.body, { childList: true, subtree: true });
  };

  whenElement(".container-navbar", (nav) => {
    buildGarland(nav);
    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => buildGarland(nav), 150);
    });
  });

  /* ================= PAPÁ NOEL CON EL TRINEO BAJO EL LOGO DEL FOOTER ================= */
  // Es un botón de encender/apagar: al pulsarlo se enciende la nariz roja de Rudolf
  // (el reno de delante, a la derecha) y el trineo da un saltito en pleno vuelo
  const t = (key, fallback) => {
    const value = window.DGI18n?.t(key);
    return value && value !== key ? value : fallback;
  };

  // Silueta (src/assets/images/events/christmas/santa-sleigh.png, 640×221) pintada con el
  // color del texto de la web; encima, la nariz de Rudolf (el reno de delante)
  const SLEIGH_SVG = `
    <span class="dg-sleigh__scene" aria-hidden="true">
      <span class="dg-sleigh__art"></span>
      <svg class="dg-sleigh__nose-layer" viewBox="0 0 640 221" focusable="false">
        <circle class="dg-sleigh__glow" cx="628.3" cy="59.6" r="17" />
        <circle class="dg-sleigh__nose" cx="628.3" cy="59.6" r="6.6" />
      </svg>
    </span>`;

  const buildSleigh = () => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "dg-sleigh";
    button.setAttribute("aria-pressed", "false");
    button.innerHTML = SLEIGH_SVG;

    const setLabel = () => button.setAttribute("aria-label", t("xmas.sleigh.label", "Enciende la nariz de Rudolf"));
    setLabel();
    document.addEventListener("dg:languagechange", setLabel);

    button.addEventListener("click", () => {
      const lit = button.getAttribute("aria-pressed") !== "true";
      button.setAttribute("aria-pressed", String(lit));
      // Saltito al encender (se reinicia aunque se pulse varias veces seguidas)
      if (lit) {
        button.classList.remove("is-hopping");
        void button.offsetWidth;
        button.classList.add("is-hopping");
      }
    });
    button.addEventListener("animationend", (event) => {
      if (event.animationName === "dgSleighHop") button.classList.remove("is-hopping");
    });
    return button;
  };

  whenElement(".footer__links img", (logo) => {
    if (logo.closest(".dg-footer-brand")) return;
    const brand = document.createElement("div");
    brand.className = "dg-footer-brand";
    logo.replaceWith(brand);
    brand.append(logo, buildSleigh());
  });

  /* ================= ICONO NAVIDEÑO: FILTRO "TODOS" Y FAVICON ================= */
  const XMAS_ICON = "/src/assets/images/events/christmas/icon-christmas.svg";

  // En temporada, la mascota del filtro "Ver todos" se pone el gorro y la bufanda
  whenElement('.projects__filter[data-filter="all"] .projects__icon', (icon) => {
    icon.src = XMAS_ICON;
  });

  // Y también la de la pestaña del navegador. Fuera de temporada no se ejecuta
  // nada de esto, así que vuelve sola al favicon de siempre
  document.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"]').forEach((link) => {
    link.removeAttribute("sizes");
    link.type = "image/svg+xml";
    link.href = XMAS_ICON;
  });

  /* ================= NIEVE ================= */
  if (reducedMotion) return;

  const canvas = document.createElement("canvas");
  canvas.className = "dg-snow";
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: "90", // por encima del contenido y por debajo del menú fijo (100)
    opacity: "0",
    transition: "opacity 1.2s ease"
  });
  const ctx = canvas.getContext("2d");

  // Blanco en modo oscuro; gris azulado suave en claro (el blanco no se vería en crema)
  const flakeColor = () => (root.dataset.theme === "dark" ? "255, 255, 255" : "150, 172, 196");
  let color = flakeColor();
  new MutationObserver(() => (color = flakeColor())).observe(root, { attributes: true, attributeFilter: ["data-theme"] });

  let width = 0;
  let height = 0;
  const flakes = [];

  const makeFlake = (anywhere) => ({
    x: Math.random() * width,
    y: anywhere ? Math.random() * height : -10,
    r: 0.8 + Math.random() * 2.2, // radio en px
    speed: 18 + Math.random() * 32, // caída en px por segundo
    drift: 6 + Math.random() * 14, // amplitud del vaivén en px
    phase: Math.random() * Math.PI * 2,
    sway: 0.4 + Math.random() * 0.8, // frecuencia del vaivén
    alpha: 0.35 + Math.random() * 0.5
  });

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Pocos copos: uno por cada ~24 px de ancho, como mucho 60 (unos 16 en móvil)
    const count = Math.min(60, Math.round(width / 24));
    while (flakes.length < count) flakes.push(makeFlake(true));
    flakes.length = count;
  };

  let last = null;
  const frame = (now) => {
    // Con la pestaña oculta el navegador para los frames; al volver no hay salto
    const dt = last === null ? 0 : Math.min((now - last) / 1000, 0.05);
    last = now;
    ctx.clearRect(0, 0, width, height);
    for (const f of flakes) {
      f.y += f.speed * dt;
      f.phase += f.sway * dt;
      const x = f.x + Math.sin(f.phase) * f.drift;
      if (f.y - f.r > height) Object.assign(f, makeFlake(false));
      ctx.beginPath();
      ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${color}, ${f.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(frame);
  };

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) last = null;
  });

  const startSnow = () => {
    document.body.appendChild(canvas);
    resize();
    window.addEventListener("resize", resize);
    requestAnimationFrame(frame);
    requestAnimationFrame(() => (canvas.style.opacity = "1"));
  };

  // Si hay pantalla de carga, la nieve espera a que se vaya
  if (document.querySelector("[data-page-loader]")) {
    document.addEventListener("dg:page-ready", startSnow, { once: true });
  } else {
    startSnow();
  }
})();
