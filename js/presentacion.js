/* KAIRON · modo presentación (presentacion.html)
   Pasa las diapositivas del guion (docs/GUION-PRESENTACION.md) sobre el territorio de la portada.
   Cada diapositiva es una hora: el cielo, las líneas y la cámara viajan hasta la suya (de noche a las 23:00,
   el instante a las 03:07, el amanecer en el laboratorio, el mapa a plena luz y vuelta a la noche para las preguntas).
   En la del instante, el paisaje cuenta el ataque: la luz roja del intruso, cinco intentos que cruzan el valle,
   la cadena de balizas hasta KAIRON y el cerco de oro que se cierra.
   Teclas: → ← espacio Av Pág / Re Pág (mando), Inicio, Fin, número + Intro, N notas, T cronómetro, F pantalla
   completa, B pantalla en negro, ? ayuda, Esc cierra. Con «menos movimiento» no se anima nada.
   Sin GSAP o sin WebGL sigue funcionando: cambia de diapositiva sin animación y con el cielo pintado con CSS. */
(function () {
  "use strict";
  const html = document.documentElement;
  const body = document.body;
  html.classList.remove("sin-js");
  html.classList.add("pres-js");
  try { if (localStorage.getItem("kairon-menos-movimiento") === "1") html.classList.add("menos-movimiento"); } catch (e) { /* sin almacenamiento */ }
  const quieto = () => html.classList.contains("menos-movimiento") || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const mezcla = (a, b, k) => a + (b - a) * k;
  const limita = (v, a, b) => Math.min(b, Math.max(a, v));
  const paso = (x, a, b) => { const t = limita((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const tramo = (x, a, b) => limita((x - a) / (b - a), 0, 1);

  const gsap = window.gsap;
  const hayGSAP = !!gsap;
  const haySplit = hayGSAP && !!window.SplitText;
  const hayScramble = hayGSAP && !!window.ScrambleTextPlugin;
  if (haySplit) gsap.registerPlugin(window.SplitText);
  if (hayScramble) gsap.registerPlugin(window.ScrambleTextPlugin);

  const diapos = $$(".diapo");
  const principales = diapos.filter((d) => !d.hasAttribute("data-respaldo"));
  const TOTAL = principales.length;
  const DURACION = 1020; // 17 minutos (la profe pide entre 15 y 20), en segundos
  let actual = -1;
  // Ventana del presentador (V): las notas salen en otra ventana, en la pantalla del portátil, y el proyector
  // solo enseña las diapositivas. Las dos ventanas se siguen con un BroadcastChannel.
  const PRESENTADOR = new URLSearchParams(window.location.search).has("presentador");
  const canal = "BroadcastChannel" in window ? new BroadcastChannel("kairon-presentacion") : null;
  const avisar = (m) => { if (canal) try { canal.postMessage(m); } catch (err) { /* sin canal */ } };

  /* ---------- 1. El cielo de cada hora (los mismos tonos que la portada y las páginas interiores) ---------- */
  const TONOS = [
    { t: 0, alto: "#070b13", medio: "#0d1626", bajo: "#22314d", tierra: "#0b0f14", linea: "#d4af7a", luz: "#ffe2b0" },
    { t: 1, alto: "#04060a", medio: "#080c14", bajo: "#111b2c", tierra: "#090c11", linea: "#caa670", luz: "#ffe2b0" },
    { t: 2, alto: "#0d1424", medio: "#2a3350", bajo: "#7a6068", tierra: "#0c1016", linea: "#dcbd8e", luz: "#ffe9c4" },
    { t: 2.5, alto: "#4d4b66", medio: "#a8826c", bajo: "#f0c98e", tierra: "#120f10", linea: "#ecd3a4", luz: "#fff1d6" },
    { t: 3, alto: "#c59a62", medio: "#dcb985", bajo: "#f4e3bd", tierra: "#17120d", linea: "#f6e6c2", luz: "#ffffff" },
    { t: 3.45, alto: "#e9d2a4", medio: "#f0dfbb", bajo: "#f7ecd3", tierra: "#d9bd8b", linea: "#fbf1da", luz: "#ffffff" },
    { t: 4, alto: "#f8f5ee", medio: "#f8f5ee", bajo: "#f8f5ee", tierra: "#f8f5ee", linea: "#a08352", luz: "#f8f5ee" },
  ];
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  function paleta(tono) {
    let i = 0;
    while (i < TONOS.length - 2 && tono > TONOS[i + 1].t) i++;
    const a = TONOS[i], b = TONOS[i + 1], k = limita((tono - a.t) / (b.t - a.t), 0, 1);
    const c = {};
    ["alto", "medio", "bajo", "tierra", "linea", "luz"].forEach((n) => { const x = hex(a[n]), y = hex(b[n]); c[n] = x.map((v, j) => Math.round(mezcla(v, y[j], k))); });
    return c;
  }
  const rgb = (c) => `rgb(${c[0]},${c[1]},${c[2]})`;

  /* ---------- 2. Los planos de cámara de cada diapositiva (sacados de la película de la portada) ---------- */
  const NOCHE_VELO = { velo: 0.86, veloX: 0.3, veloY: 0.58, veloRX: 0.62, veloRY: 0.56 };
  const PLANOS = {
    portada: { viaje: 0, camY: 2.5, camZ: 0, cabeceo: 0.045, guinada: 0, fov: 40, mapa: 0, alfa: 1, velo: 0.7, veloX: 0.3, veloY: 0.6, veloRX: 0.55, veloRY: 0.45 },
    kairos: { viaje: 7, camY: 2.0, camZ: 0, cabeceo: -0.05, guinada: 0, fov: 42, mapa: 0, alfa: 1 },
    necesidad: { viaje: 16, camY: 1.8, camZ: 0, cabeceo: -0.02, guinada: 0.05, fov: 42, mapa: 0, alfa: 1 },
    oficios: { viaje: 28, camY: 2.6, camZ: 0, cabeceo: 0.3, guinada: 0, fov: 42, mapa: 0, alfa: 1, velo: 0.6, veloX: 0.5, veloY: 0.6, veloRX: 0.95, veloRY: 0.6 },
    precios: { viaje: 38, camY: 3.2, camZ: 0, cabeceo: 0.16, guinada: -0.05, fov: 44, mapa: 0, alfa: 1, velo: 0.6, veloX: 0.5, veloY: 0.6, veloRX: 0.95, veloRY: 0.6 },
    instante: { viaje: 52, camY: 2.5, camZ: 0, cabeceo: -0.085, guinada: -0.13, fov: 32, mapa: 0, alfa: 1, velo: 0.82, veloX: 0.24, veloY: 0.6, veloRX: 0.48, veloRY: 0.6 },
    demo: { viaje: 55, camY: 2.3, camZ: 0, cabeceo: 0.12, guinada: -0.04, fov: 40, mapa: 0, alfa: 1, velo: 0.6, veloX: 0.5, veloY: 0.6, veloRX: 0.95, veloRY: 0.6 },
    laboratorio: { viaje: 57, camY: 3, camZ: 0, cabeceo: 0.09, guinada: 0, fov: 42, mapa: 0, alfa: 1 },
    forense: { viaje: 61, camY: 3.4, camZ: 0, cabeceo: 0.05, guinada: 0.06, fov: 44, mapa: 0, alfa: 1 },
    // a plena luz el mapa se queda en segundo plano (alfa bajo) para que las tablas se lean
    estado: { viaje: 66, camY: 38, camZ: 16, cabeceo: -1.5, guinada: 0, fov: 46, mapa: 1, alfa: 0.5, velo: 0 },
    riesgos: { viaje: 76, camY: 38, camZ: 16, cabeceo: -1.5, guinada: 0, fov: 46, mapa: 1, alfa: 0.5, velo: 0 },
    cierre: { viaje: 64, camY: 2.6, camZ: 0, cabeceo: 0.24, guinada: 0, fov: 42, mapa: 0, alfa: 1, velo: 0.5, veloX: 0.5, veloY: 0.55, veloRX: 0.7, veloRY: 0.6 },
    respaldo: { viaje: 30, camY: 2.3, camZ: 0, cabeceo: 0.1, guinada: 0, fov: 40, mapa: 0, alfa: 1, velo: 0.6, veloX: 0.5, veloY: 0.6, veloRX: 0.95, veloRY: 0.6 },
  };
  const plano = (nombre) => Object.assign({}, NOCHE_VELO, PLANOS[nombre] || PLANOS.respaldo);
  const cam = plano("portada");
  const cielo = { tono: 0 };

  /* ---------- 3. El territorio ---------- */
  const movil = window.innerWidth < 760;
  let T = null;
  if (window.kaironTierra && window.THREE && !PRESENTADOR) { // la ventana del presentador no pinta el paisaje: ahorra GPU
    try { T = window.kaironTierra.crear($(".pres__escena"), { bucle: false, movil, dprMax: movil ? 2 : 1.75 }); } catch (e) { T = null; }
  }
  if (T) html.classList.add("con-tierra");
  const e = T ? T.e : null;
  let sucio = true;

  function pintarCielo() {
    const c = paleta(cielo.tono);
    html.style.setProperty("--cielo-alto", rgb(c.alto));
    html.style.setProperty("--cielo-medio", rgb(c.medio));
    html.style.setProperty("--cielo-bajo", rgb(c.bajo));
    if (T) {
      const C = (col, v) => col.setRGB(v[0] / 255, v[1] / 255, v[2] / 255, window.THREE.SRGBColorSpace);
      C(T.col.tierra, c.tierra); C(T.col.bruma, c.bajo); C(T.col.linea, c.linea); C(T.col.luz, c.luz);
    }
    // El texto pasa a tinta cuando el cielo ya es de día (el mismo umbral que la portada)
    body.classList.toggle("pres--dia", cielo.tono > 3.5);
    body.classList.toggle("pres--alba", cielo.tono > 2.12 && cielo.tono <= 3.5);
    // ¿Es claro lo alto del cielo, que es lo que queda detrás de la barra? (luminancia relativa, como js/pagina.js)
    const lineal = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    body.classList.toggle("pres--cielo-claro", 0.2126 * lineal(c.alto[0]) + 0.7152 * lineal(c.alto[1]) + 0.0722 * lineal(c.alto[2]) > 0.3);
    const tema = $('meta[name="theme-color"]');
    if (tema) tema.setAttribute("content", rgb(c.alto));
    sucio = true;
  }
  pintarCielo();

  // Las balizas de KAIRON a lo largo del valle (las mismas que en la portada)
  const TORRES = [17, 36, 62, 84];
  function torre(viaje) {
    let z = TORRES[TORRES.length - 1];
    for (let i = 0; i < TORRES.length; i++) if (TORRES[i] - viaje > 1.5) { z = TORRES[i]; break; }
    const a = T.actor[0];
    a.z = z; a.x = T.eje(z) + (z === TORRES[0] ? -6.2 : z === TORRES[2] ? -4.4 : 5.4);
    return paso(z - viaje, 44, 30) * paso(z - viaje, 1.5, 4);
  }

  /* ---------- 4. El instante en el paisaje (diapositiva 6) ---------- */
  const inst = { p: 0, activo: false };
  const lugar = { srv: [0, 0], intruso: [0, 0] };
  function prepararInstante() {
    if (!T) return;
    const Z3 = 52, zs = Z3 + 13.5, zi = Z3 + 37;
    lugar.srv = [T.eje(zs) - 1.6, zs];
    lugar.intruso = [T.eje(zi) - 10, zi];
    T.amenazaPos.set(lugar.srv[0], lugar.srv[1]);
    const srv = T.actor[9], malo = T.actor[1];
    srv.x = lugar.srv[0]; srv.z = lugar.srv[1];
    malo.x = lugar.intruso[0]; malo.z = lugar.intruso[1];
    const zt = TORRES[2], xt = T.eje(zt) - 4.4;
    for (let i = 0; i < 6; i++) {
      const t = (i + 1) / 7, c = T.actor[2 + i];
      c.x = mezcla(lugar.srv[0], xt, t) - Math.sin(Math.PI * t) * 2.2;
      c.z = mezcla(lugar.srv[1], zt, t) + Math.sin(Math.PI * t) * 2.5;
    }
  }
  const pasosInstante = $$(".cronologia li");
  const bolas = $$(".intentos i");
  function escenaInstante(p) {
    // Lo que se ve en el texto: los cinco intentos, la alerta, el bloqueo y el desbloqueo, en su momento
    const tiros = tramo(p, 0.12, 0.4) * 5;
    const n = Math.min(5, Math.floor(tiros + 0.2));
    bolas.forEach((b, i) => b.classList.toggle("lleno", i < n));
    const marcas = [0.4, 0.55, 0.7, 0.9];
    pasosInstante.forEach((li, i) => li.classList.toggle("cronologia--hecho", p >= marcas[i]));
    if (!T) return 1;
    const malo = T.actor[1], bala = T.actor[8], srv = T.actor[9];
    const llega = paso(p, 0.0, 0.08), seVa = paso(p, 0.76, 0.86);
    malo.f = llega * (1 - seVa);
    srv.f = 0.9;
    const volando = tiros > 0 && tiros < 5;
    const fr = tiros - Math.floor(tiros);
    const vuelo = volando ? tramo(fr, 0.05, 0.8) : 0;
    bala.f = volando && fr < 0.8 ? 1 : 0;
    bala.x = mezcla(lugar.intruso[0], lugar.srv[0], vuelo);
    bala.z = mezcla(lugar.intruso[1], lugar.srv[1], vuelo);
    bala.y = mezcla(T.altura(lugar.intruso[0], lugar.intruso[1]), T.altura(lugar.srv[0], lugar.srv[1]), vuelo) + Math.sin(Math.PI * vuelo) * 2.6;
    const eco = volando ? paso(fr, 0.8, 0.86) * (1 - paso(fr, 0.86, 1)) : 0;
    const fija = paso(p, 0.38, 0.42) * (1 - paso(p, 0.7, 0.8));
    e.amenaza = Math.max(eco * 0.9, fija);
    e.amenazaRadio = Math.max(0.9 + Math.min(5, Math.floor(tiros)) * 0.28 + eco * 0.5, fija * 2.5);
    e.cadena = paso(p, 0.42, 0.56);
    e.cadenaF = 1 - paso(p, 0.86, 0.96) * 0.7;
    const cierre = (function (t) { return 1 - Math.pow(1 - t, 4); })(tramo(p, 0.62, 0.72));
    e.anillo = paso(p, 0.6, 0.64) * (1 - paso(p, 0.92, 1) * 0.55);
    e.anilloRadio = mezcla(7.5, 2.1, cierre);
    return 1 + 1.8 * paso(p, 0.53, 0.6) * (1 - paso(p, 0.9, 1) * 0.5); // la baliza de KAIRON se aviva al ver la alerta
  }
  function apagarInstante() {
    inst.activo = false;
    if (hayGSAP) gsap.killTweensOf(inst);
    inst.p = 0;
    pasosInstante.forEach((li) => li.classList.remove("cronologia--hecho"));
    bolas.forEach((b) => b.classList.remove("lleno"));
    if (!T) return;
    e.amenaza = 0; e.anillo = 0; e.cadena = 0;
    T.actor[1].f = 0; T.actor[8].f = 0; T.actor[9].f = 0;
  }
  function lanzarInstante() {
    apagarInstante();
    prepararInstante();
    inst.activo = true;
    // Con menos movimiento (o sin GSAP) se enseña el final: las cuatro líneas marcadas y el cerco cerrado
    if (!hayGSAP || quieto()) { inst.p = 1; escenaInstante(1); sucio = true; return; }
    // La cronología del texto avanza aunque no haya WebGL (sin paisaje, solo cambia el texto)
    gsap.to(inst, { p: 1, duration: 11, delay: 1.4, ease: "none", onUpdate: () => { if (!T) escenaInstante(inst.p); } });
  }

  /* ---------- 5. Cada cuadro: la cámara sigue al plano, con un respirar lento y el ratón ---------- */
  const raton = { x: 0, y: 0, sx: 0, sy: 0 };
  if (window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", (ev) => { raton.x = (ev.clientX / window.innerWidth - 0.5) * 2; raton.y = (ev.clientY / window.innerHeight - 0.5) * 2; }, { passive: true });
  }
  function cuadro(ahora) {
    requestAnimationFrame(cuadro);
    if (!T || document.hidden) return;
    const q = quieto();
    if (q && !sucio && !(hayGSAP && gsap.isTweening(cam))) return;
    const t = ahora / 1000;
    raton.sx += (raton.x - raton.sx) * 0.04; raton.sy += (raton.y - raton.sy) * 0.04;
    const respira = q ? 0 : 1;
    const enMapa = cam.mapa;
    e.viaje = cam.viaje + respira * Math.sin(t * 0.11) * 0.5 * (1 - enMapa);
    e.camX = mezcla(T.eje(e.viaje + 4) * 0.85, T.eje(e.viaje + 22), enMapa) + respira * raton.sx * 0.35 * (1 - enMapa);
    e.camY = cam.camY + respira * Math.sin(t * 0.23) * 0.06 * (1 - enMapa);
    e.camZ = cam.camZ;
    e.cabeceo = cam.cabeceo - respira * raton.sy * 0.025 * (1 - enMapa);
    e.guinada = cam.guinada - respira * raton.sx * 0.03 * (1 - enMapa);
    e.fov = cam.fov;
    e.mapa = cam.mapa; e.alfa = cam.alfa;
    e.velo = cam.velo; e.veloX = cam.veloX; e.veloY = cam.veloY; e.veloRX = cam.veloRX; e.veloRY = cam.veloRY;
    const dia = cielo.tono > 3.7;
    e.tinta = enMapa > 0.9 && dia ? 1 : 0;
    e.cuenta = 0.6;
    e.luces = e.tinta ? 0.75 : Math.max(0.15, 1 - Math.max(0, cielo.tono - 2.2) / 0.8);
    e.grosor = 1.25 * Math.pow(Math.min(window.devicePixelRatio || 1, 2), 0.8);
    e.brilloLineas = 1;
    let aviva = 1;
    if (inst.activo) aviva = escenaInstante(inst.p);
    e.baliza = dia ? 0 : torre(e.viaje) * aviva;
    T.aquietar(q);
    T.pintar(ahora);
    sucio = false;
  }
  if (T) {
    window.addEventListener("resize", () => { sucio = true; });
    requestAnimationFrame(cuadro);
  }

  /* ---------- 6. La hora grande ---------- */
  const horaNum = $(".pres__hora-num"), horaDato = $(".pres__hora-dato");
  const minutos = (h) => { const m = /^(\d{1,2}):(\d{2})$/.exec(h || ""); return m ? +m[1] * 60 + +m[2] : 0; };
  const reloj = (m) => { m = ((Math.round(m) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); };
  const hora = { m: minutos("23:00") };
  function ponerHora(destino, dato, adelante) {
    const fin = minutos(destino);
    let delta = (fin - (((hora.m % 1440) + 1440) % 1440) + 1440) % 1440;
    if (!adelante && delta) delta -= 1440;
    if (hayGSAP) gsap.killTweensOf(hora);
    if (!hayGSAP || quieto() || !delta) { hora.m = fin; horaNum.textContent = reloj(fin); }
    else gsap.to(hora, { m: hora.m + delta, duration: 1.8, ease: "power2.inOut", onUpdate: () => { horaNum.textContent = reloj(hora.m); }, onComplete: () => { hora.m = fin; } });
    if (horaDato.textContent !== dato) {
      if (hayScramble && !quieto()) gsap.to(horaDato, { duration: 0.9, scrambleText: { text: dato, chars: "ΚΑΙΡΟΣ0123456789", speed: 0.6 } });
      else horaDato.textContent = dato;
    }
  }

  /* ---------- 7. Lo que se anima al entrar en cada diapositiva ---------- */
  const partidos = new Map();
  function partir(el) {
    if (!haySplit) return null;
    if (partidos.has(el)) return partidos.get(el);
    const s = window.SplitText.create(el, { type: "lines", mask: "lines", linesClass: "linea" });
    partidos.set(el, s);
    return s;
  }
  window.addEventListener("resize", () => { partidos.forEach((s) => s.revert()); partidos.clear(); });

  // La regla de sesenta marcas (diapositiva 2) y la del pie (sesenta marcas a lo largo de los 17 minutos)
  function regla(caja, especial) {
    if (!caja) return [];
    const marcas = [];
    for (let i = 0; i < 60; i++) {
      const m = document.createElement("i");
      if (i === especial) m.className = "regla__kairos";
      caja.appendChild(m);
      marcas.push(m);
    }
    return marcas;
  }
  const marcasKairos = regla($(".regla__marcas"), 41);
  regla($(".pres__regla-marcas"), -1);

  const formatoCifra = (v, decimales) => decimales ? v.toFixed(2).replace(".", ",") : String(Math.round(v));
  const lineas = new Map();

  function entrar(d) {
    const anterior = lineas.get(d);
    if (anterior) anterior.kill();
    if (!hayGSAP || quieto()) {
      // Sin movimiento: todo en su sitio desde el principio
      $$("[data-cifra]", d).forEach((b) => { const v = parseFloat(b.dataset.cifra); b.textContent = formatoCifra(v, b.dataset.cifra.includes(".")); });
      return;
    }
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    lineas.set(d, tl);

    $$("[data-parte]", d).forEach((el, i) => {
      const s = partir(el);
      if (s && s.lines.length) tl.fromTo(s.lines, { yPercent: 115 }, { yPercent: 0, duration: 1.2, stagger: 0.09 }, 0.15 + i * 0.1);
      else tl.fromTo(el, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1 }, 0.15);
    });
    const entra = $$("[data-entra]", d);
    if (entra.length) tl.fromTo(entra, { autoAlpha: 0, y: 34, filter: "blur(6px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1.1, stagger: 0.075, clearProps: "filter" }, 0.45);
    $$("[data-emblema]", d).forEach((img) => {
      tl.fromTo(img, { autoAlpha: 0, scale: 0.86, filter: "brightness(2.2) blur(8px)" }, { autoAlpha: 1, scale: 1, filter: "brightness(1) blur(0px)", duration: 2, ease: "power3.out" }, 0.2);
      // y luego flota despacio, como la baliza
      tl.to(img, { y: -10, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1 }, 2.2);
    });

    // Detalles de cada una
    if (d.id === "d2" && marcasKairos.length) {
      tl.fromTo(marcasKairos, { scaleY: 0 }, { scaleY: 1, duration: 0.5, stagger: 0.018, ease: "power2.out" }, 0.8);
      const k = $(".regla__kairos", d);
      if (k) tl.fromTo(k, { opacity: 0.2 }, { opacity: 1, duration: 0.25, repeat: 3, yoyo: true, ease: "none" }, ">-0.2");
    }
    $$("[data-cifra]", d).forEach((b, i) => {
      const fin = parseFloat(b.dataset.cifra), dec = b.dataset.cifra.includes(".");
      const o = { v: 0 };
      tl.to(o, { v: fin, duration: 1.4, ease: "power3.out", onUpdate: () => { b.textContent = formatoCifra(o.v, dec); } }, 0.7 + i * 0.1);
    });
    if (d.id === "d4") tl.fromTo($$(".oficios3__n", d), { autoAlpha: 0, x: -20 }, { autoAlpha: 0.4, x: 0, duration: 1, stagger: 0.15 }, 0.9);
    if (d.id === "d5") {
      const el = $(".planes__elegido", d);
      if (el) tl.fromTo(el, { boxShadow: "0 0 0 rgba(212,175,122,0)" }, { boxShadow: "0 0 70px rgba(212,175,122,0.4)", duration: 0.8, yoyo: true, repeat: 1, ease: "sine.inOut" }, 1.4);
    }
    if (d.id === "d8") {
      const bola = $(".topologia__cable i", d);
      if (bola) tl.fromTo(bola, { left: "0%" }, { left: "calc(100% - 6px)", duration: 1.6, ease: "sine.inOut", yoyo: true, repeat: -1 }, 1);
      tl.fromTo($$(".topologia__vm", d), { autoAlpha: 0, x: 16 }, { autoAlpha: 1, x: 0, duration: 0.7, stagger: 0.08 }, 1);
    }
    if (d.id === "d9") {
      $$("[data-hash]", d).forEach((c, i) => {
        const texto = c.dataset.hash || c.textContent;
        c.dataset.hash = texto;
        if (hayScramble) tl.to(c, { duration: 1.2, scrambleText: { text: texto, chars: "0123456789abcdef", speed: 0.8 } }, 1 + i * 0.22);
      });
      const sello = $(".parte__sello", d);
      if (sello) tl.fromTo(sello, { autoAlpha: 0, scale: 2.4, rotation: -20 }, { autoAlpha: 0.85, scale: 1, rotation: -8, duration: 0.45, ease: "back.out(2)" }, 2.3);
    }
    if (d.id === "d10") {
      const barra = $(".estado__barra i", d);
      if (barra) tl.fromTo(barra, { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "power3.out" }, 1.2);
      tl.fromTo($$(".hitos li", d), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.09 }, 1.1);
    }
    if (d.id === "d11") {
      tl.fromTo($$(".nivel--alta, .nivel--alto", d), { backgroundColor: "rgba(161,59,47,0)" }, { backgroundColor: "rgba(161,59,47,0.16)", duration: 0.6, stagger: 0.05 }, 1.3);
    }
  }

  /* ---------- 8. Ir de una diapositiva a otra ---------- */
  const cuentaN = $(".pres__cuenta-n"), cuentaT = $(".pres__cuenta-t");
  const reglaPlan = $(".pres__regla-plan");
  const titulo = (d) => { const h = $("h1, h2", d); return h ? h.textContent.replace(/\s+/g, " ").trim() : ""; };
  const numero = (i) => i + 1;

  function ir(i, opciones) {
    i = limita(i, 0, diapos.length - 1);
    if (i === actual) return;
    const op = opciones || {};
    if (!op.remoto) avisar({ tipo: "ir", i });
    const adelante = i > actual;
    const vieja = diapos[actual], nueva = diapos[i];
    const previa = actual;
    actual = i;

    // Si el foco se había quedado en la diapositiva que se va, pasa al contenedor
    if (vieja && vieja.contains(document.activeElement)) $(".pres__diapos").focus({ preventScroll: true });

    if (vieja) {
      vieja.classList.remove("diapo--activa");
      const tl = lineas.get(vieja);
      if (tl) tl.kill();
      if (hayGSAP && !quieto() && !op.sinAnimar) {
        vieja.classList.add("diapo--sale");
        gsap.fromTo(vieja, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.55, ease: "power2.in", onComplete: () => { vieja.classList.remove("diapo--sale"); gsap.set(vieja, { clearProps: "opacity,visibility" }); } });
        gsap.to($(".diapo__dentro", vieja), { y: adelante ? -40 : 40, duration: 0.55, ease: "power2.in", onComplete: () => gsap.set($(".diapo__dentro", vieja), { clearProps: "transform" }) });
      }
      if (vieja.id === "d6") apagarInstante();
    }
    if (hayGSAP) gsap.set(nueva, { clearProps: "opacity,visibility" });
    nueva.classList.add("diapo--activa");
    entrar(nueva);

    // El paisaje y la hora
    const destino = plano(nueva.dataset.escena);
    const tono = parseFloat(nueva.dataset.tono) || 0;
    const duro = !hayGSAP || quieto() || op.sinAnimar;
    if (hayGSAP) { gsap.killTweensOf(cam); gsap.killTweensOf(cielo); }
    if (duro) { Object.assign(cam, destino); cielo.tono = tono; pintarCielo(); }
    else {
      // Al mapa se sube y del mapa se baja: el viaje más largo, algo más lento
      const salto = Math.abs((PLANOS[diapos[previa] ? diapos[previa].dataset.escena : "portada"] || {}).mapa - destino.mapa) > 0.5;
      gsap.to(cam, Object.assign({ duration: salto ? 3.2 : 2.4, ease: "power3.inOut" }, destino));
      gsap.to(cielo, { tono, duration: salto ? 2.8 : 2.2, ease: "sine.inOut", onUpdate: pintarCielo });
    }
    if (nueva.id === "d6") lanzarInstante();
    ponerHora(nueva.dataset.hora, nueva.dataset.dato || "", adelante);
    sucio = true;

    // Contador, regla del pie, dirección y notas
    const respaldo = nueva.hasAttribute("data-respaldo");
    cuentaN.textContent = respaldo ? "R" + (i - TOTAL + 1) : String(numero(i));
    cuentaT.textContent = respaldo ? String(diapos.length - TOTAL) : String(TOTAL);
    if (reglaPlan) reglaPlan.style.width = respaldo ? reglaPlan.style.width : ((parseFloat(nueva.dataset.fin) || 0) / DURACION * 100).toFixed(2) + "%";
    document.title = numero(i) + " · " + titulo(nueva) + " · KAIRON";
    try { history.replaceState(null, "", "#" + nueva.id); } catch (err) { /* file:// en algunos navegadores */ }
    if (previa === 0 && i > 0 && !crono.inicio) arrancarCrono();
    pintarNotas();
  }
  const siguiente = () => { if (actual < TOTAL - 1 || (actual >= TOTAL && actual < diapos.length - 1)) ir(actual + 1); };
  const anterior = () => { if (actual > 0) ir(actual - 1); };

  /* ---------- 9. Cronómetro y notas del orador ---------- */
  const crono = { inicio: 0 };
  const panel = $(".pres__notas");
  const reglaReal = $(".pres__regla-real");
  const mmss = (s) => { const neg = s < 0; s = Math.abs(Math.round(s)); return (neg ? "−" : "") + Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  function arrancarCrono(desde, remoto) {
    crono.inicio = typeof desde === "number" ? performance.now() - (Date.now() - desde) : performance.now();
    body.classList.add("pres--crono");
    if (!remoto) avisar({ tipo: "crono", desde: Date.now() - (performance.now() - crono.inicio) });
    tic();
  }
  function tic() {
    const s = crono.inicio ? (performance.now() - crono.inicio) / 1000 : 0;
    const d = diapos[actual];
    if (reglaReal) reglaReal.style.left = (limita(s / DURACION, 0, 1) * 100).toFixed(2) + "%";
    if (!panel || panel.hidden) return;
    $(".notas__crono", panel).textContent = mmss(s);
    const estado = $(".notas__estado", panel);
    const fin = d ? parseFloat(d.dataset.fin) : NaN;
    estado.classList.remove("tarde", "bien");
    if (!crono.inicio) estado.textContent = "El cronómetro arranca al pasar de la portada (o con T).";
    else if (isNaN(fin)) estado.textContent = "Respaldo: contadlo deprisa y volved a la 8.";
    else if (s > fin) { estado.textContent = "Vais " + mmss(s - fin) + " tarde" + (actual < 10 ? " · recortad la 5 o la 11 (sin bajar de 15 minutos)" : ""); estado.classList.add("tarde"); }
    else if (s < fin - (parseFloat(d.dataset.dura) || 0) - 60) { estado.textContent = "Vais " + mmss(fin - parseFloat(d.dataset.dura) - s) + " rápidos · id más despacio: no bajéis de 15 minutos"; estado.classList.add("tarde"); }
    else { estado.textContent = "A tiempo · quedan " + mmss(fin - s) + " para acabar esta"; estado.classList.add("bien"); }
  }
  setInterval(tic, 500);

  function pintarNotas() {
    const d = diapos[actual];
    if (!panel || !d) return; // aún no hay diapositiva (las notas se abren antes del arranque)
    const respaldo = d.hasAttribute("data-respaldo");
    $(".notas__quien", panel).textContent = (respaldo ? "Respaldo · " : numero(actual) + " · ") + "Habla: " + (d.dataset.quien || "");
    const dura = parseFloat(d.dataset.dura), fin = parseFloat(d.dataset.fin);
    $(".notas__tiempo", panel).textContent = isNaN(dura) ? "" : mmss(dura) + " · acaba en " + mmss(fin);
    const texto = $(".notas__texto", panel);
    texto.textContent = "";
    const origen = $(".notas", d);
    if (origen) Array.from(origen.children).forEach((n) => texto.appendChild(n.cloneNode(true)));
    const sig = diapos[actual + 1];
    $(".notas__siguiente", panel).textContent = sig && (actual < TOTAL - 1 || respaldo) ? "Siguiente: " + numero(actual + 1) + " · " + titulo(sig) : actual === TOTAL - 1 ? "Última. El respaldo (13–16) está con Fin." : "";
    tic();
  }
  const botonNotas = $('[data-accion="notas"]');
  function notas(v) {
    if (!panel) return;
    panel.hidden = typeof v === "boolean" ? !v : !panel.hidden;
    if (botonNotas) botonNotas.setAttribute("aria-pressed", String(!panel.hidden));
    try { sessionStorage.setItem("kairon-pres-notas", panel.hidden ? "0" : "1"); } catch (err) { /* sin almacenamiento */ }
    pintarNotas();
  }

  /* ---------- 10. Ayuda, pantalla completa, negro ---------- */
  const ayuda = $(".pres__ayuda");
  const botonAyuda = $('.pres__controles [data-accion="ayuda"]');
  let focoAntesAyuda = null;
  function verAyuda(v) {
    if (!ayuda) return;
    const abrir = typeof v === "boolean" ? v : ayuda.hidden;
    ayuda.hidden = !abrir;
    if (botonAyuda) botonAyuda.setAttribute("aria-expanded", String(abrir));
    if (abrir) { focoAntesAyuda = document.activeElement; const b = $(".pres__boton", ayuda); if (b) b.focus(); }
    else if (focoAntesAyuda && focoAntesAyuda.focus) focoAntesAyuda.focus();
  }
  const botonPantalla = $('[data-accion="pantalla"]');
  function pantalla() {
    if (document.fullscreenElement) { if (document.exitFullscreen) document.exitFullscreen(); }
    else if (html.requestFullscreen) html.requestFullscreen().catch(() => { /* el navegador no deja */ });
  }
  document.addEventListener("fullscreenchange", () => { if (botonPantalla) botonPantalla.firstChild.textContent = document.fullscreenElement ? "Salir de pantalla completa " : "Pantalla completa "; });
  const negro = $(".pres__negro");
  const fundido = (v, remoto) => {
    if (!negro) return;
    negro.hidden = typeof v === "boolean" ? !v : !negro.hidden;
    if (remoto !== true) avisar({ tipo: "negro", v: !negro.hidden });
  };
  if (negro) negro.addEventListener("click", () => fundido());

  /* ---------- 11. Teclado, botones, deslizar ---------- */
  let numeroTecleado = "";
  let tiempoNumero = 0;
  document.addEventListener("keydown", (ev) => {
    if (ev.ctrlKey || ev.metaKey || ev.altKey || ev.isComposing) return;
    const a = document.activeElement;
    const enControl = a && (a.matches("button, a[href], input, textarea, select, summary") || a.isContentEditable);
    const k = ev.key;
    if (k === "Escape") {
      if (ayuda && !ayuda.hidden) { verAyuda(false); return; }
      if (negro && !negro.hidden) { fundido(false); return; }
      if (panel && !panel.hidden) { notas(false); return; }
      return;
    }
    if (negro && !negro.hidden && k !== "b" && k !== "B" && k !== ".") { ev.preventDefault(); return; } // en negro no se pasa por detrás
    if (/^[0-9]$/.test(k)) { numeroTecleado = (numeroTecleado + k).slice(-2); clearTimeout(tiempoNumero); tiempoNumero = setTimeout(() => { numeroTecleado = ""; }, 2000); return; }
    if (k === "Enter" && numeroTecleado) { ev.preventDefault(); ir(parseInt(numeroTecleado, 10) - 1); numeroTecleado = ""; return; }
    if ((k === " " || k === "Enter") && enControl) return; // el espacio y el Intro pulsan el botón o el enlace que tiene el foco
    switch (k) {
      case "ArrowRight": case "ArrowDown": case "PageDown": case " ": case "Enter":
        ev.preventDefault(); siguiente(); break;
      case "ArrowLeft": case "ArrowUp": case "PageUp": case "Backspace":
        ev.preventDefault(); anterior(); break;
      case "Home": ev.preventDefault(); ir(0); break;
      case "End": ev.preventDefault(); ir(actual >= TOTAL ? TOTAL - 1 : TOTAL); break;
      case "n": case "N": notas(); break;
      case "t": case "T": arrancarCrono(); break;
      case "v": case "V": ventanaNotas(); break;
      case "f": case "F": pantalla(); break;
      case "b": case "B": case ".": fundido(); break;
      case "?": verAyuda(); break;
      default: break;
    }
  });

  // Tras un clic con el ratón (o al volver de la pestaña de la demo) el foco vuelve a las diapositivas: si se quedara
  // en un botón o en una tarjeta, Espacio pulsaría ese botón e Intro volvería a abrir la página, en vez de avanzar
  const contenedor = $(".pres__diapos");
  const soltarFoco = () => { if (contenedor) contenedor.focus({ preventScroll: true }); };
  document.addEventListener("click", (ev) => {
    if (ev.detail > 0 && ev.target.closest(".demo a, [data-accion], .diapo__pie a")) setTimeout(soltarFoco, 0);
  });
  document.addEventListener("visibilitychange", () => {
    const a = document.activeElement;
    if (document.visibilityState === "visible" && a && a.closest && a.closest(".diapo")) soltarFoco();
  });
  document.addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-accion]");
    if (!b) return;
    const acc = b.dataset.accion;
    if (acc === "anterior") anterior();
    else if (acc === "siguiente") siguiente();
    else if (acc === "notas") notas();
    else if (acc === "pantalla") pantalla();
    else if (acc === "ayuda") verAyuda();
    else if (acc === "crono") arrancarCrono();
    else if (acc === "ventana") ventanaNotas();
    else if (acc === "ir8") ir(7);
    else if (acc === "repetir") lanzarInstante();
  });

  // En pantallas táctiles: deslizar a los lados
  let toque = null;
  document.addEventListener("pointerdown", (ev) => { if (ev.pointerType !== "mouse") toque = { x: ev.clientX, y: ev.clientY }; }, { passive: true });
  document.addEventListener("pointerup", (ev) => {
    if (!toque) return;
    const dx = ev.clientX - toque.x, dy = ev.clientY - toque.y;
    toque = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) { if (dx < 0) siguiente(); else anterior(); }
  }, { passive: true });

  // La barra de arriba se aparta si el ratón se queda quieto
  let reposo = 0;
  const despertar = () => { body.classList.remove("pres--quieta"); clearTimeout(reposo); reposo = setTimeout(() => body.classList.add("pres--quieta"), 3000); };
  window.addEventListener("pointermove", despertar, { passive: true });
  document.addEventListener("keydown", (ev) => { if (ev.key === "Tab") despertar(); });
  despertar();

  /* ---------- 11b. Ventana del presentador ---------- */
  function ventanaNotas() {
    if (PRESENTADOR) return;
    const url = window.location.pathname + "?presentador" + (diapos[actual] ? "#" + diapos[actual].id : "");
    const w = window.open(url, "kairon-presentador", "width=980,height=760");
    if (w) { notas(false); try { w.focus(); } catch (err) { /* sin foco */ } }
  }
  if (canal) {
    canal.onmessage = (ev) => {
      const m = ev.data || {};
      if (m.tipo === "ir" && typeof m.i === "number") ir(m.i, { remoto: true });
      else if (m.tipo === "crono" && typeof m.desde === "number") arrancarCrono(m.desde, true);
      else if (m.tipo === "negro") fundido(!!m.v, true);
      else if (m.tipo === "hola" && !PRESENTADOR) {
        // La ventana nueva pregunta dónde vamos
        avisar({ tipo: "ir", i: actual });
        if (crono.inicio) avisar({ tipo: "crono", desde: Date.now() - (performance.now() - crono.inicio) });
      }
    };
  }
  if (PRESENTADOR) {
    body.classList.add("pres--presentador");
    document.title = "Notas · KAIRON";
  }

  /* ---------- 12. Arranque: en la diapositiva del enlace (#d8) o en la primera ---------- */
  function desdeEnlace() {
    const m = /^#d(\d{1,2})$/.exec(window.location.hash);
    const n = m ? parseInt(m[1], 10) - 1 : 0;
    return limita(isNaN(n) ? 0 : n, 0, diapos.length - 1);
  }
  window.addEventListener("hashchange", () => ir(desdeEnlace()));
  if (PRESENTADOR) { notas(true); avisar({ tipo: "hola" }); }
  else try { if (sessionStorage.getItem("kairon-pres-notas") === "1") notas(true); } catch (err) { /* sin almacenamiento */ }
  const empezar = () => ir(desdeEnlace());
  // Se espera a las fuentes para que el corte en líneas de los títulos caiga bien
  if (document.fonts && document.fonts.ready) Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]).then(empezar);
  else empezar();

  // Para las pruebas y para depurar desde la consola
  window.kaironPresentacion = { ir, siguiente, anterior, actual: () => actual, tierra: T, cam, cielo };
})();
