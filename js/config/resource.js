(function () {
  const storageKey = "dg-language";
  const defaultLanguage = "es";

  const resources = {
    es: {
      "nav.home": "Inicio",
      "nav.projects": "Proyectos",
      "nav.projects3d": "Impresión 3D",
      "nav.laser": "Láser",
      "nav.merch": "Merchandising",
      "nav.about": "Conócenos",
      "nav.contact": "Contacto",
      "nav.openMenu": "Abrir menú de navegación",
      "nav.closeMenu": "Cerrar menú de navegación",
      "theme.light": "Activar modo claro",
      "theme.dark": "Activar modo oscuro",
      "language.toggle": "Cambiar idioma",
      "language.current": "ES",
      "document.title.home": "Dimensión Girasol",
      "document.title.contact": "Contacto - Dimensión Girasol",
      "document.title.faq": "Preguntas Frecuentes - Dimensión Girasol",

      "hero.title": "Arte digital convertido en realidad",
      "hero.tag": "Impresión 3D - Figuras - Miniaturas - Grabado Láser",
      "hero.text": "Especialistas en impresión 3D en resina y filamento, pintura de miniaturas y grabado láser.",
      "hero.cta": "Ver proyectos",
      "hero.cardDetails": "Mostrar detalles",

      "how.tag": "¿Tienes una idea?",
      "how.title": "La hacemos realidad",
      "how.text": "Trabajamos siguiendo los siguientes pasos:",
      "how.step1.title": "Tu idea",
      "how.step1.text": "Ponte en contacto con nosotros y cuéntanos tu idea junto las referencias, tamaño y acabado deseado.",
      "how.step2.title": "Propuesta y presupuesto",
      "how.step2.text": "Materiales, tiempos y precio claros antes de empezar.",
      "how.step3.title": "Preparación y producción",
      "how.step3.text": "Laminamos los archivos y los pasamos a la impresion 3D o láser con control de calidad en cada fase.",
      "how.step4.title": "Postprocesado y pintura",
      "how.step4.text": "Tratamiento de la pieza y posible pintura a mano + barnizado.",
      "how.step5.title": "Envio",
      "how.step5.text": "Fotos finales y coordinacion de entrega o envío en un cuidadoso embalaje.",

      "about.tag": "Conócenos",
      "about.title": "Somos Dimensión Girasol",
      "about.text": "Nacimos de la curiosidad y la pasión por el arte digital y la creación física. Lo que empezó como un pasatiempo se ha convertido en nuestro proyecto de vida, donde cada figura que imprimimos, pintamos y preparamos lleva un pedacito de nosotros.",
      "about.socialLabel": "Nos puedes encontrar en nuestras redes sociales",
      "about.whatsapp": "Escríbenos",
      "about.contactTitle": "Hablemos de tu idea",
      "about.timeline.2020.title": "Nuestros inicios",
      "about.timeline.2020.text": "Compramos nuestra primera impresora 3D de filamento. Empezamos a experimentar, aprender y crear nuestras primeras piezas.",
      "about.timeline.2021.title": "Salto a la resina",
      "about.timeline.2021.text": "Cuanto más nos adentramos en la impresión 3d, más curiosidad nos generaba. Compramos la primera impresora de resina para probar y aprender. Fue una Anycubic Mono SQ que aún sigue funcionando como el primer día. Con ella pudimos ver las limitaciones que suponía tener una impresora así junto con sus materiales y cuidados.",
      "about.timeline.2022.title": "Ampliación",
      "about.timeline.2022.text": "Esther empieza a montar sus propias impresoras 3D de filamento y a ampliar conocimientos con la base que le aportó la Ender 3. Además Jorge empieza a ampliar el taller de resina con su primera Anycubic M7 pro.",
      "about.timeline.2023.title": "Nuevas fronteras",
      "about.timeline.2023.text": "Incorporamos el grabado láser a nuestro taller por curiosidad y saber más sobre las limitaciones de materiales y láseres así como dejar volar la creatividad.",
      "about.timeline.2024.title": "Dimensión Girasol",
      "about.timeline.2024.text": "Después de muchos años pensando en mostrar nuestras creaciones, lanzamos la marca con algo más de profesionalidad, redes sociales y creación desde cero de esta web con todo el cariño aportado.",
      "about.timeline.show": "Mostrar cronograma",
      "about.timeline.hide": "Ocultar cronograma",

      "contact.tag": "Contáctanos",
      "contact.title": "Cuéntanos tu idea",
      "contact.text": "Rellena el formulario con una breve descripcion de lo que necesitas y un email de contacto. Te responderemos lo antes posible.",
      "contact.name": "Nombre",
      "contact.namePlaceholder": "Tu nombre",
      "contact.email": "Email de contacto",
      "contact.emailPlaceholder": "tu@email.com",
      "contact.requestType": "Tipo de peticion",
      "contact.requestPlaceholder": "Selecciona una opción",
      "contact.request3d": "Impresion 3D",
      "contact.requestPaint": "Pintura de figura",
      "contact.requestLaser": "Grabado láser",
      "contact.requestOther": "Otro",
      "contact.message": "Petición",
      "contact.messagePlaceholder": "Cuánto mas detalle nos des, mejor podremos orientarte.",
      "contact.submit": "Enviar petición",
      "contact.note": "El formulario abrirá tu correo para enviar la petición.",
      "contact.constructionTag": "En construcción",
      "contact.constructionTitle": "Estamos preparando esta sección",
      "contact.constructionText": "Muy pronto podrás contactar con nosotros desde aquí. Mientras tanto, puedes escribirnos por Instagram o email.",
      "contact.constructionImageAlt": "Sección de contacto en construcción",

      "faq.tag": "Ayuda",
      "scales.viewer.type": "Tipo de pieza",
      "scales.viewer.slider": "Elige una escala",
      "scales.details": "Ver tabla completa",
      "faq.title": "Preguntas Frecuentes",
      "faq.scales.tag": "Guía de escalas",
      "scales.ref.can": "Lata de refresco · 12 cm",
      "scales.ref.coin": "Moneda de 1 € · 23 mm",
      "faq.scales.title": "¿Qué tamaño tiene cada escala?",
      "faq.scales.text": "Las figuras se miden en proporción a su tamaño real y las miniaturas en milímetros. Mueve el selector para comparar.",
      "scales.figures.caption": "Figuras",
      "scales.figures.col1": "Escala",
      "scales.figures.col2": "Altura aprox.",
      "scales.figures.col3": "Uso habitual",
      "scales.minis.caption": "Miniaturas",
      "scales.minis.col1": "Medida en mm",
      "scales.minis.col2": "Equivalencia ratio",
      "scales.minis.col3": "Uso habitual",
      "scales.figures.row1": "Piezas de gran formato / estatuas de colección",
      "scales.figures.row2": "Figuras articuladas de gama alta y anime grandes",
      "scales.figures.row3": "Estándar muy popular en figuras de anime",
      "scales.figures.row4": "Estándar clásico en figuras de anime y resina",
      "scales.figures.row5": "Figuras de acción y líneas económicas (ej. Pop Up Parade)",
      "scales.figures.row6": "Figuras de acción estándar y casas de muñecas/dioramas",
      "scales.minis.row1": "Colección y pintura de exhibición",
      "scales.minis.row2": "Figuras históricas, colección y dioramas",
      "scales.minis.row3": "Modelismo militar y wargames",
      "scales.minis.row4": "Wargames de fantasía y ciencia ficción",
      "scales.minis.row5": "Wargames y juegos de rol clásicos",
      "scales.minis.row6": "Wargames históricos y vehículos 1:72",
      "scales.minis.row7": "Batallas masivas / ejércitos grandes",
      "faq.subtitle": "Aquí encontrarás respuestas a las dudas más comunes sobre nuestros servicios y productos. Si no encuentras lo que buscas, no dudes en <a href=\"/contact.html\">contactarnos</a>.",
      "faq.q1.question": "¿Qué tipo de archivos 3D imprimis?",
      "faq.q1.answer": "Tenemos unos cuantos estudios en patreon, cada mes suben modelos nuevos que el que más nos guste solemos hacerlo.",
      "faq.q2.question": "¿Cuál es la diferencia entre impresión de resina y de filamento (FDM)?",
      "faq.q2.answer": "La impresión de resina (SLA/DLP) ofrece un nivel de detalle altísimo, ideal para miniaturas y figuras complejas. La impresión de filamento (FDM) es más robusta y económica, perfecta para prototipos, piezas funcionales y objetos más grandes con menos detalle.",
      "faq.q3.question": "¿Cómo es el proceso de impresión y pintura?",
      "faq.q3.answer": "Una vez elegido el diseño, lo preparamos para imprimir, luego una vez impreso, lo limpiamos con alcohol y curamos. Lijamos todo y corregimos algún posible defecto de impresion y lo dejamos imprimado y listo para pintar.",
      "faq.q4.question": "¿Soléis hacer siempre el mismo tipo de figura?",
      "faq.q4.answer": "Variamos casi siempre, desde miniaturas, escultura, dioramas o 75 mm",

      "projects.tag": "Nuestros proyectos",
      "projects.title": "Echa un vistazo a nuestra colección",
      "projects.text": "Filtra por artista para descubrir distintas figuras hechas en impresion 3D y pintadas a mano.",
      "projects.modeLabel": "Tipo de proyecto",
      "projects.mode3d": "Impresión 3D",
      "projects.modeLaser": "Láser",
      "projects.filterLabel": "Filtrar proyectos",
      "projects.filterJorge": "Filtrar proyectos de Jorge",
      "projects.filterAll": "Mostrar todos los proyectos",
      "projects.filterEsther": "Filtrar proyectos de Esther",
      "projects.bubbleJorge": "¡Soy Jorge! Mira mis proyectos",
      "projects.bubbleAll": "Ver todos",
      "projects.bubbleEsther": "¡Soy Esther! Mira mis proyectos",
      "projects.loading": "Cargando proyectos...",
      "projects.loadingByAuthor": "Cargando proyectos de {author}...",
      "projects.all": "todos",
      "projects.defaultTag": "proyecto",
      "projects.empty": "Todavía no hay proyectos publicados.",
      "projects.error": "No se pudieron cargar los proyectos. Intántalo de nuevo más tarde.",
      "projects.openGallery": "Abrir galeria de {title}",
      "projects.modalTitle": "Proyecto",
      "projects.modalClose": "Cerrar modal",
      "projects.modalPrev": "Anterior imagen",
      "projects.modalNext": "Siguiente imagen",
      "projects.modalLoadingImage": "Cargando imagen",
      "projects.modalViewImage": "Ver imagen {index}",
      "projects.pagePrev": "Anterior",
      "projects.pageInfo": "{currentPage} de {totalPages}",
      "projects.pageNext": "Siguiente",
      "projects.statusInProgress": "En progreso",
      "projects.dateRange": "De {start} a {end}",
      "projects.dateSingle": "Fecha: {date}",
      "projects.sortByLabel": "Ordenar por:",
      "projects.sort.nameAsc": "Nombre (A-Z)",
      "projects.sort.dateDesc": "Más recientes",
      "projects.sort.inProgress": "En progreso",
      "projects.sort.finished": "Finalizados",
      "projects.yearLabel": "Año:",
      "projects.results.dateDesc": "{count} proyectos",
      "projects.results.dateDescOne": "1 proyecto",
      "projects.results.nameAsc": "{count} proyectos",
      "projects.results.nameAscOne": "1 proyecto",
      "projects.results.inProgress": "{count} en progreso",
      "projects.results.inProgressOne": "1 en progreso",
      "projects.results.finished": "{count} finalizados",
      "projects.results.finishedOne": "1 finalizado",
      "projects.emptyFiltered": "No hay proyectos que coincidan con estos filtros.",
      "projects.yearAll": "Todos",

      "laser.tag": "Grabado láser",
      "laser.title": "Nuestras cosillas grabadas a láser",
      "laser.text": "Pequeños detalles y piezas que grabamos y cortamos a láser: cajitas, llaveros y regalos personalizados con un toque único.",
      "laser.item1": "Marcasitios",
      "laser.item2": "Llaveros",
      "laser.item3": "Pin",
      "laser.item4": "Grabado plato en madera",

      "merch.tag": "Nuestro Merchandising",
      "merch.title": "Detallitos que regalamos",
      "merch.text": "Llaveros de girasol con NFC, pines de madera con nuestro logo grabado y cortado a láser, y pegatinas. Los repartimos en ferias, colaboraciones y como regalo para quien nos conoce.",
      "merch.cta": "Síguenos para conseguir el tuyo",
      "merch.item1": "Llaveros",
      "merch.item2": "Pines",
      "merch.item3": "Pegatinas",

      "footer.aboutTitle": "Sobre nosotros",
      "footer.aboutLink": "Quiénes somos",
      "footer.helpTitle": "Ayuda",
      "footer.faq": "Preguntas y respuestas",
      "footer.shopping": "Compras",
      "footer.shipping": "Envíos",
      "footer.contactTitle": "Contacto",
      "footer.copy": "(c) 2026 Dimension Girasol. Todos los derechos reservados."
    },
    en: {
      "nav.home": "Home",
      "nav.projects": "Projects",
      "nav.projects3d": "3D Printing",
      "nav.laser": "Laser",
      "nav.merch": "Merchandising",
      "nav.about": "About us",
      "nav.contact": "Contact",
      "nav.openMenu": "Open navigation menu",
      "nav.closeMenu": "Close navigation menu",
      "theme.light": "Switch to light mode",
      "theme.dark": "Switch to dark mode",
      "language.toggle": "Change language",
      "language.current": "EN",
      "document.title.home": "Dimension Girasol",
      "document.title.contact": "Contact - Dimension Girasol",
      "document.title.faq": "Frequently Asked Questions - Dimension Girasol",

      "hero.title": "Digital art brought to life",
      "hero.tag": "3D Printing - Figures - Miniatures - Laser Engraving",
      "hero.text": "Specialists in resin and filament 3D printing, miniature painting and laser engraving.",
      "hero.cta": "View projects",
      "hero.cardDetails": "Show details",

      "how.tag": "Got an idea?",
      "how.title": "We make it real",
      "how.text": "We work through these steps:",
      "how.step1.title": "Your idea",
      "how.step1.text": "Contact us and tell us your idea, references, size and desired finish.",
      "how.step2.title": "Proposal and quote",
      "how.step2.text": "Clear materials, timelines and pricing before we begin.",
      "how.step3.title": "Preparation and production",
      "how.step3.text": "We slice the files and move them to 3D printing or laser work with quality checks at every stage.",
      "how.step4.title": "Post-processing and painting",
      "how.step4.text": "Piece treatment and optional hand painting plus varnishing.",
      "how.step5.title": "Shipping",
      "how.step5.text": "Final photos and delivery or shipping coordination with careful packaging.",

      "about.tag": "About us",
      "about.title": "We are Dimension Girasol",
      "about.text": "We were born from curiosity and a passion for digital art and physical creation. What started as a hobby has become our life project, where every figure we print, paint, and prepare carries a piece of us.",
      "about.socialLabel": "Dimension Girasol social links",
      "about.whatsapp": "Text us",
      "about.contactTitle": "Let's talk about your idea",
      "about.timeline.2020.title": "Our beginnings",
      "about.timeline.2020.text": "We bought our first filament 3D printer. We started experimenting, learning, and creating our first pieces.",
      "about.timeline.2021.title": "Leap to resin",
      "about.timeline.2021.text": "The more we delved into 3D printing, the more curious we became. We bought our first resin printer to experiment and learn. It was an Anycubic Mono SQ, which still works just as well as it did on the first day. With it, we were able to see the limitations of having a printer like that, along with the materials and maintenance it required.",
      "about.timeline.2022.title": "Expansion",
      "about.timeline.2022.text": "Esther begins building her own filament 3D printers and expanding her knowledge based on what she learned from the Ender 3. Meanwhile, Jorge begins expanding his resin workshop with his first Anycubic M7 Pro.",
      "about.timeline.2023.title": "New frontiers",
      "about.timeline.2023.text": "We incorporated laser engraving into our workshop out of curiosity—to learn more about the limitations of materials and lasers, as well as to let our creativity run wild.",
      "about.timeline.2024.title": "Dimension Girasol",
      "about.timeline.2024.text": "After many years of thinking about showcasing our creations, we launched the brand with a more professional approach, a social media presence, and this website—which we built from scratch with a lot of love.",
      "about.timeline.show": "Show timeline",
      "about.timeline.hide": "Hide timeline",

      "contact.tag": "Contact us",
      "contact.title": "Tell us your idea",
      "contact.text": "Fill out the form with a short description of what you need and a contact email. We will reply as soon as possible.",
      "contact.name": "Name",
      "contact.namePlaceholder": "Your name",
      "contact.email": "Contact email",
      "contact.emailPlaceholder": "you@email.com",
      "contact.requestType": "Request type",
      "contact.requestPlaceholder": "Select an option",
      "contact.request3d": "3D printing",
      "contact.requestPaint": "Figure painting",
      "contact.requestLaser": "Laser engraving",
      "contact.requestOther": "Other",
      "contact.message": "Request",
      "contact.messagePlaceholder": "The more detail you give us, the better we can guide you.",
      "contact.submit": "Send request",
      "contact.note": "The form will open your email client to send the request.",
      "contact.constructionTag": "Under construction",
      "contact.constructionTitle": "We are preparing this section",
      "contact.constructionText": "Soon you will be able to contact us from here. In the meantime, you can write to us on Instagram or by email.",
      "contact.constructionImageAlt": "Contact section under construction",

      "faq.tag": "Help",
      "scales.viewer.type": "Type of piece",
      "scales.viewer.slider": "Choose a scale",
      "scales.details": "See full table",
      "faq.title": "Frequently Asked Questions",
      "faq.scales.tag": "Scale guide",
      "scales.ref.can": "Soda can · 12 cm",
      "scales.ref.coin": "1 € coin · 23 mm",
      "faq.scales.title": "How big is each scale?",
      "faq.scales.text": "Figures are measured in proportion to their real size and miniatures in millimetres. Move the slider to compare.",
      "scales.figures.caption": "Figures",
      "scales.figures.col1": "Scale",
      "scales.figures.col2": "Approx. height",
      "scales.figures.col3": "Typical use",
      "scales.minis.caption": "Miniatures",
      "scales.minis.col1": "Size in mm",
      "scales.minis.col2": "Ratio equivalent",
      "scales.minis.col3": "Typical use",
      "scales.figures.row1": "Large-format pieces / collector statues",
      "scales.figures.row2": "High-end articulated figures and large anime figures",
      "scales.figures.row3": "A very popular standard for anime figures",
      "scales.figures.row4": "Classic standard for anime and resin figures",
      "scales.figures.row5": "Action figures and budget lines (e.g. Pop Up Parade)",
      "scales.figures.row6": "Standard action figures and dollhouses/dioramas",
      "scales.minis.row1": "Collecting and display painting",
      "scales.minis.row2": "Historical figures, collecting and dioramas",
      "scales.minis.row3": "Military modelling and wargames",
      "scales.minis.row4": "Fantasy and sci-fi wargames",
      "scales.minis.row5": "Wargames and classic role-playing games",
      "scales.minis.row6": "Historical wargames and 1:72 vehicles",
      "scales.minis.row7": "Mass battles / large armies",
      "faq.subtitle": "Here you will find answers to the most common questions about our services and products. If you can't find what you're looking for, don't hesitate to <a href=\"/contact.html\">contact us</a>.",
      "faq.q1.question": "What kind of 3D files do you print?",
      "faq.q1.answer": "We follow several studios on Patreon; every month they release new models, and we usually make the ones we like the most.",
      "faq.q2.question": "What is the difference between resin and filament (FDM) printing?",
      "faq.q2.answer": "Resin printing (SLA/DLP) offers a very high level of detail, ideal for miniatures and complex figures. Filament printing (FDM) is more robust and cost-effective, perfect for prototypes, functional parts, and larger objects with less detail.",
      "faq.q3.question": "What is the printing and painting process like?",
      "faq.q3.answer": "Once the design has been chosen, we prepare it for printing. After it is printed, we clean it with alcohol and cure it. We sand everything, fix any possible printing defects, and leave it primed and ready to paint.",
      "faq.q4.question": "Do you usually make the same type of figure?",
      "faq.q4.answer": "We always vary what we make, from miniatures and sculptures to dioramas or 75 mm figures.",

      "projects.tag": "Our projects",
      "projects.title": "Take a look at our collection",
      "projects.text": "Filter by artist to discover different 3D-printed and hand-painted figures.",
      "projects.modeLabel": "Project type",
      "projects.mode3d": "3D Printing",
      "projects.modeLaser": "Laser",
      "projects.filterLabel": "Filter projects",
      "projects.filterJorge": "Filter Jorge projects",
      "projects.filterAll": "Show all projects",
      "projects.filterEsther": "Filter Esther projects",
      "projects.bubbleJorge": "I'm Jorge! See my projects",
      "projects.bubbleAll": "View all",
      "projects.bubbleEsther": "I'm Esther! See my projects",
      "projects.loading": "Loading projects...",
      "projects.loadingByAuthor": "Loading {author} projects...",
      "projects.all": "all",
      "projects.defaultTag": "project",
      "projects.empty": "There are no published projects yet.",
      "projects.error": "Projects could not be loaded. Please try again later.",
      "projects.openGallery": "Open {title} gallery",
      "projects.modalTitle": "Project",
      "projects.modalClose": "Close modal",
      "projects.modalPrev": "Previous image",
      "projects.modalNext": "Next image",
      "projects.modalLoadingImage": "Loading image",
      "projects.modalViewImage": "View image {index}",
      "projects.pagePrev": "Previous",
      "projects.pageInfo": "{currentPage} of {totalPages}",
      "projects.pageNext": "Next",
      "projects.statusInProgress": "In progress",
      "projects.dateRange": "From {start} to {end}",
      "projects.dateSingle": "Date: {date}",
      "projects.sortByLabel": "Sort by:",
      "projects.sort.nameAsc": "Name (A-Z)",
      "projects.sort.dateDesc": "Most recent",
      "projects.sort.inProgress": "In progress",
      "projects.sort.finished": "Finished",
      "projects.yearLabel": "Year:",
      "projects.results.dateDesc": "{count} projects",
      "projects.results.dateDescOne": "1 project",
      "projects.results.nameAsc": "{count} projects",
      "projects.results.nameAscOne": "1 project",
      "projects.results.inProgress": "{count} in progress",
      "projects.results.inProgressOne": "1 in progress",
      "projects.results.finished": "{count} finished",
      "projects.results.finishedOne": "1 finished",
      "projects.emptyFiltered": "No projects match these filters.",
      "projects.yearAll": "All",

      "laser.tag": "Laser engraving",
      "laser.title": "Our laser-engraved little things",
      "laser.text": "Small details and pieces we engrave and cut with the laser: coasters, keychains, plaques and personalized gifts with a unique touch.",
      "laser.item1": "Personalized coasters",
      "laser.item2": "Engraved keychain",
      "laser.item3": "Decorative plaque",
      "laser.item4": "Wooden box",
      "laser.item5": "Acrylic detail",
      "laser.item6": "Personalized gift",

      "merch.tag": "Our Merchandising",
      "merch.title": "Little things we give away",
      "merch.text": "NFC sunflower keychains, a wooden pin with our logo laser-engraved and cut, and stickers. Not for sale — we hand them out at fairs, collaborations and as gifts for the people who get to know us.",
      "merch.cta": "Follow us to get yours",
      "merch.item1": "NFC sunflower keychain",
      "merch.item2": "Engraved wooden pin",
      "merch.item3": "Stickers",

      "footer.aboutTitle": "About us",
      "footer.aboutLink": "Who we are",
      "footer.helpTitle": "Help",
      "footer.faq": "Questions and answers",
      "footer.shopping": "Purchases",
      "footer.shipping": "Shipping",
      "footer.contactTitle": "Contact",
      "footer.copy": "(c) 2026 Dimension Girasol. All rights reserved."
    }
  };

  const interpolate = (text, params = {}) =>
    String(text || "").replace(/\{(\w+)\}/g, (_, key) => params[key] ?? "");

  const getSavedLanguage = () => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === "es" || saved === "en") return saved;
    } catch {
      // ignore
    }

    return defaultLanguage;
  };

  let currentLanguage = getSavedLanguage();

  const t = (key, params) => interpolate(resources[currentLanguage]?.[key] || resources[defaultLanguage]?.[key] || key, params);

  const apply = (root = document) => {
    document.documentElement.lang = currentLanguage;
    const page = document.body?.dataset.page || "home";
    document.title = t(`document.title.${page}`);

    root.querySelectorAll("[data-i18n]").forEach((element) => {
      element.textContent = t(element.dataset.i18n);
    });

    root.querySelectorAll("[data-i18n-html]").forEach((element) => {
      element.innerHTML = t(element.dataset.i18nHtml);
    });

    root.querySelectorAll("[data-i18n-attr]").forEach((element) => {
      element.dataset.i18nAttr.split(",").forEach((entry) => {
        const [attr, key] = entry.split(":").map((value) => value.trim());
        if (attr && key) element.setAttribute(attr, t(key));
      });
    });
  };

  const setLanguage = (language) => {
    if (!resources[language]) return;
    currentLanguage = language;
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      // ignore
    }
    apply(document);
    // Solo se dispara cuando el idioma cambia de verdad (no en cada apply()
    // parcial tras cargar un componente), que si no cerraba menús y
    // reseteaba estados en cuanto cualquier trozo de la página se traducía.
    document.dispatchEvent(new CustomEvent("dg:languagechange", { detail: { language: currentLanguage } }));
  };

  const toggleLanguage = () => setLanguage(currentLanguage === "es" ? "en" : "es");

  window.DGI18n = {
    apply,
    getLanguage: () => currentLanguage,
    setLanguage,
    t,
    toggleLanguage
  };

  apply(document);
})();
