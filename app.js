(() => {
  // Set your handles here once created to activate donation cards automatically:
  const FUNDING_CONFIG = {
    kofi: "",      // e.g. "raveneibu" -> https://ko-fi.com/raveneibu
    cafecito: ""   // e.g. "raveneibu" -> https://cafecito.app/raveneibu
  };

  const I18N = {
    en: {
      skip: "Skip to projects",
      navFeatured: "Featured",
      navProjects: "All Projects",
      navStack: "Craft",
      navSupport: "Support",
      location: "San Luis, Argentina · Open Source",
      heroTitle: "Free tools bridging Linux, Android & hardware.",
      heroSub: "I\u2019m <strong>Agustín Arce Martínez</strong> (<span class=\"mono\">RavenEibu</span>). I build scratch-your-own-itch software: low-latency virtual input drivers, Web MIDI pedal editors, PipeWire audio integrations, and pure-black OLED themes \u2014 all 100% open source.",
      ctaExplore: "Explore projects",
      ctaChoco: "Try Choco Editor \u2197",
      metricRepos: "Public projects",
      metricFocus: "Core focus",
      metricLicense: "License ethos",
      canvasHint: "Click seed to mutate",
      featuredKicker: "01 / FLAGSHIPS",
      featuredTitle: "Featured Projects",
      featuredDesc: "The main tools I actively build and maintain \u2014 engineered for low latency, safety, and native system integration.",
      badgeHardware: "Android + Linux",
      badgeLiveApp: "Live Web App",
      badgeAudio: "Linux Audio",
      tabpadDesc: "Turns any Android tablet into a plug-and-play native Linux multitouch touchpad recognized by <code>libinput</code> and GNOME. Supports ultra-low-latency Wi-Fi UDP with LAN auto-discovery, USB via ADB, and Bluetooth RFCOMM fallback, plus edge volume/mute gestures, palm rejection, imperceptible OLED pixel-shift, and live OpenRGB perimeter sync.",
      chocoDesc: "Unofficial zero-install browser editor for the <strong>M-VAVE Chocolate</strong> MIDI footswitch. Runs 100% locally via Web MIDI &amp; SysEx with built-in effect pickers (Helix, Quad Cortex, HeadRush), double-read verification, automatic backups, and safe diff-only writes.",
      inzoneDesc: "Userspace PipeWire/WirePlumber integration for the Sony INZONE Buds PC-mode USB dongle. Exposes simultaneous Game, Chat, and Mic endpoints with friendly GNOME names, linked hardware volume keys preserving Game/Chat balance, a native GTK4 mixer, tray icon, and CI-built Arch &amp; Debian packages.",
      viewCode: "View on GitHub \u2197",
      launchApp: "Open Web App \u2197",
      sourceCode: "Source \u2197",
      catalogKicker: "02 / CATALOG",
      catalogTitle: "All Public Projects",
      filterAll: "All (8)",
      filterLinux: "Linux & Hardware",
      filterAudio: "Audio & MIDI",
      filterVisuals: "Visuals & Themes",
      stackKicker: "03 / CRAFT",
      stackTitle: "How I Build",
      stackDesc: "Small, dependable tools that talk directly to the OS and hardware \u2014 avoiding heavy abstractions when native interfaces do it better.",
      craft1Title: "Linux & Hardware Internals",
      craft1Desc: "Userspace input and hardware bridges using <code>uinput</code>, <code>udev</code>, <code>systemd</code> user services, <code>hwmon</code>, <code>asus-nb-wmi</code>, BlueZ <code>sd-bus</code>, and Mutter DBus.",
      craft2Title: "Low-Latency Protocols & Audio",
      craft2Desc: "Real-time UDP/TCP transports, Web MIDI with SysEx verification, PipeWire &amp; WirePlumber audio routing, and OpenRGB SDK synchronization.",
      craft3Title: "Native Interfaces & OLED Design",
      craft3Desc: "Android Kotlin (Material 3), GNOME GTK4/libadwaita apps, pure-black OLED themes, and deterministic procedural visuals in Python.",
      supportKicker: "04 / OPEN SOURCE",
      supportTitle: "Free forever, built for the community.",
      supportDesc: "Every tool on this page is open source on GitHub with no paywalls or telemetry. If TabPad, Choco Editor, or any other project saved you time or upgraded your setup, starring a repo or supporting development helps keep updates coming.",
      footerNote: "Hosted on GitHub Pages · Zero trackers",
      supportGithubTitle: "Follow & Star on GitHub",
      supportGithubSub: "Explore all repositories, releases, and source code",
      supportChocoTitle: "Launch Choco Editor",
      supportChocoSub: "Web MIDI editor live right here on GitHub Pages",
      supportKofiTitle: "Support on Ko-fi (International)",
      supportKofiSub: "Buy me a coffee in USD via PayPal or card",
      supportCafeTitle: "Invitame un Cafecito (Argentina)",
      supportCafeSub: "Apoyo local en pesos vía Mercado Pago"
    },
    es: {
      skip: "Ir a los proyectos",
      navFeatured: "Destacados",
      navProjects: "Proyectos",
      navStack: "Enfoque",
      navSupport: "Apoyar",
      location: "San Luis, Argentina · Open Source",
      heroTitle: "Herramientas libres entre Linux, Android y hardware.",
      heroSub: "Soy <strong>Agustín Arce Martínez</strong> (<span class=\"mono\">RavenEibu</span>). Creo herramientas para resolver problemas reales: drivers virtuales de baja latencia, editores Web MIDI, integraciones PipeWire y temas OLED en negro puro \u2014 todo 100% open source.",
      ctaExplore: "Ver proyectos",
      ctaChoco: "Abrir Choco Editor \u2197",
      metricRepos: "Proyectos públicos",
      metricFocus: "Foco principal",
      metricLicense: "Licencia",
      canvasHint: "Tocá seed para mutar",
      featuredKicker: "01 / PRINCIPALES",
      featuredTitle: "Proyectos Destacados",
      featuredDesc: "Las herramientas principales que diseño y mantengo \u2014 pensadas para baja latencia, seguridad e integración nativa con el sistema.",
      badgeHardware: "Android + Linux",
      badgeLiveApp: "App Web Activa",
      badgeAudio: "Audio Linux",
      tabpadDesc: "Convierte cualquier tablet Android en un trackpad multitouch nativo de Linux reconocido por <code>libinput</code> y GNOME. Incluye Wi-Fi UDP de baja latencia con autodescubrimiento en LAN, USB por ADB y respaldo Bluetooth RFCOMM, además de volumen/mute en el borde, rechazo de palma, pixel-shift OLED imperceptible y sync en vivo con OpenRGB.",
      chocoDesc: "Editor web no oficial y sin instalación para el pedal MIDI <strong>M-VAVE Chocolate</strong>. Corre 100% local en el navegador con Web MIDI y SysEx, selectores de efectos (Helix, Quad Cortex, HeadRush), doble lectura de verificación, backups automáticos y escritura segura.",
      inzoneDesc: "Integración PipeWire/WirePlumber para el dongle USB de los Sony INZONE Buds en modo PC. Expone salidas Game, Chat y Mic simultáneas con nombres claros en GNOME, teclas de volumen vinculadas conservando el balance, mezclador nativo GTK4, ícono en bandeja y paquetes Arch y Debian por CI.",
      viewCode: "Ver en GitHub \u2197",
      launchApp: "Abrir App Web \u2197",
      sourceCode: "Código \u2197",
      catalogKicker: "02 / CATÁLOGO",
      catalogTitle: "Todos los Proyectos Públicos",
      filterAll: "Todos (8)",
      filterLinux: "Linux y Hardware",
      filterAudio: "Audio y MIDI",
      filterVisuals: "Visuales y Temas",
      stackKicker: "03 / ENFOQUE",
      stackTitle: "Cómo Trabajo",
      stackDesc: "Herramientas chicas y confiables que hablan directo con el sistema operativo y el hardware, evitando capas pesadas cuando las interfaces nativas rinden mejor.",
      craft1Title: "Internals de Linux y Hardware",
      craft1Desc: "Puentes de entrada y hardware en userspace con <code>uinput</code>, <code>udev</code>, servicios <code>systemd</code> de usuario, <code>hwmon</code>, <code>asus-nb-wmi</code>, BlueZ <code>sd-bus</code> y Mutter DBus.",
      craft2Title: "Protocolos de Baja Latencia y Audio",
      craft2Desc: "Transportes UDP/TCP en tiempo real, Web MIDI con verificación SysEx, ruteo de audio en PipeWire/WirePlumber y sincronización por OpenRGB SDK.",
      craft3Title: "Interfaces Nativas y Diseño OLED",
      craft3Desc: "Apps Android en Kotlin (Material 3), escritorio GNOME en GTK4/libadwaita, temas en negro puro OLED y gráficos procedurales determinísticos en Python.",
      supportKicker: "04 / OPEN SOURCE",
      supportTitle: "Gratis para siempre, hecho para la comunidad.",
      supportDesc: "Cada herramienta de esta página es open source en GitHub, sin paywalls ni rastreadores. Si TabPad, Choco Editor o algún otro proyecto te ahorró tiempo o mejoró tu setup, dejar una estrella o apoyar el desarrollo ayuda a seguir sacando mejoras.",
      footerNote: "Alojado en GitHub Pages · Cero trackers",
      supportGithubTitle: "Seguir y dejar estrella en GitHub",
      supportGithubSub: "Explorá todos los repositorios, releases y código fuente",
      supportChocoTitle: "Abrir Choco Editor",
      supportChocoSub: "Editor Web MIDI funcionando directo en GitHub Pages",
      supportKofiTitle: "Apoyar en Ko-fi (Internacional)",
      supportKofiSub: "Invitame un café en USD por PayPal o tarjeta",
      supportCafeTitle: "Invitame un Cafecito (Argentina)",
      supportCafeSub: "Apoyo local en pesos vía Mercado Pago"
    }
  };

  const PROJECTS = [
    {
      name: "TabPad",
      repo: "tabpad",
      category: "linux",
      lang: "Kotlin · C",
      langColor: "#A97BFF",
      iconThumb: "assets/tabpad-icon.png",
      tags: ["uinput", "Wi-Fi UDP ~2ms", "USB", "Bluetooth", "OpenRGB"],
      desc: {
        en: "Native Linux multitouch trackpad powered by any Android tablet, with OLED anti-burn-in, edge volume/mute, palm rejection, and OpenRGB sync.",
        es: "Trackpad multitouch nativo para Linux usando una tablet Android, con protección OLED, volumen/mute en el borde, rechazo de palma y sync OpenRGB."
      }
    },
    {
      name: "Choco Editor",
      repo: "choco-editor",
      liveUrl: "https://raveneibu.github.io/choco-editor/",
      category: "audio",
      lang: "HTML · JS",
      langColor: "#e34c26",
      tags: ["Web MIDI", "SysEx", "M-VAVE Chocolate", "Zero Install"],
      desc: {
        en: "Browser-based Web MIDI editor for the M-VAVE Chocolate footswitch with presets, Helix/Quad Cortex/HeadRush pickers, and read-back verification.",
        es: "Editor Web MIDI en el navegador para el pedal M-VAVE Chocolate con presets, selectores Helix/Quad Cortex/HeadRush y verificación por doble lectura."
      }
    },
    {
      name: "Sony INZONE Buds for Linux",
      repo: "sony-inzone-buds-linux",
      category: "audio",
      lang: "Python · GTK4",
      langColor: "#3572A5",
      tags: ["PipeWire", "WirePlumber", "GTK4", "Arch & Debian"],
      desc: {
        en: "PipeWire integration and GTK4 Game/Chat balance mixer for Sony INZONE Buds PC-mode USB dongle, with tray icon and automated Linux packages.",
        es: "Integración PipeWire y mezclador GTK4 Game/Chat para el dongle USB de Sony INZONE Buds en modo PC, con ícono de bandeja y paquetes Arch/Debian."
      }
    },
    {
      name: "EVA Noctis",
      repo: "eva-noctis",
      category: "visuals",
      lang: "VS Code · Terminals",
      langColor: "#39ff14",
      thumb: "assets/eva-noctis-preview.png",
      tags: ["28 Themes", "5 OLED", "High Contrast", "Evangelion"],
      swatches: [
        { label: "EVA-01", bg: "#0d0620", fg: "#ece4ff", acc: "#39ff14" },
        { label: "EVA-02", bg: "#150409", fg: "#ffe9e4", acc: "#ffe100" },
        { label: "MAGI", bg: "#0a0604", fg: "#ffc27a", acc: "#ffb000" },
        { label: "Ramiel", bg: "#020a1f", fg: "#cfe0ff", acc: "#3ad9ff" },
        { label: "OLED", bg: "#000000", fg: "#e4dcf5", acc: "#39ff14" }
      ],
      desc: {
        en: "28 vivid Evangelion-inspired color themes built on Noctis — 12 dark, 9 light, 2 high contrast, and 5 pure-black OLED themes for editors and terminals.",
        es: "28 temas de color inspirados en Evangelion sobre Noctis: 12 oscuros, 9 claros, 2 alto contraste y 5 OLED en negro puro para editores y terminales."
      }
    },
    {
      name: "gnome-scale-duel",
      repo: "gnome-scale-duel",
      category: "linux",
      lang: "Python · GTK4",
      langColor: "#3572A5",
      tags: ["GNOME/Wayland", "Mutter DBus", "libadwaita", "EDID"],
      desc: {
        en: "Blind single-elimination bracket app to find your ideal GNOME/Wayland monitor scale using real live Mutter DisplayConfig transitions.",
        es: "App GTK4/libadwaita de duelos a ciegas por eliminación directa para elegir el mejor escalado de pantalla en GNOME/Wayland vía Mutter DBus real."
      }
    },
    {
      name: "Pixels Wallpaper Generator",
      repo: "pixels-wallpaper-generator",
      category: "visuals",
      lang: "Python · Pillow",
      langColor: "#3572A5",
      thumb: "assets/pixels-preview.png",
      tags: ["8K (4320p)", "Deterministic Seed", "NumPy", "CLI"],
      desc: {
        en: "Seeded pseudo-random pixel art wallpaper generator outputting up to 8K resolution with customizable dot color, rainbow gradients, density, and shading.",
        es: "Generador determinístico de fondos pixel art hasta 8K (4320p) con semilla reproducible, gradientes arcoíris y control total de densidad y sombreado."
      }
    },
    {
      name: "ASUS Mic-Mute LED Driver",
      repo: "asus-microphone-mute-light-driver",
      category: "linux",
      lang: "Shell · systemd",
      langColor: "#89e051",
      tags: ["asus-nb-wmi", "udev", "PipeWire", "Unprivileged"],
      desc: {
        en: "Event-driven unprivileged Linux userspace service syncing the ASUS keyboard mic-mute LED with live PipeWire/PulseAudio or ALSA capture state.",
        es: "Servicio Linux sin privilegios orientado a eventos que sincroniza el LED de silencio de micrófono en notebooks ASUS con PipeWire/PulseAudio o ALSA."
      }
    },
    {
      name: "ASUS Fan Control Driver",
      repo: "asus-fan-control-driver",
      category: "linux",
      lang: "Shell · udev",
      langColor: "#89e051",
      tags: ["asus-nb-wmi", "hwmon PWM", "Safe udev"],
      desc: {
        en: "Self-contained Linux installer setting safe udev permissions and a user-space max-fan PWM toggler for ASUS laptops without full root access.",
        es: "Instalador Linux autocontenido con reglas udev seguras y controlador PWM en userspace para alternar ventiladores al máximo en notebooks ASUS."
      }
    }
  ];

  // State
  const themes = ["oled", "dark", "light"];
  const browserLang = (navigator.language || "en").toLowerCase().startsWith("es") ? "es" : "en";
  let currentLang = localStorage.getItem("re_lang") || browserLang;
  if (!I18N[currentLang]) currentLang = "en";

  let currentTheme = localStorage.getItem("re_theme") || "oled";
  if (!themes.includes(currentTheme)) currentTheme = "oled";

  let currentFilter = "all";
  let currentSeed = 211;

  const root = document.documentElement;
  const langBtn = document.getElementById("langToggle");
  const themeBtn = document.getElementById("themeToggle");
  const grid = document.getElementById("projectGrid");
  const supportEl = document.getElementById("supportActions");
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  function applyTheme(t) {
    currentTheme = t;
    root.setAttribute("data-theme", t);
    localStorage.setItem("re_theme", t);
    themeBtn.textContent = t.toUpperCase();
    const metaTheme = document.querySelector("meta[name=theme-color]");
    if (metaTheme) {
      metaTheme.setAttribute("content", t === "light" ? "#f6f7f9" : (t === "dark" ? "#0d1117" : "#000000"));
    }
    drawMatrix(currentSeed);
  }

  function applyLang(lang) {
    currentLang = lang;
    root.setAttribute("lang", lang);
    localStorage.setItem("re_lang", lang);
    langBtn.textContent = lang === "en" ? "ES" : "EN";

    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    renderProjects();
    renderSupport();
  }

  function renderProjects() {
    const dict = I18N[currentLang];
    const items = currentFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === currentFilter);

    grid.innerHTML = items.map((p) => {
      const media = p.thumb
        ? `<img class="project-thumb" src="${p.thumb}" alt="${p.name} preview" loading="lazy">`
        : p.iconThumb
          ? `<div class="project-thumb--icon"><img src="${p.iconThumb}" alt="${p.name} icon" loading="lazy"></div>`
          : "";

      const swatches = p.swatches
        ? `<div class="swatch-row">${p.swatches.map((s) =>
            `<span class="swatch-chip" style="--swatch-bg:${s.bg};--swatch-fg:${s.fg};--swatch-acc:${s.acc}"><i></i>${s.label}</span>`
          ).join("")}</div>`
        : "";

      const liveBtn = p.liveUrl
        ? `<a class="link-btn link-btn--primary" href="${p.liveUrl}" target="_blank" rel="noopener noreferrer">${dict.launchApp}</a>`
        : "";

      return `
        <article class="project-card">
          ${media}
          <div class="project-body">
            <div class="card-top">
              <span class="lang-tag mono"><i class="lang-dot" style="--c:${p.langColor}"></i>${p.lang}</span>
            </div>
            <h3>${p.name}</h3>
            <p>${p.desc[currentLang]}</p>
            ${swatches}
            <ul class="chip-list mono">${p.tags.map((t) => `<li>${t}</li>`).join("")}</ul>
            <div class="card-actions">
              ${liveBtn}
              <a class="link-btn" href="https://github.com/RavenEibu/${p.repo}" target="_blank" rel="noopener noreferrer">${p.liveUrl ? dict.sourceCode : dict.viewCode}</a>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderSupport() {
    const dict = I18N[currentLang];
    const cards = [];

    if (FUNDING_CONFIG.kofi) {
      cards.push(`
        <a class="support-btn" href="https://ko-fi.com/${FUNDING_CONFIG.kofi}" target="_blank" rel="noopener noreferrer">
          <span>${dict.supportKofiTitle}<small>${dict.supportKofiSub}</small></span>
          <span class="mono">Ko-fi &#8599;</span>
        </a>
      `);
    }

    if (FUNDING_CONFIG.cafecito) {
      cards.push(`
        <a class="support-btn" href="https://cafecito.app/${FUNDING_CONFIG.cafecito}" target="_blank" rel="noopener noreferrer">
          <span>${dict.supportCafeTitle}<small>${dict.supportCafeSub}</small></span>
          <span class="mono">Cafecito &#8599;</span>
        </a>
      `);
    }

    cards.push(`
      <a class="support-btn" href="https://github.com/RavenEibu" target="_blank" rel="noopener noreferrer">
        <span>${dict.supportGithubTitle}<small>${dict.supportGithubSub}</small></span>
        <span class="mono">GitHub &#8599;</span>
      </a>
    `);

    if (!FUNDING_CONFIG.kofi && !FUNDING_CONFIG.cafecito) {
      cards.push(`
        <a class="support-btn" href="https://raveneibu.github.io/choco-editor/" target="_blank" rel="noopener noreferrer">
          <span>${dict.supportChocoTitle}<small>${dict.supportChocoSub}</small></span>
          <span class="mono">Live &#8599;</span>
        </a>
      `);
    }

    supportEl.innerHTML = cards.join("");
  }

  // Seeded dot-matrix canvas (homage to pixels-wallpaper-generator)
  function mulberry32(a) {
    return function() {
      let t = a += 0x6D2B79F5;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function drawMatrix(seed) {
    const canvas = document.getElementById("dotCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const rand = mulberry32(seed);

    ctx.fillStyle = currentTheme === "light" ? "#0b1020" : "#020306";
    ctx.fillRect(0, 0, w, h);

    const palettes = [
      ["#22d3ee", "#a855f7", "#39ff14", "#ff6a00"],
      ["#00e5ff", "#ff2e88", "#ffd400", "#b388ff"],
      ["#39ff14", "#b388ff", "#ff6a00", "#00e5ff"],
      ["#ffb000", "#ff3b30", "#39ff14", "#22d3ee"]
    ];
    const pal = palettes[seed % palettes.length];
    const step = 16;
    const pad = 16;

    for (let y = pad; y <= h - pad; y += step) {
      for (let x = pad; x <= w - pad; x += step) {
        if (rand() > 0.52) continue;
        const shade = 0.35 + rand() * 0.65;
        const color = pal[Math.floor(rand() * pal.length)];
        const radius = 2.1 + rand() * 1.9;
        ctx.globalAlpha = shade;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  // Wire controls
  langBtn.addEventListener("click", () => {
    applyLang(currentLang === "en" ? "es" : "en");
  });

  themeBtn.addEventListener("click", () => {
    const next = themes[(themes.indexOf(currentTheme) + 1) % themes.length];
    applyTheme(next);
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      currentFilter = btn.getAttribute("data-filter") || "all";
      renderProjects();
    });
  });

  const reseedBtn = document.getElementById("reseedBtn");
  const seedValue = document.getElementById("seedValue");
  if (reseedBtn && seedValue) {
    reseedBtn.addEventListener("click", () => {
      currentSeed = Math.floor(10 + Math.random() * 980);
      seedValue.textContent = String(currentSeed);
      drawMatrix(currentSeed);
    });
  }

  applyTheme(currentTheme);
  applyLang(currentLang);
})();
