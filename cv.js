(() => {
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} }
  };

  const themes = ["oled", "dark", "light"];
  const params = new URLSearchParams(location.search);
  const qLang = params.get("lang");
  const savedLang = store.get("re_lang");
  const browserLang = (navigator.language || "en").toLowerCase().startsWith("es") ? "es" : "en";
  let lang = ["en", "es"].includes(qLang) ? qLang : (["en", "es"].includes(savedLang) ? savedLang : browserLang);

  const lightQuery = matchMedia("(prefers-color-scheme: light)");
  const savedTheme = store.get("re_theme");
  let explicitTheme = themes.includes(savedTheme) ? savedTheme : null;
  let theme = explicitTheme ?? (lightQuery.matches ? "light" : "oled");

  const root = document.documentElement;
  const langBtn = document.getElementById("cvLang");
  const themeBtn = document.getElementById("cvTheme");
  const printBtn = document.getElementById("cvPrint");

  function applyTheme(t) {
    theme = t;
    root.dataset.theme = t;
    const next = themes[(themes.indexOf(t) + 1) % themes.length];
    themeBtn.textContent = t.toUpperCase();
    themeBtn.setAttribute(
      "aria-label",
      lang === "es"
        ? `Tema actual: ${t.toUpperCase()}. Cambiar a ${next.toUpperCase()}`
        : `Current theme: ${t.toUpperCase()}. Switch to ${next.toUpperCase()}`
    );
    const m = document.querySelector("meta[name=theme-color]");
    if (m) m.content = t === "light" ? "#F6F7F9" : (t === "dark" ? "#0D1117" : "#000000");
  }

  function applyLang(l) {
    lang = l;
    root.setAttribute("lang", l);
    document.title = l === "es" ? "Agustin-Arce-Martinez-CV-ES" : "Agustin-Arce-Martinez-CV-EN";
    langBtn.textContent = l.toUpperCase();
    langBtn.setAttribute(
      "aria-label",
      l === "en" ? "Language: EN. Switch to Spanish" : "Idioma: ES. Cambiar a inglés"
    );
    applyTheme(theme);
  }

  langBtn.addEventListener("click", () => {
    const next = lang === "en" ? "es" : "en";
    store.set("re_lang", next);
    applyLang(next);
  });

  themeBtn.addEventListener("click", () => {
    const next = themes[(themes.indexOf(theme) + 1) % themes.length];
    explicitTheme = next;
    store.set("re_theme", next);
    applyTheme(next);
  });

  lightQuery.addEventListener("change", () => {
    if (explicitTheme === null) applyTheme(lightQuery.matches ? "light" : "oled");
  });

  printBtn.addEventListener("click", () => {
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => window.print());
    } else {
      window.print();
    }
  });

  applyLang(lang);
})();
