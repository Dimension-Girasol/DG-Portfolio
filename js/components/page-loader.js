// Pantalla de carga (markup en index.html, estilos en style/page-loader/page-loader.css).
//
// La animación del logo dura lo mismo que la carga real de la web:
//   · DIBUJAR: los contornos avanzan según lo que ya ha llegado (componentes, fuentes,
//     datos del hero y de proyectos y sus primeras fotos).
//     Nunca se dibujan más rápido que en tiempo real (2650 ms por contorno, con su
//     data-delay) y, mientras falte algo, se quedan sin terminar.
//   · RELLENAR: cuando todo está pintado, los contornos terminan y dan paso al logo
//     relleno (en el tramo 3100–3800 ms de la línea de tiempo).
//   · SALIDA: el logo vuela hasta el logo del menú y se queda en su sitio mientras
//     el fondo se desvanece.
// Si la API no responde en MAX_TIME, se cierra igualmente.
(function () {
  const loader = document.querySelector("[data-page-loader]");
  const root = document.documentElement;
  if (!loader) {
    root.classList.remove("dg-loading");
    return;
  }

  // El script ha arrancado: ya no hace falta la red de seguridad del CSS
  loader.style.animation = "none";

  const logo = loader.querySelector("[data-loader-logo]");
  const outlineGroup = loader.querySelector("[data-loader-outline]");
  const filledGroup = loader.querySelector("[data-loader-filled]");
  const toggleBtn = loader.querySelector("[data-loader-toggle]");
  const replayBtn = loader.querySelector("[data-loader-replay]");
  const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");

  const t = (key, fallback) => {
    const value = window.DGI18n?.t(key);
    return value && value !== key ? value : fallback;
  };

  /* ================= LÍNEA DE TIEMPO DEL LOGO ================= */
  const DRAW = 2650; // lo que tarda cada contorno en dibujarse
  const FILL_START = 3100; // inicio del fundido contorno → relleno
  const FILL_DURATION = 700;
  const END = FILL_START + FILL_DURATION; // logo completo
  const FLY_DURATION = 950; // vuelo del logo hasta el del menú al salir
  const FINISH_MAX = 700; // al estar todo listo, como mucho esto en terminar (= duración del relleno)
  const MAX_TIME = 12000;
  const IMAGE_TIMEOUT = 6000;

  const clamp = (v) => Math.min(Math.max(v, 0), 1);
  const ease = (v) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(v));

  const strokes = Array.from(outlineGroup.querySelectorAll("path")).map((path) => {
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;
    return { path, length, delay: Number(path.dataset.delay) || 0 };
  });
  // Momento en que termina el último contorno
  const DRAW_END = Math.max(0, ...strokes.map((s) => s.delay)) + DRAW;

  const paintLogo = (time) => {
    strokes.forEach(({ path, length, delay }) => {
      path.style.strokeDashoffset = `${length * (1 - ease((time - delay) / DRAW))}`;
    });
    const fill = ease((time - FILL_START) / FILL_DURATION);
    outlineGroup.style.opacity = `${1 - fill}`;
    filledGroup.style.opacity = `${fill}`;
  };

  // Logo completo y quieto (movimiento reducido)
  const showComplete = () => {
    strokes.forEach(({ path }) => (path.style.strokeDashoffset = "0"));
    outlineGroup.style.opacity = "0";
    filledGroup.style.opacity = "1";
  };

  /* ================= PROGRESO REAL DE CARGA ================= */
  let progress = 0; // 0 → 1 según las tareas que ya han terminado
  let webReady = false;

  /* ================= BUCLE (un solo requestAnimationFrame) ================= */
  let animated = !motionQuery?.matches && strokes.length > 0;
  let paused = false;
  let position = 0; // punto de la línea de tiempo (ms)
  let lastFrame = null;
  let rafId = null;
  let leaving = false;

  const frame = (now) => {
    rafId = null;
    if (paused || document.hidden) {
      lastFrame = null;
      return;
    }
    // El tiempo con la pestaña oculta o en pausa no se acumula
    const dt = lastFrame === null ? 0 : Math.min(now - lastFrame, 64);
    lastFrame = now;

    if (!animated) {
      if (webReady) return leave();
    } else if (webReady) {
      // Todo pintado: termina el dibujo y el relleno, como mucho en FINISH_MAX
      const speed = Math.max(1, (END - position) / FINISH_MAX);
      position = Math.min(END, position + dt * speed);
      paintLogo(position);
      if (position >= END) return leave();
    } else {
      // Cargando: avanza hasta donde llega la carga, nunca más rápido que en tiempo
      // real, y sin terminar el último trazo hasta que esté todo
      const target = DRAW_END * Math.min(progress, 0.97);
      if (target > position) position = Math.min(target, position + dt);
      paintLogo(position);
    }
    rafId = requestAnimationFrame(frame);
  };

  const start = () => {
    if (rafId === null && !leaving) rafId = requestAnimationFrame(frame);
  };

  /* ================= CONTROLES ================= */
  const syncControls = () => {
    const reduced = Boolean(motionQuery?.matches);
    toggleBtn.disabled = reduced || !animated;
    replayBtn.disabled = reduced || !animated;
    toggleBtn.setAttribute("aria-pressed", String(paused));
    toggleBtn.setAttribute("aria-label", paused ? t("loader.play", "Reanudar animación") : t("loader.pause", "Pausar animación"));
  };

  // Pausa congela el dibujo (y retiene la pantalla); Play continúa desde ahí
  toggleBtn.addEventListener("click", () => {
    paused = !paused;
    syncControls();
    if (!paused) start();
  });

  // Repetir vuelve a dibujar desde cero (y reanuda si estaba en pausa)
  replayBtn.addEventListener("click", () => {
    if (!animated) return;
    paused = false;
    position = 0;
    lastFrame = null;
    paintLogo(0);
    syncControls();
    start();
  });

  const onVisibility = () => {
    if (!document.hidden) start();
  };
  document.addEventListener("visibilitychange", onVisibility);

  // Cambio de preferencia de movimiento con la pantalla abierta
  const onMotionChange = (event) => {
    if (event.matches) {
      animated = false;
      paused = false;
      showComplete();
    }
    syncControls();
    start();
  };
  motionQuery?.addEventListener?.("change", onMotionChange);

  document.addEventListener("dg:languagechange", syncControls);

  if (animated) paintLogo(0);
  else showComplete();
  syncControls();
  start();

  /* ================= SALIDA ================= */
  function leave() {
    if (leaving) return;
    leaving = true;
    if (rafId !== null) cancelAnimationFrame(rafId);
    rafId = null;
    document.removeEventListener("visibilitychange", onVisibility);
    document.removeEventListener("dg:languagechange", syncControls);
    motionQuery?.removeEventListener?.("change", onMotionChange);

    const finish = () => {
      root.classList.remove("dg-loading");
      loader.remove();
      document.dispatchEvent(new CustomEvent("dg:page-ready"));
    };

    // El logo "vuela" hasta el del menú (técnica FLIP) mientras el fondo se desvanece.
    // Sin movimiento (preferencia del usuario) o sin logo en el menú: solo fundido
    const navLogo = document.querySelector(".navbar__logo img");
    if (motionQuery?.matches || !navLogo || !logo.animate) {
      loader.classList.add("is-leaving");
      setTimeout(finish, 400);
      return;
    }

    flyToNavbar(navLogo).then(finish);
  }

  // Lleva el logo de la pantalla de carga exactamente a la caja del logo del menú
  function flyToNavbar(navLogo) {
    const from = logo.getBoundingClientRect();
    const box = navLogo.getBoundingClientRect();
    // Si la imagen del menú aún no tiene ancho, se calcula con la proporción del logo
    const width = box.width > 1 ? box.width : box.height * (from.width / from.height);
    const height = box.height;
    const dx = box.left - from.left;
    const dy = box.top - from.top;
    const scaleX = width / from.width;
    const scaleY = height / from.height;

    // Durante el vuelo el logo del menú no se ve; al llegar, ocupa su sitio sin salto
    navLogo.style.visibility = "hidden";
    loader.classList.add("is-flying");
    logo.style.transformOrigin = "0 0";

    const flight = logo.animate(
      [
        { transform: "translate(0, 0) scale(1, 1)" },
        { transform: `translate(${dx}px, ${dy}px) scale(${scaleX}, ${scaleY})` }
      ],
      { duration: FLY_DURATION, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "forwards" }
    );

    return flight.finished
      .catch(() => {})
      .then(() => {
        navLogo.style.visibility = "";
      });
  }

  /* ================= QUÉ HAY QUE ESPERAR ================= */
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  // Cada tarea suma su peso al progreso al terminar (bien o mal: un fallo no bloquea)
  const track = (promise, weight) =>
    Promise.resolve(promise)
      .catch(() => {})
      .finally(() => {
        progress = Math.min(1, progress + weight);
      });

  const sectionReady = (name) =>
    new Promise((resolve) => {
      if (window.DGSectionsReady?.has(name)) return resolve();
      const onReady = (event) => {
        if (event.detail?.section !== name) return;
        document.removeEventListener("dg:section-ready", onReady);
        resolve();
      };
      document.addEventListener("dg:section-ready", onReady);
    });

  const loadImage = (src) =>
    new Promise((resolve) => {
      if (!src) return resolve();
      const img = new Image();
      img.onload = img.onerror = () => resolve();
      img.src = src;
      if (img.complete) resolve();
    });

  const waitImages = (sources) => Promise.race([Promise.all(sources.map(loadImage)), delay(IMAGE_TIMEOUT)]);

  // Fotos de las cartas del hero (van como background-image en --hero-card-image)
  const heroImages = () =>
    Array.from(document.querySelectorAll(".hero__card"))
      .map((card) => card.style.getPropertyValue("--hero-card-image").match(/url\(["']?(.*?)["']?\)/)?.[1])
      .filter(Boolean);

  // Primeras portadas de proyectos: se precargan para que al bajar ya estén en caché
  const projectCovers = () =>
    Array.from(document.querySelectorAll("#projects .gallery__images-cover img"))
      .slice(0, 8)
      .map((img) => img.currentSrc || img.src);

  const components = typeof componentLoads !== "undefined" ? Promise.allSettled(componentLoads) : null;
  const hasHero = Boolean(document.getElementById("hero"));
  const hasProjects = Boolean(document.getElementById("projects-root"));

  // Pesos (suman 1): lo que más tarda (la API y sus fotos) es lo que más avanza el dibujo
  const tasks = [
    track(components, 0.25),
    track(document.fonts?.ready, 0.05),
    hasHero
      ? track(sectionReady("hero"), 0.2).then(() => track(waitImages(heroImages()), 0.2))
      : track(null, 0.4),
    hasProjects
      ? track(sectionReady("projects"), 0.15).then(() => track(waitImages(projectCovers()), 0.15))
      : track(null, 0.3)
  ];

  Promise.race([Promise.all(tasks), delay(MAX_TIME)]).then(() => {
    webReady = true;
    start();
  });
})();
