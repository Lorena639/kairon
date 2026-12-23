# KAIRON · Documento de traspaso (todo el proyecto en un solo archivo)

**Para qué sirve:** pegarlo entero en otro chat y que quien lo lea tenga todo el contexto de KAIRON sin tener que abrir el repositorio.
**Generado el:** 23-12-2026, leyendo `CLAUDE.md`, `PLAN-TFG.md`, `PLANIFICACION.md`, `PLANES-FUTUROS.md`, `PRESENTACION.md`, `PRODUCT.md`, `README.md`, `docs/*.md`, `.claude/LEEME-AGENTES.md` y el texto de las páginas `plan`, `proyectos`, `futuro`, `productos`, `laboratorio`, `legal`, `data-chip`, `metodo`, `incidente` y `preguntas`.
**Cómo leerlo:** cada dato viene del repositorio. Lo que no he podido comprobar va marcado con **[sin verificar]**. Las contradicciones entre documentos están en la sección 14: léela antes de fiarte de una fecha.

---

## 1. Qué es esto y quién lo hace

- **Repositorio:** `lorena639/kairon` (GitHub). Web estática publicada en GitHub Pages (`lorena639.github.io`). Rama de trabajo de esta sesión: `claude/laughing-carson-ubf0fb`; `main` está en el commit `e88a80d`.
- **Tres cosas a la vez:**
  1. La práctica **A1-RA1** de «0228 Aplicaciones Web» (CFGM Sistemes Microinformàtics i Xarxes, 2.º curso, Digitech Barcelona).
  2. La parte web del **TFG** (trabajo de final de curso), que mezcla ciberseguridad y programación.
  3. Según el guion, también el **proyecto intermodular** que se presenta en clase (ver §9).
- **La empresa KAIRON es ficticia.** No tiene NIF, domicilio, clientes ni ingresos, y no se inventan. Se llamaba Argos y se renombró el 29-10-2026.
- **Personas:**
  - **Antonia Lorena Cracana (Lorena):** ciberseguridad, análisis forense, monitorización y respuesta a incidentes. Quiere especializarse en forense digital. Hizo sobre todo la web principal.
  - **João Daniel de Paiva Oliveira (Dani, «Maru» en internet, usuario `jdanioliv`):** programación. Escribe en español o inglés; hay que contestarle en el idioma que use.
- **Cuenta de Claude compartida:** es de Lorena pero la usan los dos. Si no está claro quién escribe, preguntar antes de atribuir ideas a uno u otro.
- **Reglas de trabajo:** no sobrescribir código del otro sin preguntar; ramas separadas por persona y fusión por fases; commits pequeños con mensaje en español; ninguna dependencia, clave ni dato sensible en el repo; si el enunciado es ambiguo, preguntar antes de suponer.

## 2. La empresa (pitch)

- **Qué es:** SOC (centro de operaciones de seguridad) gestionado para pymes, autónomos y particulares.
- **Frase de valor:** «Vigilancia de seguridad profesional para tu pyme, sin contratar un equipo interno.»
- **Nombre:** *kairos* = el instante oportuno (frente a *chronos*, el tiempo que pasa). Kairos se pintaba como un joven alado con un mechón en la frente: solo se le agarra cuando pasa. Idea central: **detectar a tiempo y actuar en el momento justo**.
- **Tres oficios, siempre en este orden:** Detectar → Responder → Demostrar.
- **Buyer persona:** Marta, 45 años, directora administrativa de una logística de 60 empleados en Barcelona. Teme el ransomware y el RGPD; quiere claridad, precios previsibles y nada de jerga. Llega por su gestoría o su informático.
- **Tono:** serio, elegante y de confianza, con trasfondo mitológico; técnico pero comprensible.
- **Historia de la empresa** (fundación, fundadores, fechas): **pendiente**, no está definida.

### Servicios (cinco)
1. **Vigilancia y detección:** agentes de Wazuh en Windows, macOS y Linux, con reglas propias (fuerza bruta, malware, persistencia).
2. **Respuesta a incidentes y análisis forense:** bloqueo automático y recogida de pruebas con la herramienta propia.
3. **Auditoría y hardening.**
4. **Concienciación y formación** (phishing, contraseñas).
5. **Informes y cumplimiento** (resumen para dirección, cronología, apoyo al RGPD).

### Qué NO promete (límites a la vista, a propósito)
- No hay vigilancia humana 24/7: alertas y bloqueo automático funcionan a cualquier hora; los analistas trabajan de lunes a viernes, de 9 a 19 h.
- No protege móviles (Wazuh no tiene agente).
- No recupera datos tras un ataque; las copias de seguridad son del cliente.
- No garantiza que no habrá ataques.

## 3. Planes y precios (todo ficticio, del «capítulo 2» de la actividad ACT1 RA2, entregada el 12-11-2026)

| | **Vigía** | **Centinela** | **Guardián** | **Égida** |
|---|---|---|---|---|
| Para | 1–2 equipos (particular, autónomo) | Familia o autónomo, hasta 5 | Teletrabajo o microempresa, hasta 10 | Pyme de 10 a 100 equipos |
| Precio/mes | 9,90 € IVA incl. | 24,90 € IVA incl. | 64,90 € IVA incl. | desde 590 € + IVA (25 equipos; 12 € por equipo extra; máx. 100) |
| Revisión humana | solo alertas críticas | analista en horario laboral | analista asignado | equipo dedicado |
| Respuesta de analista (L–V 9–19 h) | 2 días laborables | 24 h (críticas 8 h) | 4 h | 1 h |
| Respuesta a incidentes | guía paso a paso | guía + asistencia por chat | contención remota + 1 caso forense/año | contención + hasta 2 casos forenses/año |
| Informes | resumen mensual 1 pág. | informe mensual | mensual + informe de incidente con SHA-256 | mensual para dirección + trimestral de apoyo al RGPD |
| Formación | guía y minicurso antiphishing | + 1 sesión online/trimestre | + 1 simulacro de phishing/año | 2 sesiones/año para la plantilla |
| Auditoría | — | lista de autocomprobación | hardening anual | auditoría inicial gratuita + hardening anual |
| Retención de registros | 30 días | 90 | 90 | 180 |
| Analista al mes (supuesto) | 10 min | 30 min | 90 min | 8 h |
| Permanencia | ninguna | ninguna | ninguna | 12 meses |

- **Ejemplo Marta:** 60 equipos en Égida = 590 + 35 × 12 = **1.010 €/mes + IVA** (≈16,83 € por equipo).
- **Economía por cliente al mes** (ingreso neto sin IVA → margen): Vigía 8,18 € → 3,25 € (39,7 %); Centinela 20,58 € → 6,96 € (33,8 %); Guardián 53,64 € → 16,41 € (30,6 %); Égida 590 € → 414,65 € (70,3 %).
- **Supuestos de coste:** infraestructura 0,60 € por equipo y mes (servidor de 8 vCPU/16 GB atiende 100 agentes ≈ 50 €/mes); analista 20 €/h; cobro 0,25 € + 1,5 % con tarjeta (0,35 € SEPA en Égida).
- **Costes fijos de operación: 60 €/mes** (seguro de responsabilidad civil y ciberriesgo 40 €, dominio+web+correo 5 €, copia externa cifrada 10 €, gestor de contraseñas y VPN 5 €). Con gestoría y cuotas de autónomos el gasto fijo real del año 1 sería ≈300 €/mes.
- **Punto de equilibrio de los 60 €:** 19 clientes Vigía, o 9 Centinela, o 4 Guardián, o 1 Égida. Con la mezcla del mes 12 y 300 € de fijos: 17 clientes.
- **Riesgo clave:** si el analista tarda el doble, los planes para público general pierden dinero (Vigía −0,08 €, Centinela −3,04 €, Guardián −13,59 €). Por eso el tiempo real se mide en el laboratorio y con los 10 primeros clientes.

## 4. Plan de empresa (`plan.html`, versión 1.0 del 12-11-2026, 12 capítulos, horizonte 3 años)

**Capítulos:** 1 Resumen ejecutivo · 2 Problema y mercado · 3 Competencia y posición · 4 Servicios y planes · 5 Modelo de negocio · 6 Marketing y ventas · 7 Operaciones · 8 Equipo y contratación · 9 Proyecciones a 3 años · 10 Financiación · 11 Riesgos, indicadores e hitos · 12 Forma jurídica y avisos · Fuentes. Cada cifra lleva una de tres marcas: «Capítulo 2», «Fuente oficial» o «Estimación propia».

**Mercado:** INCIBE 2025: 122.223 incidentes (+26 %), 55.411 de malware (392 de ransomware), 45.445 de fraude (25.133 phishing). INE: 16,8 % de empresas con especialistas TIC propios. TAM 3.310.824 empresas (INE DIRCE, 1-1-2025); SAM 618.781 (Cataluña, Idescat); SOM 526 clientes al año 3 (0,09 %). Las cifras oficiales **están pendientes de cotejar una a una** con su enlace antes de entregar.

**Competencia (tipos, sin marcas):** gran proveedor gestionado, SOC de operadora, antivirus/EDR de autoservicio, informático de confianza, no hacer nada. DAFO completo en la página. Diferencias: precio publicado, lenguaje claro, pruebas verificables, horario honesto, sin licencias de pago.

**Captación (CAC, meses para recuperarlo):** Vigía 25 € (7,7); Centinela 45 € (6,5); Guardián 90 € (5,5); Égida 1.200 € (2,9). Canales: gestorías, informáticos locales, auditoría gratuita Égida, web y contenidos, charlas, recomendaciones, anuncios (solo si la web convierte). Embudo Égida año 1: 60 contactos → 20 reuniones → 9 auditorías → 3 contratos.

**Calendario comercial del año 1 (clientes acumulados):** T1 24 (constitución, seguro, 10 clientes de prueba) · T2 48 · T3 72 (primer Égida) · T4 96.

**Proyecciones (escenario base):**

| | Año 1 | Año 2 | Año 3 |
|---|---|---|---|
| Clientes al cierre | 96 | 253 | 526 |
| Ingresos netos | 19.227 € | 71.599 € | 161.570 € |
| EBITDA | −80 € | 5.182 € | 22.347 € |
| Caja al cierre (parte de 10.000 €) | 7.420 € | 11.102 € | 30.449 € |
| Horas de analista/mes | 58,5 | 161,5 | 343 |
| Analistas a jornada completa | 0,4 | 1,2 | 2,5 |

Escenarios al año 3: pesimista 218 clientes, EBITDA 8.728 €, caja mínima 1.320 €; base 526 / 22.347 € / 3.703 €; optimista 858 / 64.339 € / 5.200 €. Contratación: los dos socios hasta el año 2; primer analista júnior en el año 3.

**Financiación:** sin deuda. Fase TFG: desembolso real ≈100 € (disco externo, dominio, cable de red). Fase comercial: **10.000 € de fondos propios (5.000 € por socio)** = 2.500 € puesta en marcha (constitución, alta, primer servidor de producción, contratos revisados por abogado) + 3.500 € captación + 1.800 € estructura de 6 meses + 2.200 € reserva. Ayudas como acelerador, no como base: Kit Digital (convocatoria figuraba cerrada), Kit Consulting, «Pyme Cibersegura» de las cámaras, ENISA (condiciones sin comprobar, no se dan importes).

**Forma jurídica propuesta:** sociedad limitada de dos socios al 50 %, con pacto de socios; **a confirmar con una gestoría**. Obligaciones citadas: contrato de encargado del tratamiento (art. 28 RGPD), datos de identificación en la web (LSSI art. 10), revisar NIS2.

**Riesgos principales (16 evaluados en total; estos son los de `plan.html`):** analista tarda más de lo previsto (alta/alto); menos clientes (media/medio); ataque a cliente sin detectar (media/alto); incidente de noche o fin de semana (alta/medio); servidor o seguro cuestan más (media/medio); un socio no puede seguir (media/alto); Wazuh cambia de licencia (baja/alto); fuga de datos desde KAIRON (baja/alto); competidor baja precios (media/medio).

**Indicadores mensuales:** alerta <60 s; bloqueo ≤30 s; 100 % de pruebas con hora/caso/SHA-256; margen ≥30 % en público general; respuestas en plazo ≥95 %; bajas <30 % (Égida <10 %).

## 5. Identidad y marca

- **Logo:** K con un ala a la izquierda sobre una esfera de brújula; la O de KAIRON repite la esfera. Versiones en `img/` (completo, horizontal, wordmark, emblema, sello, iconos de app, `og-image.jpg`), en dorado, blanco, negro y oro oscuro. Set completo en `C:\Users\lorena\KAIRON\identidad\` (en el PC de Lorena).
- **Regla obligatoria:** el logo se usa **exactamente** como en el manual. Se puede animar, iluminar o dar profundidad; nunca redibujar, recolorear ni deformar. Solo los PNG originales.
- **Paleta vigente (hoja de marca):** dorado `#D4AF7A`, dorado oscuro `#8C6B3F`, azul noche `#0B0F14`, marfil `#F8F5EE`, cian `#35C6D6` (datos/acento), lavanda para capa digital, **rojo solo para amenazas**. Los valores `#C4974B`, `#8A6A2E`, `#0E0B16` de `PLANIFICACION.md` y `PRESENTACION.md` son **antiguos**.
- **Tipografía:** Cinzel (títulos, la del logo), Space Grotesk (texto), JetBrains Mono (telemetría), alojadas en `fonts/` con licencia OFL. El CLAUDE.md original habla de Georgia para el texto; la web usa Space Grotesk.
- **Dirección creativa:** entrar en un centro de operaciones a oscuras donde el oro marca *el instante*. Un acento dorado por pantalla. Movimiento: entra, se asienta y para; solo se mueve en bucle lo que significa «vigilancia activa».
- **Compromisos de honestidad:** todo dato simulado, testimonio ficticio o precio del proyecto lleva su etiqueta visible. No se inventan clientes, casos ni cifras.
- **Públicos de la web (confirmado por Lorena el 25-11-2026):** tribunal y clase (proyector, a varios metros); gente del sector que abre el portfolio (1–2 min); y el cliente ficticio. Tiene que impresionar por igual a los dos primeros. No puede parecer plantilla ni poco seria; quiere historia, que todo reaccione al tocarlo y sorpresas.
- **Principios de producto:** contar lo que hace de verdad con sus límites; una idea por pantalla en lenguaje de persona; la demostración vale más que la afirmación; lo que no funcione en un proyector de clase o portátil modesto, no entra.

## 6. La web (estado)

**Páginas (todas con versión catalana en `ca/` donde se indica):** `index` (landing), `sobre-mi` (equipo), `servicios`, `soc` (SOC en vivo simulado), `productos`, `proyectos`, `futuro`, `contacto`, `informe` (informe de ejemplo KAIRON-0428), `incidente` (anatomía de un incidente), `metodo`, `preguntas`, `laboratorio`, `plan`, `legal`, `data-chip`, `kairos`, `presentacion` (modo presentación), `portada-v6`, `404`. La carpeta `ca/` tiene la versión catalana de 18 páginas (todas menos `404` y `presentacion`); el `sitemap.xml` solo lista dos de ellas.

**Técnica:** HTML5 semántico, CSS3 (variables, Grid, Flexbox, `@property`), JS propio. Librerías copiadas en `js/vendor/`: Three.js r160, GSAP 3.12 con ScrollTrigger/SplitText/ScrambleText, Lenis 1.1 y postprocessing. Sin frameworks ni librerías de CSS (la práctica lo prohíbe; las de JS se justifican por la experiencia 3D y el scroll). PWA (`manifest.webmanifest`, `sw.js`) que funciona sin conexión. **CSP estricta sin scripts en línea**, `Referrer-Policy` estricta, `rel="noopener"`, honeypot anti-spam, **sin cookies ni rastreadores**.

**Experiencia:** preloader con intro de partículas doradas que forman el logo; escena 3D de radar/globo de nodos con barrido, con radar 2D de reserva sin WebGL y modo ligero si baja de 30 fps; servicios con scroll horizontal fijado; panel SOC simulado; **simulador de ataque** de principio a fin; informe con SHA-256; secciones claras con relieve topográfico generado por código; cursor propio; polvo de oro; contadores tipo odómetro.

**Accesibilidad:** objetivo WCAG 2.1 AA; enlace «saltar al contenido», foco visible, `aria-label`/`aria-live`, `prefers-reduced-motion` respetado y botón propio «menos movimiento»; sonido apagado por defecto; castellano y catalán.

**Atajos de la web (para la demo):** `A` simula el ataque · `↓`/`↑` cambian de sección · `Inicio`/`Fin` · `E` página del equipo · `P` portada para proyector (líneas más gruesas) · `?` ayuda.

**Menú del logo:** al pulsar KAIRON arriba a la izquierda se abren los apartados difíciles de encontrar (entre ellos el modo presentación).

**Herramientas del repo (`tools/`):** `comprobar.py` (estructura HTML y errores de consola con Chromium), `capturas.py`, `interiores.py`, `k3d.py`, `legado.py`, `topografia.py`. `docs/capturas/` tiene 14 capturas numeradas más carpetas de rondas y prototipos.

**Agentes de Claude Code del repo (`.claude/agents/`, escritos de nuevo, sin copiar nada de terceros):** `kairon-director-arte` (juzga páginas, no edita), `kairon-motion`, `kairon-webgl`, `kairon-auditor` (no edita), `kairon-capricho`. Orden habitual: construir → auditor → director de arte → arreglos → segunda pasada → capricho. Revisados siete repositorios públicos; no se encontró nada que exfiltre datos, pero no se instaló ningún script de terceros.

**Pendiente de la web:**
- Validar con el validador W3C (HTML y CSS).
- Enlaces reales de LinkedIn y avatares reales (ahora son SVG de iniciales).
- El formulario de contacto es solo una demostración: valida pero no envía.
- Cargar Three.js de forma diferida (la auditoría lo marcó como pendiente; **[sin verificar]** si ya está hecho).
- Cotejar las cifras oficiales del plan con sus fuentes.

## 7. Laboratorio SOC (parte de Lorena, con Dani en código)

**Resumen:** 2 PC de clase (16 GB y 500 GB cada uno) unidos por un cable directo, **5 máquinas virtuales** y **4 redes**, **0 € en licencias** (Wazuh, pfSense, VirtualBox, Ubuntu, Kali, Python, Git son libres; Windows en versión de evaluación). Un segundo Windows es opcional.

| Máquina | Dónde | Red | IP |
|---|---|---|---|
| Wazuh (manager + indexer + dashboard) | PC-A (Lorena) | SOC / Gestión | 192.168.20.10 |
| pfSense CE (cortafuegos) | PC-B (Dani) | WAN 10.0.2.15 (NAT) · LAN 192.168.10.1 · Ataque 192.168.66.1 · SOC 192.168.20.1 | |
| Ubuntu Server (objetivo del ataque 1) | PC-B | LAN | 192.168.10.20 |
| Windows cliente 1 (objetivo del ataque 2) | PC-B | LAN | 192.168.10.31 |
| Windows cliente 2 (opcional) | PC-B | LAN | 192.168.10.32 |
| Kali Linux (atacante) | PC-B | Ataque | 192.168.66.50 |

Administración: PC-A 192.168.20.2, PC-B 192.168.20.3. DHCP LAN: 192.168.10.100–.199. El cable entre los PC es el único adaptador en modo puente y está aislado del router del aula.

**Puertos:** 1514/TCP eventos de agentes (y respuesta activa); 1515/TCP alta de agentes; 55000/TCP API Wazuh (solo SOC); 443/TCP panel (solo SOC); 514/UDP syslog de pfSense; 22/TCP SSH Ubuntu (objetivo ataque 1); 3389/TCP RDP Windows 1 (objetivo ataque 2); 51820/UDP WireGuard (diseño de producción).

**Reglas del cortafuegos:** Ataque→LAN solo 192.168.10.20:22 y 192.168.10.31:3389; Ataque→SOC e internet bloqueado; LAN→Wazuh solo 1514 y 1515; LAN y SOC→internet solo 53, 80, 123 y 443; SOC→pfSense administración; todo lo demás denegar y registrar.

**Cinco capas:** equipos (agentes Wazuh, Sysmon, herramienta forense) → red y perímetro (pfSense, NTP, DNS, WireGuard) → recogida y análisis (Wazuh) → respuesta y forense → presentación y negocio (informes, web, planes).

**Los dos ataques de la demo:**
1. **Fuerza bruta SSH** desde Kali con Hydra contra Ubuntu. Regla propia **100100**: 5 fallos en 60 s desde la misma IP → alerta de nivel 10. Respuesta activa: bloqueo de la IP durante 10 min. Cronología objetivo: T+0 intentos · T+≈20 s el agente envía · T+≈25 s alerta · T+≈30 s bloqueo · T+1–5 min el analista confirma y lanza la herramienta forense · T+≈10 min pruebas · T+≈40 min informe.
2. **Ejecutable simulado con persistencia** en Windows (tarea programada o clave Run del registro); Sysmon envía los eventos y una regla de persistencia genera la alerta. No es malware real ni se propaga.

**Medidas de seguridad del lab:** redes aisladas, denegar por defecto, contraseñas ≥14 caracteres en gestor y doble factor en GitHub y correo, mínimo privilegio, Fail2ban en Ubuntu (1 h tras 5 fallos en 10 min; se desactiva en la demo para ver el bloqueo de Wazuh), SSH con clave en producción y contraseña solo en cuenta señuelo en el lab, TLS, integridad de archivos en `/etc` y claves Run, datos solo sintéticos.

**Vuelta atrás:** instantáneas de VirtualBox antes de cada hito, copias de configuración de Wazuh y pfSense, exportación de máquinas a disco externo, Git con etiquetas, script que valida las reglas y restaura la copia sola si Wazuh no arranca (<2 min). Tabla de qué hacer si falla cada cosa en `laboratorio.html`.

**Ética (seis reglas):** solo sistemas propios; el atacante no sale; datos sintéticos; malware simulado; lo que se aprende se usa para defender; fuera del lab, autorización escrita (ni un puerto sin documento firmado).

## 8. Herramienta forense en Python

- **Autoría:** Lorena define qué recoger y la cadena de custodia; Dani la programa.
- **Cuatro módulos (tope; si crece, no se pasa de aquí):** procesos, conexiones de red, usuarios e inicios de sesión, persistencia. Más cálculo de hashes de archivos.
- **Cadena de custodia:** cada prueba lleva **hora UTC, número de caso (ej. KAIRON-0428) y SHA-256**. Hora sincronizada por NTP. Carpeta de solo lectura con registro de quién recogió y cuándo. **La herramienta solo lee**: no modifica el equipo analizado.
- **Salida:** informe en JSON y Markdown. Empaquetado previsto con PyInstaller.
- **Estado:** **no empezada** según el guion a 18-12-2026 (ver §10). Existe solo el ejemplo en la web: caso KAIRON-0428 con 6 evidencias (programas en marcha, conexiones, usuarios, tareas programadas, copia del archivo `Factura_0931.pdf.exe`, registro de eventos) en el equipo WS-03; recogida 09:45–09:47 UTC; informe firmado a las 14:05 UTC.
- **Límite:** no sustituye a un laboratorio forense completo.

## 9. Presentación en clase

**Dos documentos distintos y contradictorios en duración (ver §14):**
- `PRESENTACION.md` (antiguo, para A1-RA1): 14 diapositivas, 20 min, centrado en la web y el nombre.
- `docs/GUION-PRESENTACION.md` (**vigente**, más reciente): **17 minutos** (la profe pide entre 15 y 20 exactos; nunca por debajo de 15), 12 diapositivas + 4 de respaldo (13–16), con las preguntas de los compañeros al final. La asistencia a las dos horas es obligatoria y también hay que preguntar a los demás.

**Lo que evalúa la profe:** 1 necesidad identificada (diap. 3) · 2 cómo la soluciona el proyecto (4, 5, 6) · 3 mockups o funcionamiento (6, 7 demo en directo, 8, 9) · 4 estado actual del avance (10 y 11).

**Orden y tiempos (L = Lorena, D = Dani):** 1 Portada «La seguridad no espera» (D, 0:30) · 2 Kairos (L, 1:00) · 3 La necesidad (L, 1:30) · 4 Tres oficios (D, 1:30) · 5 Precios (D, 1:30) · 6 El instante 03:07 (L, 1:00) · 7 Demo en directo (D maneja, L narra, 4:00) · 8 El laboratorio (L, 1:30) · 9 La herramienta forense (L y D, 1:30) · 10 Estado actual (D, 2:00) · 11 Riesgos (L, 0:45) · 12 Cierre «¿Preguntas?» (L y D, 0:15). Si van tarde se recorta en la 5 y la 11, nunca en la demo, el estado ni el cierre.

**Dónde se presenta:** desde la propia web, en `presentacion.html` (menú del logo → «Modo presentación»). **Plan B:** presentación de Canva «KAIRON · El momento justo» (PPTX y PDF), el vídeo de 3 minutos (**aún no existe**) y capturas.

**Teclas del modo presentación:** `→`/espacio/`Av Pág` siguiente · `←`/`Re Pág` anterior · `Inicio` primera · `Fin` respaldo · número + `Intro` · `N` notas y cronómetro (se ven en el proyector) · `V` notas en otra ventana (usar con `Win+P` → Extender; **no pulsar `N` en la del proyector**) · `T` cronómetro a cero · `F` pantalla completa · `B` pantalla en negro · `?` ayuda · `Esc` cierra.

**Checklist de antes:** web en local (`python -m http.server`), probar `A`, abrir `informe.html`, `F` en la presentación, mando, PDF de Canva a mano. Decidir quién pasa diapositivas (propuesta: quien no habla). **Si la demo falla no se arregla en directo:** «Os lo enseño con capturas» → respaldo 13–16.

**Preguntas previstas con respuesta corta:** ¿existe KAIRON? (no, ficticia, herramientas reales) · ¿por qué Wazuh? (libre, gratis, agentes Linux/Windows, respuesta activa) · ¿qué es SHA-256? · ¿qué es la cadena de custodia? · ¿es legal atacar? (solo máquinas propias en red aislada) · ¿el ataque de la web es real? (no, JS simulado) · ¿con qué está hecha? · ¿y si no os da tiempo? (corte de alcance, 4 módulos) · ¿reparto del trabajo?

## 10. Estado real y calendario del TFG

**Alcance cerrado (`PLAN-TFG.md`):** entra la web, el laboratorio Wazuh, la herramienta forense y **un ataque de principio a fin como demo** (ataque → Wazuh detecta → herramienta recoge pruebas → informe). **No entra:** KAIRON Data Chip (solo capítulo de «líneas futuras» de ~2 páginas), apps móviles, cifrado, trazabilidad. Regla: lo que no funcione en el corte de alcance se quita, no se arregla a última hora.

**Estado según el propio guion, a 18-12-2026:**
- **Hecho:** planificación (capítulos 1 a 3 de la memoria), la web, la VM del servidor Linux.
- **Empezado:** el laboratorio, con **1 de 5** máquinas.
- **Por hacer:** pfSense y las 4 redes, Windows y Kali, Wazuh con agentes, ataques con respuesta activa, herramienta forense.
- **Próximo hito dicho en el guion:** 21 de diciembre, pfSense y las cuatro redes. Hoy es 23-12-2026: **no consta que se haya cumplido [sin verificar]**.

**Calendario original de `PLAN-TFG.md` (escrito el 29-10-2026):**

| Sem. | Fechas | Lorena | Dani | Entregable |
|---|---|---|---|---|
| 1 | 2–8 nov | alcance, esquema de memoria, VirtualBox con Wazuh | fusionar web, nombre y logo, GitHub | alcance firmado; web en GitHub |
| 2 | 9–15 nov | agentes Wazuh en Windows y Linux | W3C, README, presentación A1-RA1 | web entregada; Wazuh ve los equipos |
| 3 | 16–22 nov | ataque 1 fuerza bruta y regla | esqueleto de la herramienta | alerta de fuerza bruta |
| 4 | 23–29 nov | ataque 2 persistencia | módulos procesos, red, usuarios | Wazuh detecta ataque 2 |
| 5 | 30 nov–6 dic | qué pruebas recoge y cadena de custodia | módulos persistencia, hashes, informe SHA-256 | herramienta recoge pruebas en Windows |
| 6 | 7–13 dic | respuesta activa; capítulo diseño del lab | pruebas, errores, PyInstaller | v0.1 de la herramienta |
| 7 | 14–20 dic | capítulo Detección | capítulo Herramienta forense | mitad de la memoria |
| — | 21 dic–6 ene | **Navidad: descanso real** | | |
| 8 | 7–13 ene | **ensayo de la demo completa** | corregir fallos | demo que funciona de principio a fin |
| 9 | 14–20 ene | **corte de alcance**; capítulo Resultados | **congelar código, etiqueta v1.0** | código congelado |
| 10 | 21–27 ene | introducción, objetivos, conclusiones, líneas futuras | revisar formato | memoria completa v1 |
| 11 | 28 ene–3 feb | enviar memoria al tutor; diapositivas | diapositivas y vídeo plan B | memoria entregada al tutor |
| 12 | 4–10 feb | correcciones; ensayo 1 | ensayo 1 | — |
| 13 | 11–17 feb | ensayos 2 y 3; entrega | ensayos 2 y 3 | **presentación** (si es en febrero) |
| 14–16 | 18 feb–10 mar | margen | margen | presentación (si es en marzo) |

**Dedicación:** 4–6 h por persona y semana, más una sesión conjunta de 1 h a la semana. Si hay FCT en primavera, el trabajo real debe estar hecho antes de Navidad.

**Riesgos del TFG y qué hacer:** Wazuh no instala → usar la VM OVA oficial y abrir 1514/1515; la herramienta crece → quedarse en 4 módulos; la demo en vivo falla → vídeo de 3 min y capturas; tentación de meter Data Chip → solo como línea futura; uno se queda atrás → hablarlo en la sesión semanal y repartir de nuevo. Windows se instala tarde para que no caduque la evaluación.

**Memoria (11 capítulos):** 1 Portada · 2 Introducción y objetivos · 3 KAIRON: empresa y web · 4 Diseño del laboratorio · 5 Detección (ataques y alertas) · 6 Herramienta forense (código explicado, cadena de custodia) · 7 Caso práctico completo · 8 Resultados y conclusiones · 9 Líneas futuras (Data Chip) · 10 Fuentes y uso de IA · 11 Anexos. **Formato del centro:** Calibri 11, justificado, títulos en negrita, cada captura y fragmento de código explicado, fuentes y uso de IA declarado. Borrador del capítulo de la web: `docs/MEMORIA-WEB.md`.

## 11. Visión de producto y futuro (`futuro`, `productos`, `PLANES-FUTUROS.md`)

**Todo esto es plan, no producto.** Siempre se distingue propuesto / prototipo / implementado / verificado. Punto de partida: poco presupuesto, un ordenador propio y herramientas gratuitas o de bajo coste.

- **Visión:** empresa tecnológica de ciberseguridad con tecnología propia, no solo consultora ni reventa. Ecosistema para proteger la información de personas y organizaciones durante todo su ciclo de vida.
- **Principios:** Security by Design, Privacy by Design, identidad digital protegida, trazabilidad, control del usuario, IA especializada, automatización supervisada, transparencia y auditabilidad, desarrollo propio.
- **Diez objetivos:** ecosistema de agentes de IA de seguridad; identidad digital para los datos; cifrado y controles de acceso; detección de filtraciones y credenciales; supervisión del flujo de datos; detección de amenazas y accesos no autorizados; investigación forense; soluciones para particulares, empresas y desarrolladores; tecnología comercializable (suscripciones, licencias, integraciones); más control del usuario.
- **Ecosistema:** Platform, Agents, Data Chip, Cybersecurity, Digital Identity, Threat Intelligence.
- **Decisiones tomadas:** primer producto **KAIRON Agents**; despliegue híbrido local y nube; autonomía configurable; permisos, auditoría y supervisión humana; desarrollo modular y documentado.
- **KAIRON Agents (primer producto, en diseño, sin prototipo):** agentes de IA con función concreta, permisos definidos e historial auditable; supervisión de sistemas, amenazas, vulnerabilidades, threat hunting, investigación, informes, coordinación entre agentes, entornos aislados.
- **Líneas de negocio:** protección de identidad digital; monitorización de filtraciones y Deep Web (solo fuentes y actividades autorizadas); seguimiento del flujo de datos; protección infantil y móvil; KAIRON Anti-Cheat.
- **Servicios profesionales:** ciberseguridad empresarial, SOC y monitorización, análisis forense, inteligencia de amenazas, consultoría y protección de datos.
- **Modelo de negocio:** plataforma de autoservicio (suscripciones y licencias) + servicios profesionales. Clientes: particulares, familias, empresas, desarrolladores, empresas de videojuegos, organizaciones tecnológicas.
- **Seis fases:** 1 Fundación · 2 Primer prototipo de Agents · 3 Plataforma central · 4 Primeros servicios de seguridad · 5 Investigación de Data Chip · 6 Expansión. **Los ingresos del plan salen solo de los cuatro planes del SOC**; Agents y Data Chip no aportan ni un euro a las tablas.
- **Hitos por año:** TFG (nov 2026–mar 2027) → año 1 vender los planes (fases 1–2) → año 2 dejar de depender de los socios (fases 3–4) → año 3 primera contratación (fase 5 como estudio) → después expansión.

### KAIRON Data Chip (estudio hecho, fuera del TFG, sin prototipo)
- **Idea:** un registro que enseñe qué organizaciones han recibido tus datos, cuándo, para qué y con qué base legal. «Chip» es una imagen, no una pieza física.
- **Cómo:** cada movimiento es un «recibo» firmado por la organización emisora, con huella SHA-256 encadenada a la anterior (si se cambia uno antiguo, se rompen los siguientes). El registro **no contiene los datos**, solo metadatos. Identificador distinto por organización; identidad apoyada en la cartera europea de identidad digital (eIDAS 2); recibos de consentimiento (ISO/IEC TS 27560).
- **Demo en la web:** el viaje de Irene (datos ficticios, 6 movimientos) con un editor que recalcula las huellas en el navegador.
- **Lo que no es:** no espía, no entra en sistemas sin permiso (art. 197 bis CP), no persigue copias fuera de las organizaciones participantes, no guarda tus datos, no sustituye a la empresa ni a la AEPD, no es cadena de bloques pública.
- **Riesgos abiertos:** el registro es un dato personal; borrar frente a no poder alterar; solo sirve si participan; una anotación puede ser falsa; quién lo opera; coste para pymes; menores.
- **Subfases:** 5.1 modelo y vocabulario (en estudio) · 5.2 prototipo local con datos sintéticos · 5.3 evaluación de impacto y revisión legal · 5.4 piloto con una organización voluntaria. Primer prototipo imaginado: agente para Windows que registra archivos, detecta copias a USB y guarda eventos firmados. El estudio técnico está en `C:\Users\lorena\KAIRON` (en el PC de Lorena, **no en el repo**).
- **Lo que no se promete:** un identificador no basta para rastrear copias externas.

## 12. Legalidad y privacidad (`legal.html`, normativa consultada el 12-11-2026; no es asesoramiento jurídico)

- **Esta web:** sin cookies ni analítica; tres ajustes en el navegador (menos movimiento, intro vista, modo presentación); formulario de demostración que no envía ni guarda; fuentes alojadas en el propio sitio (antes Google Fonts); PWA con copia local.
- **RGPD:** en la vigilancia de un cliente, el cliente es responsable y KAIRON es **encargado** (contrato del art. 28 antes de instalar el primer agente). Artículos clave: 5, 6, 25, 28, 30, 32, 33 (72 h para notificar brechas; notifica el cliente a la AEPD), 34, 35 (EIPD para Data Chip), 44–49. **En revisión:** el Digital Omnibus (propuesta de nov-2025) ampliaría a 96 horas; no era derecho vigente a 12-11-2026. Derechos 15–22; plazo de contestación un mes.
- **LOPDGDD:** menores de 14 años necesitan consentimiento de tutores; arts. 87–91 de derechos digitales en el trabajo, por lo que antes de instalar un agente el cliente debe tener por escrito sus criterios de uso e informar a la plantilla.
- **Código Penal:** arts. 197, 197 bis, 197 ter, 264 y 264 bis. **Ninguna auditoría sin autorización escrita** (alcance, fechas, exclusiones, contacto de emergencia), ni siquiera la auditoría gratuita de Égida.
- **LSSI-CE:** art. 10 (datos de identificación de una empresa real), 21 (sin correos comerciales no solicitados), 22.2 (cookies).
- **NIS2:** plazo de transposición vencido el 17-10-2024; a 12-11-2026 la ley española seguía sin publicarse; sigue vigente el RDL 12/2018. Plazos del art. 23: alerta en 24 h, notificación en 72 h, informe final al mes. Los proveedores de servicios de seguridad gestionados están entre los sectores. Hay que comprobar el BOE.
- **Normas europeas que condicionarían Data Chip:** eIDAS 2 (2024/1183), Reglamento de Ciberresiliencia (2024/2847; aplicable desde 11-12-2027), Reglamento de Datos (2023/2854; desde 12-9-2025), Reglamento de IA (2024/1689). Sentencia TJUE C-154/21 (12-1-2023): derecho a conocer la identidad concreta de los destinatarios.
- **Pendiente decidir:** dónde se alojarían los registros (dentro del EEE evita justificar transferencias).

## 13. Portfolios personales (enlazados desde la ficha del equipo)

### `antonia-lorena-cracana/` (Lorena; castellano y catalán)
Rediseñado el 12-11-2026 como **película de expediente forense** al hacer scroll: títulos de apertura y nueve escenas con franjas de cine, claqueta y código de tiempo (portada con huella, ficha, pruebas aportadas, cadena de custodia, cómo trabajo, el sello SHA-256, casos abiertos, «Continuará…» y «¿Abrimos un caso?» con créditos). GSAP, SplitText, ScrambleText, Lenis, View Transitions; fuentes en `fonts/`. Extras: luz UV con pistas, glosario, tarjetas que se mueven, terminal, sonido, «Luces» (modo claro), «Menos movimiento», impresión.
**Lo que quiere estudiar después de SMX:** CFGS ASIR, curso de especialización de FP en Ciberseguridad en Entornos de las TI y, en paralelo, certificaciones de análisis forense y respuesta a incidentes. Meta: forense digital.

### `joao-daniel-oliveira/` (Dani)
- **Quién es:** 2.º SMX en Digitech (2025–2027); después quiere DAM y luego datos e IA (Python, Big Data, ML). Terminó CS50x; cursa CS50P y CS50W y luego CS50AI, CS50G y TinyML. Hace juegos en Roblox con Luau. Anime y manga (sobre todo *Jujutsu Kaisen*). Habla inglés y portugués de forma nativa. Vive en Barcelona. Busca prácticas de FP y primer empleo. Web personal anterior: `jdanioliv.github.io`.
- **Estética «Santuario Malévolo» de Sukuna:** obsidiana `#070709`/`#111115`, carmesí `#d90429`/`#8a0014`, destello `#ff002b`, fuego `#ff4d00`, hueso `#f4f3ef`, ceniza `#8e8d94`; fuentes Zen Antique, Manrope e IBM Plex Mono; pie con aviso de homenaje de fan sin relación oficial.
- **Efectos:** intro «Cleave & Dismantle», tajos SVG, botones que se parten, brasas en canvas, aparición con tajo al scroll, kanji 解 con paralaje, botón «Suprimir energía maldita» (respeta `prefers-reduced-motion`).
- **Laboratorio:** analizador de logs (`analizador.js`, avisa de posible fuerza bruta con ≥5 respuestas 401/403 de una misma IP), minijuego «Desmantelar» (`juego.js`), «Expansión de dominio» (`dominio.js`, también con `ryoiki tenkai`). Sonido sintetizado con Web Audio a volumen bajo (`sonido.js`), con botón «Sonido: sí/no».
- **Descartado por ahora:** terminal de comandos, visualizador de algoritmos de CS50, y el antiguo «cifrado de encantamientos».
- **Vista previa privada:** `https://claude.ai/artifact/C5ZNjp6BP6fNEv2K5KTyHc`. Hay que confirmar si en el portfolio debe poner «SMX» o «SMR».
- **Ideas para la web KAIRON (según `CLAUDE.md`, **[sin verificar]**: no están commiteadas):** postprocesado con `pmndrs/postprocessing` 6.34.2 (bloom y aberración cromática; sin viñeta ni grano); no dibujar la escena durante la intro; **K en 3D** extruida con Three.js a partir de `img/kairon-emblema-dorado.png`, con oro metálico, en el centro del globo (las capas CSS `.logo3d` quedan de respaldo). Rama de Dani: `claude/awesome-hamilton-81xuyz`. **Hay que avisar a Lorena antes de fusionar cambios en la web principal.**
- **Aparte:** «Rogue x Hunter» es un proyecto de Dani que no se mezcla con KAIRON ni con el portfolio.

## 14. Contradicciones y huecos que hay que resolver

1. **Corte de alcance: 15 de enero o 29 de enero.** `CLAUDE.md`, `PLAN-TFG.md` y `PRODUCT.md` dicen 15 de enero (código congelado del 14 al 20). El guion de la presentación (diap. 10 y 11) dice **29 de enero**. Hay que elegir una fecha y corregir el otro documento.
2. **Presentación de 20 min (`PRESENTACION.md`, 14 diapositivas) frente a 17 min (guion, 12 + 4).** El guion es más reciente y el que manda; `PRESENTACION.md` está desfasado (incluso usa la paleta antigua).
3. **Retraso respecto al calendario.** Según `PLAN-TFG.md`, la semana 2 (15-nov) debía terminar con «Wazuh ve los equipos» y la 7 (20-dic) con la v0.1 de la herramienta y media memoria. A 18-12 solo hay 1 de 5 VM y la herramienta no está empezada. Con Navidad de por medio, el margen real es del 7 de enero al corte de alcance. Si el corte es el 15 de enero, quedan unos 8 días útiles de ensayo; si es el 29, unas tres semanas.
4. **Nombre de Dani:** `README.md` y `PLANIFICACION.md` dicen «Daniel Oliva»; el resto dice João Daniel de Paiva Oliveira. Unificar.
5. **Paleta y fuentes antiguas** en `PLANIFICACION.md` (`#C4974B`, `#0E0B16`) y Georgia en `CLAUDE.md`. Manda la hoja de marca y lo que usa la web.
6. **`PLANIFICACION.md` sigue diciendo «propuesta pendiente de confirmación»** y «web de 2 páginas»; la web real tiene unas 20. Las decisiones pendientes de su §6 (historia de la empresa, si la web menciona Wazuh y la herramienta forense, qué ciberseguridad refleja la web) en la práctica ya se han tomado (la web los menciona, con CSP, honeypot, etc.), pero **no están cerradas por escrito**.
7. **Faltan por decidir en `CLAUDE.md` («Requisitos del TFG, pendiente de completar»):** qué parte de ciberseguridad se refleja en la web; qué aporta Dani en programación más allá de la web (la herramienta forense lo cubre en el plan; el analizador de logs de su portfolio sigue como propuesta **sin confirmar con Lorena**); si Data Chip es parte del TFG (el plan dice que **no**, solo capítulo de líneas futuras).
8. **«Empresa ficticia» frente a «estamos montando nuestra empresa».** Todo el repositorio, incluido el plan de empresa, dice que KAIRON no existe y que se constituiría una SL «cuando haya algo que constituir». Si ahora va en serio (constituirla, comprar hardware, hosting), `plan.html` y las páginas legales dejan de ser ciertos tal cual y hay que reescribir los avisos. **Hay que preguntarlo explícitamente.**
9. **Hardware para IA local frente al plan de empresa.** En este mismo chat se recomendó un reparto de 5.000–10.000 € con 2.200–4.500 € de hardware (mini PC Strix Halo con 128 GB para IA local, servidor Proxmox de laboratorio, firewall, SAI y copias), suscripciones de IA en la nube y un colchón. Esa recomendación se dio **sin haber leído el plan**. El plan prevé, para la puesta en marcha entera, 2.500 € (constitución, alta, primer servidor de producción, contratos con abogado), costes fijos de 60 €/mes (de los cuales 5 € de dominio, web y correo) y **ningún gasto en IA local ni en hardware propio**. La IA local no está en el plan de producto (el plan usa Wazuh, no modelos). Si quieren ese servidor, es un gasto nuevo que hay que añadir al plan y justificar (por ejemplo, para analizar logs de clientes sin sacarlos de casa).
10. **Cifras oficiales** del plan: pendientes de cotejar una a una con sus enlaces antes de entregar. Los costes de servidor en la nube y de seguro **no tienen presupuesto de proveedor** (ya declarado en los riesgos).
11. **Cuotas de autónomo** del plan son un supuesto: hay que comprobarlas con la Seguridad Social.
12. **No existen:** vídeo de 3 min de plan B, fotos del equipo, LinkedIn reales, cabeceras HTTP reales de seguridad (la CSP va en una etiqueta `meta` porque GitHub Pages no permite configurar cabeceras).

## 15. Recomendación de dinero dada en este chat (resumida y corregida)

Solo como referencia; **no es asesoramiento financiero con licencia** y los precios son estimaciones sin verificar:
- Claude Code y Codex son servicios en la nube (suscripción o API); un servidor local **no los sustituye** y los modelos locales rinden claramente peor para programar. La IA local tiene sentido para datos sensibles de clientes (RGPD), tareas masivas de clasificar o resumir logs y búsqueda en documentos propios.
- **No alojar el correo en casa** (IP residencial en listas negras, puerto 25 bloqueado, mala entregabilidad). Usar Google Workspace, Proton, Fastmail o Zoho (2–7 € por usuario/mes) con SPF, DKIM y DMARC. Dominio ≈10–15 €/año con DNS en Cloudflare; web estática gratis en GitHub Pages o Cloudflare Pages; acceso al servidor casero solo por VPN (Tailscale o WireGuard).
- Reparto sugerido (5.000 € / 10.000 €): hardware 2.200 / 4.500; suscripciones de IA 700 / 1.800; constitución, gestoría y seguro año 1: 800 / 1.500; dominio, correo y copia externa 200 / 300; colchón 1.100 / 1.900.
- Hardware sugerido: un mini PC AMD Strix Halo de 128 GB (≈2.000–2.500 €) como nodo de IA; un servidor de laboratorio con 64 GB de RAM y Proxmox (≈1.000–1.300 €) para el laboratorio Wazuh y servicios propios; firewall OPNsense, SAI y copias 3-2-1 (≈700–900 €). Comprar con factura a nombre de la empresa para deducir el IVA; contratar seguro de responsabilidad civil y ciber.
- **Corrección importante tras leer el plan:** el laboratorio del TFG ya está pensado para **dos PC de 16 GB y 0 € en licencias**. Para el TFG no hace falta comprar nada de lo anterior; el servidor y la IA local solo tendrían sentido si KAIRON pasara de ficticia a real.

## 16. Mapa de ficheros del repositorio

```
kairon/
├── CLAUDE.md                contexto que leen las sesiones de Claude
├── PRODUCT.md, DESIGN.md    contrato de producto y de diseño
├── PLAN-TFG.md              alcance, calendario por semanas, riesgos, memoria
├── PLANIFICACION.md         planificación previa a la web (parcialmente desfasada)
├── PLANES-FUTUROS.md        visión, productos, líneas de negocio y fases
├── PRESENTACION.md          plan antiguo de presentación (20 min)
├── README.md                estructura y uso de la web
├── docs/
│   ├── GUION-PRESENTACION.md   guion vigente de 17 min
│   ├── MEMORIA-WEB.md          borrador del capítulo de la web
│   ├── DIRECCION-CREATIVA.md   auditoría y dirección creativa
│   ├── hoja-de-marca.webp, capturas/
│   └── TRASPASO-KAIRON.md      este documento
├── *.html                   páginas de la web (ver §6); ca/ = catalán
├── css/styles.css, js/ (main, escena, intro, polvo, visuales, vendor/), fonts/, img/
├── sw.js, manifest.webmanifest, robots.txt, sitemap.xml, 404.html
├── tools/                   comprobar, capturas, interiores, k3d, legado, topografia
├── antonia-lorena-cracana/  portfolio de Lorena
├── joao-daniel-oliveira/    portfolio de Dani
└── .claude/                 agentes kairon-* y la skill impeccable
```

**Fuera del repo (en el PC de Lorena):** `C:\Users\lorena\KAIRON\identidad\` (set completo del logo) y `C:\Users\lorena\KAIRON` (estudio técnico de Data Chip). Las dos fuentes citadas en el plan (INCIBE, INE, Idescat, EUR-Lex, BOE) están enlazadas desde `plan.html` y `legal.html`.

## 17. Siguientes pasos que se desprenden de todo lo anterior

1. Decidir **la fecha del corte de alcance** (15 o 29 de enero) y unificarla en `CLAUDE.md`, `PRODUCT.md`, `PLAN-TFG.md` y el guion.
2. Confirmar cuántas máquinas del laboratorio están ya montadas (el 21 de diciembre debían estar pfSense y las 4 redes) y rehacer el calendario de enero con fechas reales.
3. Actualizar la diapositiva 10 y el párrafo de estado del guion con lo que haya el día de presentar (también en `presentacion.html` y en Canva).
4. Empezar la herramienta forense (4 módulos, hora UTC + caso + SHA-256, solo lectura, salida JSON/Markdown).
5. Validar HTML y CSS en el W3C, poner LinkedIn y avatares reales, y cotejar las cifras oficiales del plan.
6. Grabar el vídeo de 3 minutos de plan B.
7. Decidir y escribir: historia de la empresa, qué aporta Dani más allá de la web, y si el analizador de logs entra en el TFG.
8. Aclarar si KAIRON sigue siendo ficticia o se va a constituir de verdad; si es real, rehacer el plan económico con el hardware, el hosting y el correo reales.
