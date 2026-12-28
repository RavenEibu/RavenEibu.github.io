// Idioma del CV: ?lang=es o ?lang=en, lo último que se eligió, o el del navegador.
{
  const leer = () => { try { return localStorage.getItem("re_lang"); } catch { return null; } };
  const vale = (l) => ["en", "es"].includes(l);
  const pedido = new URLSearchParams(location.search).get("lang");
  let lang = vale(pedido) ? pedido : vale(leer()) ? leer() : (navigator.language || "en").toLowerCase().startsWith("es") ? "es" : "en";
  const boton = document.getElementById("cvLang");

  function poner(l) {
    lang = l;
    document.documentElement.lang = l;
    document.title = "Agustin-Arce-Martinez-CV-" + l.toUpperCase();
    boton.textContent = l === "en" ? "Español" : "English";
    boton.lang = l === "en" ? "es" : "en";
  }
  boton.onclick = () => {
    poner(lang === "en" ? "es" : "en");
    try { localStorage.setItem("re_lang", lang); } catch {}
  };
  document.getElementById("cvPrint").onclick = () => document.fonts.ready.then(() => print());
  poner(lang);
}
