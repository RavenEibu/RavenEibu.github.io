(() => {
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} }
  };

  const I18N = {
    en: {
      docTitle: "Agustín Arce Martínez — Monitoring, Linux & Open Source",
      docDesc: "Professional profile and open-source bench of Agustín Arce Martínez (@RavenEibu): IBM Netcool event management, Linux automation, and community tools with zero analytics.",
      skipMain: "Skip to main content",
      navLabel: "Primary navigation",
      navProfile: "Profile",
      navBench: "Bench",
      navIndex: "Modules",
      navSkills: "Skills",
      navSupport: "Support",
      navCv: "CV",
      location: "San Luis, Argentina · @RavenEibu",
      heroSignature: "Production monitoring by trade. Hardware, talking to Linux.",
      heroLead: "I work on enterprise event management with IBM Netcool, Linux infrastructure and automation, and I build community-first tools that respect user privacy — zero analytics, zero telemetry, in a world trying to sell everything.",
      ctaBench: "See the bench",
      ctaCv: "View CV",
      roEvents: "EVENTS",
      roInfra: "INFRA",
      roCode: "CODE",
      roAi: "AI",
      roAiVal: "Multi-agent governance",
      canvasHint: "Move pointer or reseed",
      profileKicker: "01 / PROFILE",
      profileTitle: "Experience & core domains",
      profileDesc: "Four areas of practice. Employer and client details are intentionally omitted.",
      d1Code: "D-01 · EVENTS",
      d1Title: "Enterprise event management",
      d1Summary: "Production engineering and 24×7 L2/L3 support on IBM Netcool/OMNIbus and Netcool/Impact for telecom monitoring.",
      d1B1: "Event correlation, probe rules, ObjectServer SQL and triggers, Impact policies",
      d1B2: "Mass-outage and seasonal-noise mitigation, automated ticketing workflows",
      d1B3: "Evidence-backed root-cause analysis, versioned runbooks in GitLab, safe read-only diagnostics",
      d2Code: "D-02 · INFRA",
      d2Title: "Linux infrastructure & automation",
      d2Summary: "Multi-host fleet administration and Infrastructure-as-Code, with recovery planned before change.",
      d2B1: "Ansible, Semaphore, systemd, ZeroTier, OCI cloud VPS",
      d2B2: "ZFS snapshots, backup and disaster-recovery workflows",
      d2B3: "Unprivileged-by-default services, narrow udev permissions, verified backups, rollback plans",
      d3Code: "D-03 · SYSTEMS",
      d3Title: "Systems & application software",
      d3Summary: "Userspace tooling that connects devices to Linux, plus desktop, mobile and web interfaces built with zero analytics.",
      d3Link: "See the modules ↓",
      d3B1: "uinput, libinput, udev, PipeWire, WirePlumber, BlueZ sd-bus, Mutter DBus, hwmon",
      d3B2: "Android (Material 3), GTK4/libadwaita, Web MIDI/SysEx",
      d3B3: "Deterministic procedural graphics, pure-black OLED design",
      d4Code: "D-04 · AI",
      d4Title: "AI-orchestrated engineering",
      d4Summary: "Provider-neutral multi-agent workflows where output is checked, not trusted.",
      d4B1: "Shared context frameworks across Claude, Codex and Gemini",
      d4B2: "Structured operational governance",
      d4B3: "Reproducible verification gates",
      benchKicker: "02 / ON THE BENCH",
      benchTitle: "Flagship Modules",
      benchDesc: "Three interactive hardware bridges — inspect their actual wire protocol, SysEx write gate, and audio balance directly in the browser.",
      tabpadProblem: "Your tablet sits idle on the desk; your desktop has no multitouch trackpad.",
      tabpadDescParts: [
        "Turns any Android tablet into a native Linux touchpad recognized directly by ",
        { tag: "code", text: "libinput" },
        " and GNOME. Streams 10-finger MT-B snapshots over Wi-Fi UDP (",
        { tag: "code", text: ":6970" },
        ", LAN auto-discovery), USB ADB reverse (",
        { tag: "code", text: ":6969" },
        "), or BlueZ RFCOMM (ch 22), plus a separate media-keys device for edge volume/mute, palm rejection, 1px OLED shift, and OpenRGB return sync (",
        { tag: "code", text: ":6742" },
        ")."
      ],
      chocoProblem: "Reprogramming a MIDI footswitch shouldn’t require a closed mobile app.",
      chocoDescParts: [
        "Unofficial zero-install browser editor for the ",
        { tag: "strong", text: "M-VAVE Chocolate" },
        " MIDI pedal (tested firmware 031, USB ",
        { tag: "code", text: "4353:4b4d" },
        ", 12 modes, 1,858 bytes; Plus detected via SysEx). Runs 100% locally with effect pickers for Helix, Quad Cortex, and HeadRush, TOML presets, up to 20 pre-write backups, double-read comparison, and a 2-second readback gate."
      ],
      inzoneProblem: "Dual Game/Chat USB endpoints work on Windows, but Linux sees raw pro-audio channels.",
      inzoneDescParts: [
        "Unofficial userspace PipeWire/WirePlumber integration for the Sony INZONE Buds PC-mode USB dongle (",
        { tag: "code", text: "054c:0ec2" },
        "). Maps ",
        { tag: "code", text: "pro-output-1" },
        " (Game), ",
        { tag: "code", text: "pro-output-0" },
        " (Chat), and ",
        { tag: "code", text: "pro-input-0" },
        " (Mic) with friendly GNOME names, reversible Chat Boost, native GTK4 mixer, tray icon, and user autoswitch service."
      ],
      specTransport: "LINK",
      specFrame: "FRAME",
      specDisplay: "DISPLAY",
      specLicense: "LICENSE",
      specSafety: "SAFETY",
      specPresets: "PRESETS",
      viewGithub: "View on GitHub ↗",
      launchChoco: "Open Web App ↗",
      sourceCode: "Source ↗",
      copyClone: "Copy clone",
      copyCli: "Copy CLI",
      copied: "Copied",
      padNote: "Simulated Linux uinput frames",
      padIdle: "0 contacts — touch/drag or trigger a fixture",
      pedalPerfTab: "Performance (A–D)",
      pedalSysexTab: "Verified Write Flow",
      sysexNextBtn: "Next safety gate →",
      sysexResetBtn: "Reset",
      pedalHint: "Zero MIDI permissions requested here · simulated protocol",
      boostChat: "Boost Chat (30/70)",
      restoreChat: "Restore G/C",
      mixerHint: "Exact audio.py balance scale (0 Chat · 50 Center · 100 Game)",
      pathsKicker: "03 / ARCHITECTURE",
      pathsTitle: "Signal Paths",
      pathsDesc: "Real data paths from hardware to OS layers — minimal hops, least-privilege runtime services, and explicit safety checks.",
      indexKicker: "04 / MODULE INDEX",
      indexTitle: "All Public Projects",
      filterLegend: "Filter projects by category",
      categories: {
        all: "All",
        sys: "SYS · Linux & Hardware",
        sig: "SIG · Audio & MIDI",
        pix: "PIX · Visuals & Themes"
      },
      showingCount: (n) => `Showing ${n} of 8 public modules`,
      duelSummary: "Try blind 3-scale bracket demo (simulated Mutter DBus)",
      duelResetBtn: "Restart bracket",
      micSummary: "Simulate udev permission & LED state machine",
      fanSummary: "Simulate hwmon pwm1_enable toggle & exit codes",
      skillsKicker: "05 / SKILLS",
      skillsTitle: "Verified stack",
      skillsDesc: "Grouped by area, with where each one shows. No self-scored percentage bars.",
      thGroup: "Area",
      thStack: "Stack",
      thWhere: "Where it shows",
      skEventsArea: "Event management",
      skEventsWhere: "Enterprise monitoring",
      skLangArea: "Languages",
      skLangWhere: "Public repos; SQL: monitoring; Java: coursework",
      skInfraArea: "Infrastructure",
      skInfraWhere: "Infrastructure practice",
      skLinuxArea: "Linux interfaces",
      skUiArea: "UI & graphics",
      skAiArea: "AI workflows",
      skAiWhere: "Multi-agent practice",
      eduKicker: "06 / EDUCATION",
      eduTitle: "Education & continuous training",
      edu1Title: "University Technician in Programming (TUP)",
      edu1Status: "IN PROGRESS · 2025–2026",
      edu2Status: "TRAINING",
      edu3Title: "Strategic Leadership",
      edu3Inst: "Management & leadership coursework",
      edu3Status: "COURSEWORK",
      supportKicker: "07 / COMMUNITY & SUPPORT",
      supportTitle: "Community-first, zero analytics.",
      supportDesc: "I build tools for the community, open-source or source-available, genuinely respecting user privacy — zero analytics, zero telemetry, zero dark patterns in a world trying to sell everything. If any project saved you time or upgraded your setup, starring a repo or buying a coffee helps keep updates coming.",
      kofiTitle: "Support on Ko-fi (International)",
      kofiSub: "USD via PayPal or card · 0% platform fee",
      cafeTitle: "Invitame un Cafecito (Argentina)",
      cafeSub: "Local support in ARS via Mercado Pago",
      ghSupportTitle: "Follow & Star on GitHub",
      ghSupportSub: "Source code, releases, and issue trackers",
      footerNote: "Hosted on GitHub Pages · Zero analytics · Self-hosted fonts",
      projects: {
        "tabpad": "Turn an Android tablet into a native Linux multitouch trackpad over Wi-Fi UDP (:6970), USB ADB (:6969), or Bluetooth RFCOMM, with OLED protection and OpenRGB sync. MIT.",
        "gnome-scale-duel": "GTK4/libadwaita blind tournament for choosing your GNOME/Wayland display scale via live Mutter DisplayConfig transitions (single-monitor), EDID PPI detection, or GSettings text-scaling fallback. MIT.",
        "asus-microphone-mute-light-driver": "Privileged installer setting a narrow audio-group udev rule plus an unprivileged systemd user watcher (PipeWire/PulseAudio or ALSA fallback) with 0.2s burst coalescing and spinning-listener watchdog. GPL-3.0.",
        "asus-fan-control-driver": "Self-contained Bash installer adding a dedicated fan group and udev rule for asus-nb-wmi hwmon pwm1_enable (toggles 0↔2 without root at runtime; model-dependent). GPL-3.0.",
        "choco-editor": "Unofficial browser-local Web MIDI editor for the M-VAVE Chocolate pedal (12 modes, TOML presets, 20 backups, verified SysEx writes). GPL-3.0-or-later.",
        "sony-inzone-buds-linux": "Unofficial PipeWire/WirePlumber integration, inzonectl CLI, tray icon, and GTK4 Game/Chat mixer for the Sony INZONE Buds PC-mode USB dongle.",
        "eva-noctis": "28 Evangelion-inspired Noctis themes for VS Code and 13 terminal/multiplexer exports (Ghostty, Windows Terminal, Termux, Zellij...) — 12 dark, 9 light, 2 high contrast, 5 pure-black OLED. MIT.",
        "pixels-wallpaper-generator": "Deterministic seeded random-walker pixel-art wallpaper generator (7 aspect ratios at 4320p, 48px cells, inverse-distance color blending & rainbow gradients). Source-available (PolyForm Noncommercial 1.0.0)."
      }
    },
    es: {
      docTitle: "Agustín Arce Martínez — Monitoreo, Linux y Open Source",
      docDesc: "Perfil profesional y banco open source de Agustín Arce Martínez (@RavenEibu): gestión de eventos con IBM Netcool, automatización Linux y herramientas comunitarias con cero analíticas.",
      skipMain: "Ir al contenido principal",
      navLabel: "Navegación principal",
      navProfile: "Perfil",
      navBench: "Banco",
      navIndex: "Módulos",
      navSkills: "Stack",
      navSupport: "Apoyar",
      navCv: "CV",
      location: "San Luis, Argentina · @RavenEibu",
      heroSignature: "Monitoreo en producción de oficio. El hardware, hablando con Linux.",
      heroLead: "Trabajo en gestión de eventos empresariales con IBM Netcool, infraestructura y automatización Linux, y construyo herramientas para la comunidad respetando de verdad la privacidad: cero analíticas y cero telemetría en un mundo que solo parece vender y vender.",
      ctaBench: "Ver el banco",
      ctaCv: "Ver CV",
      roEvents: "EVENTOS",
      roInfra: "INFRA",
      roCode: "CÓDIGO",
      roAi: "IA",
      roAiVal: "Gobernanza multiagente",
      canvasHint: "Mové el cursor o cambiá el seed",
      profileKicker: "01 / PERFIL",
      profileTitle: "Experiencia y dominios",
      profileDesc: "Cuatro áreas de práctica. Los datos de empleadores y clientes se omiten a propósito.",
      d1Code: "D-01 · EVENTOS",
      d1Title: "Gestión de eventos empresariales",
      d1Summary: "Ingeniería de producción y soporte L2/L3 24×7 sobre IBM Netcool/OMNIbus y Netcool/Impact para monitoreo de telecomunicaciones.",
      d1B1: "Correlación de eventos, reglas de probes, SQL y triggers de ObjectServer, políticas de Impact",
      d1B2: "Mitigación de cortes masivos y ruido estacional, flujos de ticketing automatizado",
      d1B3: "Análisis de causa raíz con evidencia, runbooks versionados en GitLab, diagnósticos seguros de solo lectura",
      d2Code: "D-02 · INFRA",
      d2Title: "Infraestructura y automatización Linux",
      d2Summary: "Administración de flotas multi-host e Infraestructura como Código, con la recuperación planificada antes del cambio.",
      d2B1: "Ansible, Semaphore, systemd, ZeroTier, VPS en OCI",
      d2B2: "Snapshots ZFS, flujos de backup y recuperación ante desastres",
      d2B3: "Servicios sin privilegios por defecto, permisos udev acotados, backups verificados, planes de rollback",
      d3Code: "D-03 · SISTEMAS",
      d3Title: "Software de sistemas y aplicaciones",
      d3Summary: "Herramientas de espacio de usuario que conectan dispositivos con Linux, más interfaces de escritorio, móviles y web con cero analíticas.",
      d3Link: "Ver los módulos ↓",
      d3B1: "uinput, libinput, udev, PipeWire, WirePlumber, BlueZ sd-bus, Mutter DBus, hwmon",
      d3B2: "Android (Material 3), GTK4/libadwaita, Web MIDI/SysEx",
      d3B3: "Gráficos procedurales determinísticos, diseño OLED en negro puro",
      d4Code: "D-04 · IA",
      d4Title: "Ingeniería orquestada con IA",
      d4Summary: "Flujos multiagente independientes del proveedor, donde el resultado se verifica y no se da por hecho.",
      d4B1: "Marcos de contexto compartido entre Claude, Codex y Gemini",
      d4B2: "Gobernanza operativa estructurada",
      d4B3: "Compuertas de verificación reproducibles",
      benchKicker: "02 / EN EL BANCO",
      benchTitle: "Módulos Principales",
      benchDesc: "Tres puentes interactivos de hardware — probá su protocolo binario, la escritura verificada por SysEx y el balance de audio desde el navegador.",
      tabpadProblem: "Tu tablet queda quieta en el escritorio; tu PC no tiene trackpad multitouch.",
      tabpadDescParts: [
        "Convierte cualquier tablet Android en un trackpad nativo de Linux reconocido por ",
        { tag: "code", text: "libinput" },
        " y GNOME. Transmite tramas de 10 dedos MT-B por Wi-Fi UDP (",
        { tag: "code", text: ":6970" },
        ", autodescubrimiento LAN), USB ADB reverse (",
        { tag: "code", text: ":6969" },
        ") o BlueZ RFCOMM (canal 22), más un dispositivo separado de teclas multimedia para volumen/mute en el borde, rechazo de palma, pixel-shift OLED de 1px y sync con OpenRGB (",
        { tag: "code", text: ":6742" },
        ")."
      ],
      chocoProblem: "Reprogramar un pedal MIDI no debería depender de una app cerrada de celular.",
      chocoDescParts: [
        "Editor web no oficial sin instalación para el pedal MIDI ",
        { tag: "strong", text: "M-VAVE Chocolate" },
        " (probado con firmware 031, USB ",
        { tag: "code", text: "4353:4b4d" },
        ", 12 modos, 1.858 bytes; Plus detectado por SysEx). Corre 100% local con selectores de efectos para Helix, Quad Cortex y HeadRush, presets TOML, hasta 20 backups previos, comparación de doble lectura y verificación a los 2 segundos."
      ],
      inzoneProblem: "Los canales duales Game/Chat USB andan en Windows, pero Linux ve canales pro-audio crudos.",
      inzoneDescParts: [
        "Integración no oficial en espacio de usuario PipeWire/WirePlumber para el dongle USB modo PC de Sony INZONE Buds (",
        { tag: "code", text: "054c:0ec2" },
        "). Mapea ",
        { tag: "code", text: "pro-output-1" },
        " (Game), ",
        { tag: "code", text: "pro-output-0" },
        " (Chat) y ",
        { tag: "code", text: "pro-input-0" },
        " (Mic) con nombres claros en GNOME, Chat Boost reversible, mezclador nativo GTK4, ícono en bandeja y servicio de cambio automático."
      ],
      specTransport: "ENLACE",
      specFrame: "TRAMA",
      specDisplay: "PANTALLA",
      specLicense: "LICENCIA",
      specSafety: "SEGURIDAD",
      specPresets: "PRESETS",
      viewGithub: "Ver en GitHub ↗",
      launchChoco: "Abrir App Web ↗",
      sourceCode: "Código ↗",
      copyClone: "Copiar clone",
      copyCli: "Copiar CLI",
      copied: "Copiado",
      padNote: "Tramas Linux uinput simuladas",
      padIdle: "0 contactos — tocá/arrastrá o probá un fixture",
      pedalPerfTab: "Uso en vivo (A–D)",
      pedalSysexTab: "Escritura Verificada",
      sysexNextBtn: "Siguiente paso seguro →",
      sysexResetBtn: "Reiniciar",
      pedalHint: "Sin pedir permisos MIDI acá · protocolo simulado",
      boostChat: "Boost Chat (30/70)",
      restoreChat: "Restaurar G/C",
      mixerHint: "Fórmula exacta de audio.py (0 Chat · 50 Centro · 100 Game)",
      pathsKicker: "03 / ARQUITECTURA",
      pathsTitle: "Flujo de Señal",
      pathsDesc: "Recorridos reales desde el hardware hasta el sistema operativo — pocos saltos, servicios de mínimo privilegio y controles explícitos.",
      indexKicker: "04 / ÍNDICE DE MÓDULOS",
      indexTitle: "Todos los Proyectos Públicos",
      filterLegend: "Filtrar proyectos por categoría",
      categories: {
        all: "Todos",
        sys: "SYS · Linux y Hardware",
        sig: "SIG · Audio y MIDI",
        pix: "PIX · Visuales y Temas"
      },
      showingCount: (n) => `Mostrando ${n} de 8 módulos públicos`,
      duelSummary: "Probar torneo a ciegas de 3 escalas (Mutter DBus simulado)",
      duelResetBtn: "Reiniciar torneo",
      micSummary: "Simular permisos udev y máquina de estados del LED",
      fanSummary: "Simular hwmon pwm1_enable y códigos de salida",
      skillsKicker: "05 / STACK",
      skillsTitle: "Stack verificado",
      skillsDesc: "Agrupado por área, indicando dónde se ve cada una. Sin barras de autopuntaje.",
      thGroup: "Área",
      thStack: "Stack",
      thWhere: "Dónde se ve",
      skEventsArea: "Gestión de eventos",
      skEventsWhere: "Monitoreo empresarial",
      skLangArea: "Lenguajes",
      skLangWhere: "Repos públicos; SQL: monitoreo; Java: cursado",
      skInfraArea: "Infraestructura",
      skInfraWhere: "Práctica de infraestructura",
      skLinuxArea: "Interfaces Linux",
      skUiArea: "UI y gráficos",
      skAiArea: "Flujos de IA",
      skAiWhere: "Práctica multiagente",
      eduKicker: "06 / FORMACIÓN",
      eduTitle: "Formación y capacitación continua",
      edu1Title: "Tecnicatura Universitaria en Programación (TUP)",
      edu1Status: "EN CURSO · 2025–2026",
      edu2Status: "CAPACITACIÓN",
      edu3Title: "Liderazgo Estratégico",
      edu3Inst: "Cursos de gestión y liderazgo",
      edu3Status: "CURSADO",
      supportKicker: "07 / COMUNIDAD Y APOYO",
      supportTitle: "Para la comunidad, cero analíticas.",
      supportDesc: "Siempre voy por proyectos para la comunidad, open-source o con código disponible, valorando de verdad la privacidad: cero analíticas, cero telemetría y cero trucos en un mundo que solo parece vender y vender. Si alguno te ahorró tiempo o mejoró tu setup, dejar una estrella o invitar un café ayuda a seguir sumando mejoras.",
      kofiTitle: "Apoyar en Ko-fi (Internacional)",
      kofiSub: "USD por PayPal o tarjeta · 0% comisión de plataforma",
      cafeTitle: "Invitame un Cafecito (Argentina)",
      cafeSub: "Apoyo local en pesos vía Mercado Pago",
      ghSupportTitle: "Seguir y dejar estrella en GitHub",
      ghSupportSub: "Código fuente, releases y reportes de bugs",
      footerNote: "Alojado en GitHub Pages · Cero analíticas · Fuentes autoalojadas",
      projects: {
        "tabpad": "Convierte una tablet Android en un trackpad multitouch nativo de Linux por Wi-Fi UDP (:6970), USB ADB (:6969) o Bluetooth RFCOMM, con protección OLED y sync OpenRGB. MIT.",
        "gnome-scale-duel": "Torneo a ciegas en GTK4/libadwaita para elegir el escalado de pantalla en GNOME/Wayland vía Mutter DisplayConfig real (un monitor), detección EDID de PPI o texto por GSettings. MIT.",
        "asus-microphone-mute-light-driver": "Instalador privilegiado que deja una regla udev acotada al grupo audio + servicio systemd de usuario sin privilegios (PipeWire/PulseAudio o ALSA) con coalescing 0,2s y watchdog. GPL-3.0.",
        "asus-fan-control-driver": "Instalador Bash autocontenido con grupo fan y regla udev para asus-nb-wmi hwmon pwm1_enable (alterna 0↔2 sin root en ejecución; depende del modelo). GPL-3.0.",
        "choco-editor": "Editor Web MIDI no oficial y local en navegador para el pedal M-VAVE Chocolate (12 modos, presets TOML, 20 backups, escritura SysEx verificada). GPL-3.0-or-later.",
        "sony-inzone-buds-linux": "Integración no oficial PipeWire/WirePlumber, CLI inzonectl, ícono de bandeja y mezclador GTK4 Game/Chat para el dongle USB modo PC de Sony INZONE Buds.",
        "eva-noctis": "28 temas Noctis inspirados en Evangelion para VS Code y 13 terminales/multiplexores (Ghostty, Windows Terminal, Termux, Zellij...) — 12 oscuros, 9 claros, 2 alto contraste, 5 OLED negro puro. MIT.",
        "pixels-wallpaper-generator": "Generador determinístico de fondos pixel-art con caminantes aleatorios (7 formatos en 4320p, celdas de 48px, mezcla por distancia inversa y gradientes arcoíris). Código disponible (PolyForm Noncommercial 1.0.0)."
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

  // Language & Theme state (?lang=en|es -> re_lang -> browser)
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

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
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

    if (padOut && padSlots.size === 0) padOut.textContent = dict.padIdle;
    updateBoostLabel();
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

  // --- Hero HiDPI pointer-reactive dot matrix ---
  function mulberry32(a) {
    return function() {
      let t = a += 0x6D2B79F5;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const dotCanvas = document.getElementById("dotCanvas");
  let currentSeed = 211, dots = [], mw = 0, mh = 0, mx = -999, my = -999, mRaf = 0;

  function buildMatrix() {
    if (!dotCanvas) return;
    const rect = dotCanvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    mw = rect.width; mh = rect.height;
    dotCanvas.width = Math.max(1, Math.round(mw * dpr));
    dotCanvas.height = Math.max(1, Math.round(mh * dpr));
    const ctx = dotCanvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dotCanvas.width / mw, 0, 0, dotCanvas.height / mh, 0, 0);
    const rand = mulberry32(currentSeed);
    const pal = ["#4CC9F0", "#FFB000", "#FF6B9A"];
    dots = [];
    for (let y = 16; y < mh - 8; y += 16) {
      for (let x = 16; x < mw - 8; x += 16) {
        if (rand() < 0.46) dots.push({ x, y, c: pal[(rand() * 3) | 0], a: 0.25 + rand() * 0.55 });
      }
    }
    paintMatrix();
  }

  function paintMatrix() {
    mRaf = 0;
    if (!dotCanvas) return;
    const ctx = dotCanvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#07090C";
    ctx.fillRect(0, 0, mw, mh);
    for (const d of dots) {
      const boost = reducedMotion.matches ? 0 : Math.max(0, 1 - Math.hypot(d.x - mx, d.y - my) / 96);
      ctx.globalAlpha = Math.min(1, d.a + boost * 0.65);
      ctx.fillStyle = d.c;
      ctx.beginPath();
      ctx.arc(d.x, d.y, 2.0 + boost * 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  if (dotCanvas) {
    dotCanvas.addEventListener("pointermove", (e) => {
      if (reducedMotion.matches) return;
      const r = dotCanvas.getBoundingClientRect();
      mx = e.clientX - r.left; my = e.clientY - r.top;
      if (!mRaf) mRaf = requestAnimationFrame(paintMatrix);
    });
    dotCanvas.addEventListener("pointerleave", () => {
      mx = my = -999;
      if (!mRaf) mRaf = requestAnimationFrame(paintMatrix);
    });
    if ("ResizeObserver" in window) new ResizeObserver(buildMatrix).observe(dotCanvas);
  }

  const reseedBtn = document.getElementById("reseedBtn");
  const seedVal = document.getElementById("seedValue");
  if (reseedBtn && seedVal) {
    reseedBtn.addEventListener("click", () => {
      currentSeed = Math.floor(10 + Math.random() * 980);
      seedVal.textContent = String(currentSeed);
      buildMatrix();
    });
  }

  // --- SYS-01: TabPad Touch + Real Wire Frame Hex Demo ---
  const padCanvas = document.getElementById("padCanvas");
  const padOut = document.getElementById("padOut");
  const padHex = document.getElementById("padHex");
  const padSlots = new Map();
  const slotColors = ["#4CC9F0", "#B98CFF", "#3FD66B", "#FFB000", "#FF6B9A"];
  let padVisible = true, padW = 0, padH = 0;

  const hex2 = (b) => (b & 0xFF).toString(16).toUpperCase().padStart(2, "0");
  function encodeTabPadFrame(contacts) {
    const bytes = [0x54, 0x01, contacts.length & 0xFF, 0x00];
    for (const c of contacts) {
      const id = c.id | 0;
      const x = Math.max(0, Math.min(4095, c.x | 0));
      const y = Math.max(0, Math.min(2559, c.y | 0));
      bytes.push(id & 0xFF, (id >> 8) & 0xFF, (id >> 16) & 0xFF, (id >> 24) & 0xFF);
      bytes.push(x & 0xFF, (x >> 8) & 0xFF, y & 0xFF, (y >> 8) & 0xFF);
    }
    return bytes.map(hex2).join(" ");
  }

  if (padCanvas && padOut && padHex) {
    const g = padCanvas.getContext("2d");
    function sizePad() {
      const r = padCanvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      padW = r.width; padH = r.height;
      padCanvas.width = Math.max(1, Math.round(padW * dpr));
      padCanvas.height = Math.max(1, Math.round(padH * dpr));
      g.setTransform(padCanvas.width / padW, 0, 0, padCanvas.height / padH, 0, 0);
    }
    if ("ResizeObserver" in window) new ResizeObserver(sizePad).observe(padCanvas);
    sizePad();

    const pos = (e) => {
      const r = padCanvas.getBoundingClientRect();
      return { x: Math.max(0, Math.min(padW, e.clientX - r.left)), y: Math.max(0, Math.min(padH, e.clientY - r.top)) };
    };

    function reportPad() {
      if (padSlots.size === 0) {
        padOut.textContent = I18N[currentLang].padIdle;
        padHex.textContent = "PKT 54 01 00 00 · SYN_REPORT (release all slots)";
        return;
      }
      const list = [...padSlots.values()].map((s) => ({
        slot: s.n,
        id: s.n + 1,
        x: Math.round((s.x / (padW || 1)) * 4095),
        y: Math.round((s.y / (padH || 1)) * 2559)
      }));
      padOut.textContent = `${list.length} ${list.length === 1 ? "contact" : "contacts"} — ` +
        list.map((c) => `S${c.slot} (${c.x},${c.y})`).join(" · ");
      padHex.textContent = `PKT ${encodeTabPadFrame(list)} (${4 + list.length * 8} B)`;
    }

    padCanvas.addEventListener("pointerdown", (e) => {
      padCanvas.setPointerCapture(e.pointerId);
      const used = new Set([...padSlots.values()].map((s) => s.n));
      let n = 0; while (used.has(n) && n < 10) n++;
      const p = pos(e);
      padSlots.set(e.pointerId, { n, x: p.x, y: p.y });
      g.fillStyle = slotColors[n % slotColors.length];
      g.beginPath(); g.arc(p.x, p.y, 5, 0, Math.PI * 2); g.fill();
      reportPad();
    });

    padCanvas.addEventListener("pointermove", (e) => {
      const s = padSlots.get(e.pointerId);
      if (!s) return;
      const p = pos(e);
      g.strokeStyle = slotColors[s.n % slotColors.length];
      g.lineWidth = 3; g.lineCap = "round";
      g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(p.x, p.y); g.stroke();
      s.x = p.x; s.y = p.y;
      reportPad();
    });

    for (const ev of ["pointerup", "pointercancel"]) {
      padCanvas.addEventListener(ev, (e) => {
        padSlots.delete(e.pointerId);
        if (reducedMotion.matches && padSlots.size === 0) g.clearRect(0, 0, padW, padH);
        reportPad();
      });
    }

    // Keyboard-accessible protocol fixture buttons
    document.getElementById("fixTouch")?.addEventListener("click", () => {
      padOut.textContent = "Fixture: Tracking ID 7 → Slot 0 at (4095, 2559)";
      padHex.textContent = `PKT ${encodeTabPadFrame([{ id: 7, x: 4095, y: 2559 }])} (12 B)`;
    });
    document.getElementById("fixRelease")?.addEventListener("click", () => {
      padSlots.clear(); g.clearRect(0, 0, padW, padH); reportPad();
    });
    document.getElementById("fixVolUp")?.addEventListener("click", () => {
      padOut.textContent = "Edge strip (22dp step) → TabPad Media Keys KEY_VOLUMEUP";
      padHex.textContent = "PKT 54 01 FE 01 (4 B)";
    });
    document.getElementById("fixVolDown")?.addEventListener("click", () => {
      padOut.textContent = "Edge strip (22dp step) → TabPad Media Keys KEY_VOLUMEDOWN";
      padHex.textContent = "PKT 54 01 FE 02 (4 B)";
    });
    document.getElementById("fixMute")?.addEventListener("click", () => {
      padOut.textContent = "Edge double-tap (<340ms) → TabPad Media Keys KEY_MUTE";
      padHex.textContent = "PKT 54 01 FE 03 (4 B)";
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((en) => { padVisible = en[0]?.isIntersecting ?? true; }).observe(padCanvas);
    }
    (function fadePad() {
      if (padVisible && !reducedMotion.matches && padW && padH) {
        g.globalCompositeOperation = "destination-out";
        g.fillStyle = "rgba(0, 0, 0, 0.045)";
        g.fillRect(0, 0, padW, padH);
        g.globalCompositeOperation = "source-over";
      }
      requestAnimationFrame(fadePad);
    })();
  }

  // --- SIG-01: Choco Editor Performance + Verified Write Flow ---
  const pedalDemo = document.getElementById("pedalDemo");
  const pedalSeg = document.getElementById("pedalSeg");
  const pedalMsg = document.getElementById("pedalMsg");
  const perfView = document.getElementById("pedalPerfView");
  const sysexView = document.getElementById("pedalSysexView");
  const sysexLog = document.getElementById("sysexLog");
  const sysexFrame = document.getElementById("sysexFrame");

  const SYSEX_STEPS = [
    { tag: "STEP 1/5", text: "Double-read 1,858 B (SysEx type 0D) → both dumps identical", hex: "F0 00 32 0D 00 00 00 00 02 0D 00 00 00 ... F7" },
    { tag: "STEP 2/5", text: "Pre-write backup #01 stored locally (ring of 20 backups)", hex: "BACKUP choco-fw031-1858B.bin · checksum OK" },
    { tag: "STEP 3/5", text: "Diff-only plan approved: Mode 9 Switch A slot 0 → CC #14 val 127", hex: "ADDR 0x000D · SLOT [01 00 01 0E 7F] (5 bytes changed)" },
    { tag: "STEP 4/5", text: "Write SysEx type 09 sent → pedal replies exact ACK frame", hex: "ACK F0 00 32 01 08 00 00 00 00 7F 01 F7" },
    { tag: "STEP 5/5", text: "Wait 2s → readback verification matches approved bytes: Saved & checked", hex: "VERIFY 1858/1858 bytes exact match · DONE" }
  ];
  let sysexIdx = 0;

  function renderSysexStep() {
    if (!sysexLog || !sysexFrame) return;
    const s = SYSEX_STEPS[sysexIdx];
    const row = document.createElement("div");
    const tag = document.createElement("span");
    tag.className = "sx-tag";
    tag.textContent = s.tag;
    row.append(tag, document.createTextNode(s.text));
    sysexLog.replaceChildren(row);
    sysexFrame.textContent = s.hex;
  }

  if (pedalDemo) {
    pedalDemo.addEventListener("click", (e) => {
      const tab = e.target.closest("[data-pedal-view]");
      if (tab) {
        const isPerf = tab.dataset.pedalView === "perf";
        pedalDemo.querySelectorAll("[data-pedal-view]").forEach((b) => {
          const on = b === tab;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", String(on));
        });
        perfView.hidden = !isPerf;
        sysexView.hidden = isPerf;
        if (!isPerf) renderSysexStep();
        return;
      }
      const sw = e.target.closest(".footswitch");
      if (sw && pedalSeg && pedalMsg) {
        pedalDemo.querySelectorAll(".footswitch").forEach((b) => {
          const on = b === sw;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", String(on));
        });
        pedalSeg.textContent = sw.dataset.seg || "0A";
        pedalMsg.textContent = sw.dataset.msg || "";
      }
    });
    document.getElementById("sysexNext")?.addEventListener("click", () => {
      sysexIdx = (sysexIdx + 1) % SYSEX_STEPS.length;
      renderSysexStep();
    });
    document.getElementById("sysexReset")?.addEventListener("click", () => {
      sysexIdx = 0;
      renderSysexStep();
    });
  }

  // --- SIG-02: Sony INZONE Buds Exact audio.py Balance + Reversible Chat Boost ---
  const fGame = document.getElementById("faderGame");
  const fChat = document.getElementById("faderChat");
  const fMic = document.getElementById("faderMic");
  const vGame = document.getElementById("valGame");
  const vChat = document.getElementById("valChat");
  const vMic = document.getElementById("valMic");
  const balOut = document.getElementById("balanceReadout");
  const boostBtn = document.getElementById("boostChatBtn");
  const inzoneNodes = document.getElementById("inzoneNodes");
  let savedBoost = null;

  function roundHalfEven(x) {
    const f = Math.floor(x), diff = x - f;
    if (diff > 0.5) return f + 1;
    if (diff < 0.5) return f;
    return f % 2 === 0 ? f : f + 1;
  }

  function calcInzoneBalance(g, c) {
    if (g === 0 && c === 0) return 50;
    if (g >= c) return 100 - roundHalfEven((50 * c) / g);
    return roundHalfEven((50 * g) / c);
  }

  function updateBoostLabel() {
    if (!boostBtn) return;
    const dict = I18N[currentLang];
    boostBtn.textContent = savedBoost ? `${dict.restoreChat} (${savedBoost.g}/${savedBoost.c})` : dict.boostChat;
    boostBtn.setAttribute("aria-pressed", String(Boolean(savedBoost)));
  }

  function syncMixer(fromUser = false) {
    if (!fGame || !fChat || !fMic) return;
    const g = Number(fGame.value), c = Number(fChat.value), m = Number(fMic.value);
    vGame.textContent = `${g}%`;
    vChat.textContent = `${c}%`;
    vMic.textContent = `${m}%`;
    const bal = calcInzoneBalance(g, c);
    const side = bal > 50 ? "GAME" : (bal < 50 ? "CHAT" : "CENTER");
    balOut.textContent = `BAL ${bal} (${side})`;
    if (fromUser && savedBoost && (Math.abs(g - 30) > 1 || Math.abs(c - 70) > 1)) {
      savedBoost = null;
      updateBoostLabel();
    }
  }

  [fGame, fChat, fMic].forEach((el) => el && el.addEventListener("input", () => syncMixer(true)));

  boostBtn?.addEventListener("click", () => {
    const g = Number(fGame.value), c = Number(fChat.value);
    if (!savedBoost) {
      savedBoost = { g, c };
      fGame.value = "30"; fChat.value = "70";
      if (inzoneNodes) inzoneNodes.textContent = `Boost Chat active (30/70) · saved ${g}/${c} for safe restore`;
    } else if (Math.abs(g - 30) <= 1 && Math.abs(c - 70) <= 1) {
      fGame.value = String(savedBoost.g); fChat.value = String(savedBoost.c);
      if (inzoneNodes) inzoneNodes.textContent = `Restored saved G/C (${savedBoost.g}/${savedBoost.c}) within ±1 tolerance`;
      savedBoost = null;
    } else {
      savedBoost = null;
      if (inzoneNodes) inzoneNodes.textContent = "Manual change detected — skipped restore to respect user volume";
    }
    syncMixer(false);
    updateBoostLabel();
  });

  document.getElementById("fixtureBalBtn")?.addEventListener("click", () => {
    savedBoost = null;
    fGame.value = "45"; fChat.value = "27";
    if (inzoneNodes) inzoneNodes.textContent = "Fixture: inzonectl balance 70 45 → Game 45%, Chat 27%";
    syncMixer(false);
    updateBoostLabel();
  });

  syncMixer(false);

  // --- SYS-02: gnome-scale-duel Blind 3-Candidate, 2-Match Bracket ---
  const duelRound = document.getElementById("duelRound");
  const duelSample = document.getElementById("duelSample");
  const duelLog = document.getElementById("duelLog");
  const duelPrevA = document.getElementById("duelPrevA");
  const duelPrevB = document.getElementById("duelPrevB");
  const duelPickA = document.getElementById("duelPickA");
  const duelPickB = document.getElementById("duelPickB");

  if (duelRound && duelSample && duelLog) {
    let candidates = [], stage = 1, finalists = [], activeCand = null;

    function initDuel() {
      const scales = [1.0, 1.25, 1.5].sort(() => Math.random() - 0.5);
      candidates = [
        { letter: "A", scale: scales[0] },
        { letter: "B", scale: scales[1] },
        { letter: "C", scale: scales[2] }
      ];
      stage = 1;
      finalists = [candidates[0], candidates[1]];
      previewCand(finalists[0]);
      updateDuelUI();
    }

    function previewCand(c) {
      activeCand = c;
      duelSample.style.fontSize = `${Math.round(13 * c.scale)}px`;
      duelLog.textContent = `Mutter ApplyMonitorsConfig(mode=1 TEST) — previewing blind candidate ${c.letter}`;
    }

    function updateDuelUI() {
      const [c1, c2] = finalists;
      duelRound.textContent = stage === 1
        ? `Match 1 of 2 · Blind Duel (${c1.letter} vs ${c2.letter}, bye: ${candidates[2].letter})`
        : `Final (2 of 2) · Blind Duel (${c1.letter} vs ${c2.letter})`;
      duelPrevA.textContent = `Preview ${c1.letter}`;
      duelPrevB.textContent = `Preview ${c2.letter}`;
      duelPickA.textContent = `Pick ${c1.letter}`;
      duelPickB.textContent = `Pick ${c2.letter}`;
      duelPrevA.disabled = duelPrevB.disabled = duelPickA.disabled = duelPickB.disabled = false;
    }

    function pickWinner(winner) {
      if (stage === 1) {
        stage = 2;
        finalists = [winner, candidates[2]];
        previewCand(finalists[0]);
        updateDuelUI();
      } else {
        duelRound.textContent = `Winner revealed: ${winner.letter} = ${Math.round(winner.scale * 100)}%`;
        const table = candidates.map((c) => `${c.letter}=${Math.round(c.scale * 100)}%`).join(", ");
        duelLog.textContent = `ApplyMonitorsConfig(mode=2 PERSISTENT) → ${Math.round(winner.scale * 100)}% (${table})`;
        duelPrevA.disabled = duelPrevB.disabled = duelPickA.disabled = duelPickB.disabled = true;
      }
    }

    duelPrevA?.addEventListener("click", () => previewCand(finalists[0]));
    duelPrevB?.addEventListener("click", () => previewCand(finalists[1]));
    duelPickA?.addEventListener("click", () => pickWinner(finalists[0]));
    duelPickB?.addEventListener("click", () => pickWinner(finalists[1]));
    document.getElementById("duelReset")?.addEventListener("click", initDuel);
    initDuel();
  }

  // --- SYS-03: ASUS Mic-Mute LED State Machine ---
  const micMuteBtn = document.getElementById("micToggleMute");
  const micVolBtn = document.getElementById("micToggleVol");
  const micPermBtn = document.getElementById("micTogglePerm");
  const micOut = document.getElementById("micOut");
  if (micMuteBtn && micVolBtn && micPermBtn && micOut) {
    let muted = false, vol = 50, perm = true, lastLed = 0;
    function syncMic() {
      micMuteBtn.textContent = muted ? "Mic: MUTED" : "Mic: LIVE";
      micMuteBtn.setAttribute("aria-pressed", String(muted));
      micVolBtn.textContent = `Vol: ${vol}%`;
      micVolBtn.setAttribute("aria-pressed", String(vol === 0));
      micPermBtn.textContent = perm ? "udev audio: GRANTED" : "udev audio: DENIED";
      micPermBtn.setAttribute("aria-pressed", String(perm));
      const target = (muted || vol === 0) ? 1 : 0;
      if (!perm) {
        micOut.textContent = `WARN write EACCES on platform::micmute/brightness · keeping brightness=${lastLed} & scheduling retry`;
      } else {
        lastLed = target;
        micOut.textContent = `LED ${target ? "ON" : "OFF"} (brightness=${target}) · pactl subscribe · 0.2s coalescing active`;
      }
    }
    micMuteBtn.addEventListener("click", () => { muted = !muted; syncMic(); });
    micVolBtn.addEventListener("click", () => { vol = vol === 50 ? 0 : 50; syncMic(); });
    micPermBtn.addEventListener("click", () => { perm = !perm; syncMic(); });
    syncMic();
  }

  // --- SYS-04: ASUS Max Fan udev/hwmon Permission Proof ---
  const fanStateBtn = document.getElementById("fanStateBtn");
  const fanGroupBtn = document.getElementById("fanGroupBtn");
  const fanRunBtn = document.getElementById("fanRunBtn");
  const fanOut = document.getElementById("fanOut");
  if (fanStateBtn && fanGroupBtn && fanRunBtn && fanOut) {
    const fanStates = ["2", "0", "1", "missing"];
    const fanLabels = { "2": "2 (auto)", "0": "0 (max)", "1": "1 (manual/unsupported)", "missing": "missing node" };
    let fIdx = 0, inFanGroup = true;
    function syncFanLabels() {
      const st = fanStates[fIdx];
      fanStateBtn.textContent = `pwm1_enable: ${fanLabels[st]}`;
      fanGroupBtn.textContent = inFanGroup ? "group fan: MEMBER" : "group fan: NOT MEMBER";
      fanGroupBtn.setAttribute("aria-pressed", String(inFanGroup));
    }
    fanStateBtn.addEventListener("click", () => { fIdx = (fIdx + 1) % fanStates.length; syncFanLabels(); });
    fanGroupBtn.addEventListener("click", () => { inFanGroup = !inFanGroup; syncFanLabels(); });
    fanRunBtn.addEventListener("click", () => {
      const st = fanStates[fIdx];
      if (st === "missing") {
        fanOut.textContent = "exit 1 · no pwm1_enable node found under asus-nb-wmi hwmon";
      } else if (!inFanGroup) {
        fanOut.textContent = "EACCES · 99-asus-fan-perms.rules grants group write only to group 'fan'";
      } else if (st === "1") {
        fanOut.textContent = "exit 2 · fallback helper only toggles 0↔2 (current value=1 untouched)";
      } else {
        const next = st === "2" ? "0" : "2";
        fIdx = fanStates.indexOf(next);
        syncFanLabels();
        fanOut.textContent = `exit 0 · wrote pwm1_enable ${st} → ${next} (unprivileged user in group 'fan')`;
      }
    });
    syncFanLabels();
  }

  // --- PIX-01: Full 28-Theme EVA Noctis Explorer (loaded from local assets/eva-themes.json) ---
  const evaCats = document.getElementById("evaCats");
  const evaSwatches = document.getElementById("evaSwatches");
  const evaTerm = document.getElementById("evaTerm");
  const evaTermName = document.getElementById("evaTermName");
  const evaTermMeta = document.getElementById("evaTermMeta");
  let evaThemes = [];
  let evaFilter = "all";

  function applyEvaTheme(t) {
    if (!evaTerm || !evaTermName || !evaTermMeta) return;
    evaTerm.style.setProperty("--t-bg", t.bg);
    evaTerm.style.setProperty("--t-sb", t.sb);
    evaTerm.style.setProperty("--t-fg", t.fg);
    evaTerm.style.setProperty("--t-cur", t.cur);
    evaTerm.style.setProperty("--t-kw", t.kw);
    evaTerm.style.setProperty("--t-st", t.st);
    evaTerm.style.setProperty("--t-cm", t.cm);
    evaTerm.style.setProperty("--t-fn", t.fn);
    evaTermName.textContent = `${t.name} (${t.ui})`;
    evaTermMeta.textContent = `bg ${t.bg} · fg ${t.fg} · cursor ${t.cur}`;
  }

  function renderEvaSwatches() {
    if (!evaSwatches || !evaThemes.length) return;
    const list = evaFilter === "all" ? evaThemes : evaThemes.filter((t) => t.cat === evaFilter);
    const frag = document.createDocumentFragment();
    list.forEach((t, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "swatch-btn";
      btn.setAttribute("aria-pressed", String(idx === 0));
      const dot = document.createElement("i");
      dot.style.background = t.cur;
      btn.append(dot, document.createTextNode(t.name));
      btn.addEventListener("click", () => {
        evaSwatches.querySelectorAll(".swatch-btn").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        applyEvaTheme(t);
      });
      frag.appendChild(btn);
    });
    evaSwatches.replaceChildren(frag);
    if (list[0]) applyEvaTheme(list[0]);
  }

  if (evaCats) {
    evaCats.addEventListener("click", (e) => {
      const b = e.target.closest("[data-eva-cat]");
      if (!b) return;
      evaFilter = b.dataset.evaCat || "all";
      evaCats.querySelectorAll("[data-eva-cat]").forEach((x) => {
        const on = x === b;
        x.classList.toggle("is-active", on);
        x.setAttribute("aria-pressed", String(on));
      });
      renderEvaSwatches();
    });
  }

  fetch("assets/eva-themes.json")
    .then((r) => (r.ok ? r.json() : []))
    .then((data) => {
      if (Array.isArray(data) && data.length) {
        evaThemes = data;
        renderEvaSwatches();
      }
    })
    .catch(() => {});

  // --- PIX-02: Pixels Wallpaper Generator Canonical Seed Switcher ---
  const pxProof = document.getElementById("pixelsProof");
  const pxImg = document.getElementById("pxImg");
  const pxCli = document.getElementById("pxCli");
  const PX_SEEDS = {
    "211": {
      src: "assets/pixels-preview.png",
      alt: "Seed 211 multi-color pixel art wallpaper generated with Pixels Wallpaper Generator",
      cli: 'python wallpaper_generator.py --seed 211 --color "#B388FF,#39FF14,#FF6A00,#00E5FF" --color-seed 5'
    },
    "7": {
      src: "assets/pixels-rainbow.png",
      alt: "Seed 7 rainbow gradient pixel art wallpaper generated with Pixels Wallpaper Generator",
      cli: "python wallpaper_generator.py --seed 7 --rainbow"
    }
  };
  if (pxProof && pxImg && pxCli) {
    pxProof.addEventListener("click", (e) => {
      const b = e.target.closest("[data-px-seed]");
      if (!b) return;
      const cfg = PX_SEEDS[b.dataset.pxSeed];
      if (!cfg) return;
      pxProof.querySelectorAll("[data-px-seed]").forEach((x) => {
        const on = x === b;
        x.classList.toggle("is-active", on);
        x.setAttribute("aria-pressed", String(on));
      });
      pxImg.src = cfg.src;
      pxImg.alt = cfg.alt;
      pxCli.textContent = cfg.cli;
    });
    document.getElementById("pxCopyCli")?.addEventListener("click", async (e) => {
      if (!navigator.clipboard) return;
      try {
        await navigator.clipboard.writeText(pxCli.textContent || "");
        const btn = e.currentTarget;
        const orig = I18N[currentLang].copyCli;
        btn.textContent = I18N[currentLang].copied;
        setTimeout(() => { btn.textContent = orig; }, 1500);
      } catch {}
    });
  }

  // Copy git clone buttons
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
  buildMatrix();
})();
