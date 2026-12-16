(() => {
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} }
  };

  const I18N = {
    en: {
      skipMain: "Skip to main content",
      navLabel: "Primary navigation",
      navBench: "On the Bench",
      navPaths: "Signal Paths",
      navIndex: "Module Index",
      navSupport: "Support",
      location: "San Luis, Argentina · Open-Source Bench",
      heroTitle: "Hardware, talking to Linux.",
      heroSubParts: [
        "I’m ", { tag: "strong", text: "Agustín Arce Martínez" }, " (",
        { tag: "span", cls: "mono", text: "@RavenEibu" },
        "). I build free, unprivileged tools that talk straight to native OS and hardware interfaces: virtual multitouch trackpads, Web MIDI pedal editors, PipeWire audio mixers, and pure-black OLED themes."
      ],
      ctaBench: "See the bench",
      canvasHint: "Move pointer or reseed",
      benchKicker: "01 / ON THE BENCH",
      benchTitle: "Flagship Modules",
      benchDesc: "Three interactive hardware bridges — try each live panel directly in the browser.",
      tabpadProblem: "Your tablet sits idle on the desk; your desktop has no multitouch trackpad.",
      tabpadDescParts: [
        "Turns any Android tablet into a plug-and-play native Linux touchpad recognized directly by ",
        { tag: "code", text: "libinput" },
        " and GNOME. Streams 10-finger MT-B over Wi-Fi UDP (~2 ms RTT on LAN), USB (<1 ms), or Bluetooth RFCOMM fallback, with edge volume/mute, palm rejection, imperceptible OLED pixel-shift, and OpenRGB perimeter sync."
      ],
      chocoProblem: "Reprogramming a MIDI footswitch shouldn’t require a closed mobile app.",
      chocoDescParts: [
        "Unofficial zero-install browser editor for the ",
        { tag: "strong", text: "M-VAVE Chocolate" },
        " MIDI pedal. Runs 100% locally via Web MIDI & SysEx with effect pickers for Helix, Quad Cortex, and HeadRush, double-read verification, automatic pre-write backups, and safe diff-only writes."
      ],
      inzoneProblem: "Dual Game/Chat USB endpoints work on Windows, but Linux sees raw pro-audio channels.",
      inzoneDescParts: [
        "Unofficial userspace PipeWire/WirePlumber integration for the Sony INZONE Buds PC-mode USB dongle (",
        { tag: "code", text: "054c:0ec2" },
        "). Exposes simultaneous Game, Chat, and Mic endpoints with friendly GNOME names, linked hardware volume keys preserving Game/Chat balance, a native GTK4 mixer, tray icon, and CI-built Arch & Debian packages."
      ],
      specTransport: "LINK",
      specInput: "INPUT",
      specDisplay: "DISPLAY",
      specLicense: "LICENSE",
      specSafety: "SAFETY",
      specPresets: "PRESETS",
      specPkg: "PACKAGES",
      viewGithub: "View on GitHub ↗",
      launchChoco: "Open Web App ↗",
      sourceCode: "Source ↗",
      copyClone: "Copy clone",
      copied: "Copied",
      padNote: "Browser multitouch demo",
      padIdle: "0 contacts — touch or drag inside",
      pedalHint: "Click switches A–D to preview MIDI bindings",
      mixerHint: "Drag faders to simulate PipeWire Game/Chat balance",
      pathsKicker: "02 / ARCHITECTURE",
      pathsTitle: "Signal Paths",
      pathsDesc: "Every project talks straight to native OS and hardware layers — minimal hops, unprivileged by default, verified before writing.",
      indexKicker: "03 / MODULE INDEX",
      indexTitle: "All Open-Source Projects",
      filterLegend: "Filter projects by category",
      categories: {
        all: "All",
        sys: "SYS · Linux & Hardware",
        sig: "SIG · Audio & MIDI",
        pix: "PIX · Visuals & Themes"
      },
      showingCount: (n) => `Showing ${n} of 8 public modules`,
      supportKicker: "04 / OPEN SOURCE & SUPPORT",
      supportTitle: "Free forever, built for the community.",
      supportDesc: "Every project on this bench is open source on GitHub with no paywalls or telemetry. If TabPad, Choco Editor, or any other tool saved you time or upgraded your setup, starring a repo or buying a coffee helps keep updates coming.",
      kofiTitle: "Support on Ko-fi (International)",
      kofiSub: "USD via PayPal or card · 0% platform fee",
      cafeTitle: "Invitame un Cafecito (Argentina)",
      cafeSub: "Local support in ARS via Mercado Pago",
      ghSupportTitle: "Follow & Star on GitHub",
      ghSupportSub: "Source code, releases, and issue trackers",
      footerNote: "Hosted on GitHub Pages · Zero trackers · Zero external fonts",
      projects: {
        "tabpad": "Turn an Android tablet into a native Linux multitouch trackpad over Wi-Fi UDP (~2 ms RTT), USB (<1 ms), or Bluetooth RFCOMM, with OLED burn-in protection and OpenRGB sync.",
        "gnome-scale-duel": "GTK4/libadwaita app for comparing GNOME Wayland display scales in blind single-elimination trials via real live Mutter DisplayConfig switching.",
        "asus-microphone-mute-light-driver": "Event-driven unprivileged Linux systemd user service synchronizing ASUS laptop mic-mute keyboard LEDs with PipeWire, PulseAudio, or ALSA capture state.",
        "asus-fan-control-driver": "Unprivileged Linux user-space max-fan PWM toggle installer for supported ASUS notebooks using safe udev rules and hwmon controls.",
        "choco-editor": "Unofficial zero-install browser editor for the M-VAVE Chocolate MIDI footswitch with Helix/Quad Cortex/HeadRush pickers and verified SysEx writes.",
        "sony-inzone-buds-linux": "PipeWire/WirePlumber integration and native GTK4 Game/Chat mixer for the Sony INZONE Buds PC-mode USB dongle, with Arch & Debian CI packages.",
        "eva-noctis": "28 vivid Evangelion-inspired Noctis color themes for VS Code and terminals — 12 dark, 9 light, 2 high contrast, and 5 pure-black OLED variants.",
        "pixels-wallpaper-generator": "Deterministic seeded pixel-art wallpaper generator outputting up to 8K (4320p) with customizable colors, rainbow gradients, dot density, and shading."
      }
    },
    es: {
      skipMain: "Ir al contenido principal",
      navLabel: "Navegación principal",
      navBench: "En el Banco",
      navPaths: "Flujo de Señal",
      navIndex: "Índice de Módulos",
      navSupport: "Apoyar",
      location: "San Luis, Argentina · Banco Open-Source",
      heroTitle: "El hardware, hablando con Linux.",
      heroSubParts: [
        "Soy ", { tag: "strong", text: "Agustín Arce Martínez" }, " (",
        { tag: "span", cls: "mono", text: "@RavenEibu" },
        "). Construyo herramientas libres y sin privilegios que hablan directo con el sistema y el hardware: trackpads multitouch virtuales, editores Web MIDI, mezcladores PipeWire y temas OLED en negro puro."
      ],
      ctaBench: "Ver el banco",
      canvasHint: "Mové el cursor o cambiá el seed",
      benchKicker: "01 / EN EL BANCO",
      benchTitle: "Módulos Principales",
      benchDesc: "Tres puentes interactivos de hardware — probá cada panel en vivo desde el navegador.",
      tabpadProblem: "Tu tablet queda quieta en el escritorio; tu PC no tiene trackpad multitouch.",
      tabpadDescParts: [
        "Convierte cualquier tablet Android en un trackpad nativo de Linux plug-and-play reconocido por ",
        { tag: "code", text: "libinput" },
        " y GNOME. Transmite 10 dedos MT-B por Wi-Fi UDP (~2 ms RTT en LAN), USB (<1 ms) o respaldo Bluetooth RFCOMM, con volumen/mute en el borde, rechazo de palma, pixel-shift OLED imperceptible y sync con OpenRGB."
      ],
      chocoProblem: "Reprogramar un pedal MIDI no debería depender de una app cerrada de celular.",
      chocoDescParts: [
        "Editor web no oficial y sin instalación para el pedal MIDI ",
        { tag: "strong", text: "M-VAVE Chocolate" },
        ". Corre 100% local con Web MIDI y SysEx, selectores de efectos (Helix, Quad Cortex, HeadRush), verificación por doble lectura, backup automático previo y escritura segura solo de cambios."
      ],
      inzoneProblem: "Los canales duales Game/Chat USB andan en Windows, pero Linux ve canales pro-audio crudos.",
      inzoneDescParts: [
        "Integración no oficial en userspace PipeWire/WirePlumber para el dongle USB modo PC de Sony INZONE Buds (",
        { tag: "code", text: "054c:0ec2" },
        "). Expone salidas Game, Chat y Mic simultáneas con nombres claros en GNOME, teclas de volumen vinculadas conservando el balance, mezclador nativo GTK4, ícono en bandeja y paquetes Arch y Debian."
      ],
      specTransport: "ENLACE",
      specInput: "ENTRADA",
      specDisplay: "PANTALLA",
      specLicense: "LICENCIA",
      specSafety: "SEGURIDAD",
      specPresets: "PRESETS",
      specPkg: "PAQUETES",
      viewGithub: "Ver en GitHub ↗",
      launchChoco: "Abrir App Web ↗",
      sourceCode: "Código ↗",
      copyClone: "Copiar clone",
      copied: "Copiado",
      padNote: "Demo multitouch en navegador",
      padIdle: "0 contactos — tocá o arrastrá adentro",
      pedalHint: "Tocá los switches A–D para previsualizar mensajes MIDI",
      mixerHint: "Mové los faders para simular el balance Game/Chat de PipeWire",
      pathsKicker: "02 / ARQUITECTURA",
      pathsTitle: "Flujo de Señal",
      pathsDesc: "Cada proyecto habla directo con las capas nativas del SO y el hardware — pocos saltos, sin root por defecto y verificado antes de escribir.",
      indexKicker: "03 / ÍNDICE DE MÓDULOS",
      indexTitle: "Todos los Proyectos Open-Source",
      filterLegend: "Filtrar proyectos por categoría",
      categories: {
        all: "Todos",
        sys: "SYS · Linux y Hardware",
        sig: "SIG · Audio y MIDI",
        pix: "PIX · Visuales y Temas"
      },
      showingCount: (n) => `Mostrando ${n} de 8 módulos públicos`,
      supportKicker: "04 / OPEN SOURCE Y APOYO",
      supportTitle: "Gratis para siempre, hecho para la comunidad.",
      supportDesc: "Cada proyecto de este banco es open source en GitHub, sin paywalls ni rastreadores. Si TabPad, Choco Editor o alguna otra herramienta te ahorró tiempo o mejoró tu setup, dejar una estrella o invitar un café ayuda a seguir sumando mejoras.",
      kofiTitle: "Apoyar en Ko-fi (Internacional)",
      kofiSub: "USD por PayPal o tarjeta · 0% comisión de plataforma",
      cafeTitle: "Invitame un Cafecito (Argentina)",
      cafeSub: "Apoyo local en pesos vía Mercado Pago",
      ghSupportTitle: "Seguir y dejar estrella en GitHub",
      ghSupportSub: "Código fuente, releases y reportes de bugs",
      footerNote: "Alojado en GitHub Pages · Cero trackers · Cero fuentes externas",
      projects: {
        "tabpad": "Convierte una tablet Android en un trackpad multitouch nativo de Linux por Wi-Fi UDP (~2 ms RTT), USB (<1 ms) o Bluetooth RFCOMM, con protección OLED y sync OpenRGB.",
        "gnome-scale-duel": "App GTK4/libadwaita para comparar escalados de pantalla en GNOME Wayland con duelos a ciegas por eliminación directa vía Mutter DisplayConfig real.",
        "asus-microphone-mute-light-driver": "Servicio Linux systemd de usuario sin privilegios que sincroniza el LED de silencio de micrófono en notebooks ASUS con PipeWire, PulseAudio o ALSA.",
        "asus-fan-control-driver": "Instalador Linux en userspace para alternar ventiladores al máximo en notebooks ASUS compatibles usando reglas udev seguras y controles hwmon PWM.",
        "choco-editor": "Editor web no oficial sin instalación para el pedal MIDI M-VAVE Chocolate con selectores Helix/Quad Cortex/HeadRush y escritura SysEx verificada.",
        "sony-inzone-buds-linux": "Integración PipeWire/WirePlumber y mezclador nativo GTK4 Game/Chat para el dongle USB modo PC de Sony INZONE Buds, con paquetes Arch y Debian.",
        "eva-noctis": "28 temas de color Noctis inspirados en Evangelion para VS Code y terminales: 12 oscuros, 9 claros, 2 alto contraste y 5 OLED en negro puro.",
        "pixels-wallpaper-generator": "Generador determinístico de fondos pixel-art hasta 8K (4320p) con semilla reproducible, gradientes arcoíris y control total de densidad y sombreado."
      }
    }
  };

  function setRichText(el, parts) {
    if (!el) return;
    const frag = document.createDocumentFragment();
    for (const p of parts) {
      if (typeof p === "string") {
        frag.appendChild(document.createTextNode(p));
      } else {
        const node = document.createElement(p.tag);
        if (p.cls) node.className = p.cls;
        node.textContent = p.text;
        frag.appendChild(node);
      }
    }
    el.replaceChildren(frag);
  }

  // Theme & Language state
  const themes = ["oled", "dark", "light"];
  const browserLang = (navigator.language || "en").toLowerCase().startsWith("es") ? "es" : "en";
  const savedLang = store.get("re_lang");
  let currentLang = ["en", "es"].includes(savedLang) ? savedLang : browserLang;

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

    for (const row of rows) {
      row.hidden = !matches(row, selected);
    }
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

    langBtn.textContent = lang.toUpperCase();
    langBtn.setAttribute(
      "aria-label",
      lang === "en" ? "Language: EN. Switch to Spanish" : "Idioma: ES. Cambiar a inglés"
    );

    const nav = document.getElementById("primaryNav");
    if (nav) nav.setAttribute("aria-label", dict.navLabel);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (typeof dict[k] === "string") el.textContent = dict[k];
    });

    setRichText(document.getElementById("heroSub"), dict.heroSubParts);
    setRichText(document.getElementById("tabpadDesc"), dict.tabpadDescParts);
    setRichText(document.getElementById("chocoDesc"), dict.chocoDescParts);
    setRichText(document.getElementById("inzoneDesc"), dict.inzoneDescParts);

    document.querySelectorAll("[data-project-desc]").forEach((el) => {
      const slug = el.getAttribute("data-project-desc");
      if (dict.projects[slug]) el.textContent = dict.projects[slug];
    });

    const padOut = document.getElementById("padOut");
    if (padOut && padSlots.size === 0) padOut.textContent = dict.padIdle;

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

  // Hero HiDPI pointer-reactive dot matrix (PIX-02 homage)
  function mulberry32(a) {
    return function() {
      let t = a += 0x6D2B79F5;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const dotCanvas = document.getElementById("dotCanvas");
  let currentSeed = 211;
  let dots = [], mw = 0, mh = 0, mx = -999, my = -999, mRaf = 0;

  function buildMatrix() {
    if (!dotCanvas) return;
    const rect = dotCanvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    mw = rect.width;
    mh = rect.height;
    dotCanvas.width = Math.max(1, Math.round(mw * dpr));
    dotCanvas.height = Math.max(1, Math.round(mh * dpr));
    const ctx = dotCanvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dotCanvas.width / mw, 0, 0, dotCanvas.height / mh, 0, 0);

    const rand = mulberry32(currentSeed);
    const pal = ["#4CC9F0", "#FFB000", "#FF6B9A"];
    dots = [];
    const step = 16;
    for (let y = step; y < mh - 8; y += step) {
      for (let x = step; x < mw - 8; x += step) {
        if (rand() < 0.46) {
          dots.push({ x, y, c: pal[(rand() * 3) | 0], a: 0.25 + rand() * 0.55 });
        }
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

  function queueMatrix() {
    if (!mRaf) mRaf = requestAnimationFrame(paintMatrix);
  }

  if (dotCanvas) {
    dotCanvas.addEventListener("pointermove", (e) => {
      if (reducedMotion.matches) return;
      const r = dotCanvas.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
      queueMatrix();
    });
    dotCanvas.addEventListener("pointerleave", () => {
      mx = my = -999;
      queueMatrix();
    });
    if ("ResizeObserver" in window) {
      new ResizeObserver(buildMatrix).observe(dotCanvas);
    } else {
      window.addEventListener("resize", buildMatrix);
    }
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

  // Interactive TabPad Touch Slot Demo
  const padCanvas = document.getElementById("padCanvas");
  const padOut = document.getElementById("padOut");
  const padSlots = new Map();
  const slotColors = ["#4CC9F0", "#B98CFF", "#3FD66B", "#FFB000", "#FF6B9A"];
  let padVisible = true;
  let padW = 0, padH = 0;

  if (padCanvas && padOut) {
    const g = padCanvas.getContext("2d");

    function sizePad() {
      const r = padCanvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      padW = r.width;
      padH = r.height;
      padCanvas.width = Math.max(1, Math.round(padW * dpr));
      padCanvas.height = Math.max(1, Math.round(padH * dpr));
      g.setTransform(padCanvas.width / padW, 0, 0, padCanvas.height / padH, 0, 0);
    }

    if ("ResizeObserver" in window) {
      new ResizeObserver(sizePad).observe(padCanvas);
    }
    sizePad();

    const pos = (e) => {
      const r = padCanvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    function reportPad() {
      if (padSlots.size === 0) {
        padOut.textContent = I18N[currentLang].padIdle;
        return;
      }
      const list = [...padSlots.values()].map((s) => `S${s.n}(${s.x | 0},${s.y | 0})`).join(" · ");
      padOut.textContent = `${padSlots.size} ${padSlots.size === 1 ? "contact" : "contacts"} — ${list}`;
    }

    padCanvas.addEventListener("pointerdown", (e) => {
      padCanvas.setPointerCapture(e.pointerId);
      const used = new Set([...padSlots.values()].map((s) => s.n));
      let n = 0;
      while (used.has(n)) n++;
      const p = pos(e);
      padSlots.set(e.pointerId, { n, x: p.x, y: p.y });
      g.fillStyle = slotColors[n % slotColors.length];
      g.beginPath();
      g.arc(p.x, p.y, 5, 0, Math.PI * 2);
      g.fill();
      reportPad();
    });

    padCanvas.addEventListener("pointermove", (e) => {
      const s = padSlots.get(e.pointerId);
      if (!s) return;
      const p = pos(e);
      g.strokeStyle = slotColors[s.n % slotColors.length];
      g.lineWidth = 3;
      g.lineCap = "round";
      g.beginPath();
      g.moveTo(s.x, s.y);
      g.lineTo(p.x, p.y);
      g.stroke();
      s.x = p.x;
      s.y = p.y;
      reportPad();
    });

    for (const ev of ["pointerup", "pointercancel"]) {
      padCanvas.addEventListener(ev, (e) => {
        padSlots.delete(e.pointerId);
        if (reducedMotion.matches && padSlots.size === 0) {
          g.clearRect(0, 0, padW, padH);
        }
        reportPad();
      });
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        padVisible = entries[0]?.isIntersecting ?? true;
      }).observe(padCanvas);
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

  // Interactive Choco Pedal switches
  const pedalDemo = document.getElementById("pedalDemo");
  const pedalSeg = document.getElementById("pedalSeg");
  const pedalMsg = document.getElementById("pedalMsg");
  if (pedalDemo && pedalSeg && pedalMsg) {
    pedalDemo.addEventListener("click", (e) => {
      const sw = e.target.closest(".footswitch");
      if (!sw) return;
      pedalDemo.querySelectorAll(".footswitch").forEach((b) => {
        const active = b === sw;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      pedalSeg.textContent = sw.dataset.seg || "0A";
      pedalMsg.textContent = sw.dataset.msg || "";
    });
  }

  // Interactive INZONE Mixer faders
  const fGame = document.getElementById("faderGame");
  const fChat = document.getElementById("faderChat");
  const fMic = document.getElementById("faderMic");
  const vGame = document.getElementById("valGame");
  const vChat = document.getElementById("valChat");
  const vMic = document.getElementById("valMic");
  const balOut = document.getElementById("balanceReadout");
  function syncMixer() {
    if (!fGame || !fChat || !fMic) return;
    const g = Number(fGame.value), c = Number(fChat.value), m = Number(fMic.value);
    vGame.textContent = `${g}%`;
    vChat.textContent = `${c}%`;
    vMic.textContent = `${m}%`;
    const sum = g + c || 1;
    const gp = Math.round((g / sum) * 100);
    balOut.textContent = `BAL ${gp} / ${100 - gp}`;
  }
  [fGame, fChat, fMic].forEach((el) => el && el.addEventListener("input", syncMixer));
  syncMixer();

  // Interactive EVA Noctis swatches
  const evaWidget = document.getElementById("evaWidget");
  const evaTerm = document.getElementById("evaTerm");
  const evaTermName = document.getElementById("evaTermName");
  if (evaWidget && evaTerm && evaTermName) {
    evaWidget.querySelectorAll(".swatch-btn").forEach((b) => {
      const dot = b.querySelector("i");
      if (dot && b.dataset.acc) dot.style.background = b.dataset.acc;
    });
    evaWidget.addEventListener("click", (e) => {
      const b = e.target.closest(".swatch-btn");
      if (!b) return;
      evaWidget.querySelectorAll(".swatch-btn").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      evaTerm.style.setProperty("--t-bg", b.dataset.bg);
      evaTerm.style.setProperty("--t-fg", b.dataset.fg);
      evaTerm.style.setProperty("--t-acc", b.dataset.acc);
      evaTerm.style.setProperty("--t-kw", b.dataset.kw);
      evaTermName.textContent = `"${b.dataset.name}"`;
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

  // Optional cached GitHub stars enhancement (graceful, silent fallback)
  async function refreshStars() {
    const key = "re_repo_stars_v1";
    let cache = null;
    try { cache = JSON.parse(store.get(key) || "null"); } catch {}
    const valid = (n) => Number.isSafeInteger(n) && n >= 0;
    const paint = (counts) => {
      for (const row of rows) {
        const slug = row.id.slice("project-".length);
        const n = counts?.[slug];
        const snap = /^\d+$/.test(row.dataset.stars || "") ? Number(row.dataset.stars) : null;
        const val = valid(n) ? n : snap;
        const badge = row.querySelector("[data-star-count]");
        if (!badge) continue;
        if (valid(val) && val > 0) {
          badge.hidden = false;
          badge.textContent = `★ ${val}`;
          badge.setAttribute("aria-label", `${val} GitHub stars`);
        } else {
          badge.hidden = true;
        }
      }
    };
    paint(cache?.counts);
    if (cache && Date.now() - cache.time < 6 * 60 * 60 * 1000) return;

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3500);
    try {
      const res = await fetch("https://api.github.com/users/RavenEibu/repos?per_page=100", {
        signal: ctrl.signal,
        credentials: "omit",
        headers: { Accept: "application/vnd.github+json" }
      });
      if (!res.ok) return;
      const list = await res.json();
      if (!Array.isArray(list)) return;
      const counts = { ...(cache?.counts || {}) };
      for (const row of rows) {
        const slug = row.id.slice("project-".length);
        const found = list.find((r) => r && r.name === slug && r.fork === false);
        if (found && valid(found.stargazers_count)) counts[slug] = found.stargazers_count;
      }
      paint(counts);
      store.set(key, JSON.stringify({ time: Date.now(), counts }));
    } catch {} finally {
      clearTimeout(timer);
    }
  }

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  applyLang(currentLang);
  buildMatrix();
  refreshStars();
})();
