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
      "document.title.notFound": "Página no encontrada - Dimensión Girasol",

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

      "notFound.tag": "Error 404",
      "notFound.title": "Esta página se ha perdido por el taller",
      "notFound.text": "Puede que el enlace esté mal escrito o que la página ya no exista. Te llevamos de vuelta a lo bueno.",
      "notFound.home": "Volver al inicio",
      "notFound.projects": "Ver proyectos",

      "faq.tag": "Ayuda",
      "faq.title": "Preguntas Frecuentes",
      "faq.subtitle": "Aquí encontrarás respuestas a las dudas más comunes sobre la impresión 3D y cómo realizamos cada pieza.",
      "faq.q1.question": "¿Qué tipo de archivos 3D imprimis?",
      "faq.q1.answer": "Tenemos unos cuantos estudios en patreon, cada mes suben modelos nuevos y el que más nos gusta es el que solemos hacer.",
      "faq.q2.question": "¿Cuál es la diferencia entre impresión de resina y de filamento?",
      "faq.q2.answer": "La impresión de resina ofrece un nivel de detalle altísimo, ideal para miniaturas y figuras complejas. La impresión de filamento es más robusta y económica, perfecta para prototipos, piezas funcionales y objetos más grandes con menos detalle.",
      "faq.q3.question": "¿Cómo es el proceso de impresión y pintura?",
      "faq.q3.answer": "Una vez elegido el diseño, lo laminamos y preparamos para imprimir. Una vez impreso, lo limpiamos con alcohol isopropílico y curamos con luz UV. Lijamos todo y corregimos algún posible desperfecto de impresion y lo dejamos imprimado y listo para pintar.",
      "faq.q4.question": "¿Soléis hacer siempre el mismo tipo de figura?",
      "faq.q4.answer": "Variamos casi siempre, desde miniaturas, escultura, dioramas o 75 mm",
      "faq.q5.question": "¿Cuántas máquinas tenéis?",
      "faq.q5.answer": "Tenemos 4 impresoras de filamento (dos prusas, una bambulab mini y una ender 3). De impresoras de resina tenemos 3 + dos máquinas de lavado y curado. Y por último, una grabadora y cortadora láser de 10w",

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
      "document.title.notFound": "Page not found - Dimension Girasol",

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

      "notFound.tag": "Error 404",
      "notFound.title": "This page got lost in the workshop",
      "notFound.text": "The link may be mistyped or the page may no longer exist. Let us take you back to the good stuff.",
      "notFound.home": "Back to home",
      "notFound.projects": "See projects",

      "faq.tag": "Help",
      "faq.title": "FAQs",
      "faq.subtitle": "Here you will find answers to the most common questions about 3D printing and how we make each piece.",
      "faq.q1.question": "What kind of 3D files do you print?",
      "faq.q1.answer": "We follow several studios on Patreon. Every month they release new models, and we usually make the ones we like the most.",
      "faq.q2.question": "What is the difference between resin and filament printing?",
      "faq.q2.answer": "Resin printing offers a very high level of detail, ideal for miniatures and complex figures. Filament printing is more robust and cost-effective, perfect for prototypes, functional parts and larger objects with less detail.",
      "faq.q3.question": "What is the printing and painting process like?",
      "faq.q3.answer": "Once the design has been chosen, we slice it and prepare it for printing. After it is printed, we clean it with isopropyl alcohol and cure it with UV light. We sand everything, fix any possible printing flaws, and leave it primed and ready to paint.",
      "faq.q4.question": "Do you always make the same type of figure?",
      "faq.q4.answer": "We almost always switch it up, from miniatures and sculptures to dioramas or 75 mm figures.",
      "faq.q5.question": "How many machines do you have?",
      "faq.q5.answer": "We have 4 filament printers (two Prusas, a Bambu Lab mini and an Ender 3). For resin, we have 3 printers plus two washing and curing stations. And finally, a 10 W laser engraver and cutter.",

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
