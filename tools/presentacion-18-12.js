// Genera docs/proyecto-intermodular/KAIRON-seguimiento-18-12-2026.pptx.
// Necesita pptxgenjs, react, react-dom, react-icons y sharp (no se instalan en el repositorio).
// Uso: NODE_PATH=<node_modules> SKILL=<carpeta con scripts/apply_theme.js> node tools/presentacion-18-12.js
// Presentación de seguimiento del 18-12-2026 (Proyecto Intermodular KAIRON)
const pptxgen = require("pptxgenjs");
const React = require("react");
const RDS = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa");
const path = require("path");
const { applyTheme } = require(process.env.SKILL + "/scripts/apply_theme.js");

const REPO = "/home/user/kairon";
const IMG = process.env.IMG || __dirname;
const OUT = REPO + "/docs/proyecto-intermodular/KAIRON-seguimiento-18-12-2026.pptx";

const THEME = {
  name: "KAIRON",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "0B0F14", lt1: "FFFFFF", dk2: "3A3328", lt2: "F8F5EE",
    accent1: "D4AF7A", accent2: "8C6B3F", accent3: "35C6D6",
    accent4: "B5473A", accent5: "5E8A55", accent6: "6B7280",
    hlink: "8C6B3F", folHlink: "6B7280",
  },
};
const HEX = THEME.colors;

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9"; // 10 x 5.625
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = "KAIRON · Seguimiento del Proyecto Intermodular";
pres.author = "Antonia Lorena Cracana y João Daniel de Paiva Oliveira";
const C = pres.SchemeColor;

async function icono(nombre, color) {
  const svg = RDS.renderToStaticMarkup(React.createElement(fa[nombre], { size: 256, color: "#" + color }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

// ---------- layouts ----------
pres.defineSlideMaster({
  title: "PORTADA",
  background: { color: HEX.dk1 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 2.0, w: 8.8, h: 0.9, fontFace: "Cambria", fontSize: 40, align: "left", bold: true, color: C.background1, charSpacing: 6 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.6, y: 2.95, w: 8.8, h: 1.6, fontFace: "Calibri", fontSize: 16, align: "left", color: C.accent1, valign: "top" }, text: "" } },
  ],
});

pres.defineSlideMaster({
  title: "CONTENIDO",
  background: { color: HEX.lt1 },
  margin: [0.5, 0.5, 0.5, 0.5],
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.3, w: 6.5, h: 0.7, fontFace: "Cambria", fontSize: 26, align: "left", bold: true, color: C.text1, valign: "middle", margin: 0 }, text: "" } },
    { image: { path: REPO + "/img/kairon-emblema-oro_oscuro.png", x: 9.15, y: 0.38, w: 0.42, h: 0.39 } },
    { text: { text: "KAIRON · Proyecto Intermodular · Seguimiento 18-12-2026", options: { x: 0.5, y: 5.2, w: 6, h: 0.25, fontSize: 9, color: C.accent6, margin: 0 } } },
  ],
  slideNumber: { x: 9.0, y: 5.2, w: 0.5, h: 0.25, fontSize: 9, color: HEX.accent6, align: "right" },
});

function quien(slide, texto) {
  // etiqueta de ponente arriba a la derecha
  slide.addText(texto, {
    x: 7.2, y: 0.42, w: 1.8, h: 0.32, fontSize: 10, bold: true, align: "center", isTextBox: true,
    color: C.accent2, fill: { color: C.background2 }, shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.08,
    objectName: "Ponente",
  });
}

(async () => {
  // ---------- 1 portada ----------
  pres.addSection({ title: "Inicio" });
  let s = pres.addSlide({ masterName: "PORTADA", sectionTitle: "Inicio" });
  s.addImage({ path: REPO + "/img/kairon-emblema-dorado.png", x: 0.6, y: 0.55, w: 1.35, h: 1.26, objectName: "Emblema" });
  s.addText("KAIRON", { placeholder: "title" });
  s.addText([
    { text: "Seguimiento y defensa de avances del Proyecto Intermodular", options: { breakLine: true } },
    { text: "SOC gestionado para particulares y empresas", options: { color: C.background1, fontSize: 13, breakLine: true } },
    { text: " ", options: { fontSize: 8, breakLine: true } },
    { text: "Antonia Lorena Cracana · João Daniel de Paiva Oliveira", options: { color: C.background1, fontSize: 12, breakLine: true } },
    { text: "Módulo 1713 SMR 2.º · Digitech Barcelona · 18 de diciembre de 2026", options: { color: C.accent6, fontSize: 11 } },
  ], { placeholder: "body" });
  s.addNotes("DANI: Buenos días. Somos Lorena y Dani y os presentamos el estado de KAIRON, nuestro Proyecto Intermodular. " +
    "KAIRON es una empresa ficticia de ciberseguridad: un SOC gestionado que vigila los equipos de sus clientes, detecta ataques a tiempo y responde en el momento justo. " +
    "El nombre viene de kairos, el instante oportuno en griego.");

  // ---------- 2 índice ----------
  s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Inicio" });
  s.addText("Qué vais a ver", { placeholder: "title" });
  const bloques = [
    ["1", "La necesidad", "Qué problema resolvemos y para quién", "Lorena", "3 min"],
    ["2", "Nuestra solución", "El servicio, cómo se monta y los planes", "Dani y Lorena", "5 min"],
    ["3", "Cómo funciona", "Demo de la web de KAIRON", "Dani", "4 min"],
    ["4", "Estado y plan", "Qué está hecho, qué falta y riesgos", "Dani y Lorena", "5 min"],
  ];
  bloques.forEach((b, i) => {
    const x = 0.5 + i * 2.3;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.35, w: 2.1, h: 3.3, fill: { color: C.background2 }, rectRadius: 0.1, objectName: "Bloque " + b[0] });
    s.addShape(pres.shapes.OVAL, { x: x + 0.25, y: 1.6, w: 0.6, h: 0.6, fill: { color: C.accent2 }, objectName: "Número " + b[0] });
    s.addText(b[0], { x: x + 0.25, y: 1.6, w: 0.6, h: 0.6, align: "center", valign: "middle", fontSize: 20, bold: true, color: C.background1, fontFace: "Cambria", isTextBox: true, margin: 0 });
    s.addText(b[1], { x: x + 0.25, y: 2.35, w: 1.7, h: 0.45, fontSize: 17, bold: true, fontFace: "Cambria", color: C.text1, isTextBox: true, margin: 0 });
    s.addText(b[2], { x: x + 0.25, y: 2.85, w: 1.7, h: 0.9, fontSize: 13, color: C.text2, valign: "top", isTextBox: true, margin: 0 });
    s.addText([{ text: b[3], options: { bold: true, breakLine: true } }, { text: b[4] }], { x: x + 0.25, y: 3.85, w: 1.7, h: 0.6, fontSize: 12, color: C.accent2, isTextBox: true, margin: 0 });
  });
  s.addNotes("DANI: Seguimos los cuatro puntos que nos habéis pedido: la necesidad, cómo la resuelve el proyecto, una demo y el estado real del avance. Unos 17 minutos y luego preguntas.");

  // ---------- 3 necesidad ----------
  pres.addSection({ title: "La necesidad" });
  s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "La necesidad" });
  s.addText("La necesidad", { placeholder: "title" });
  quien(s, "Lorena");
  s.addText("Particulares, autónomos y pymes sufren los mismos ataques que una gran empresa, pero no pueden pagar ni mantener un equipo de seguridad propio.", {
    x: 0.5, y: 1.25, w: 4.3, h: 2.0, fontFace: "Cambria", fontSize: 20, color: C.text1, valign: "top", isTextBox: true, margin: 0,
  });
  s.addText("Si nadie vigila, un ataque se descubre cuando ya ha hecho daño: equipos cifrados, datos robados o la empresa parada.", {
    x: 0.5, y: 3.4, w: 4.3, h: 1.0, fontSize: 14, color: C.text2, valign: "top", isTextBox: true, margin: 0,
  });
  const ataques = [
    ["FaLock", "Ransomware", "Cifra los equipos y pide un rescate"],
    ["FaEnvelopeOpenText", "Phishing", "Un correo falso y un clic"],
    ["FaKey", "Fuerza bruta", "Probar contraseñas hasta acertar"],
  ];
  for (let i = 0; i < ataques.length; i++) {
    const [ic, t, d] = ataques[i];
    const y = 1.25 + i * 1.12;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 5.3, y, w: 4.2, h: 0.95, fill: { color: C.background2 }, rectRadius: 0.1, objectName: "Ataque " + t });
    s.addShape(pres.shapes.OVAL, { x: 5.5, y: y + 0.17, w: 0.6, h: 0.6, fill: { color: C.accent4 } });
    s.addImage({ data: await icono(ic, "FFFFFF"), x: 5.65, y: y + 0.32, w: 0.3, h: 0.3, altText: t });
    s.addText([{ text: t, options: { bold: true, fontSize: 16, breakLine: true } }, { text: d, options: { fontSize: 13, color: C.text2 } }],
      { x: 6.3, y: y + 0.08, w: 3.1, h: 0.8, color: C.text1, valign: "middle", isTextBox: true, margin: 0 });
  }
  s.addNotes("LORENA: El problema es real. Los particulares, los autónomos y las pymes sufren los mismos ataques que las grandes empresas: ransomware, phishing y fuerza bruta. " +
    "La diferencia es que no tienen un equipo de seguridad que vigile, así que el ataque se descubre tarde, cuando ya ha hecho daño.");

  // ---------- 4 Marta ----------
  s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "La necesidad" });
  s.addText("Para quién lo hacemos", { placeholder: "title" });
  quien(s, "Lorena");
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.5, y: 1.25, w: 4.4, h: 3.6, fill: { color: C.text1 }, rectRadius: 0.12, objectName: "Ficha Marta" });
  s.addShape(pres.shapes.OVAL, { x: 0.85, y: 1.55, w: 0.95, h: 0.95, fill: { color: C.accent1 } });
  s.addImage({ data: await icono("FaUserTie", HEX.dk1), x: 1.08, y: 1.78, w: 0.5, h: 0.5, altText: "Marta" });
  s.addText([{ text: "Marta, 45 años", options: { bold: true, fontSize: 20, fontFace: "Cambria", breakLine: true } },
    { text: "Cliente tipo (ficticia)", options: { fontSize: 12, color: C.accent1 } }],
    { x: 2.0, y: 1.55, w: 2.8, h: 0.95, color: C.background1, valign: "middle", isTextBox: true, margin: 0 });
  s.addText("Directora administrativa de una empresa de logística de 60 empleados en Barcelona. No tiene departamento de seguridad propio.", {
    x: 0.85, y: 2.8, w: 3.8, h: 1.8, fontSize: 15, color: C.background1, valign: "top", isTextBox: true, margin: 0 });
  const cols = [["Lo que teme", ["Un ransomware que pare la empresa", "Incumplir el RGPD"]],
    ["Lo que busca", ["Claridad y lenguaje sin jerga", "Precios previsibles", "Respuesta rápida"]]];
  cols.forEach(([t, items], i) => {
    const y = 1.25 + i * 1.85;
    s.addText(t, { x: 5.3, y, w: 4.2, h: 0.4, fontFace: "Cambria", bold: true, fontSize: 17, color: C.accent2, isTextBox: true, margin: 0 });
    s.addText(items.map((x, k) => ({ text: x, options: { bullet: true, breakLine: k < items.length - 1 } })),
      { x: 5.3, y: y + 0.45, w: 4.2, h: 1.3, fontSize: 15, color: C.text1, valign: "top", paraSpaceAfter: 4, isTextBox: true, margin: 0 });
  });
  s.addNotes("LORENA: Para concretar, trabajamos con un cliente tipo, Marta, que es ficticia. Dirige la administración de una logística de 60 empleados y no tiene a nadie de seguridad. " +
    "Le preocupa que un ransomware pare la empresa y el RGPD, y lo que quiere es claridad, precios que pueda prever y que alguien responda rápido. " +
    "Además de las pymes como la de Marta, el servicio también se ofrece a particulares y autónomos.");

  // ---------- 5 solución ----------
  pres.addSection({ title: "Nuestra solución" });
  s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Nuestra solución" });
  s.addText("La solución: un SOC gestionado", { placeholder: "title" });
  quien(s, "Dani");
  s.addText("Vigilamos los equipos del cliente de forma continua y, si hay un ataque, actuamos en el momento justo:", {
    x: 0.5, y: 1.15, w: 9, h: 0.5, fontSize: 15, color: C.text2, isTextBox: true, margin: 0 });
  const pasos = [
    ["FaEye", "Detecta", "Wazuh recoge los registros de los equipos y una regla propia lanza la alerta"],
    ["FaBan", "Contiene", "La respuesta activa bloquea la IP atacante en segundos"],
    ["FaFingerprint", "Recoge pruebas", "Nuestra herramienta en Python, con hora UTC, número de caso y SHA-256"],
    ["FaFileAlt", "Informa", "Informe del incidente con cronología, pruebas y recomendaciones"],
  ];
  for (let i = 0; i < pasos.length; i++) {
    const [ic, t, d] = pasos[i];
    const x = 0.5 + i * 2.3;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.85, w: 2.05, h: 2.8, fill: { color: C.background2 }, rectRadius: 0.1, objectName: "Paso " + t });
    s.addShape(pres.shapes.OVAL, { x: x + 0.25, y: 2.1, w: 0.7, h: 0.7, fill: { color: C.accent2 } });
    s.addImage({ data: await icono(ic, "FFFFFF"), x: x + 0.43, y: 2.28, w: 0.34, h: 0.34, altText: t });
    s.addText(t, { x: x + 0.25, y: 2.95, w: 1.7, h: 0.4, fontSize: 17, bold: true, fontFace: "Cambria", color: C.text1, isTextBox: true, margin: 0 });
    s.addText(d, { x: x + 0.25, y: 3.4, w: 1.65, h: 1.15, fontSize: 12.5, color: C.text2, valign: "top", isTextBox: true, margin: 0 });
    if (i < pasos.length - 1) s.addText("→", { x: x + 2.03, y: 2.2, w: 0.3, h: 0.5, fontSize: 18, color: C.accent2, align: "center", isTextBox: true, margin: 0 });
  }
  s.addNotes("DANI: Nuestra solución es un SOC gestionado: el cliente paga una cuota y nosotros vigilamos. " +
    "Son cuatro pasos. Wazuh detecta el ataque con reglas propias; la respuesta activa bloquea la IP atacante; nuestra herramienta forense en Python recoge las pruebas con cadena de custodia, es decir, hora UTC, número de caso y el hash SHA-256 de cada prueba; y al final se entrega un informe. " +
    "Todo es software libre, así que el coste de licencias es prácticamente cero. " +
    "Ojo: esto es el diseño. Lo que está montado ahora mismo os lo contamos en el estado del avance.");

  // ---------- 6 cómo se monta ----------
  s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Nuestra solución" });
  s.addText("Cómo lo montamos", { placeholder: "title" });
  quien(s, "Lorena");
  s.addImage({ path: IMG + "/topologia.png", x: 0.5, y: 1.2, w: 6.1, h: 3.4, altText: "Topología del laboratorio KAIRON: PC-A con Wazuh y PC-B con pfSense, LAN corporativa y red de ataque" });
  s.addText("Laboratorio virtual aislado, repartido en dos PCs de 16 GB.", { x: 0.5, y: 4.68, w: 6.1, h: 0.35, fontSize: 11, italic: true, color: C.accent6, isTextBox: true, margin: 0 });
  const piezas = [["PC-A", "Wazuh, el SOC"], ["PC-B", "pfSense, el cliente simulado (Ubuntu y Windows) y Kali"], ["4 redes", "SOC, LAN, Ataque e Internet, separadas por pfSense"], ["Cable directo", "Une los dos PCs, sin tocar la red del aula"]];
  piezas.forEach(([t, d], i) => {
    s.addText([{ text: t, options: { bold: true, color: C.accent2, fontSize: 15, breakLine: true } }, { text: d, options: { fontSize: 13, color: C.text1 } }],
      { x: 6.9, y: 1.2 + i * 0.88, w: 2.6, h: 0.82, valign: "top", isTextBox: true, margin: 0 });
  });
  s.addNotes("LORENA: Para demostrarlo montamos un laboratorio virtual aislado. Como las máquinas no caben en un solo ordenador, lo repartimos en dos: en mi PC va Wazuh, que es el SOC, y en el de Dani pfSense, los equipos del cliente simulado y la máquina atacante Kali. " +
    "pfSense separa cuatro redes y los dos PCs se unen con un cable directo, aislado de la red del aula. Kali solo ve los dos servicios que exponemos a propósito.");

  // ---------- 7 planes ----------
  s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Nuestra solución" });
  s.addText("Cuatro planes, una tecnología", { placeholder: "title" });
  quien(s, "Dani");
  const planes = [
    ["Vigía", "9,90 €", "al mes, IVA incl.", "1–2 equipos", "Particular o autónomo"],
    ["Centinela", "24,90 €", "al mes, IVA incl.", "Hasta 5 equipos", "Familia o autónomo"],
    ["Guardián", "64,90 €", "al mes, IVA incl.", "Hasta 10 equipos", "Teletrabajo o microempresa"],
    ["Égida", "590 €", "al mes + IVA", "25 equipos (hasta 100)", "Pymes como la de Marta"],
  ];
  planes.forEach((p, i) => {
    const x = 0.5 + i * 2.3;
    const oscuro = i === 3;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.3, w: 2.05, h: 3.1, fill: { color: oscuro ? C.text1 : C.background2 }, rectRadius: 0.1, objectName: "Plan " + p[0] });
    s.addText(p[0], { x: x + 0.2, y: 1.5, w: 1.7, h: 0.45, fontFace: "Cambria", bold: true, fontSize: 19, color: oscuro ? C.accent1 : C.accent2, isTextBox: true, margin: 0 });
    s.addText(p[1], { x: x + 0.2, y: 2.05, w: 1.7, h: 0.6, fontFace: "Cambria", bold: true, fontSize: 28, color: oscuro ? C.background1 : C.text1, isTextBox: true, margin: 0 });
    s.addText(p[2], { x: x + 0.2, y: 2.65, w: 1.7, h: 0.3, fontSize: 11, color: oscuro ? C.accent1 : C.accent6, isTextBox: true, margin: 0 });
    s.addText([{ text: p[3], options: { bold: true, breakLine: true } }, { text: p[4] }], { x: x + 0.2, y: 3.15, w: 1.7, h: 1.0, fontSize: 13, color: oscuro ? C.background1 : C.text1, valign: "top", isTextBox: true, margin: 0 });
  });
  s.addText("Todos los planes tienen margen positivo y bastan 19 clientes Vigía para cubrir los costes fijos (capítulo 2, apartado 2.3).", {
    x: 0.5, y: 4.6, w: 9, h: 0.4, fontSize: 12, italic: true, color: C.text2, isTextBox: true, margin: 0 });
  s.addNotes("DANI: El servicio se vende en cuatro planes. Los tres primeros son para particulares y autónomos, con IVA incluido, y Égida es para empresas como la de Marta. " +
    "Cambia la cantidad de atención humana, no la tecnología. Hicimos los números en el capítulo 2: todos los planes tienen margen positivo y con 19 clientes del plan más barato se cubren los costes fijos. " +
    "Son cifras simuladas, porque KAIRON es ficticia.");

  // ---------- 8 demo ----------
  pres.addSection({ title: "Cómo funciona" });
  s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Cómo funciona" });
  s.addText("Demo: la web de KAIRON", { placeholder: "title" });
  quien(s, "Dani");
  s.addImage({ path: IMG + "/web-soc.png", x: 0.5, y: 1.2, w: 5.4, h: 3.04, altText: "Página SOC en vivo de la web de KAIRON" });
  s.addText("Si el PC del aula falla, seguimos con capturas.", { x: 0.5, y: 4.32, w: 5.4, h: 0.3, fontSize: 11, italic: true, color: C.accent6, isTextBox: true, margin: 0 });
  const demo = ["Portada: qué ofrece KAIRON y los planes", "SOC en vivo: pulsar «Simular un ataque»", "Anatomía de un incidente, minuto a minuto", "Informe del caso KAIRON-0428 con SHA-256"];
  demo.forEach((d, i) => {
    const y = 1.2 + i * 0.78;
    s.addShape(pres.shapes.OVAL, { x: 6.2, y, w: 0.45, h: 0.45, fill: { color: C.accent2 } });
    s.addText(String(i + 1), { x: 6.2, y, w: 0.45, h: 0.45, align: "center", valign: "middle", fontSize: 14, bold: true, color: C.background1, isTextBox: true, margin: 0 });
    s.addText(d, { x: 6.8, y: y - 0.05, w: 2.7, h: 0.6, fontSize: 13.5, color: C.text1, valign: "middle", isTextBox: true, margin: 0 });
  });
  s.addText("La web usa datos simulados; el laboratorio real es lo que estamos montando.", { x: 6.2, y: 4.3, w: 3.3, h: 0.55, fontSize: 11.5, italic: true, color: C.accent4, isTextBox: true, margin: 0 });
  s.addNotes("DANI: (Abrir la web antes de empezar, en local, zoom al 125 %.) " +
    "1. Portada: lo que ofrece KAIRON y los planes. 2. SOC en vivo: pulsamos «Simular un ataque» y narramos los pasos: alerta, bloqueo, recogida de pruebas. " +
    "3. Anatomía de un incidente: el mismo caso contado minuto a minuto, también desde lo que ve el cliente. 4. El informe del caso KAIRON-0428 con la tabla de pruebas y su SHA-256. " +
    "Importante decirlo: la web es la maqueta del servicio y usa datos simulados. El laboratorio real con Wazuh es lo que estamos montando ahora. " +
    "SI LA DEMO FALLA: en modo presentación escribir 14 y pulsar Intro. Las diapositivas 14 a 17 están ocultas y tienen las capturas de cada paso; al acabar, escribir 9 e Intro para volver.");

  // ---------- 9 estado ----------
  pres.addSection({ title: "Estado y plan" });
  s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Estado y plan" });
  s.addText("Estado real del avance", { placeholder: "title" });
  quien(s, "Dani");
  const estado = [
    ["Hecho", C.accent5, ["Capítulo 1: necesidades", "Capítulo 2: diseño y presupuesto", "Capítulo 3: planificación y riesgos", "Web de KAIRON"]],
    ["Empezado", C.accent1, ["Máquinas virtuales creadas en VirtualBox, aún sin configurar"]],
    ["Por hacer", C.accent4, ["pfSense y las 4 redes", "Wazuh y agentes", "Ataques simulados y respuesta activa", "Herramienta forense en Python"]],
  ];
  estado.forEach(([t, col, items], i) => {
    const x = 0.5 + i * 3.07;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.25, w: 2.85, h: 3.1, fill: { color: C.background2 }, rectRadius: 0.1, objectName: "Estado " + t });
    s.addShape(pres.shapes.OVAL, { x: x + 0.25, y: 1.5, w: 0.32, h: 0.32, fill: { color: col } });
    s.addText(t, { x: x + 0.7, y: 1.45, w: 2.0, h: 0.42, fontFace: "Cambria", bold: true, fontSize: 18, color: C.text1, valign: "middle", isTextBox: true, margin: 0 });
    s.addText(items.map((x, k) => ({ text: x, options: { bullet: true, breakLine: k < items.length - 1 } })),
      { x: x + 0.25, y: 2.05, w: 2.45, h: 2.2, fontSize: 13.5, color: C.text1, valign: "top", paraSpaceAfter: 5, isTextBox: true, margin: 0 });
  });
  s.addText("Vamos por detrás de nuestro plan inicial: la parte técnica empieza ahora. Por eso el plan tiene hitos de sí o no y un corte de alcance.", {
    x: 0.5, y: 4.5, w: 9, h: 0.5, fontSize: 13, bold: true, color: C.accent4, isTextBox: true, margin: 0 });
  s.addNotes("DANI: Somos sinceros con el estado. Tenemos la documentación de los tres primeros capítulos y la web. Del laboratorio, solo están creadas las máquinas virtuales. " +
    "pfSense, Wazuh, los ataques y la herramienta forense están por hacer. Nuestro plan inicial contaba con tenerlo antes de Navidad, así que vamos con retraso, y lo hemos tratado como el riesgo número uno.");

  // ---------- 10 plan ----------
  s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Estado y plan" });
  s.addText("Plan hasta el 1 de marzo", { placeholder: "title" });
  quien(s, "Dani");
  const hitos = [
    ["21 dic", "pfSense y redes"], ["15 ene", "Agentes de Wazuh activos"], ["22 ene", "Fuerza bruta detectada; herramienta con 4 módulos"],
    ["29 ene", "Ataque 2 y bloqueo. Corte de alcance"], ["12 feb", "3 ensayos sin fallos; código v1.0"], ["19 feb", "Memoria al tutor"], ["1 mar", "Entrega"],
  ];
  const x0 = 0.75, x1 = 9.25, yl = 2.55;
  s.addShape(pres.shapes.LINE, { x: x0, y: yl, w: x1 - x0, h: 0, line: { color: HEX.accent2, width: 2 } });
  hitos.forEach(([f, t], i) => {
    const x = x0 + i * (x1 - x0) / (hitos.length - 1);
    const ult = i === hitos.length - 1;
    s.addShape(pres.shapes.OVAL, { x: x - 0.13, y: yl - 0.13, w: 0.26, h: 0.26, fill: { color: ult ? C.accent4 : C.accent2 }, line: { color: "FFFFFF", width: 2 } });
    s.addText(f, { x: x - 0.6, y: yl - 0.72, w: 1.2, h: 0.4, fontSize: 14, bold: true, fontFace: "Cambria", align: "center", color: C.text1, isTextBox: true, margin: 0 });
    s.addText(t, { x: x - 0.62, y: yl + 0.28, w: 1.24, h: 1.2, fontSize: 11.5, align: "center", valign: "top", color: C.text2, isTextBox: true, margin: 0 });
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.5, y: 4.05, w: 9, h: 0.85, fill: { color: C.background2 }, rectRadius: 0.1, objectName: "Regla de corte" });
  s.addText([{ text: "Regla: ", options: { bold: true } }, { text: "lo que el 29 de enero no funcione se quita, no se arregla a última hora. Lunes 3 h y viernes 2 h de clase: 48 h por persona, más el trabajo de casa." }],
    { x: 0.75, y: 4.1, w: 8.5, h: 0.75, fontSize: 13, color: C.text1, valign: "middle", isTextBox: true, margin: 0 });
  s.addNotes("DANI: Este es el plan hasta la entrega del 1 de marzo, con un hito de sí o no cada semana o dos. " +
    "El 29 de enero hacemos el corte de alcance: lo que no funcione se quita. Desde ahí, dos semanas solo para ensayar la demo y documentar, y el 19 de febrero la memoria va al tutor. " +
    "El detalle semana a semana está en el capítulo 3 que entregamos el lunes.");

  // ---------- 11 riesgos ----------
  s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Estado y plan" });
  s.addText("Riesgos principales", { placeholder: "title" });
  quien(s, "Lorena");
  const riesgos = [
    ["Retraso acumulado", "Alta × Alto", "Hitos semanales y corte de alcance el 29 de enero"],
    ["Wazuh o los agentes no conectan", "Media × Alto", "OVA oficial preinstalada; probar puertos 1514/1515 primero"],
    ["Falla el cable entre los dos PCs", "Media × Alto", "Es lo primero que probamos el 8 de enero; cable de repuesto"],
    ["Caduca la evaluación de Windows", "Media × Alto", "Anotar la fecha de instalación e instantánea antes"],
    ["Falla la demo en vivo", "Media × Alto", "Tres ensayos sin fallos, vídeo de 3 min y capturas"],
  ];
  const filas = [[
    { text: "Riesgo", options: { bold: true, color: "FFFFFF", fill: { color: HEX.accent2 } } },
    { text: "Probabilidad × impacto", options: { bold: true, color: "FFFFFF", fill: { color: HEX.accent2 } } },
    { text: "Qué hacemos", options: { bold: true, color: "FFFFFF", fill: { color: HEX.accent2 } } },
  ]];
  riesgos.forEach((r, i) => filas.push([
    { text: r[0], options: { bold: true, fill: { color: i % 2 ? HEX.lt2 : "FFFFFF" } } },
    { text: r[1], options: { color: HEX.accent4, bold: true, fill: { color: i % 2 ? HEX.lt2 : "FFFFFF" } } },
    { text: r[2], options: { fill: { color: i % 2 ? HEX.lt2 : "FFFFFF" } } },
  ]));
  s.addTable(filas, { x: 0.5, y: 1.25, w: 9, colW: [2.9, 2.0, 4.1], fontSize: 13, color: HEX.dk1, border: { type: "solid", pt: 0.5, color: "D9CBB4" }, valign: "middle", rowH: 0.55, margin: 0.08 });
  s.addText("16 riesgos evaluados en el capítulo 3; la matriz se revisa cada lunes.", { x: 0.5, y: 4.65, w: 9, h: 0.35, fontSize: 12, italic: true, color: C.text2, isTextBox: true, margin: 0 });
  s.addNotes("LORENA: Hemos identificado 16 riesgos y estos son los cinco de prioridad alta. El mayor no es técnico, es el tiempo. " +
    "Los técnicos los atacamos primero: el cable entre los PCs y Wazuh son lo primero que probamos en enero, porque si fallan, antes lo sabemos. " +
    "Y para la demo final, tres ensayos seguidos sin fallos y un vídeo de respaldo. La matriz la revisamos cada lunes al empezar la clase.");

  // ---------- 12 próximos pasos ----------
  s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Estado y plan" });
  s.addText("Próximos pasos", { placeholder: "title" });
  quien(s, "Dani y Lorena");
  const prox = [
    ["Lunes 21 dic", "pfSense con sus 4 redes y DHCP", "Módulo de procesos de la herramienta"],
    ["Viernes 8 ene", "Wazuh en el PC-A y el cable entre los dos PCs", "Módulo de conexiones de red"],
    ["Semana del 11 ene", "Agentes en Ubuntu y Windows, y Sysmon", "Módulo de usuarios e informe en JSON"],
  ];
  s.addText("Lorena · laboratorio", { x: 3.0, y: 1.2, w: 3.1, h: 0.35, fontSize: 13, bold: true, color: C.accent2, isTextBox: true, margin: 0 });
  s.addText("Dani · herramienta", { x: 6.35, y: 1.2, w: 3.1, h: 0.35, fontSize: 13, bold: true, color: C.accent2, isTextBox: true, margin: 0 });
  prox.forEach(([f, l, d], i) => {
    const y = 1.65 + i * 1.05;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.5, y, w: 9, h: 0.9, fill: { color: i % 2 ? "FFFFFF" : C.background2 }, line: { color: "E6DCCB", width: 0.75 }, rectRadius: 0.08, objectName: "Paso " + f });
    s.addText(f, { x: 0.7, y, w: 2.2, h: 0.9, fontFace: "Cambria", bold: true, fontSize: 16, color: C.text1, valign: "middle", isTextBox: true, margin: 0 });
    s.addText(l, { x: 3.0, y, w: 3.1, h: 0.9, fontSize: 13.5, color: C.text1, valign: "middle", isTextBox: true, margin: 0 });
    s.addText(d, { x: 6.35, y, w: 3.0, h: 0.9, fontSize: 13.5, color: C.text1, valign: "middle", isTextBox: true, margin: 0 });
  });
  s.addNotes("LORENA: Lo siguiente: el lunes 21 dejo pfSense con sus redes. DANI: y yo empiezo el primer módulo de la herramienta, el de procesos. " +
    "LORENA: Al volver de vacaciones, el 8 de enero, Wazuh y el cable entre los dos PCs, y la semana del 11 los agentes. DANI: En paralelo, los módulos de red y de usuarios.");

  // ---------- 13 preguntas ----------
  s = pres.addSlide({ masterName: "PORTADA", sectionTitle: "Estado y plan" });
  s.addImage({ path: REPO + "/img/kairon-emblema-dorado.png", x: 0.6, y: 0.55, w: 1.35, h: 1.26, objectName: "Emblema" });
  s.addText("¿Preguntas?", { placeholder: "title" });
  s.addText([{ text: "Detectar a tiempo y actuar en el momento justo.", options: { italic: true, breakLine: true } },
    { text: "Antonia Lorena Cracana · João Daniel de Paiva Oliveira", options: { color: C.background1, fontSize: 12 } }], { placeholder: "body" });
  s.addNotes("AMBOS: Gracias. Abrimos la ronda de preguntas.");

  // ---------- 14-17 respaldo (ocultas) ----------
  pres.addSection({ title: "Respaldo de la demo" });
  const respaldo = [
    ["Respaldo 1 · Portada de la web", "web-portada.png", 1440 / 810, "Lo que ofrece KAIRON: vigilancia continua, bloqueo rápido y pruebas.",
      "RESPALDO 1. Portada de la web: el mensaje principal y el botón para pedir una auditoría. Desde aquí se llega a los planes y al SOC en vivo."],
    ["Respaldo 2 · Simulador de ataque", "web-ataque-c.png", 1360 / 535, "Tras pulsar «Simular un ataque»: alerta, bloqueo de la IP, aislamiento del equipo y pruebas con SHA-256.",
      "RESPALDO 2. Esto es lo que se ve al pulsar «Simular un ataque»: la consola recibe la alerta de persistencia, bloquea la IP atacante en el cortafuegos, aísla el equipo y registra las pruebas con su SHA-256. Datos simulados."],
    ["Respaldo 3 · Anatomía de un incidente", "web-incidente.png", 1440 / 810, "El mismo caso contado minuto a minuto: un correo falso, un clic y cuarenta minutos.",
      "RESPALDO 3. Anatomía de un incidente: el caso KAIRON-0428 contado minuto a minuto, desde la entrada por phishing hasta el informe, también desde lo que ve el cliente."],
    ["Respaldo 4 · Pruebas con su huella", "web-evidencias.png", 1440 / 810, "Informe del caso KAIRON-0428: cada prueba con hora UTC y hash SHA-256. Es lo que generará nuestra herramienta.",
      "RESPALDO 4. Tabla de evidencias del informe: cada prueba con su hora UTC y su SHA-256. Es justo lo que tiene que generar nuestra herramienta forense en Python: procesos, conexiones, usuarios y persistencia. Para volver, escribir 9 e Intro."],
  ];
  respaldo.forEach(([t, img, ratio, pie, nota]) => {
    const sl = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: "Respaldo de la demo" });
    sl.hidden = true;
    sl.addText(t, { placeholder: "title" });
    quien(sl, "Dani");
    const maxW = 9, maxH = 3.55;
    let w = maxW, h = w / ratio;
    if (h > maxH) { h = maxH; w = h * ratio; }
    sl.addImage({ path: IMG + "/" + img, x: 0.5 + (maxW - w) / 2, y: 1.15, w, h, altText: t });
    sl.addText(pie, { x: 0.5, y: 4.78, w: 9, h: 0.35, fontSize: 12, italic: true, color: C.text2, align: "center", isTextBox: true, margin: 0 });
    sl.addNotes(nota);
  });

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log(OUT);
})();
