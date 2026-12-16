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

  Object.assign(I18N.en, {
    docTitle: "Agustín Arce Martínez — Developer Team Leader · Netcool, Linux & Rust",
    docDesc: "Agustín Arce Martínez (@RavenEibu). Developer Team Leader: IBM Netcool monitoring, RHEL/Solaris/Linux infrastructure, Auctor (BYO-AI context framework), and open-source Linux tools.",
    navProfile: "01.experience",
    navBench: "02.flagship",
    navLab: "03.lab",
    navIndex: "04.repos",
    navSkills: "05.stack",
    navSupport: "06.support",
    location: "SAN LUIS, AR · DEVELOPER TEAM LEADER · 7+ YRS",
    heroSignature: "Netcool team lead. Linux, Rust, and agent tooling.",
    heroLead: "At Avanzit Tecnología S.A. since 2019, leading the Netcool development team since July 2020: probes, ObjectServer, Impact, Oracle, Solaris, and RHEL in 24×7 telecom operations. Outside work I build Auctor (a BYO-AI context framework), Ansible-managed Linux/ZFS NAS infrastructure over ZeroTier, and local-first tools for Linux, Android, and MIDI hardware.",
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
    benchDesc: "One framework in development and three published tools that connect hardware to Linux.",
    coreState: "IN DEVELOPMENT · PRIVATE REPOSITORY",
    coreSub: "Your knowledge, rules, and learning system for any AI",
    coreLead: "Built to grow and learn with you or your team, always under human control. Your repository holds the verified data, standards, and skills — outside any single vendor — from personal finance and building architecture (CAD) to multi-team enterprise operations. Deterministic routing and verification gates keep work auditable and reliable from 27B+ local LLMs up to frontier cloud models.",
    coreCaption: "Architecture in four stages: provider adapters, deterministic router, verification gates, and governed self-learning across multiple topologies, all reading from one canonical Git repository.",
    s1Title: "Thin entry points",
    s1Note: "A few lines per vendor. They point to one bootstrap contract and carry no duplicate policy.",
    s2Title: "Deterministic routing",
    s2Note: "Resolves active project and exact task files offline before broad search. Unknown or ambiguous names exit with code 3.",
    s3Title: "Verification gates",
    s3Note: "A claim cannot outrank its evidence, a stale revision blocks the write, and the write contract reads the SHA back.",
    s4Title: "Self-learning & multi-vendor",
    s4Note: "Captures durable lessons across any provider, distills them into Git patches or new domain skills, and promotes only after human approval.",
    subTitle: "BYO GIT REPOSITORY · SINGLE SOURCE OF TRUTH",
    subBody: "Context · policy · architecture · pointer-only project registry. Models are ephemeral; durable state returns here.",
    proof1: "Router: one request, two startup files (offline)",
    proof2: "Claim gate: a report is not a deployment",
    law1: "Route before search",
    law2: "Known route before discovery",
    law3: "Narrow before broad",
    law4: "Runtime last · 27B+ tested",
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
    docDesc: "Agustín Arce Martínez (@RavenEibu). Jefe de equipo de desarrollo: monitoreo IBM Netcool, infraestructura RHEL/Solaris/Linux, Auctor (framework de contexto BYO-AI) y herramientas open-source para Linux.",
    navProfile: "01.experiencia",
    navBench: "02.destacado",
    navLab: "03.lab",
    navIndex: "04.repos",
    navSkills: "05.stack",
    navSupport: "06.apoyar",
    location: "SAN LUIS, AR · DEVELOPER TEAM LEADER · 7+ AÑOS",
    heroSignature: "Líder de equipo Netcool. Linux, Rust y herramientas para agentes.",
    heroLead: "En Avanzit Tecnología S.A. desde 2019, al frente del equipo de desarrollo Netcool desde julio de 2020: probes, ObjectServer, Impact, Oracle, Solaris y RHEL en operación telecom 24×7. Fuera del trabajo construyo Auctor (framework de contexto BYO-AI), infraestructura Linux y NAS ZFS sobre ZeroTier con Ansible, y herramientas locales para Linux, Android y hardware MIDI.",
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
    benchDesc: "Un framework en desarrollo y tres herramientas publicadas que conectan hardware con Linux.",
    coreState: "EN DESARROLLO · REPOSITORIO PRIVADO",
    coreSub: "Tu base de conocimiento, criterio y aprendizaje para cualquier IA",
    coreLead: "Pensado para crecer y aprender junto a vos o tu equipo, siempre bajo control humano. Tus datos verificados, estándares y skills viven en tu propio repositorio — sin atarte a un proveedor — desde finanzas personales y arquitectura (CAD) hasta operaciones empresariales multi-equipo. El ruteo determinístico y las compuertas de verificación mantienen cada cambio auditable, desde LLMs locales de 27B hasta modelos en la nube.",
    coreCaption: "Arquitectura en cuatro etapas: adaptadores por proveedor, router determinístico, compuertas de verificación y autoaprendizaje gobernado sobre un repositorio Git canónico.",
    s1Title: "Entradas mínimas",
    s1Note: "Pocas líneas por proveedor. Apuntan a un único contrato de arranque sin duplicar política.",
    s2Title: "Ruteo determinístico",
    s2Note: "Resuelve el proyecto activo y los archivos exactos de la tarea offline antes de buscar. Si es ambiguo o desconocido corta con código 3.",
    s3Title: "Compuertas de verificación",
    s3Note: "Una afirmación no puede superar a su evidencia, una revisión vencida bloquea la escritura y el contrato vuelve a leer el SHA.",
    s4Title: "Autoaprendizaje y skills",
    s4Note: "Captura lecciones durables desde cualquier proveedor, las destila en parches Git o nuevas skills por caso y las promueve solo tras aprobación humana.",
    subTitle: "REPOSITORIO GIT PROPIO · ÚNICA FUENTE DE VERDAD",
    subBody: "Contexto · política · arquitectura · registro solo con punteros. Los modelos son efímeros; el estado durable vuelve acá.",
    proof1: "Router: un pedido, dos archivos de arranque (offline)",
    proof2: "Compuerta: un reporte no es un despliegue",
    law1: "Rutear antes de buscar",
    law2: "Ruta conocida antes que descubrimiento",
    law3: "Acotado antes que amplio",
    law4: "Runtime al final · probado en 27B+",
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
