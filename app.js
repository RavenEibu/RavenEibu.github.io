(() => {
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} }
  };

  const I18N = {
    en: {
      docTitle: "Agustín Arce Martínez — Monitoring, Linux & Systems",
      docDesc: "Agustín Arce Martínez (@RavenEibu). IBM Netcool event management, Linux infrastructure automation, and local-first open-source tools.",
      skipMain: "Skip to main content",
      navLabel: "Primary navigation",
      navProfile: "01.profile",
      navBench: "02.work",
      navIndex: "03.repos",
      navSkills: "04.stack",
      navSupport: "05.support",
      navCv: "CV",
      location: "SAN LUIS, AR · @RAVENEIBU",
      heroSignature: "Event management, Linux infrastructure, and userspace tools.",
      heroLead: "I work in production monitoring with IBM Netcool, manage Linux systems with Ansible and ZFS, and build local-first open-source software with no telemetry.",
      ctaBench: "Selected work",
      ctaCv: "View CV",
      profileKicker: "01 / PROFILE",
      profileTitle: "Practice & experience",
      profileDesc: "Production monitoring, Linux operations, userspace software, and multi-agent workflows.",
      d1Code: "D-01 · EVENTS",
      d1Title: "Enterprise event management",
      d1Summary: "24×7 L2/L3 operations and engineering on IBM Netcool/OMNIbus and Netcool/Impact.",
      d1B1: "Event correlation, probe rules, ObjectServer SQL triggers, and Impact policies",
      d1B2: "Mass-outage and seasonal-noise mitigation, automated ticketing workflows",
      d1B3: "Root-cause analysis, versioned GitLab runbooks, read-only diagnostics",
      d2Code: "D-02 · INFRA",
      d2Title: "Linux infrastructure & automation",
      d2Summary: "Multi-host Linux administration and Infrastructure-as-Code with explicit rollback paths.",
      d2B1: "Ansible, Semaphore, systemd, ZeroTier, and OCI cloud VPS",
      d2B2: "ZFS snapshots, automated backups, and disaster-recovery procedures",
      d2B3: "Least-privilege services, narrow udev rules, verified backups before changes",
      d3Code: "D-03 · SYSTEMS",
      d3Title: "Systems & application software",
      d3Summary: "Userspace tools connecting hardware to Linux, plus native desktop, Android, and browser interfaces.",
      d3Link: "ls /repos ↓",
      d3B1: "uinput, libinput, udev, PipeWire, WirePlumber, BlueZ sd-bus, Mutter DBus, hwmon",
      d3B2: "Android (Kotlin, Material 3), GNOME (GTK4/libadwaita), Web MIDI/SysEx",
      d3B3: "Deterministic procedural graphics and pure-black OLED themes",
      d4Code: "D-04 · AI",
      d4Title: "Multi-agent engineering",
      d4Summary: "Provider-neutral agent workflows backed by verification gates and versioned context.",
      d4B1: "Shared context schemas across Claude, Codex, and Gemini",
      d4B2: "Operational governance and authority boundaries",
      d4B3: "Reproducible review and verification checks",
      benchKicker: "02 / SELECTED WORK",
      benchTitle: "Flagship Projects",
      benchDesc: "Three hardware-to-software tools built on native protocols and local execution.",
      tabpadDescParts: [
        "Turns an Android tablet into a native Linux multitouch trackpad recognized by ",
        { tag: "code", text: "libinput" },
        " and GNOME. Streams 10-finger MT-B snapshots over Wi-Fi UDP (",
        { tag: "code", text: ":6970" },
        ", LAN auto-discovery), USB ADB reverse (",
        { tag: "code", text: ":6969" },
        "), or BlueZ RFCOMM (channel 22), with a separate media-keys device for edge volume/mute, palm rejection, 1px OLED pixel-shift, and OpenRGB perimeter sync (",
        { tag: "code", text: ":6742" },
        ")."
      ],
      chocoDescParts: [
        "Unofficial browser-local Web MIDI editor for the ",
        { tag: "strong", text: "M-VAVE Chocolate" },
        " MIDI footswitch (tested firmware 031, USB ",
        { tag: "code", text: "4353:4b4d" },
        ", 12 modes, 1,858 bytes; Plus identified via SysEx). Includes preset pickers for Line 6 Helix, Quad Cortex, and HeadRush, TOML import/export, 20 pre-write backups, double-read comparison, diff-only writes, and 2-second post-write readback verification."
      ],
      inzoneDescParts: [
        "Unofficial PipeWire and WirePlumber integration for the Sony INZONE Buds PC-mode USB dongle (",
        { tag: "code", text: "054c:0ec2" },
        "). Exposes simultaneous Game (",
        { tag: "code", text: "pro-output-1" },
        "), Chat (",
        { tag: "code", text: "pro-output-0" },
        "), and Mic (",
        { tag: "code", text: "pro-input-0" },
        ") endpoints with friendly GNOME labels, ",
        { tag: "code", text: "inzonectl" },
        " CLI, reversible Chat Boost, native GTK4 mixer, tray icon, and autoswitch user service."
      ],
      specTransport: "LINK",
      specFrame: "WIRE",
      specInput: "LINUX",
      specSafety: "SAFETY",
      specPresets: "PRESETS",
      viewGithub: "GitHub ↗",
      launchChoco: "Open Web App ↗",
      sourceCode: "Source ↗",
      copyClone: "Copy clone",
      copied: "Copied",
      indexKicker: "03 / REPOSITORIES",
      indexTitle: "All Public Projects",
      filterLegend: "Filter projects by category",
      categories: {
        all: "All",
        sys: "SYS · Linux & Hardware",
        sig: "SIG · Audio & MIDI",
        pix: "PIX · Visuals & Themes"
      },
      showingCount: (n) => `Showing ${n} of 8 public repositories`,
      skillsKicker: "04 / STACK & EDUCATION",
      skillsTitle: "Technical Stack",
      skillsDesc: "Tools and interfaces used in production operations and public repositories.",
      thGroup: "Area",
      thStack: "Stack",
      thWhere: "Context",
      skEventsArea: "Event management",
      skEventsWhere: "Enterprise monitoring",
      skLangArea: "Languages",
      skLangWhere: "Public repos; SQL: monitoring; Java: coursework",
      skInfraArea: "Infrastructure",
      skInfraWhere: "Infrastructure operations",
      skLinuxArea: "Linux interfaces",
      skUiArea: "UI & graphics",
      skAiArea: "AI workflows",
      skAiWhere: "Multi-agent orchestration",
      eduKicker: "EDUCATION",
      edu1Title: "University Technician in Programming (TUP)",
      edu1Status: "IN PROGRESS · 2025–2026",
      edu2Status: "TRAINING",
      edu3Title: "Strategic Leadership",
      edu3Inst: "Management & leadership coursework",
      edu3Status: "COURSEWORK",
      supportKicker: "05 / OPEN SOURCE & SUPPORT",
      supportTitle: "Local-first software, no telemetry.",
      supportDesc: "All public repositories are free to inspect and run locally without tracking or analytics. If a tool was useful in your workflow, starring the repository or supporting maintenance helps fund new releases.",
      kofiTitle: "Ko-fi (International)",
      kofiSub: "USD via PayPal or card",
      cafeTitle: "Cafecito (Argentina)",
      cafeSub: "ARS via Mercado Pago",
      ghSupportTitle: "GitHub (@RavenEibu)",
      ghSupportSub: "Source code, releases, and issues",
      footerNote: "GitHub Pages · Self-hosted fonts · Zero analytics",
      projects: {
        "tabpad": "Android tablet as a native Linux 10-finger multitouch trackpad over Wi-Fi UDP (:6970), USB ADB (:6969), or Bluetooth RFCOMM, with OLED shift and OpenRGB sync. MIT.",
        "gnome-scale-duel": "GTK4/libadwaita blind elimination bracket for comparing GNOME Wayland display scales via live Mutter DisplayConfig transitions (single-monitor), EDID PPI detection, or GSettings text-scaling. MIT.",
        "asus-microphone-mute-light-driver": "Installer adding a scoped audio-group udev rule and an unprivileged systemd user watcher (PipeWire/PulseAudio or ALSA) with 0.2s burst coalescing and watchdog. GPL-3.0.",
        "asus-fan-control-driver": "Bash installer configuring a dedicated fan group and udev rule for asus-nb-wmi hwmon pwm1_enable to toggle 0↔2 without root at runtime (model-dependent). GPL-3.0.",
        "choco-editor": "Browser-local Web MIDI editor for the M-VAVE Chocolate pedal: 12 modes, TOML presets, 20 backups, and verified SysEx writes. GPL-3.0-or-later.",
        "sony-inzone-buds-linux": "PipeWire/WirePlumber integration, inzonectl CLI, tray icon, and GTK4 Game/Chat mixer for the Sony INZONE Buds PC-mode USB dongle (054c:0ec2).",
        "eva-noctis": "28 Evangelion-inspired Noctis color themes for VS Code and 13 terminal/multiplexer exports (12 dark, 9 light, 2 high contrast, 5 pure-black OLED). MIT.",
        "pixels-wallpaper-generator": "Seeded random-walker pixel-art wallpaper generator outputting 7 aspect ratios at 4320p (48px cells, multi-color blending, rainbow gradients). PolyForm Noncommercial 1.0.0."
      }
    },
    es: {
      docTitle: "Agustín Arce Martínez — Monitoreo, Linux y Sistemas",
      docDesc: "Agustín Arce Martínez (@RavenEibu). Gestión de eventos con IBM Netcool, automatización Linux y herramientas open-source locales sin telemetría.",
      skipMain: "Ir al contenido principal",
      navLabel: "Navegación principal",
      navProfile: "01.perfil",
      navBench: "02.trabajo",
      navIndex: "03.repos",
      navSkills: "04.stack",
      navSupport: "05.apoyar",
      navCv: "CV",
      location: "SAN LUIS, AR · @RAVENEIBU",
      heroSignature: "Gestión de eventos, infraestructura Linux y herramientas de espacio de usuario.",
      heroLead: "Trabajo en monitoreo productivo con IBM Netcool, administro sistemas Linux con Ansible y ZFS, y desarrollo software open-source local sin telemetría.",
      ctaBench: "Proyectos destacados",
      ctaCv: "Ver CV",
      profileKicker: "01 / PERFIL",
      profileTitle: "Práctica y experiencia",
      profileDesc: "Monitoreo en producción, operación Linux, software de espacio de usuario y flujos multiagente.",
      d1Code: "D-01 · EVENTOS",
      d1Title: "Gestión de eventos empresariales",
      d1Summary: "Operación L2/L3 24×7 e ingeniería sobre IBM Netcool/OMNIbus y Netcool/Impact.",
      d1B1: "Correlación de eventos, reglas de probes, triggers SQL de ObjectServer y políticas de Impact",
      d1B2: "Mitigación de cortes masivos y ruido estacional, flujos de ticketing automatizado",
      d1B3: "Análisis de causa raíz, runbooks versionados en GitLab y diagnósticos de solo lectura",
      d2Code: "D-02 · INFRA",
      d2Title: "Infraestructura y automatización Linux",
      d2Summary: "Administración multi-host e Infraestructura como Código con rutas explícitas de rollback.",
      d2B1: "Ansible, Semaphore, systemd, ZeroTier y VPS en OCI",
      d2B2: "Snapshots ZFS, backups automatizados y recuperación ante desastres",
      d2B3: "Servicios de mínimo privilegio, reglas udev acotadas y backups verificados antes de cambiar",
      d3Code: "D-03 · SISTEMAS",
      d3Title: "Software de sistemas y aplicaciones",
      d3Summary: "Herramientas en espacio de usuario que conectan hardware con Linux, más interfaces nativas de escritorio, Android y navegador.",
      d3Link: "ls /repos ↓",
      d3B1: "uinput, libinput, udev, PipeWire, WirePlumber, BlueZ sd-bus, Mutter DBus, hwmon",
      d3B2: "Android (Kotlin, Material 3), GNOME (GTK4/libadwaita), Web MIDI/SysEx",
      d3B3: "Gráficos procedurales determinísticos y temas OLED en negro puro",
      d4Code: "D-04 · IA",
      d4Title: "Ingeniería multiagente",
      d4Summary: "Flujos con agentes independientes del proveedor, respaldados por compuertas de verificación y contexto versionado.",
      d4B1: "Esquemas de contexto compartido entre Claude, Codex y Gemini",
      d4B2: "Gobernanza operativa y límites de autoridad",
      d4B3: "Revisiones y verificaciones reproducibles",
      benchKicker: "02 / DESTACADOS",
      benchTitle: "Proyectos Principales",
      benchDesc: "Tres herramientas de puente entre hardware y software sobre protocolos nativos y ejecución local.",
      tabpadDescParts: [
        "Convierte una tablet Android en un trackpad multitouch nativo de Linux reconocido por ",
        { tag: "code", text: "libinput" },
        " y GNOME. Transmite tramas MT-B de 10 dedos por Wi-Fi UDP (",
        { tag: "code", text: ":6970" },
        ", autodescubrimiento LAN), USB ADB reverse (",
        { tag: "code", text: ":6969" },
        ") o BlueZ RFCOMM (canal 22), con dispositivo separado de teclas multimedia para volumen/mute en el borde, rechazo de palma, pixel-shift OLED de 1px y sync OpenRGB (",
        { tag: "code", text: ":6742" },
        ")."
      ],
      chocoDescParts: [
        "Editor Web MIDI no oficial y local en navegador para el pedal ",
        { tag: "strong", text: "M-VAVE Chocolate" },
        " (probado con firmware 031, USB ",
        { tag: "code", text: "4353:4b4d" },
        ", 12 modos, 1.858 bytes; Plus identificado por SysEx). Incluye selectores para Line 6 Helix, Quad Cortex y HeadRush, presets TOML, 20 backups previos, doble lectura, escritura solo de cambios y verificación a los 2 segundos."
      ],
      inzoneDescParts: [
        "Integración no oficial de PipeWire y WirePlumber para el dongle USB modo PC de Sony INZONE Buds (",
        { tag: "code", text: "054c:0ec2" },
        "). Expone salidas simultáneas Game (",
        { tag: "code", text: "pro-output-1" },
        "), Chat (",
        { tag: "code", text: "pro-output-0" },
        ") y Mic (",
        { tag: "code", text: "pro-input-0" },
        ") con nombres claros en GNOME, CLI ",
        { tag: "code", text: "inzonectl" },
        ", Chat Boost reversible, mezclador GTK4, ícono en bandeja y servicio de cambio automático."
      ],
      specTransport: "ENLACE",
      specFrame: "TRAMA",
      specInput: "LINUX",
      specSafety: "SEGURIDAD",
      specPresets: "PRESETS",
      viewGithub: "GitHub ↗",
      launchChoco: "Abrir App Web ↗",
      sourceCode: "Código ↗",
      copyClone: "Copiar clone",
      copied: "Copiado",
      indexKicker: "03 / REPOSITORIOS",
      indexTitle: "Todos los Proyectos Públicos",
      filterLegend: "Filtrar proyectos por categoría",
      categories: {
        all: "Todos",
        sys: "SYS · Linux y Hardware",
        sig: "SIG · Audio y MIDI",
        pix: "PIX · Visuales y Temas"
      },
      showingCount: (n) => `Mostrando ${n} de 8 repositorios públicos`,
      skillsKicker: "04 / STACK Y FORMACIÓN",
      skillsTitle: "Stack Técnico",
      skillsDesc: "Herramientas e interfaces usadas en operación productiva y repositorios públicos.",
      thGroup: "Área",
      thStack: "Stack",
      thWhere: "Contexto",
      skEventsArea: "Gestión de eventos",
      skEventsWhere: "Monitoreo empresarial",
      skLangArea: "Lenguajes",
      skLangWhere: "Repos públicos; SQL: monitoreo; Java: cursado",
      skInfraArea: "Infraestructura",
      skInfraWhere: "Operación de infraestructura",
      skLinuxArea: "Interfaces Linux",
      skUiArea: "UI y gráficos",
      skAiArea: "Flujos de IA",
      skAiWhere: "Orquestación multiagente",
      eduKicker: "FORMACIÓN",
      edu1Title: "Tecnicatura Universitaria en Programación (TUP)",
      edu1Status: "EN CURSO · 2025–2026",
      edu2Status: "CAPACITACIÓN",
      edu3Title: "Liderazgo Estratégico",
      edu3Inst: "Cursos de gestión y liderazgo",
      edu3Status: "CURSADO",
      supportKicker: "05 / OPEN SOURCE Y APOYO",
      supportTitle: "Software local, sin telemetría.",
      supportDesc: "Todos los repositorios públicos pueden revisarse y ejecutarse de forma local, sin rastreadores ni analíticas. Si alguna herramienta te sirvió en tu trabajo diario, dejar una estrella o apoyar el mantenimiento ayuda a sostener nuevas versiones.",
      kofiTitle: "Ko-fi (Internacional)",
      kofiSub: "USD por PayPal o tarjeta",
      cafeTitle: "Cafecito (Argentina)",
      cafeSub: "ARS por Mercado Pago",
      ghSupportTitle: "GitHub (@RavenEibu)",
      ghSupportSub: "Código fuente, releases e issues",
      footerNote: "GitHub Pages · Fuentes autoalojadas · Cero analíticas",
      projects: {
        "tabpad": "Tablet Android como trackpad multitouch nativo de Linux (10 dedos) por Wi-Fi UDP (:6970), USB ADB (:6969) o Bluetooth RFCOMM, con pixel-shift OLED y sync OpenRGB. MIT.",
        "gnome-scale-duel": "Torneo a ciegas en GTK4/libadwaita para comparar escalados de pantalla en GNOME Wayland vía Mutter DisplayConfig real (un monitor), detección EDID de PPI o texto GSettings. MIT.",
        "asus-microphone-mute-light-driver": "Instalador que configura una regla udev acotada al grupo audio y un servicio systemd de usuario sin privilegios (PipeWire/PulseAudio o ALSA) con coalescing 0,2s y watchdog. GPL-3.0.",
        "asus-fan-control-driver": "Instalador Bash que configura grupo fan y regla udev para asus-nb-wmi hwmon pwm1_enable para alternar 0↔2 sin root en ejecución (según modelo). GPL-3.0.",
        "choco-editor": "Editor Web MIDI local en navegador para el pedal M-VAVE Chocolate: 12 modos, presets TOML, 20 backups y escritura SysEx verificada. GPL-3.0-or-later.",
        "sony-inzone-buds-linux": "Integración PipeWire/WirePlumber, CLI inzonectl, ícono en bandeja y mezclador GTK4 Game/Chat para el dongle USB modo PC de Sony INZONE Buds (054c:0ec2).",
        "eva-noctis": "28 temas de color Noctis inspirados en Evangelion para VS Code y 13 terminales/multiplexores (12 oscuros, 9 claros, 2 alto contraste, 5 OLED negro puro). MIT.",
        "pixels-wallpaper-generator": "Generador determinístico de fondos pixel-art con caminantes aleatorios en 7 formatos de 4320p (celdas de 48px, mezcla multicolor y gradientes arcoíris). PolyForm Noncommercial 1.0.0."
      }
    }
  };

  function setRichText(el, parts) {
    if (!el) return;
    const frag = document.createDocumentFragment();
    for (const p of parts) {
      if (typeof p === "string") frag.appendChild(document.createTextNode(p));
      else {
        const node = document.createElement(p.tag);
        if (p.cls) node.className = p.cls;
        node.textContent = p.text;
        frag.appendChild(node);
      }
    }
    el.replaceChildren(frag);
  }

  const themes = ["oled", "dark", "light"];
  const params = new URLSearchParams(location.search);
  const qLang = params.get("lang");
  const savedLang = store.get("re_lang");
  const browserLang = (navigator.language || "en").toLowerCase().startsWith("es") ? "es" : "en";
  let currentLang = ["en", "es"].includes(qLang) ? qLang : (["en", "es"].includes(savedLang) ? savedLang : browserLang);

  const lightQuery = matchMedia("(prefers-color-scheme: light)");
  const savedTheme = store.get("re_theme");
  let explicitTheme = themes.includes(savedTheme) ? savedTheme : null;
  let currentTheme = explicitTheme ?? (lightQuery.matches ? "light" : "oled");

  const root = document.documentElement;
  const langBtn = document.getElementById("langToggle");
  const themeBtn = document.getElementById("themeToggle");
  const filtersEl = document.getElementById("projectFilters");
  const filterStatus = document.getElementById("filterStatus");
  const rows = [...document.querySelectorAll("#moduleList .mod-row")];

  function applyTheme(t) {
    currentTheme = t;
    root.dataset.theme = t;
    const next = themes[(themes.indexOf(t) + 1) % themes.length];
    themeBtn.textContent = t.toUpperCase();
    themeBtn.setAttribute(
      "aria-label",
      currentLang === "es"
        ? `Tema actual: ${t.toUpperCase()}. Cambiar a ${next.toUpperCase()}`
        : `Current theme: ${t.toUpperCase()}. Switch to ${next.toUpperCase()}`
    );
    const meta = document.querySelector("meta[name=theme-color]");
    if (meta) meta.content = t === "light" ? "#F6F7F9" : (t === "dark" ? "#0D1117" : "#000000");
  }

  function updateFilters() {
    if (!filtersEl) return;
    const checked = filtersEl.querySelector("input:checked");
    const selected = checked ? checked.value : "all";
    const dict = I18N[currentLang];
    const matches = (row, cat) => cat === "all" || row.dataset.cat === cat;

    for (const row of rows) row.hidden = !matches(row, selected);
    for (const span of filtersEl.querySelectorAll("[data-filter-label]")) {
      const cat = span.dataset.filterLabel;
      const count = rows.filter((r) => matches(r, cat)).length;
      span.textContent = `${dict.categories[cat]} (${count})`;
    }
    const visibleCount = rows.filter((r) => !r.hidden).length;
    if (filterStatus) filterStatus.textContent = dict.showingCount(visibleCount);
  }

  function applyLang(lang) {
    currentLang = lang;
    root.setAttribute("lang", lang);
    const dict = I18N[lang];
    document.title = dict.docTitle;
    const descMeta = document.querySelector("meta[name=description]");
    if (descMeta) descMeta.content = dict.docDesc;

    langBtn.textContent = lang.toUpperCase();
    langBtn.setAttribute(
      "aria-label",
      lang === "en" ? "Language: EN. Switch to Spanish" : "Idioma: ES. Cambiar a inglés"
    );

    const nav = document.getElementById("primaryNav");
    if (nav) nav.setAttribute("aria-label", dict.navLabel);

    for (const id of ["cvNavLink", "cvHeroLink"]) {
      const a = document.getElementById(id);
      if (a) a.href = `cv.html?lang=${lang}`;
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (typeof dict[k] === "string") el.textContent = dict[k];
    });

    setRichText(document.getElementById("tabpadDesc"), dict.tabpadDescParts);
    setRichText(document.getElementById("chocoDesc"), dict.chocoDescParts);
    setRichText(document.getElementById("inzoneDesc"), dict.inzoneDescParts);

    document.querySelectorAll("[data-project-desc]").forEach((el) => {
      const slug = el.getAttribute("data-project-desc");
      if (dict.projects[slug]) el.textContent = dict.projects[slug];
    });

    applyTheme(currentTheme);
    updateFilters();
  }

  langBtn.addEventListener("click", () => {
    const next = currentLang === "en" ? "es" : "en";
    store.set("re_lang", next);
    applyLang(next);
  });

  themeBtn.addEventListener("click", () => {
    const next = themes[(themes.indexOf(currentTheme) + 1) % themes.length];
    explicitTheme = next;
    store.set("re_theme", next);
    applyTheme(next);
  });

  lightQuery.addEventListener("change", () => {
    if (explicitTheme === null) applyTheme(lightQuery.matches ? "light" : "oled");
  });

  if (filtersEl) {
    filtersEl.addEventListener("change", updateFilters);
    filtersEl.hidden = false;
  }

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const txt = btn.dataset.copy;
      if (!txt || !navigator.clipboard) return;
      try {
        await navigator.clipboard.writeText(txt);
        const orig = I18N[currentLang].copyClone;
        btn.textContent = I18N[currentLang].copied;
        setTimeout(() => { btn.textContent = orig; }, 1500);
      } catch {}
    });
  });

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  applyLang(currentLang);
})();
