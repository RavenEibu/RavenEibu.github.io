// Marcadores de la mesa, ejemplo de Wayslate e imagen que gira con el mouse.
{
  const $ = (i) => document.getElementById(i);
  const { puntos: C, pos: P, base } = JSON.parse($("datos").textContent);
  const M = (P.length - 1) / 2;
  let cu = M, ac = 0;

  const B = C.map((c, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "pt";
    b.setAttribute("aria-label", c.objeto + ": " + c.nombre);
    b.onclick = () => ver(i);
    $("cua").append(b);
    return b;
  });
  const poner = (k) => B.forEach((b, i) => {
    const q = P[k][C[i].id];
    b.style.left = q[0] + "%";
    b.style.top = q[1] + "%";
  });
  function ver(i) {
    ac = (i + C.length) % C.length;
    const c = C[ac];
    $("q").textContent = c.objeto;
    $("n").textContent = c.nombre;
    $("p").textContent = c.texto + " ";
    if (c.href) {
      const a = document.createElement("a");
      a.href = c.href;
      a.textContent = c.enlace;
      $("p").append(a);
    }
    B.forEach((b, j) => b.setAttribute("aria-pressed", j === ac));
  }
  $("ant").onclick = () => ver(ac - 1);
  $("sig").onclick = () => ver(ac + 1);
  poner(M);
  ver(0);

  // Ejemplo de Wayslate: al cambiar el archivo, la cita vieja deja de ser válida.
  $("cam").onclick = (e) => {
    const b = e.currentTarget, lunes = b.getAttribute("aria-pressed") === "false";
    b.setAttribute("aria-pressed", lunes);
    b.textContent = lunes ? b.dataset.volver : b.dataset.cambiar;
    $("f").querySelector("b").textContent = lunes ? "Monday" : "Friday";
    $("v").textContent = String(!lunes);
    $("v").className = lunes ? "mal" : "ok";
  };

  // El idioma elegido se recuerda, igual que en la página del CV.
  document.querySelectorAll("[data-idioma]").forEach((a) => a.addEventListener("click", () => {
    try { localStorage.setItem("re_lang", a.dataset.idioma); } catch {}
  }));

  // La mesa gira apenas con el mouse. Las imágenes se piden recién al pasar por encima.
  const esc = $("esc");
  if (matchMedia("(hover:hover) and (pointer:fine)").matches && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
    esc.addEventListener("pointerenter", async () => {
      const im = await Promise.all(P.map((_, k) => new Promise((r) => {
        const i = new Image();
        i.onload = () => r(i);
        i.onerror = () => r(null);
        i.src = base + "assets/img/m" + String(k).padStart(2, "0") + ".webp";
      })));
      if (im.some((i) => !i)) return;
      const c = document.createElement("canvas");
      c.width = 1920;
      c.height = 1080;
      c.setAttribute("aria-hidden", "true");
      const x = c.getContext("2d");
      x.imageSmoothingEnabled = false;
      $("cua").querySelector("img").after(c);
      const dibujar = (k) => { x.drawImage(im[k], 0, 0, 1920, 1080); poner(k); };
      dibujar(cu);
      let meta = M, t = 0, an = 0;
      const paso = (h) => {
        if (h - t > 70) {
          t = h;
          if (cu !== meta) { cu += Math.sign(meta - cu); dibujar(cu); }
        }
        an = cu === meta ? 0 : requestAnimationFrame(paso);
      };
      const ir = (k) => { meta = k; if (!an) an = requestAnimationFrame(paso); };
      esc.onpointermove = (e) => {
        const r = esc.getBoundingClientRect();
        ir(Math.max(0, Math.min(2 * M, Math.round((e.clientX - r.left) / r.width * 2 * M))));
      };
      esc.onpointerleave = () => ir(M);
    }, { once: true });
  }
}
