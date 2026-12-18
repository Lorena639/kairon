/* KAIRON · el menú del logo
   Al pulsar el logo de arriba a la izquierda se abre una lista con los apartados que no caben en el menú
   principal (la idea, el método, el incidente, el informe, el laboratorio, el plan…) y el modo presentación.
   Sin JavaScript el logo sigue siendo un enlace a la portada, como siempre.
   Accesible: el logo anuncia si la lista está abierta (aria-expanded); Escape la cierra y devuelve el foco;
   salir con el tabulador o pulsar fuera también la cierra. */
(function () {
  "use strict";
  const logo = document.querySelector(".cabecera__logo");
  if (!logo) return;

  const ca = (document.documentElement.lang || "").toLowerCase().startsWith("ca");
  const enCa = /\/ca\//.test(window.location.pathname);
  const raiz = enCa ? "../" : "";

  const T = ca
    ? {
        titulo: "Més apartats", abrir: "KAIRON: obre més apartats", cerrar: "KAIRON: tanca els apartats",
        presentar: "Mode presentació", presentarNota: "La presentació del projecte, a pantalla completa",
        items: [
          ["index.html", "Inici", "La portada: una nit de guàrdia"],
          ["kairos.html", "La idea", "Per què ens diem KAIRON i què vol dir l'emblema"],
          ["metodo.html", "El mètode", "Els quatre passos, un per un"],
          ["incidente.html", "Un incident, minut a minut", "L'anatomia del cas KAIRON-0428"],
          ["informe.html", "L'informe d'un cas", "Proves amb hora UTC i empremta SHA-256"],
          ["preguntas.html", "Preguntes i preus", "Glossari sense argot i els quatre plans"],
          ["laboratorio.html", "El laboratori", "Xarxes, màquines i mesures del projecte"],
          ["plan.html", "Pla d'empresa", "Números, calendari i riscos"],
          ["data-chip.html", "KAIRON Data Chip", "La idea de futur, amb una demo"],
          ["contacto.html", "Contacte", "Demana una auditoria"],
          ["legal.html", "Legalitat i privadesa", "Què fem amb les dades"],
        ],
      }
    : {
        titulo: "Más apartados", abrir: "KAIRON: abrir más apartados", cerrar: "KAIRON: cerrar los apartados",
        presentar: "Modo presentación", presentarNota: "La presentación del proyecto, a pantalla completa",
        items: [
          ["index.html", "Inicio", "La portada: una noche de guardia"],
          ["kairos.html", "La idea", "Por qué nos llamamos KAIRON y qué significa el emblema"],
          ["metodo.html", "El método", "Los cuatro pasos, uno a uno"],
          ["incidente.html", "Un incidente, minuto a minuto", "La anatomía del caso KAIRON-0428"],
          ["informe.html", "El informe de un caso", "Pruebas con hora UTC y huella SHA-256"],
          ["preguntas.html", "Preguntas y precios", "Glosario sin jerga y los cuatro planes"],
          ["laboratorio.html", "El laboratorio", "Redes, máquinas y medidas del proyecto"],
          ["plan.html", "Plan de empresa", "Números, calendario y riesgos"],
          ["data-chip.html", "KAIRON Data Chip", "La idea de futuro, con una demo"],
          ["contacto.html", "Contacto", "Pide una auditoría"],
          ["legal.html", "Legalidad y privacidad", "Qué hacemos con tus datos"],
        ],
      };

  // La página en la que estamos (para marcarla en la lista)
  const actual = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();

  const panel = document.createElement("div");
  panel.className = "marca-menu";
  panel.id = "marca-menu";
  panel.hidden = true;

  const titulo = document.createElement("p");
  titulo.className = "marca-menu__titulo";
  titulo.id = "marca-menu-titulo";
  titulo.textContent = T.titulo;

  const lista = document.createElement("ul");
  lista.className = "marca-menu__lista";
  lista.setAttribute("aria-labelledby", "marca-menu-titulo");
  T.items.forEach(([href, nombre, nota]) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = href;
    if (href === actual) a.setAttribute("aria-current", "page");
    const b = document.createElement("b");
    b.textContent = nombre;
    const s = document.createElement("span");
    s.textContent = nota;
    a.append(b, s);
    li.appendChild(a);
    lista.appendChild(li);
  });

  const presentar = document.createElement("a");
  presentar.className = "marca-menu__presentar";
  presentar.href = raiz + "presentacion.html";
  const pb = document.createElement("b");
  pb.textContent = T.presentar;
  const ps = document.createElement("span");
  ps.textContent = T.presentarNota;
  presentar.append(pb, ps);
  // El modo presentación va primero: es lo que se busca el día de la exposición
  panel.append(titulo, presentar, lista);

  logo.insertAdjacentElement("afterend", panel);
  logo.setAttribute("aria-controls", "marca-menu");
  logo.setAttribute("aria-expanded", "false");
  logo.setAttribute("aria-label", T.abrir);

  const html = document.documentElement;
  let abierto = false;

  function abrir(conFoco) {
    if (abierto) return;
    abierto = true;
    panel.hidden = false;
    // un cuadro después, para que la transición de entrada arranque desde el estado cerrado
    requestAnimationFrame(() => panel.classList.add("marca-menu--abierto"));
    html.classList.add("marca-abierta");
    logo.setAttribute("aria-expanded", "true");
    logo.setAttribute("aria-label", T.cerrar);
    if (conFoco) {
      const primero = panel.querySelector("a");
      if (primero) primero.focus();
    }
  }

  function cerrar(devolverFoco) {
    if (!abierto) return;
    abierto = false;
    panel.classList.remove("marca-menu--abierto");
    html.classList.remove("marca-abierta");
    logo.setAttribute("aria-expanded", "false");
    logo.setAttribute("aria-label", T.abrir);
    const fin = () => { if (!abierto) panel.hidden = true; };
    const rapido = html.classList.contains("menos-movimiento") || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (rapido) fin(); else setTimeout(fin, 260);
    if (devolverFoco) logo.focus();
  }

  logo.addEventListener("click", (ev) => {
    // Con Ctrl, Cmd, Mayús o el botón central, el enlace hace lo de siempre (abrir la portada en otra pestaña)
    if (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.button === 1) return;
    ev.preventDefault();
    // Con teclado (detail 0) el foco entra en la lista; con ratón o dedo se queda en el logo
    if (abierto) cerrar(false); else abrir(ev.detail === 0);
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && abierto) { ev.stopPropagation(); cerrar(true); }
  }, true);

  document.addEventListener("pointerdown", (ev) => {
    if (abierto && !panel.contains(ev.target) && !logo.contains(ev.target)) cerrar(false);
  });

  panel.addEventListener("focusout", (ev) => {
    const destino = ev.relatedTarget;
    if (abierto && destino && !panel.contains(destino) && !logo.contains(destino)) cerrar(false);
  });

  // Si la cabecera se esconde al bajar, la lista se cierra con ella
  const cabecera = logo.closest(".cabecera");
  if (cabecera && "MutationObserver" in window) {
    new MutationObserver(() => { if (cabecera.classList.contains("cabecera--oculta")) cerrar(false); })
      .observe(cabecera, { attributes: true, attributeFilter: ["class"] });
  }
})();
