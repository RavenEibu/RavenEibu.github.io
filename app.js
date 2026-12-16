(() => {
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} }
  };

  const I18N = {
    en: {
      docTitle: "Agustín Arce Martínez — Developer Team Leader · Linux & Monitoring",
      docDesc: "Agustín Arce Martínez (@RavenEibu). Developer Team Leader with 7+ years in IBM Netcool monitoring, RHEL/Solaris/Linux infrastructure, automation, and local-first open-source tools.",
      skipMain: "Skip to main content",
      navLabel: "Primary navigation",
      navProfile: "01.experience",
      navBench: "02.work",
      navIndex: "03.repos",
      navSkills: "04.stack",
      navSupport: "05.support",
      navCv: "CV",
      location: "SAN LUIS, AR · DEVELOPER TEAM LEADER · 7+ YRS",
      heroSignature: "Netcool team lead, Linux infrastructure, and userspace tools.",
      heroLead: "7+ years leading software and monitoring operations at Avanzit Tecnología S.A. on IBM Netcool, RHEL, Solaris, and Oracle/MySQL. Outside work, I build local-first open-source tools for Linux, Android, and MIDI hardware.",
      ctaBench: "Selected work",
      ctaCv: "View CV",
      profileKicker: "01 / EXPERIENCE",
      profileTitle: "Career & Practice",
      profileDesc: "7+ years in production monitoring, Unix/Linux infrastructure, and software delivery.",
      d1Title: "Software Development Team Lead · Netcool",
      d1Summary: "Avanzit Tecnología S.A. · Remote · Full-time. Technical leadership of Netcool monitoring and telecom incident operations.",
      d1B1: "Event correlation, probe rules, ObjectServer SQL triggers, and Impact policies on IBM Netcool",
      d1B2: "Network incident triage, mass-outage mitigation, automated ticketing, and root-cause analysis",
      d1B3: "Cross-team coordination with Support, InfoSec, and Engineering; mentoring developers and maintaining GitLab runbooks",
      d2Title: "Software Developer",
      d2Summary: "Avanzit Tecnología S.A. · On-site · Full-time. Scripting, database work, and production support on Unix/Linux environments.",
      d2B1: "Automation scripts in Bash, Perl, and Python on Solaris and Red Hat Enterprise Linux",
      d2B2: "SQL queries, troubleshooting, and maintenance across Oracle Database and MySQL",
      d2B3: "Incident resolution, technical support, and operational documentation",
      d3Code: "INFRA & SYS",
      d3Title: "Linux Infrastructure & Userspace Tooling",
      d3Summary: "Multi-host automation, ZFS disaster recovery, and native Linux/Android/Web MIDI tools.",
      d3Link: "ls /repos ↓",
      d3B1: "Ansible, Semaphore, systemd, ZFS snapshots, ZeroTier, SSH/VPN, and OCI VPS",
      d3B2: "Userspace bridges over uinput, libinput, udev, PipeWire, BlueZ sd-bus, Mutter DBus, and hwmon",
      d3B3: "Multi-agent engineering workflows across Claude, Codex, and Gemini with verification gates",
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
      skillsKicker: "04 / STACK & CREDENTIALS",
      skillsTitle: "Technical Stack",
      skillsDesc: "Tools, operating systems, databases, and interfaces used in production and public repositories.",
      thGroup: "Area",
      thStack: "Stack",
      thWhere: "Context",
      skEventsArea: "Monitoring & Telecom",
      skEventsWhere: "24×7 telecom operations",
      skInfraArea: "Systems & Infra",
      skInfraWhere: "Server & fleet administration",
      skLangArea: "Languages & Data",
      skLangWhere: "Production automation & public repos",
      skLinuxArea: "Linux & UI APIs",
      skLeadArea: "Leadership & AI",
      skLeadWhere: "6+ years leading dev/ops team",
      eduKicker: "EDUCATION, CERTIFICATIONS & LANGUAGES",
      edu1Title: "University Technician in Programming (TUP)",
      edu1Status: "MAR 2025 – DEC 2027 · IN PROGRESS",
      certTitle: "IBM & Red Hat Credentials",
      certList: "IBM SevOne NPM Overview · SevOne Technical Sales Intermediate · Red Hat Enterprise Linux Technical Seller · Red Hat OpenShift Seller · Red Hat Portfolio Foundational",
      edu2Title: "Strategic Leadership",
      edu2Inst: "UTN.BA (Centro de e-Learning) · 60 hours · Grade: Outstanding",
      edu2Status: "AUG 2026 · CERTIFIED",
      edu3Title: "Java Backend",
      edu3Inst: "Talento Tech BA",
      edu3Status: "TRAINING",
      langTitle: "Languages",
      langList: "Spanish (Native / Bilingual) · English (Full Professional Proficiency)",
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
      docTitle: "Agustín Arce Martínez — Developer Team Leader · Linux y Monitoreo",
      docDesc: "Agustín Arce Martínez (@RavenEibu). Jefe de equipo de desarrollo con más de 7 años en monitoreo IBM Netcool, infraestructura RHEL/Solaris/Linux, automatización y herramientas open-source locales.",
      skipMain: "Ir al contenido principal",
      navLabel: "Navegación principal",
      navProfile: "01.experiencia",
      navBench: "02.trabajo",
      navIndex: "03.repos",
      navSkills: "04.stack",
      navSupport: "05.apoyar",
      navCv: "CV",
      location: "SAN LUIS, AR · DEVELOPER TEAM LEADER · 7+ AÑOS",
      heroSignature: "Líder técnico en Netcool, infraestructura Linux y herramientas de espacio de usuario.",
      heroLead: "Más de 7 años liderando desarrollo y monitoreo en producción en Avanzit Tecnología S.A. con IBM Netcool, RHEL, Solaris y Oracle/MySQL. Fuera del trabajo construyo herramientas open-source locales para Linux, Android y hardware MIDI.",
      ctaBench: "Proyectos destacados",
      ctaCv: "Ver CV",
      profileKicker: "01 / EXPERIENCIA",
      profileTitle: "Trayectoria y Práctica",
      profileDesc: "Más de 7 años en monitoreo productivo, infraestructura Unix/Linux y entrega de software.",
      d1Title: "Jefe de Equipo de Desarrollo · Netcool",
      d1Summary: "Avanzit Tecnología S.A. · Remoto · Tiempo completo. Liderazgo técnico de monitoreo Netcool y gestión de incidencias de red.",
      d1B1: "Correlación de eventos, reglas de probes, triggers SQL de ObjectServer y políticas de Impact sobre IBM Netcool",
      d1B2: "Resolución de incidencias de red, mitigación de cortes masivos, ticketing automatizado y análisis de causa raíz",
      d1B3: "Coordinación con Soporte, Seguridad Informática e Ingeniería; mentoría al equipo y runbooks versionados en GitLab",
      d2Title: "Desarrollador de Software",
      d2Summary: "Avanzit Tecnología S.A. · Presencial · Tiempo completo. Scripting, bases de datos y soporte productivo en entornos Unix/Linux.",
      d2B1: "Scripts de automatización en Bash, Perl y Python sobre Solaris y Red Hat Enterprise Linux",
      d2B2: "Consultas SQL, diagnóstico y mantenimiento sobre Oracle Database y MySQL",
      d2B3: "Resolución de incidencias, soporte técnico y documentación operativa",
      d3Code: "INFRA Y SIS",
      d3Title: "Infraestructura Linux y Herramientas de Usuario",
      d3Summary: "Automatización multi-host, recuperación ante desastres con ZFS y herramientas nativas Linux/Android/Web MIDI.",
      d3Link: "ls /repos ↓",
      d3B1: "Ansible, Semaphore, systemd, snapshots ZFS, ZeroTier, SSH/VPN y VPS en OCI",
      d3B2: "Puentes en espacio de usuario sobre uinput, libinput, udev, PipeWire, BlueZ sd-bus, Mutter DBus y hwmon",
      d3B3: "Flujos multiagente entre Claude, Codex y Gemini con compuertas de verificación",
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
      skillsKicker: "04 / STACK Y CREDENCIALES",
      skillsTitle: "Stack Técnico",
      skillsDesc: "Herramientas, sistemas operativos, bases de datos e interfaces usadas en producción y repos públicos.",
      thGroup: "Área",
      thStack: "Stack",
      thWhere: "Contexto",
      skEventsArea: "Monitoreo y Telecom",
      skEventsWhere: "Operación telecom 24×7",
      skInfraArea: "Sistemas e Infra",
      skInfraWhere: "Administración de servidores y flotas",
      skLangArea: "Lenguajes y Datos",
      skLangWhere: "Automatización productiva y repos públicos",
      skLinuxArea: "APIs Linux y UI",
      skLeadArea: "Liderazgo e IA",
      skLeadWhere: "6+ años liderando equipo dev/ops",
      eduKicker: "FORMACIÓN, CERTIFICACIONES E IDIOMAS",
      edu1Title: "Tecnicatura Universitaria en Programación (TUP)",
      edu1Status: "MAR 2025 – DIC 2027 · EN CURSO",
      certTitle: "Credenciales IBM y Red Hat",
      certList: "IBM SevOne NPM Overview · SevOne Technical Sales Intermediate · Red Hat Enterprise Linux Technical Seller · Red Hat OpenShift Seller · Red Hat Portfolio Foundational",
      edu2Title: "Liderazgo Estratégico",
      edu2Inst: "UTN.BA (Centro de e-Learning) · 60 horas · Nota: Sobresaliente",
      edu2Status: "AGO 2026 · CERTIFICADO",
      edu3Title: "Java Backend",
      edu3Inst: "Talento Tech BA",
      edu3Status: "CAPACITACIÓN",
      langTitle: "Idiomas",
      langList: "Español (Nativo / Bilingüe) · Inglés (Competencia profesional completa)",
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
