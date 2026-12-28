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
        fw: "FW · AI & Context",
        sys: "SYS · Linux & Hardware",
        sig: "SIG · Audio & MIDI",
        pix: "PIX · Visuals & Themes"
      },
      showingCount: (n, total) => `Showing ${n} of ${total} public repositories`,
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
        "wayslate": "Provider-neutral BYO-AI / BYO-Storage context and learning framework (Git, Google Drive, Notion, local, S3). Zero-CLI cloud start + zero-dependency Python CLI on PyPI (v0.28.0, 41 commands, SQLite FTS5 retrieval, 36 active + 102 optional skills).",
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
        fw: "FW · IA y Contexto",
        sys: "SYS · Linux y Hardware",
        sig: "SIG · Audio y MIDI",
        pix: "PIX · Visuales y Temas"
      },
      showingCount: (n, total) => `Mostrando ${n} de ${total} repositorios públicos`,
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
        "wayslate": "Framework de contexto y aprendizaje BYO-AI / BYO-Storage (Git, Google Drive, Notion, local, S3). Arranque cero-CLI en chats web + CLI Python sin dependencias en PyPI (v0.28.0, 41 comandos, recuperación citada SQLite FTS5, 36 skills activas + 102 opcionales).",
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

  Object.assign(I18N.en, {
    docTitle: "Agustín Arce Martínez — Developer Team Leader · Netcool, Linux & Rust",
    docDesc: "Agustín Arce Martínez (@RavenEibu). Developer Team Leader: IBM Netcool monitoring, RHEL/Solaris/Linux infrastructure, Wayslate v0.28.0 (BYO-AI / BYO-Storage context framework on PyPI), and open-source Linux tools.",
    navProfile: "01.experience",
    navBench: "02.flagship",
    navLab: "03.lab",
    navIndex: "04.repos",
    navSkills: "05.stack",
    navSupport: "06.support",
    location: "SAN LUIS, AR · DEVELOPER TEAM LEADER · 7+ YRS",
    heroSignature: "Netcool team lead. Linux, Rust, and agent tooling.",
    heroLead: "At Avanzit Tecnología S.A. since 2019, leading the Netcool development team since July 2020: probes, ObjectServer, Impact, Oracle, Solaris, and RHEL in 24×7 telecom operations. Outside work I build Wayslate (v0.28.0 on PyPI: a BYO-AI, BYO-Storage context framework), Ansible-managed Linux/ZFS NAS infrastructure over ZeroTier, and local-first tools for Linux, Android, and MIDI hardware.",
    ctaCore: "Flagship architecture",
    ctaCv: "View CV",
    profileKicker: "01 / EXPERIENCE",
    profileTitle: "Career & Practice",
    profileDesc: "Telecom monitoring in production, Unix/Linux systems, and the infrastructure I run myself.",
    d1Code: "2020–NOW",
    d1Title: "Software Development Team Lead · Netcool",
    d1Summary: "Avanzit Tecnología S.A. · Remote · Full-time. I lead development and incident work on a multi-tier IBM Netcool platform.",
    d1B1: "Run Netcool/OMNIbus Collection and Aggregation ObjectServers across DEV, QA, and PROD",
    d1B2: "Write probe regex rules and SQL triggers (application, automation, security) for deduplication and enrichment; operate Virtual Probes and Process Agent",
    d1B3: "Install and rebuild Netcool/Impact, validate EventReader at runtime, and version policies in SVN and GitLab",
    d1B4: "Handle 24×7 incidents: mass outages, seasonal noise, automated ticketing, event history in Oracle, F5 VPN routing and DNS, Redmine",
    d1B5: "Lead and mentor engineering teams (up to 5 direct reports; currently 2) and coordinate with Technical Support, Information Security, and Engineering",
    d2Title: "Software Developer",
    d2Summary: "Avanzit Tecnología S.A. · On-site · Full-time. Scripting, databases, and production support on Unix and Linux.",
    d2B1: "Automated operations in Bash, Perl, and Python on Solaris and Red Hat Enterprise Linux",
    d2B2: "Queried, diagnosed, and maintained Oracle Database and MySQL (DBeaver)",
    d2B3: "Resolved production incidents and wrote operating documentation",
    d3Code: "OWN FLEET",
    d3Title: "Infrastructure, NAS & ZeroTier Mesh",
    d3Summary: "infra-ansible: a multi-host Linux fleet, ZFS NAS, and OCI cloud nodes managed as code.",
    d3B1: "Run Ansible through Semaphore UI and runners, with secrets in Ansible Vault",
    d3B2: "Connect local infrastructure and NAS over ZeroTier mesh with internal DNS, ZeroTier-only SSH, source-IP/egress filtering, and key rotation",
    d3B3: "Configure and operate ZFS NAS storage services, automated snapshots, Git bundle backups, and recovery audits",
    d3B4: "Run services with least privilege, scope udev rules per group, and keep a standby controller ready for failover",
    d3B5: "Audit fleet compliance and monitor hosts with Beszel (hub and agents)",
    benchKicker: "02 / FLAGSHIP ARCHITECTURE",
    benchTitle: "Framework & Hardware Tools",
    benchDesc: "One published AI context framework on PyPI and three tools that connect hardware to Linux.",
    coreState: "LIVE ON PYPI · v0.28.0 · PUBLIC",
    coreSub: "Switch AI. Keep your context.",
    coreLead: "Your knowledge, rules, and learning system for any AI, any storage, and anyone. Start with zero CLI in any web chat over Google Drive or Notion, or install the zero-dependency Python CLI (41 subcommands, 36 active + 102 optional skills) for offline SQLite FTS5 cited retrieval, deterministic routing, bounded slicing, and cooperative team gates — from local 27B+ LLMs to frontier cloud models.",
    coreCaption: "Architecture in four stages: thin adapters and zero-CLI cloud start, deterministic routing and FTS5 cited retrieval, freshness and replay verification gates, and proactive self-learning across any user-owned storage backend.",
    coreDocs: "Live Docs ↗",
    copyPipx: "Copy pipx install",
    s1Title: "Any AI, zero lock-in",
    s1Note: "Thin provider shims for CLIs/IDEs plus a 4-URL raw starter for web chats (verified live on Gemini web + Google Drive).",
    s2Title: "Deterministic routing & FTS5",
    s2Note: "Resolves projects, numeric tickets, and task slugs offline, builds cited context packs, and slices long capsules cleanly for 27B models.",
    s3Title: "Verification & replay gates",
    s3Note: "Claims cannot outrank evidence, stale revisions block writes, and 8 adversarial replay cases enforce authority and privacy boundaries.",
    s4Title: "Proactive continuity & skills",
    s4Note: "Updates active state each material turn and proposes reusable rules or skills; solo users confirm inline, teams review via branches and PRs.",
    subTitle: "BYO STORAGE · GIT · GOOGLE DRIVE · NOTION · LOCAL · S3",
    subBody: "Tua scientia · Tuae leges · Quavis mente. Models are ephemeral; durable knowledge stays in storage you own.",
    proof1: "Zero-dependency CLI from PyPI: setup, cited pack & health",
    proof2: "Adversarial replay & semantic doctor (offline)",
    law1: "Route before search",
    law2: "Zero runtime deps (PyPI 0.28.0)",
    law3: "Claude → Codex handoff verified",
    law4: "Local 27B+ to cloud · Auto i18n",
    shippedTitle: "Published tools",
    labKicker: "03 / LAB",
    labTitle: "In Development",
    labDesc: "Four projects in private repositories, with their stack and current scope.",
    badgeDev: "IN DEVELOPMENT",
    lab1: "GNOME Shell system monitor. The Rust daemon speculad reads /proc, /sys, UPower, udisks2, and BlueZ and publishes over D-Bus; a GJS extension only draws. A daemon failure leaves the shell running.",
    lab2: "Offline Markdown notes for Linux: live preview, wikilinks, backlinks, KaTeX, Mermaid, opt-in Git sync, and a terminal companion, oxidemd-tui. Notes stay plain .md files.",
    lab3: "Evaluation suite for local GGUF models (27B+): 466 cases with scripted oracles that score correctness, tool use, and permission boundaries before speed. Targets llama.cpp on CUDA.",
    lab4: "NASA Space Apps Challenge prototype for crop-rotation decisions. Combines NASA POWER and Earth Observation data, and validates each acquisition against a JSON Schema.",
    indexKicker: "04 / REPOSITORIES",
    skillsKicker: "05 / STACK & CREDENTIALS",
    skillsTitle: "Technical Stack",
    skillsDesc: "What I use at work, on my own fleet, and in my projects.",
    skEventsArea: "Monitoring & Telecom",
    skEventsWhere: "24×7 telecom operations",
    skInfraArea: "Systems & Infra",
    skInfraWhere: "Production servers and my own fleet",
    skLangArea: "Languages",
    skLangWhere: "Production automation and projects",
    skDataArea: "Data & Evaluation",
    skDataWhere: "Operations, Field Shift, LLM Eval",
    skLinuxArea: "Linux & UI APIs",
    skLinuxWhere: "Published tools and Specula",
    skLeadArea: "Leadership & AI",
    skLeadWhere: "Team lead since 2020",
    eduKicker: "EDUCATION, CERTIFICATIONS & LANGUAGES",
    edu1Title: "University Technician in Programming (TUP)",
    edu1Status: "MAR 2025 – DEC 2027 · IN PROGRESS",
    edu2Title: "Strategic Leadership",
    edu2Inst: "UTN.BA (Centro de e-Learning) · 60 hours · Grade: Outstanding",
    edu2Status: "AUG 2026 · CERTIFIED",
    certTitle: "IBM & Red Hat Credentials",
    edu3Title: "Java Backend",
    edu3Status: "TRAINING",
    langTitle: "Languages",
    langList: "Spanish (native) · English (full professional proficiency)",
    supportKicker: "06 / PUBLIC PROJECTS & SUPPORT",
    supportDesc: "Every public repository is free to inspect and run, with no trackers or analytics. If one saved you time, a star or a tip on Ko-fi or Cafecito keeps it maintained."
  });

  Object.assign(I18N.es, {
    docTitle: "Agustín Arce Martínez — Developer Team Leader · Netcool, Linux y Rust",
    docDesc: "Agustín Arce Martínez (@RavenEibu). Jefe de equipo de desarrollo: monitoreo IBM Netcool, infraestructura RHEL/Solaris/Linux, Wayslate v0.28.0 (framework BYO-AI / BYO-Storage en PyPI) y herramientas open-source para Linux.",
    navProfile: "01.experiencia",
    navBench: "02.destacado",
    navLab: "03.lab",
    navIndex: "04.repos",
    navSkills: "05.stack",
    navSupport: "06.apoyar",
    location: "SAN LUIS, AR · DEVELOPER TEAM LEADER · 7+ AÑOS",
    heroSignature: "Líder de equipo Netcool. Linux, Rust y herramientas para agentes.",
    heroLead: "En Avanzit Tecnología S.A. desde 2019, al frente del equipo de desarrollo Netcool desde julio de 2020: probes, ObjectServer, Impact, Oracle, Solaris y RHEL en operación telecom 24×7. Fuera del trabajo construyo Wayslate (v0.28.0 en PyPI: framework de contexto BYO-AI y BYO-Storage), infraestructura Linux y NAS ZFS sobre ZeroTier con Ansible, y herramientas locales para Linux, Android y hardware MIDI.",
    ctaCore: "Arquitectura destacada",
    ctaCv: "Ver CV",
    profileKicker: "01 / EXPERIENCIA",
    profileTitle: "Trayectoria y práctica",
    profileDesc: "Monitoreo telecom en producción, sistemas Unix/Linux y la infraestructura que administro por mi cuenta.",
    d1Code: "2020–HOY",
    d1Title: "Jefe de Equipo de Desarrollo · Netcool",
    d1Summary: "Avanzit Tecnología S.A. · Remoto · Tiempo completo. Lidero el desarrollo y la gestión de incidencias de una plataforma IBM Netcool multinivel.",
    d1B1: "Opero ObjectServers Netcool/OMNIbus de Colección y Agregación en DEV, QA y PROD",
    d1B2: "Escribo reglas regex de probes y triggers SQL (application, automation, security) para deduplicar y enriquecer; opero Virtual Probes y Process Agent",
    d1B3: "Instalo y reconstruyo Netcool/Impact, valido EventReader en ejecución y versiono políticas en SVN y GitLab",
    d1B4: "Atiendo incidencias 24×7: cortes masivos, ruido estacional, ticketing automatizado, historial de eventos en Oracle, ruteo y DNS sobre F5 VPN, Redmine",
    d1B5: "Lidero y acompaño equipos de desarrollo (hasta 5 personas a cargo; actualmente 2) y coordino con Soporte Técnico, Seguridad Informática e Ingeniería",
    d2Title: "Desarrollador de Software",
    d2Summary: "Avanzit Tecnología S.A. · Presencial · Tiempo completo. Scripting, bases de datos y soporte productivo en Unix y Linux.",
    d2B1: "Automaticé operaciones con Bash, Perl y Python sobre Solaris y Red Hat Enterprise Linux",
    d2B2: "Consulté, diagnostiqué y mantuve Oracle Database y MySQL (DBeaver)",
    d2B3: "Resolví incidencias productivas y escribí documentación operativa",
    d3Code: "FLOTA PROPIA",
    d3Title: "Infraestructura, NAS y malla ZeroTier",
    d3Summary: "infra-ansible: una flota Linux multi-host, NAS ZFS y nodos en OCI administrados como código.",
    d3B1: "Ejecuto Ansible desde Semaphore UI y sus runners, con secretos en Ansible Vault",
    d3B2: "Conecto la infraestructura local y el NAS sobre malla ZeroTier con DNS interno, SSH solo por ZeroTier, filtrado de IPs/egress y rotación de claves",
    d3B3: "Configuro y opero servicios de almacenamiento NAS sobre ZFS, snapshots automáticos, backups en Git bundle y auditorías de recuperación",
    d3B4: "Ejecuto servicios con privilegio mínimo, acoto reglas udev por grupo y mantengo un controlador de reserva listo para failover",
    d3B5: "Audito el cumplimiento de la flota y monitoreo equipos con Beszel (hub y agentes)",
    benchKicker: "02 / ARQUITECTURA DESTACADA",
    benchTitle: "Framework y herramientas de hardware",
    benchDesc: "Un framework de contexto para IA publicado en PyPI y tres herramientas que conectan hardware con Linux.",
    coreState: "PUBLICADO EN PYPI · v0.28.0 · PÚBLICO",
    coreSub: "Cambiá de IA. Conservá tu contexto.",
    coreLead: "Tu sistema de conocimiento, reglas y aprendizaje para cualquier IA, cualquier almacenamiento y cualquier persona. Arrancá sin terminal desde un chat web sobre Google Drive o Notion, o instalá la CLI en Python sin dependencias (41 subcomandos, 36 skills activas + 102 opcionales) para búsqueda citada offline con SQLite FTS5, ruteo determinístico, slicing acotado y compuertas de equipo — desde LLMs locales 27B+ hasta modelos en la nube.",
    coreCaption: "Arquitectura en cuatro etapas: adaptadores mínimos y arranque cloud sin CLI, ruteo determinístico con recuperación citada FTS5, compuertas de frescura y replay, y aprendizaje proactivo sobre cualquier almacenamiento propio.",
    coreDocs: "Docs en vivo ↗",
    copyPipx: "Copiar pipx install",
    s1Title: "Cualquier IA, sin encierro",
    s1Note: "Adaptadores livianos para CLIs/IDEs y arranque de 4 URLs raw para chats web (validado en vivo en Gemini web + Google Drive).",
    s2Title: "Ruteo determinístico y FTS5",
    s2Note: "Resuelve proyectos, tickets numéricos y slugs de tarea offline, arma paquetes citados y recorta cápsulas largas para modelos 27B.",
    s3Title: "Compuertas y replay",
    s3Note: "Ninguna afirmación supera su evidencia, revisiones vencidas bloquean escrituras y 8 casos de replay validan autoridad y privacidad.",
    s4Title: "Continuidad y auto-skills",
    s4Note: "Actualiza el estado activo en cada turno material y propone reglas o skills; en modo solo confirmás al vuelo, en equipo por rama y PR.",
    subTitle: "BYO STORAGE · GIT · GOOGLE DRIVE · NOTION · LOCAL · S3",
    subBody: "Tua scientia · Tuae leges · Quavis mente. Los modelos pasan; el conocimiento durable queda en tu propio almacenamiento.",
    proof1: "CLI sin dependencias en PyPI: arranque, búsqueda citada y salud",
    proof2: "Replay adversarial y doctor semántico (offline)",
    law1: "Rutear antes de buscar",
    law2: "Cero dependencias (PyPI 0.28.0)",
    law3: "Traspaso Claude → Codex verificado",
    law4: "Local 27B+ a nube · i18n auto",
    shippedTitle: "Herramientas publicadas",
    labKicker: "03 / LABORATORIO",
    labTitle: "En desarrollo",
    labDesc: "Cuatro proyectos en repositorios privados, con su stack y alcance actual.",
    badgeDev: "EN DESARROLLO",
    lab1: "Monitor de sistema para GNOME Shell. El daemon en Rust speculad lee /proc, /sys, UPower, udisks2 y BlueZ y publica por D-Bus; la extensión GJS solo dibuja. Si el daemon falla, el shell sigue funcionando.",
    lab2: "Notas en Markdown sin conexión para Linux: vista previa en vivo, wikilinks, backlinks, KaTeX, Mermaid, sincronización Git opcional y una versión de terminal, oxidemd-tui. Las notas siguen siendo archivos .md.",
    lab3: "Suite de evaluación para modelos GGUF locales (27B+): 466 casos con oráculos programados que puntúan corrección, uso de herramientas y límites de permisos antes que velocidad. Apunta a llama.cpp sobre CUDA.",
    lab4: "Prototipo para el NASA Space Apps Challenge sobre decisiones de rotación de cultivos. Combina datos de NASA POWER y Earth Observation y valida cada adquisición contra un JSON Schema.",
    indexKicker: "04 / REPOSITORIOS",
    skillsKicker: "05 / STACK Y CREDENCIALES",
    skillsTitle: "Stack técnico",
    skillsDesc: "Lo que uso en el trabajo, en mi propia flota y en mis proyectos.",
    skEventsArea: "Monitoreo y Telecom",
    skEventsWhere: "Operación telecom 24×7",
    skInfraArea: "Sistemas e Infra",
    skInfraWhere: "Servidores productivos y flota propia",
    skLangArea: "Lenguajes",
    skLangWhere: "Automatización productiva y proyectos",
    skDataArea: "Datos y evaluación",
    skDataWhere: "Operación, Field Shift, LLM Eval",
    skLinuxArea: "APIs Linux y UI",
    skLinuxWhere: "Herramientas publicadas y Specula",
    skLeadArea: "Liderazgo e IA",
    skLeadWhere: "Jefe de equipo desde 2020",
    eduKicker: "FORMACIÓN, CERTIFICACIONES E IDIOMAS",
    edu1Title: "Tecnicatura Universitaria en Programación (TUP)",
    edu1Status: "MAR 2025 – DIC 2027 · EN CURSO",
    edu2Title: "Liderazgo Estratégico",
    edu2Inst: "UTN.BA (Centro de e-Learning) · 60 horas · Nota: Sobresaliente",
    edu2Status: "AGO 2026 · CERTIFICADO",
    certTitle: "Credenciales IBM y Red Hat",
    edu3Title: "Java Backend",
    edu3Status: "CAPACITACIÓN",
    langTitle: "Idiomas",
    langList: "Español (nativo) · Inglés (competencia profesional completa)",
    supportKicker: "06 / PROYECTOS PÚBLICOS Y APOYO",
    supportDesc: "Todos los repositorios públicos se pueden revisar y ejecutar gratis, sin rastreadores ni analíticas. Si alguno te ahorró tiempo, una estrella o un aporte en Ko-fi o Cafecito ayuda a mantenerlo."
  });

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
    if (filterStatus) filterStatus.textContent = dict.showingCount(visibleCount, rows.length);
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
    btn.dataset.label = btn.textContent;
    btn.addEventListener("click", async () => {
      const txt = btn.dataset.copy;
      if (!txt || !navigator.clipboard) return;
      try {
        await navigator.clipboard.writeText(txt);
        const i18nKey = btn.getAttribute("data-i18n") || "copyClone";
        const orig = I18N[currentLang][i18nKey] || btn.dataset.label || I18N[currentLang].copyClone;
        btn.textContent = I18N[currentLang].copied;
        if (btn._copyTimer) clearTimeout(btn._copyTimer);
        btn._copyTimer = setTimeout(() => {
          btn.textContent = I18N[currentLang][i18nKey] || orig;
        }, 1500);
      } catch {}
    });
  });

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Interactive hero pseudo-terminal */
  const termBody = document.getElementById("termBody");
  const termOut = document.getElementById("termOut");
  const termForm = document.getElementById("termForm");
  const termInput = document.getElementById("termInput");

  if (termBody && termOut && termForm && termInput) {
    const PROFILE_TOML_LINES = [
      ["sec", "[profile]"],
      ["kv", "name", '"Agustín Arce Martínez"'],
      ["kv", "role", '"Developer Team Leader"'],
      ["kv", "company", '"Avanzit Tecnología S.A."'],
      ["kv-val", "lead_since", "2020"],
      ["raw", "reports", '{ peak = 5, current = 2 }'],
      ["kv", "location", '"San Luis, AR"'],
      ["kv-arr", "spoken", ['"es (native)"', '"en (professional)"']],
      ["blank"],
      ["sec", "[stack]"],
      ["kv-arr", "netcool", ['"Probes"', '"ObjectServer"', '"Impact"']],
      ["kv-arr", "data", ['"Oracle"', '"MySQL"', '"ObjectServer SQL"']],
      ["kv-arr", "systems", ['"RHEL"', '"Solaris"', '"Linux"', '"ZFS"', '"ZeroTier"']],
      ["kv-arr", "hardening", ['"Ansible Vault"', '"ZeroTier SSH"', '"udev"']],
      ["kv-arr", "languages", ['"Python"', '"Bash"', '"Perl"', '"Rust"', '"C"', '"Kotlin"', '"Java"', '"JS"']],
      ["blank"],
      ["sec", "[building]"],
      ["kv", "flagship", '"Wayslate (v0.28.0 · PyPI)"'],
      ["kv-arr", "tools", ['"Specula"', '"OxideMD"']],
      ["kv", "education", '"UTN · TUP (2025-2027)"'],
      ["blank"],
      ["sec", "[site]"],
      ["kv-val", "trackers", "0"],
      ["kv-val", "analytics", "false"]
    ];

    const STACK_TOML_LINES = [
      ["sec", "[production]"],
      ["kv-arr", "monitoring", ['"IBM Netcool / OMNIbus"', '"Impact"', '"Probes"']],
      ["kv-arr", "databases", ['"Oracle"', '"MySQL"', '"ObjectServer SQL"']],
      ["kv-arr", "os", ['"RHEL"', '"Solaris"', '"Linux"']],
      ["blank"],
      ["sec", "[infrastructure]"],
      ["kv-arr", "storage_net", ['"ZFS"', '"ZeroTier"', '"Ansible Vault"']],
      ["kv-arr", "ai_systems", ['"Wayslate"', '"BYO-AI"', '"Local 27B+ LLMs"']],
      ["kv-arr", "languages", ['"Rust"', '"Python"', '"C"', '"Bash"', '"Kotlin"']]
    ];

    const PROJECTS_LIST = [
      ["FW-00", "Wayslate", "BYO-AI / BYO-Storage context framework (PyPI v0.28.0)", "https://raveneibu.github.io/wayslate/"],
      ["SYS-01", "TabPad", "Android tablet -> native Linux multitouch trackpad", "https://github.com/RavenEibu/tabpad"],
      ["SIG-01", "Choco Editor", "Zero-install Web MIDI editor for M-VAVE Chocolate", "https://raveneibu.github.io/choco-editor/"],
      ["SIG-02", "Sony INZONE Buds", "PipeWire integration & GTK4 Game/Chat mixer", "https://github.com/RavenEibu/sony-inzone-buds-linux"],
      ["PIX-01", "EVA Noctis", "28 Evangelion-inspired Noctis themes (5 OLED)", "https://github.com/RavenEibu/eva-noctis"],
      ["SYS-02", "gnome-scale-duel", "Blind GNOME Wayland scale tournament (Mutter DBus)", "https://github.com/RavenEibu/gnome-scale-duel"],
      ["PIX-02", "Pixels Wallpaper", "Deterministic seeded 8K pixel-art generator", "https://github.com/RavenEibu/pixels-wallpaper-generator"],
      ["SYS-03", "ASUS Mic-Mute LED", "Unprivileged systemd service for ASUS mic LED", "https://github.com/RavenEibu/asus-microphone-mute-light-driver"],
      ["SYS-04", "ASUS Max Fan", "Unprivileged PWM max-fan toggle via udev", "https://github.com/RavenEibu/asus-fan-control-driver"]
    ];

    const VIRTUAL_FILES = [
      "profile.toml",
      "wayslate.md",
      "stack.toml",
      "projects.txt",
      "contact.txt",
      "cv-en.pdf",
      "cv-es.pdf"
    ];

    const BASE_CMDS = [
      "help", "ls", "ll", "cat", "profile", "wayslate", "stack",
      "projects", "cv", "contact", "whoami", "uname", "pwd",
      "theme", "lang", "clear"
    ];

    const history = ["cat profile.toml"];
    let histIdx = history.length;

    function span(cls, text) {
      const s = document.createElement("span");
      if (cls) s.className = cls;
      s.textContent = text;
      return s;
    }

    function link(href, text, external) {
      const a = document.createElement("a");
      a.className = "tk-link";
      a.href = href;
      a.textContent = text;
      if (external) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      return a;
    }

    function renderTomlPre(specLines) {
      const pre = document.createElement("pre");
      pre.className = "term-toml";
      specLines.forEach((row, idx) => {
        if (idx > 0) pre.appendChild(document.createTextNode("\n"));
        const type = row[0];
        if (type === "blank") return;
        if (type === "sec") {
          pre.appendChild(span("tk-sec", row[1]));
        } else if (type === "kv") {
          pre.appendChild(span("tk-key", row[1]));
          pre.appendChild(span("tk-op", " = "));
          pre.appendChild(span("tk-str", row[2]));
        } else if (type === "kv-val") {
          pre.appendChild(span("tk-key", row[1]));
          pre.appendChild(span("tk-op", " = "));
          pre.appendChild(span("tk-val", row[2]));
        } else if (type === "kv-arr") {
          pre.appendChild(span("tk-key", row[1]));
          pre.appendChild(span("tk-op", " = ["));
          row[2].forEach((item, i) => {
            if (i > 0) pre.appendChild(span("tk-op", ", "));
            pre.appendChild(span("tk-str", item));
          });
          pre.appendChild(span("tk-op", "]"));
        } else if (type === "raw") {
          pre.appendChild(span("tk-key", row[1]));
          pre.appendChild(span("tk-op", " = { "));
          pre.appendChild(span("tk-key", "peak"));
          pre.appendChild(span("tk-op", " = "));
          pre.appendChild(span("tk-val", "5"));
          pre.appendChild(span("tk-op", ", "));
          pre.appendChild(span("tk-key", "current"));
          pre.appendChild(span("tk-op", " = "));
          pre.appendChild(span("tk-val", "2"));
          pre.appendChild(span("tk-op", " }"));
        }
      });
      return pre;
    }

    function appendEntry(cmdText, bodyNode) {
      const entry = document.createElement("div");
      entry.className = "term-entry";
      const cmdLine = document.createElement("div");
      cmdLine.className = "term-cmd";
      cmdLine.appendChild(span("t-prompt", "$"));
      cmdLine.appendChild(document.createTextNode(cmdText));
      entry.appendChild(cmdLine);
      if (bodyNode) entry.appendChild(bodyNode);
      termOut.appendChild(entry);
      termOut.scrollTop = termOut.scrollHeight;
    }

    function textPre(text, cls) {
      const pre = document.createElement("pre");
      pre.className = "term-pre";
      if (cls) pre.appendChild(span(cls, text));
      else pre.textContent = text;
      return pre;
    }

    function renderWayslate() {
      const pre = document.createElement("pre");
      pre.className = "term-pre";
      pre.appendChild(span("tk-sec", "# Wayslate v0.28.0 (flagship · live on PyPI)\n"));
      pre.appendChild(document.createTextNode(
        currentLang === "es"
          ? "Tu sistema de conocimiento, reglas y aprendizaje para cualquier IA\ny cualquier almacenamiento (Git, Google Drive, Notion, local, S3).\n\n"
          : "Your knowledge, rules, and learning system for any AI\nand any storage (Git, Google Drive, Notion, local, S3).\n\n"
      ));
      pre.appendChild(span("tk-key", "install   "));
      pre.appendChild(document.createTextNode("pipx install wayslate  (Python 3.11+, zero runtime deps)\n"));
      pre.appendChild(span("tk-key", "docs      "));
      pre.appendChild(link("https://raveneibu.github.io/wayslate/", "raveneibu.github.io/wayslate/", true));
      pre.appendChild(document.createTextNode("\n"));
      pre.appendChild(span("tk-key", "pypi      "));
      pre.appendChild(link("https://pypi.org/project/wayslate/", "pypi.org/project/wayslate/", true));
      pre.appendChild(document.createTextNode("\n"));
      pre.appendChild(span("tk-key", "repo      "));
      pre.appendChild(link("https://github.com/RavenEibu/wayslate", "github.com/RavenEibu/wayslate", true));
      pre.appendChild(document.createTextNode("\n"));
      pre.appendChild(span("tk-key", "section   "));
      pre.appendChild(link("#core", "Jump to #core ->", false));
      return pre;
    }

    function renderProjects() {
      const pre = document.createElement("pre");
      pre.className = "term-pre";
      PROJECTS_LIST.forEach((p, idx) => {
        if (idx > 0) pre.appendChild(document.createTextNode("\n"));
        pre.appendChild(span("tk-sec", p[0] + " "));
        pre.appendChild(link(p[3], p[1], true));
        pre.appendChild(span("tk-cmt", " — " + p[2]));
      });
      return pre;
    }

    function renderCv() {
      const pre = document.createElement("pre");
      pre.className = "term-pre";
      pre.appendChild(span("tk-key", "online  "));
      pre.appendChild(link("cv.html" + (currentLang === "es" ? "?lang=es" : ""), "raveneibu.github.io/cv.html", false));
      pre.appendChild(document.createTextNode("\n"));
      pre.appendChild(span("tk-key", "pdf-en  "));
      pre.appendChild(link("assets/Agustin-Arce-Martinez-CV-EN.pdf", "Agustin-Arce-Martinez-CV-EN.pdf", true));
      pre.appendChild(document.createTextNode("\n"));
      pre.appendChild(span("tk-key", "pdf-es  "));
      pre.appendChild(link("assets/Agustin-Arce-Martinez-CV-ES.pdf", "Agustin-Arce-Martinez-CV-ES.pdf", true));
      return pre;
    }

    function renderContact() {
      const pre = document.createElement("pre");
      pre.className = "term-pre";
      pre.appendChild(span("tk-key", "email   "));
      pre.appendChild(link("mailto:arcemartinez.agustin@gmail.com", "arcemartinez.agustin@gmail.com", false));
      pre.appendChild(document.createTextNode("\n"));
      pre.appendChild(span("tk-key", "github  "));
      pre.appendChild(link("https://github.com/RavenEibu", "github.com/RavenEibu", true));
      pre.appendChild(document.createTextNode("\n"));
      pre.appendChild(span("tk-key", "raw     "));
      pre.appendChild(link("profile.toml", "raveneibu.github.io/profile.toml", true));
      return pre;
    }

    function renderHelp() {
      const pre = document.createElement("pre");
      pre.className = "term-pre";
      const rows = currentLang === "es" ? [
        ["cat profile.toml", "ver el TOML real del perfil"],
        ["ls", "listar archivos virtuales"],
        ["wayslate", "resumen del framework Wayslate"],
        ["stack", "stack técnico en formato TOML"],
        ["projects", "índice de repositorios públicos"],
        ["cv", "CV online y descargas PDF (EN / ES)"],
        ["contact", "email, GitHub y raw profile.toml"],
        ["theme / lang", "cambiar tema visual o idioma (EN/ES)"],
        ["clear", "limpiar la terminal (o Ctrl+L)"]
      ] : [
        ["cat profile.toml", "print valid profile.toml"],
        ["ls", "list virtual files"],
        ["wayslate", "Wayslate framework overview"],
        ["stack", "production & personal stack (TOML)"],
        ["projects", "public repositories index"],
        ["cv", "online CV & PDF downloads (EN / ES)"],
        ["contact", "email, GitHub & raw profile.toml"],
        ["theme / lang", "cycle theme or toggle EN / ES"],
        ["clear", "clear terminal (or Ctrl+L)"]
      ];
      rows.forEach((r, idx) => {
        if (idx > 0) pre.appendChild(document.createTextNode("\n"));
        pre.appendChild(span("tk-key", r[0].padEnd(18, " ")));
        pre.appendChild(span("tk-cmt", r[1]));
      });
      return pre;
    }

    function renderLs(longFmt) {
      if (!longFmt) {
        return textPre(VIRTUAL_FILES.join("   "));
      }
      return textPre(
        "-rw-r--r--  1 raveneibu  581B  profile.toml\n" +
        "-rw-r--r--  1 raveneibu  412B  wayslate.md\n" +
        "-rw-r--r--  1 raveneibu  348B  stack.toml\n" +
        "-rw-r--r--  1 raveneibu  620B  projects.txt\n" +
        "-rw-r--r--  1 raveneibu  142B  contact.txt\n" +
        "-rw-r--r--  1 raveneibu  225K  cv-en.pdf\n" +
        "-rw-r--r--  1 raveneibu  232K  cv-es.pdf"
      );
    }

    function runCommand(rawInput) {
      const trimmed = rawInput.trim();
      if (!trimmed) return;
      if (history[history.length - 1] !== trimmed) history.push(trimmed);
      histIdx = history.length;

      const parts = trimmed.split(/\s+/);
      const cmd = parts[0].toLowerCase();
      const arg = (parts[1] || "").toLowerCase();

      if (cmd === "clear" || cmd === "cls") {
        termOut.textContent = "";
        return;
      }
      if (cmd === "help" || cmd === "?") {
        appendEntry(trimmed, renderHelp());
        return;
      }
      if (cmd === "ls" || cmd === "dir") {
        appendEntry(trimmed, renderLs(parts.includes("-l") || parts.includes("-la") || parts.includes("-al")));
        return;
      }
      if (cmd === "ll") {
        appendEntry(trimmed, renderLs(true));
        return;
      }
      if (cmd === "cat") {
        if (!arg || arg === "profile.toml" || arg === "./profile.toml") {
          appendEntry(trimmed, renderTomlPre(PROFILE_TOML_LINES));
        } else if (arg === "wayslate.md") {
          appendEntry(trimmed, renderWayslate());
        } else if (arg === "stack.toml") {
          appendEntry(trimmed, renderTomlPre(STACK_TOML_LINES));
        } else if (arg === "projects.txt") {
          appendEntry(trimmed, renderProjects());
        } else if (arg === "contact.txt") {
          appendEntry(trimmed, renderContact());
        } else if (arg === "cv-en.pdf" || arg === "cv-es.pdf") {
          appendEntry(trimmed, renderCv());
        } else {
          appendEntry(trimmed, textPre("cat: " + parts[1] + ": No such file (try 'ls')", "tk-err"));
        }
        return;
      }
      if (cmd === "profile") {
        appendEntry(trimmed, renderTomlPre(PROFILE_TOML_LINES));
        return;
      }
      if (cmd === "wayslate") {
        appendEntry(trimmed, renderWayslate());
        return;
      }
      if (cmd === "stack") {
        appendEntry(trimmed, renderTomlPre(STACK_TOML_LINES));
        return;
      }
      if (cmd === "projects") {
        appendEntry(trimmed, renderProjects());
        return;
      }
      if (cmd === "cv") {
        appendEntry(trimmed, renderCv());
        return;
      }
      if (cmd === "contact") {
        appendEntry(trimmed, renderContact());
        return;
      }
      if (cmd === "whoami") {
        appendEntry(trimmed, textPre("Agustín Arce Martínez (@RavenEibu) — Developer Team Leader · San Luis, AR"));
        return;
      }
      if (cmd === "pwd") {
        appendEntry(trimmed, textPre("/home/raveneibu"));
        return;
      }
      if (cmd === "uname") {
        appendEntry(trimmed, textPre("Linux raveneibu 7+yrs-netcool-ops x86_64 GNU/Linux"));
        return;
      }
      if (cmd === "echo") {
        appendEntry(trimmed, textPre(parts.slice(1).join(" ")));
        return;
      }
      if (cmd === "theme") {
        const next = themes[(themes.indexOf(currentTheme) + 1) % themes.length];
        explicitTheme = next;
        store.set("re_theme", next);
        applyTheme(next);
        appendEntry(trimmed, textPre("theme -> " + next, "tk-val"));
        return;
      }
      if (cmd === "lang") {
        const next = currentLang === "en" ? "es" : "en";
        store.set("re_lang", next);
        applyLang(next);
        appendEntry(trimmed, textPre("lang -> " + next.toUpperCase(), "tk-val"));
        return;
      }
      appendEntry(trimmed, textPre("sh: " + parts[0] + ": command not found (try 'help')", "tk-err"));
    }

    termForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = termInput.value;
      termInput.value = "";
      runCommand(val);
    });

    termInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (histIdx > 0) histIdx -= 1;
        termInput.value = history[histIdx] || "";
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (histIdx < history.length - 1) {
          histIdx += 1;
          termInput.value = history[histIdx] || "";
        } else {
          histIdx = history.length;
          termInput.value = "";
        }
      } else if (e.key === "Tab") {
        e.preventDefault();
        const cur = termInput.value;
        const m = cur.match(/^cat\s+(\S*)$/i);
        if (m) {
          const hit = VIRTUAL_FILES.find((f) => f.startsWith(m[1].toLowerCase()));
          if (hit) termInput.value = "cat " + hit;
        } else {
          const hit = BASE_CMDS.find((c) => c.startsWith(cur.trim().toLowerCase()));
          if (hit) termInput.value = hit === "cat" ? "cat " : hit;
        }
      } else if (e.key.toLowerCase() === "l" && e.ctrlKey) {
        e.preventDefault();
        termOut.textContent = "";
      }
    });

    termBody.addEventListener("click", (e) => {
      if (e.target.closest("a") || window.getSelection().toString()) return;
      termInput.focus();
    });

    document.querySelectorAll("[data-term-cmd]").forEach((btn) => {
      btn.addEventListener("click", () => {
        runCommand(btn.dataset.termCmd || "");
        termInput.focus();
      });
    });
  }

  applyLang(currentLang);
})();
