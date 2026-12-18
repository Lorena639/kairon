# Guion de la presentación · KAIRON

**Dónde se presenta:** desde la propia web, en el **modo presentación** (`presentacion.html`). Se llega pulsando el logo KAIRON de arriba a la izquierda → «Modo presentación». Son las mismas 12 diapositivas de este guion, más 4 de respaldo, sobre el paisaje animado de la portada.
**Plan B:** la presentación de Canva «KAIRON · El momento justo» (PPTX y PDF exportados), con el mismo orden.
**Duración:** 17 minutos, más las preguntas. La profe pide **entre 15 y 20 minutos exactos**: apuntamos a 17 para tener margen por los dos lados. Nunca por debajo de 15.

**Lo que evalúa la profe (lista de cotejo) y dónde está:**

| Punto obligatorio | Diapositivas (la etiqueta de arriba lleva el número) |
|---|---|
| 1 · Necesidad identificada | 3 |
| 2 · Cómo lo soluciona el proyecto | 4, 5 y 6 |
| 3 · Mockups o funcionamiento del servicio | 6, 7 (demo en directo de la web), 8 y 9 |
| 4 · Estado actual del avance | 10 y 11 |

Después hay preguntas de los compañeros con una guía que reparte la profe al empezar: leedla antes de vuestro turno y mirad la tabla de preguntas de abajo. La asistencia a las dos horas es obligatoria; también hay que preguntar a los demás.
**Quién habla:** Lorena (L) y Dani (D). El reparto es una propuesta y se puede cambiar.

> Regla de oro: si vamos tarde, se recorta en las diapositivas 5 (precios) y 11 (riesgos), nunca en la demo, el estado ni el cierre. Si vamos rápidos, nos alargamos en la demo (enseñar también el SOC simulado). Las notas (`N`) avisan en los dos casos.

---

## Antes de empezar (10 minutos antes)

- [ ] Abrir la web en local (`python -m http.server` en la carpeta del proyecto) y dejarla en la portada, ya cargada.
- [ ] Pulsar `?` y comprobar que los atajos de una tecla **no** están apagados.
- [ ] Probar una vez `A` (simular ataque) y recargar la página para que la demo empiece limpia.
- [ ] Abrir en otra pestaña `informe.html` por si hay que saltar directamente al informe.
- [ ] Abrir `presentacion.html` (logo → «Modo presentación»), pulsar `F` para pantalla completa y dejarla en la diapositiva 1. Las 4 de respaldo (13–16) van al final, con `Fin`.
- [ ] **Notas sin que se vean en el proyector:** `Win+P` → «Extender». En la presentación pulsar `V` («Notas aparte»): se abre otra ventana solo con las notas y el cronómetro. Arrastrarla a la pantalla del portátil y dejar la presentación en el proyector con `F`. Las dos ventanas pasan juntas, se pase desde la que se pase. **No pulsar `N` en la del proyector.**
- [ ] Probar el mando: `Av Pág`/`Re Pág` pasan las diapositivas. `N` abre las notas con este guion y el cronómetro (arranca solo al pasar de la portada).
- [ ] Tener abierto el PDF de Canva por si el ordenador no puede con la animación.
- [ ] Tener a mano el plan B: el vídeo de 3 minutos (cuando exista) y las diapositivas de respaldo.
- [ ] Decidir quién pasa las diapositivas: propuesta, **quien no habla**.

**Teclas del modo presentación:** `→`/espacio/`Av Pág` siguiente · `←`/`Re Pág` anterior · `Inicio` primera · `Fin` respaldo · número + `Intro` (por ejemplo `8` `Intro`) · `N` notas y cronómetro (se ven en el proyector) · `V` notas en otra ventana · `T` cronómetro a cero · `F` pantalla completa · `B` pantalla en negro · `?` ayuda · `Esc` cierra.

**Reloj:** cada bloque lleva la hora a la que debería acabar. Las notas (`N`) dicen si vais tarde. Si al terminar la diapositiva 7 (demo) pasamos de 11:30, recortamos la 11. Si vamos por debajo de 10:00, alargamos el laboratorio y el estado.

---

## 1 · Portada — «La seguridad no espera» · D · 0:30 (acaba en 0:30)

**D:** Buenos días. Somos Lorena y Dani, y os presentamos KAIRON, nuestro proyecto intermodular. KAIRON es una empresa ficticia de ciberseguridad: un SOC gestionado que vigila los equipos de sus clientes, detecta los ataques a tiempo y responde en el momento justo. Lorena os cuenta de dónde viene el nombre.

## 2 · Kairos — «Dos palabras para el tiempo» · L · 1:00 (acaba en 1:30)

**L:** Los griegos tenían dos palabras para el tiempo. *Chronos* es el tiempo que pasa, el del reloj. *Kairos* es el instante oportuno, el momento en que un gesto pequeño lo cambia todo. A Kairos lo pintaban como un joven con alas y un mechón en la frente: solo se le puede agarrar cuando pasa.

En seguridad pasa lo mismo. Entre que alguien entra y hace daño hay un margen de minutos. Dentro de ese margen se le para; fuera, solo queda reparar. Por eso nos llamamos KAIRON.

*(Señalar la regla: sesenta marcas iguales y una distinta.)*

## 3 · La necesidad — «Los mismos ataques. Nadie vigilando» · L · 1:30 (acaba en 3:00)

**L:** Las pymes sufren los mismos ataques que las grandes empresas: ransomware, phishing y fuerza bruta. La diferencia es que no pueden pagar un equipo de seguridad propio, así que nadie vigila y el ataque se descubre cuando ya ha hecho daño.

Para no hablar en abstracto, nos inventamos una clienta: Marta, directora administrativa de una empresa de logística de 60 empleados en Barcelona. Le da miedo que un ransomware pare la empresa y no cumplir el RGPD. Quiere claridad, precios previsibles y que alguien responda rápido.

Y el RGPD aprieta: si hay una brecha con datos personales, la empresa tiene 72 horas para notificarla a la autoridad de protección de datos. Sin nadie vigilando, ni siquiera sabe que la ha tenido. Esa es la necesidad. Dani os cuenta cómo la solucionamos.

## 4 · Tres oficios — Detectar · Responder · Demostrar · D · 1:30 (acaba en 4:30)

**D:** Nuestra respuesta es un SOC gestionado: el cliente paga una cuota y nosotros vigilamos. Hacemos tres cosas, siempre en este orden.

- **Detectar:** un agente de Wazuh en cada equipo, con reglas propias.
- **Responder:** la respuesta activa bloquea la IP atacante en segundos. Después recogemos las pruebas con cadena de custodia: hora UTC, número de caso y huella SHA-256.
- **Demostrar:** un informe claro que le sirve a la dirección y en una auditoría.

Todo es software libre, así que no pagamos licencias.

## 5 · Precios · D · 1:30 (acaba en 6:00)

**D:** Cuatro planes y una regla: se paga por equipo y al mes, sin permanencia.

- **Vigía**, 9,90 €: vigilancia y alertas.
- **Centinela**, 24,90 €: añade la respuesta automática. Es el que le recomendaríamos a Marta.
- **Guardián**, 64,90 €: incluye el análisis forense.
- **Égida**, desde 590 € más IVA: un equipo dedicado para empresas de 10 a 100 equipos.

Para la empresa de Marta, con 60 equipos en Égida, salen 1.010 € al mes. Y con 19 clientes Vigía ya cubrimos los costes fijos. Son precios de una empresa ficticia, pero las cuentas cuadran.

*(Si vamos tarde: decir solo la regla, Centinela y la cifra de Marta.)*

## 6 · El instante — 03:07 · L · 1:00 (acaba en 7:00)

**L:** Este es el momento que da nombre a KAIRON. A las 03:07 alguien prueba contraseñas contra un servidor de Marta. Al quinto intento fallido desde la misma IP, Wazuh lo detecta.

Nuestro objetivo es que la alerta salte en menos de un minuto y que el bloqueo llegue en 30 segundos o menos. A los 10 minutos el bloqueo caduca solo, pero las pruebas ya están guardadas. Son tiempos objetivo del laboratorio; los que midamos de verdad irán en la memoria. Dani os lo enseña en directo.

## 7 · Demo en directo · D maneja la web, L narra · 4:00 (acaba en 11:00)

*(Las cuatro tarjetas de la diapositiva abren la web en otra pestaña. Al acabar, volver a la pestaña de la presentación.)*

| Paso | Qué hace Dani | Qué dice |
|---|---|---|
| 1 | Portada de la web, ya cargada. Mover el ratón un momento. | **D:** Esta es la web de KAIRON, la cara pública de la empresa. |
| 2 | Pulsar `A` o el botón «Simular un ataque». | **L:** Esto es lo que vería nuestro SOC: los intentos fallidos, la alerta, el bloqueo de la IP y las pruebas que se van guardando con su huella. |
| 3 | Abrir la anatomía del ataque. | **L:** Aquí está el mismo caso contado minuto a minuto, también desde lo que ve el cliente. |
| 4 | Abrir el informe KAIRON-0428 y bajar a la tabla de pruebas. | **D:** Y esto es lo que recibe Marta: cada prueba con su hora UTC y su SHA-256. Es justo lo que generará nuestra herramienta forense. |
| 4b | Si vamos bien de tiempo: abrir el SOC simulado (enlace `soc.html` del pie de la diapositiva). | **L:** Y este es el panel del SOC simulado: lo que miraría un analista de KAIRON durante la guardia. |
| 5 | Volver a la pestaña de la presentación y, si ha salido de pantalla completa, pulsar `F`. | **D:** Todo lo que habéis visto son datos simulados. Ahora, cómo lo vamos a hacer de verdad. |

**Atajos de la web:** `A` simula el ataque · `P` portada para proyector, con líneas más gruesas (no es el modo presentación) · `E` página del equipo · `↓`/`↑` cambian de sección · `Inicio`/`Fin` · `?` ayuda.

**Si algo falla** (no carga, va lento o se cuelga): no se arregla en directo. **D:** «Os lo enseño con capturas». Ir a las diapositivas de respaldo 13–16 (`Fin`) y contar lo mismo con ellas; tienen sus notas. Después, volver a la 8 (`8` `Intro`).

## 8 · El laboratorio · L · 1:30 (acaba en 12:30)

**L:** Para demostrarlo de verdad estamos montando un laboratorio. Cero euros en licencias: todo es software libre. Dos PC de 16 GB, cinco máquinas virtuales y cuatro redes separadas.

En mi PC va Wazuh, que es el SOC que vigila. En el de Dani van el firewall pfSense, un servidor Ubuntu, un Windows y la máquina atacante, Kali. Los unimos con un cable directo, así la red está aislada y nada sale a internet. Los ataques solo se lanzan ahí dentro.

## 9 · La herramienta forense · L y D · 1:30 (acaba en 14:00)

**L:** En forense hay una regla: lo que no se puede demostrar, no ha pasado. Por eso hacemos una herramienta en Python, yo en la parte forense y Dani en el código.

**D:** Tiene cuatro módulos: procesos, conexiones de red, usuarios e inicios de sesión, y persistencia. Cada prueba lleva la hora UTC, el número de caso y su SHA-256, y el resultado sale en JSON y en Markdown.

**L:** A la derecha tenéis el parte de una noche de ejemplo: alerta, bloqueo, desbloqueo y registros, cada uno con su huella. Revisado a las 09:14: no hubo acceso.

## 10 · Estado actual del avance · D · 2:00 (acaba en 16:00)

**D:** Y ahora, el estado actual del avance. Os lo contamos con sinceridad.

- **Hecho:** la planificación (capítulos 1 a 3 de la memoria), la web de KAIRON y la máquina virtual del servidor Linux.
- **Empezado:** el laboratorio, con una de las cinco máquinas.
- **Por hacer:** pfSense y las cuatro redes, Windows y Kali, Wazuh con sus agentes, los ataques con respuesta activa y la herramienta forense.

Tenemos hitos semanales. El más importante es el 29 de enero: ese día hacemos el corte de alcance y lo que no funcione se quita. Preferimos un proyecto pequeño y terminado a uno grande a medias.

Lo próximo es el 21 de diciembre: pfSense y las cuatro redes. En la siguiente sesión esperamos enseñaros Wazuh detectando la primera fuerza bruta de verdad.

> ⚠️ Estado a 18-12-2026. Si avanzáis antes de presentar, actualizad esta diapositiva (en `presentacion.html` y en Canva) y este párrafo con lo que esté hecho ese día.

## 11 · Riesgos · L · 0:45 (acaba en 16:45)

**L:** Evaluamos 16 riesgos y aquí están los cinco más altos. El mayor es el retraso, y para eso están los hitos semanales y el corte del 29 de enero. Si Wazuh o sus agentes no conectan, usamos la máquina virtual oficial y abrimos los puertos 1514 y 1515. Windows lo instalamos tarde para que no caduque la evaluación. Y si la demo falla, tenemos ensayos, un vídeo y capturas.

*(Si vamos tarde: solo la primera y la última frase.)*

## 12 · Cierre — «¿Preguntas?» · L y D · 0:15 + preguntas (acaba en 17:00)

**L:** Kairos era el dios del momento justo: solo se le puede agarrar cuando pasa. Eso es KAIRON: detectar a tiempo y actuar en el momento justo.

**D:** Muchas gracias. ¿Tenéis alguna pregunta?

---

## Preguntas que nos pueden hacer

Propuesta de quién contesta: lo de sistemas y forense, Lorena; lo de código y web, Dani.

| Pregunta | Respuesta corta | Quién |
|---|---|---|
| ¿KAIRON existe? | No, es una empresa ficticia para el proyecto. Precios, clientes y casos son inventados, pero las herramientas (Wazuh, pfSense, Kali) son reales. | D |
| ¿Por qué Wazuh? | Es libre, gratis, tiene agentes para Linux y Windows y trae respuesta activa. Es lo que usan muchos SOC pequeños. | L |
| ¿Qué es un SHA-256? | Una huella del archivo: si cambia un solo bit, la huella cambia entera. Sirve para demostrar que nadie ha tocado la prueba. | L |
| ¿Qué es la cadena de custodia? | El registro de quién recogió cada prueba, cuándo (hora UTC) y en qué caso, para que valga en un informe o una auditoría. | L |
| ¿Es legal lanzar ataques? | Solo contra nuestras propias máquinas, en una red aislada con cable directo y sin salida a internet. | L |
| ¿El ataque de la web es real? | No, es una simulación en JavaScript con datos inventados. El ataque real lo haremos en el laboratorio. | D |
| ¿Con qué está hecha la web? | HTML, CSS y JavaScript, con Three.js y GSAP para la escena 3D y las animaciones. Funciona sin conexión (PWA) y tiene cabeceras de seguridad (CSP). | D |
| ¿Y si no os da tiempo? | El 29 de enero quitamos lo que no funcione. La herramienta forense se queda en cuatro módulos como máximo. | D |
| ¿Cómo os habéis repartido el trabajo? | Lorena: laboratorio, ataques, cadena de custodia y capítulos de detección. Dani: código de la herramienta y de la web. | L y D |

---

## Ensayo

- Cronometrad al menos dos ensayos completos, con la demo incluida.
- Ensayad también el plan B: hacer la demo con las diapositivas de respaldo.
- En la diapositiva 10 se dice lo que es verdad ese día, aunque sea menos de lo que pone.
