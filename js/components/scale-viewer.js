// Comparador de escalas (components/scale-viewer/scale-viewer.html).
// Una sola fuente de datos: con ella se dibujan el comparador, el selector y la tabla.
(function () {
  const root = document.getElementById("scale-viewer-root");
  const viewer = root?.querySelector("[data-sv]");
  if (!viewer || viewer.dataset.ready) return;
  viewer.dataset.ready = "true";

  const t = (key, fallback = "") => {
    const value = window.DGI18n?.t(key);
    return value && value !== key ? value : fallback;
  };

  /* ================= DATOS ================= */
  // value: altura que se dibuja (punto medio del rango). max: tope de la regla.
  // silhouette: silueta (SVG de dominio público, ver src/assets/images/scales/CREDITS.md),
  // su proporción ancho / alto y "fit": alto total del dibujo / alto de la cabeza a la base.
  // Así la medida llega a la cabeza y lo que sobresale (la espada) queda por encima.
  const SCALE_SETS = {
    figures: {
      unit: "cm",
      max: 50,
      ticks: [0, 10, 20, 30, 40, 50],
      // Se mide desde lo alto de la cabeza (y=4) hasta la base de la peana (y=642)
      silhouette: { src: "/src/assets/images/scales/figure.png", aspect: 295 / 646, fit: 646 / 638 },
      ref: { type: "can", value: 12, labelKey: "scales.ref.can", fallback: "Lata de refresco · 12 cm" },
      items: [
        { label: "1/4", value: 45, size: "40 – 50 cm" },
        { label: "1/6", value: 28.5, size: "27 – 30 cm (12″)" },
        { label: "1/7", value: 24, size: "23 – 25 cm" },
        { label: "1/8", value: 21, size: "20 – 22 cm" },
        { label: "1/10", value: 18, size: "17 – 19 cm (7″)" },
        { label: "1/12", value: 15, size: "~15 cm (6″)" }
      ]
    },
    minis: {
      unit: "mm",
      max: 80,
      ticks: [0, 20, 40, 60, 80],
      // Se mide hasta lo alto del casco (y≈30.5); penacho y espada sobresalen por encima
      silhouette: { src: "/src/assets/images/scales/miniature.svg", aspect: 100 / 160, fit: 160 / 129.5 },
      ref: { type: "coin", value: 23.25, labelKey: "scales.ref.coin", fallback: "Moneda de 1 € · 23 mm" },
      items: [
        { label: "75 mm", value: 75, size: "~1:21 – 1:24" },
        { label: "54 mm", value: 54, size: "~1:30 – 1:32" },
        { label: "35 mm", value: 35, size: "~1:48" },
        { label: "32 mm", value: 32, size: "~1:50" },
        { label: "28 mm", value: 28, size: "~1:56 – 1:57" },
        { label: "20 mm", value: 20, size: "~1:72 – 1:80" },
        { label: "15 mm", value: 15, size: "~1:100 – 1:107" }
      ]
    }
  };

  const useText = (kind, index) => t(`scales.${kind}.row${index + 1}`);

  /* ================= OBJETOS DE REFERENCIA ================= */
  const petals = (cx, cy, count, distance, rx, ry) =>
    Array.from({ length: count }, (_, i) =>
      `<ellipse cx="${cx}" cy="${cy - distance}" rx="${rx}" ry="${ry}" transform="rotate(${(360 / count) * i} ${cx} ${cy})" />`
    ).join("");

  // Lata con los colores de la marca y un girasol
  const canSvg = `
    <svg class="scale-viewer__can" viewBox="0 0 40 73">
      <rect class="scale-viewer__can-body" x="1.5" y="5" width="37" height="66" rx="5" />
      <path class="scale-viewer__can-metal" d="M3.5 5.5 Q20 -0.5 36.5 5.5 L36.5 9 Q20 3.5 3.5 9 Z" />
      <rect class="scale-viewer__can-metal" x="3" y="66" width="34" height="5.5" rx="2.5" />
      <rect x="7" y="10" width="4.5" height="55" rx="2.25" fill="#fff" opacity=".35" />
      <g class="scale-viewer__can-petals">${petals(20, 38, 10, 8, 3, 6)}</g>
      <circle class="scale-viewer__can-center" cx="20" cy="38" r="5.5" />
    </svg>`;

  // Moneda de 1 € de canto: anillo plateado y centro dorado
  const coinSvg = `
    <svg class="scale-viewer__coin" viewBox="0 0 40 40">
      <circle cx="20" cy="20" r="19.5" fill="#c8ccd0" />
      <circle cx="20" cy="20" r="18" fill="none" stroke="#a3a9ae" stroke-width="1" />
      <circle cx="20" cy="20" r="12.5" fill="#d9b14f" stroke="#b58c2e" stroke-width="1" />
      <text x="20" y="25.5" text-anchor="middle" font-size="15" font-family="Bageo, sans-serif" fill="#7a5a1d">1</text>
    </svg>`;

  /* ================= ELEMENTOS ================= */
  const $ = (selector) => viewer.querySelector(selector);
  const tabs = Array.from(viewer.querySelectorAll("[data-sv-kind]"));
  const ticks = $("[data-sv-ticks]");
  const figure = $("[data-sv-figure]");
  const silhouette = $("[data-sv-silhouette]");
  const ref = $("[data-sv-ref]");
  const refLabel = $("[data-sv-ref-label]");
  const range = $("[data-sv-range]");
  const steps = $("[data-sv-steps]");
  const tables = $("[data-sv-tables]");
  const out = {
    label: $('[data-sv-out="label"]'),
    size: $('[data-sv-out="size"]'),
    use: $('[data-sv-out="use"]')
  };

  /* ================= OPCIONES DEL CONTENEDOR ================= */
  const allowed = (root.dataset.kinds || "figures,minis")
    .split(",")
    .map((kind) => kind.trim())
    .filter((kind) => SCALE_SETS[kind]);
  let kind = allowed.includes(root.dataset.kind) ? root.dataset.kind : allowed[0];
  let index = Number.parseInt(root.dataset.index ?? "1", 10) || 0;

  tabs.forEach((tab) => {
    tab.hidden = !allowed.includes(tab.dataset.svKind);
  });
  $("[data-sv-tabs]").hidden = allowed.length < 2;
  if (root.dataset.table === "false") $("[data-sv-details]").hidden = true;

  /* ================= PINTADO ================= */
  const renderTicks = (set) => {
    ticks.innerHTML = set.ticks
      .map((tick) => `<span class="scale-viewer__tick" style="bottom: ${(tick / set.max) * 100}%"><span>${tick} ${set.unit}</span></span>`)
      .join("");
  };

  const renderSteps = (set) => {
    steps.innerHTML = set.items
      .map(
        (item, i) =>
          `<button type="button" class="scale-viewer__step" data-step="${i}" tabindex="-1" aria-hidden="true" style="--pos: ${(i / (set.items.length - 1)) * 100}%">${item.label}</button>`
      )
      .join("");
  };

  const renderTables = () => {
    tables.innerHTML = Object.entries(SCALE_SETS)
      .filter(([tableKind]) => allowed.includes(tableKind))
      .map(
        ([tableKind, set]) => `
        <table class="scale-viewer__table" data-sv-table="${tableKind}" ${tableKind === kind ? "" : "hidden"}>
          <thead>
            <tr>
              <th scope="col">${t(`scales.${tableKind}.col1`)}</th>
              <th scope="col">${t(`scales.${tableKind}.col2`)}</th>
              <th scope="col">${t(`scales.${tableKind}.col3`)}</th>
            </tr>
          </thead>
          <tbody>
            ${set.items
              .map(
                (item, i) => `
              <tr data-row="${i}">
                <th scope="row">${item.label}</th>
                <td data-label="${t(`scales.${tableKind}.col2`)}">${item.size}</td>
                <td data-label="${t(`scales.${tableKind}.col3`)}">${useText(tableKind, i)}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>`
      )
      .join("");
  };

  const render = () => {
    const set = SCALE_SETS[kind];
    const last = set.items.length - 1;
    index = Math.min(Math.max(index, 0), last);
    const item = set.items[index];

    out.label.textContent = item.label;
    out.size.textContent = item.size;
    out.use.textContent = useText(kind, index);

    range.max = String(last);
    range.value = String(index);
    range.style.setProperty("--fill", `${(index / last) * 100}%`);
    range.setAttribute("aria-valuetext", `${item.label} · ${item.size}`);

    figure.style.setProperty("--sv-h", (item.value / set.max) * (set.silhouette.fit || 1));
    ref.style.setProperty("--sv-h", set.ref.value / set.max);
    refLabel.textContent = t(set.ref.labelKey, set.ref.fallback);

    steps.querySelectorAll("[data-step]").forEach((step, i) => step.classList.toggle("is-active", i === index));
    tables.querySelectorAll("[data-sv-table]").forEach((table) => {
      table.hidden = table.dataset.svTable !== kind;
      table.querySelectorAll("[data-row]").forEach((row) => {
        row.classList.toggle("is-current", table.dataset.svTable === kind && Number(row.dataset.row) === index);
      });
    });
  };

  const setKind = (nextKind, nextIndex = 1) => {
    kind = nextKind;
    index = nextIndex;
    const set = SCALE_SETS[kind];
    viewer.dataset.kind = kind;
    tabs.forEach((tab) => tab.setAttribute("aria-pressed", String(tab.dataset.svKind === kind)));

    // Silueta gris (máscara: el color lo pone el CSS) y objeto de referencia
    silhouette.style.setProperty("--sv-src", `url("${set.silhouette.src}")`);
    silhouette.style.setProperty("--sv-aspect", set.silhouette.aspect);
    ref.querySelector("svg")?.remove();
    ref.insertAdjacentHTML("afterbegin", set.ref.type === "can" ? canSvg : coinSvg);

    renderTicks(set);
    renderSteps(set);
    render();
  };

  /* ================= EVENTOS ================= */
  tabs.forEach((tab) => tab.addEventListener("click", () => setKind(tab.dataset.svKind)));

  range.addEventListener("input", () => {
    index = Number(range.value);
    render();
  });

  steps.addEventListener("click", (event) => {
    const step = event.target.closest("[data-step]");
    if (!step) return;
    index = Number(step.dataset.step);
    render();
  });

  tables.addEventListener("click", (event) => {
    const row = event.target.closest("[data-row]");
    if (!row) return;
    index = Number(row.dataset.row);
    render();
    viewer.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  document.addEventListener("dg:languagechange", () => {
    renderTables();
    render();
  });

  renderTables();
  setKind(kind, index);
})();
