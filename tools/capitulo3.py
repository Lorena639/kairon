"""Genera el capítulo 3 (ACT1 RA3) del Proyecto Intermodular KAIRON en Word.

Uso: python3 tools/capitulo3.py  ->  docs/proyecto-intermodular/KAIRON-ACT1-RA3-Capitulo3.docx

Mismo estilo que el capítulo 2: Calibri 11 justificado, tablas con cabecera
dorada oscura y filas alternas marfil, cabecera y pie con número de página.
"""
from pathlib import Path

from docx import Document
from docx.enum.section import WD_ORIENT
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, RGBColor, Cm

ORO_OSCURO = RGBColor(0x8C, 0x6B, 0x3F)
GRIS = RGBColor(0x66, 0x66, 0x66)
NEGRO = RGBColor(0x11, 0x11, 0x11)
FONDO_CAB = "8C6B3F"
FONDO_ALT = "F8F5EE"
FONDO_TOTAL = "EDE3D3"
NIVEL_COLOR = {"Alto": "F2D0CC", "Medio": "F7E7C4", "Bajo": "DDEBD5"}

SALIDA = Path(__file__).resolve().parent.parent / "docs" / "proyecto-intermodular" / "KAIRON-ACT1-RA3-Capitulo3.docx"

doc = Document()

# ---------- utilidades ----------

def sombrear(celda, color):
    tcPr = celda._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), color)
    tcPr.append(shd)


def bordes_tabla(tabla, color="D9CBB4"):
    tblPr = tabla._tbl.tblPr
    borders = OxmlElement("w:tblBorders")
    for lado in ("top", "left", "bottom", "right", "insideH", "insideV"):
        b = OxmlElement(f"w:{lado}")
        b.set(qn("w:val"), "single")
        b.set(qn("w:sz"), "4")
        b.set(qn("w:color"), color)
        borders.append(b)
    tblPr.append(borders)


def repetir_cabecera(fila):
    trPr = fila._tr.get_or_add_trPr()
    th = OxmlElement("w:tblHeader")
    th.set(qn("w:val"), "true")
    trPr.append(th)


def no_partir(fila):
    trPr = fila._tr.get_or_add_trPr()
    cs = OxmlElement("w:cantSplit")
    cs.set(qn("w:val"), "true")
    trPr.append(cs)


def texto_rico(parrafo, texto, size=None, color=None):
    """Admite **negrita** dentro del texto."""
    partes = texto.split("**")
    for i, trozo in enumerate(partes):
        if not trozo:
            continue
        r = parrafo.add_run(trozo)
        r.bold = i % 2 == 1
        if size:
            r.font.size = Pt(size)
        if color:
            r.font.color.rgb = color
    return parrafo


def p(texto, estilo=None, alinear=WD_ALIGN_PARAGRAPH.JUSTIFY, despues=6):
    par = doc.add_paragraph(style=estilo)
    par.alignment = alinear
    par.paragraph_format.space_after = Pt(despues)
    texto_rico(par, texto)
    return par


def viñeta(texto):
    par = doc.add_paragraph(style="List Bullet")
    par.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    par.paragraph_format.space_after = Pt(3)
    texto_rico(par, texto)
    return par


def h1(texto):
    par = doc.add_paragraph()
    par.paragraph_format.space_before = Pt(16)
    par.paragraph_format.space_after = Pt(8)
    par.paragraph_format.keep_with_next = True
    r = par.add_run(texto)
    r.bold = True
    r.font.size = Pt(17)
    r.font.color.rgb = NEGRO
    pPr = par._p.get_or_add_pPr()
    bdr = OxmlElement("w:pBdr")
    bot = OxmlElement("w:bottom")
    bot.set(qn("w:val"), "single")
    bot.set(qn("w:sz"), "8")
    bot.set(qn("w:space"), "2")
    bot.set(qn("w:color"), "8C6B3F")
    bdr.append(bot)
    pPr.append(bdr)


def h2(texto):
    par = doc.add_paragraph()
    par.paragraph_format.space_before = Pt(12)
    par.paragraph_format.space_after = Pt(4)
    par.paragraph_format.keep_with_next = True
    r = par.add_run(texto)
    r.bold = True
    r.font.size = Pt(13.5)
    r.font.color.rgb = ORO_OSCURO


def h3(texto):
    par = doc.add_paragraph()
    par.paragraph_format.space_before = Pt(8)
    par.paragraph_format.space_after = Pt(3)
    par.paragraph_format.keep_with_next = True
    r = par.add_run(texto)
    r.bold = True
    r.font.size = Pt(11)
    r.font.color.rgb = ORO_OSCURO


def pie_tabla(texto):
    par = doc.add_paragraph()
    par.alignment = WD_ALIGN_PARAGRAPH.CENTER
    par.paragraph_format.space_after = Pt(10)
    r = par.add_run(texto)
    r.italic = True
    r.font.size = Pt(9)
    r.font.color.rgb = GRIS


def tabla(cabecera, filas, anchos, size=9, negrita_col0=True, totales=(), colores_fila=None):
    t = doc.add_table(rows=1, cols=len(cabecera))
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    t.autofit = False
    bordes_tabla(t)
    fila_cab = t.rows[0]
    repetir_cabecera(fila_cab)
    for i, txt in enumerate(cabecera):
        c = fila_cab.cells[i]
        sombrear(c, FONDO_CAB)
        c.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
        par = c.paragraphs[0]
        r = par.add_run(txt)
        r.bold = True
        r.font.size = Pt(size)
        r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
    for n, fila in enumerate(filas):
        row = t.add_row()
        no_partir(row)
        for i, txt in enumerate(fila):
            c = row.cells[i]
            c.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
            if n in totales:
                sombrear(c, FONDO_TOTAL)
            elif colores_fila and colores_fila(n, i, txt):
                sombrear(c, colores_fila(n, i, txt))
            elif n % 2 == 1:
                sombrear(c, FONDO_ALT)
            lineas = str(txt).split("\n")
            for k, linea in enumerate(lineas):
                par = c.paragraphs[0] if k == 0 else c.add_paragraph()
                par.paragraph_format.space_after = Pt(1)
                texto_rico(par, linea, size=size)
                if (i == 0 and negrita_col0) or n in totales:
                    for r in par.runs:
                        r.bold = True
    fijar_anchos(t, anchos)
    return t


def fijar_anchos(t, anchos):
    """Anchos fijos en la rejilla y en cada celda (Word y LibreOffice)."""
    tblPr = t._tbl.tblPr
    layout = OxmlElement("w:tblLayout")
    layout.set(qn("w:type"), "fixed")
    tblPr.append(layout)
    grid = t._tbl.tblGrid
    for i, col in enumerate(grid.findall(qn("w:gridCol"))):
        col.set(qn("w:w"), str(int(Cm(anchos[i]).twips)))
    for row in t.rows:
        for i, w in enumerate(anchos):
            row.cells[i].width = Cm(w)


def campo(parrafo, instr):
    r = parrafo.add_run()
    a = OxmlElement("w:fldChar"); a.set(qn("w:fldCharType"), "begin")
    b = OxmlElement("w:instrText"); b.set(qn("xml:space"), "preserve"); b.text = instr
    c = OxmlElement("w:fldChar"); c.set(qn("w:fldCharType"), "end")
    r._r.append(a); r._r.append(b); r._r.append(c)
    r.font.size = Pt(8.5)
    r.font.color.rgb = GRIS


# ---------- página y estilos ----------

sec = doc.sections[0]
sec.orientation = WD_ORIENT.PORTRAIT
sec.page_width, sec.page_height = Cm(21), Cm(29.7)
sec.left_margin = sec.right_margin = Cm(2.2)
sec.top_margin, sec.bottom_margin = Cm(2.3), Cm(2.0)

normal = doc.styles["Normal"]
normal.font.name = "Calibri"
normal.element.rPr.rFonts.set(qn("w:eastAsia"), "Calibri")
normal.font.size = Pt(11)
normal.paragraph_format.line_spacing = 1.1

cab = sec.header.paragraphs[0]
cab.alignment = WD_ALIGN_PARAGRAPH.RIGHT
r = cab.add_run("KAIRON · Proyecto Intermodular · Capítulo 3: Ejecución del Proyecto")
r.font.size = Pt(8.5)
r.font.color.rgb = GRIS

pie = sec.footer.paragraphs[0]
pie.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = pie.add_run("ACT1 RA3 · Digitech Barcelona · Página ")
r.font.size = Pt(8.5); r.font.color.rgb = GRIS
campo(pie, "PAGE")
r = pie.add_run(" de "); r.font.size = Pt(8.5); r.font.color.rgb = GRIS
campo(pie, "NUMPAGES")

# ---------- portada del capítulo ----------

par = doc.add_paragraph(); par.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = par.add_run("K A I R O N"); r.bold = True; r.font.size = Pt(30); r.font.name = "Georgia"
par = doc.add_paragraph(); par.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = par.add_run("SOC gestionado para particulares y empresas"); r.font.size = Pt(12); r.font.color.rgb = ORO_OSCURO
par = doc.add_paragraph(); par.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = par.add_run("Capítulo 3 · Ejecución del Proyecto"); r.bold = True; r.font.size = Pt(17)
par = doc.add_paragraph(); par.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = par.add_run("Planificación temporal · Identificación de riesgos · Plan de prevención · Evaluación y priorización")
r.font.size = Pt(10); r.font.color.rgb = ORO_OSCURO
for linea in (
    "Actividad ACT1 RA3 · Módulo 1713 SMR 2.º · Digitech Barcelona · Entrega: 14-12-2026",
    "Equipo: Antonia Lorena Cracana (ciberseguridad y forense) · João Daniel de Paiva Oliveira (programación y web)",
):
    par = doc.add_paragraph(); par.alignment = WD_ALIGN_PARAGRAPH.CENTER
    par.paragraph_format.space_after = Pt(0)
    r = par.add_run(linea); r.font.size = Pt(9); r.font.color.rgb = GRIS
doc.add_paragraph().paragraph_format.space_after = Pt(0)

nota = doc.add_table(rows=1, cols=1); nota.alignment = WD_TABLE_ALIGNMENT.CENTER
c = nota.rows[0].cells[0]; sombrear(c, FONDO_ALT); fijar_anchos(nota, [16.6])
texto_rico(c.paragraphs[0], "**Nota.** Este capítulo abre la fase de ejecución. Lo que aquí aparece es la **planificación prevista** "
           "a partir del 14-12-2026 y la gestión de riesgos inicial. Las tablas se actualizarán cada lunes con lo que se haya "
           "hecho de verdad, de modo que en la entrega final del 01-03-2027 reflejen el cronograma real.", size=9.5)
doc.add_paragraph()

# ---------- 3.0 punto de partida ----------

h1("3.0 Punto de partida (14-12-2026)")
p("Para que la planificación sea realista, primero dejamos constancia de dónde estamos. Los capítulos 1 y 2 y la web "
  "están entregados, pero **el laboratorio y la herramienta forense están al principio**: solo están creadas las "
  "máquinas virtuales. Es menos de lo que preveía nuestro plan inicial, que contaba con tener el laboratorio y la "
  "herramienta antes de Navidad, y por eso este capítulo trata el retraso como el primer riesgo del proyecto.")
tabla(["Pieza", "Estado", "Observaciones"], [
    ["Capítulo 1 · Identificación de necesidades (ACT1 RA1)", "Entregado", "—"],
    ["Capítulo 2 · Diseño del proyecto (ACT1 RA2)", "Entregado", "Arquitectura, red, puertos, objetivos OE1–OE8 y presupuesto"],
    ["Web corporativa KAIRON (práctica A1-RA1)", "Hecha", "Pendiente: validación W3C, LinkedIn y avatares reales"],
    ["Máquinas virtuales del laboratorio (VirtualBox)", "Creadas", "Aún sin configurar: pfSense, red y Wazuh por hacer"],
    ["pfSense, Wazuh, agentes y reglas", "Sin empezar", "—"],
    ["Ataques simulados y respuesta activa", "Sin empezar", "—"],
    ["Herramienta forense en Python", "Sin empezar", "Diseño ya definido en el capítulo 2 (4 módulos y cadena de custodia)"],
    ["Memoria: capítulos 3 a 6", "En curso", "Este documento es el primer apartado del capítulo 3"],
], [6.2, 2.4, 8.0])
pie_tabla("Tabla 12. Estado del proyecto al inicio de la ejecución.")

# ---------- 3.1 planificación temporal ----------

h1("3.1 Planificación temporal")
p("El trabajo se reparte en **11 semanas de clase**, desde el 14-12-2026 hasta la entrega del proyecto el **01-03-2027**. "
  "Tenemos sesión los **lunes (3 h)** y los **viernes (2 h)**, con vacaciones de Navidad del 22-12-2026 al 07-01-2027. "
  "Eso da **48 horas de clase** por persona. El trabajo que hagamos fuera de clase se suma y se anotará en la tabla 5 "
  "del capítulo 2 (horas reales por tarea).")
p("El reparto sigue los roles del capítulo 2: **Lorena** monta el laboratorio (pfSense, Wazuh, agentes, reglas y ataques) "
  "y **Dani** programa la herramienta forense y mantiene la web y el repositorio. La demo, la memoria y los ensayos son de "
  "los dos. Cada semana se indica qué objetivo del capítulo 2 (OE1–OE8) se cierra.")

h2("3.1.1 Cronograma por semanas")
semanas = [
    ["Semana 1", "Lun 14 dic (3 h)\nVie 18 dic (2 h)",
     "Revisar las VM creadas e instantánea **pre-fase-1**. Crear las redes internas «kairon-lan» y «kairon-atk».",
     "Repositorio de la herramienta: estructura, argumentos, número de caso, hora UTC y función SHA-256.",
     "**14 dic:** este capítulo (ACT1 RA3).\n**18 dic:** sesión de seguimiento y defensa de avances (15–20 min)."],
    ["Semana 2", "Lun 21 dic (3 h)",
     "pfSense con sus 4 interfaces y el direccionamiento de la tabla 10; DHCP (.100–.199), DNS y NTP.",
     "Módulo 1: **procesos** (nombre, PID, usuario, ruta y hash del ejecutable).",
     "pfSense enruta LAN y Ataque."],
    ["Navidad", "22 dic – 7 ene", "Sin sesiones.", "Sin sesiones.", "—"],
    ["Semana 3", "Vie 8 ene (2 h)",
     "Importar la OVA de Wazuh en el PC-A y conectar el cable de la red SOC (192.168.20.0/24). Probar puertos 1514/1515.",
     "Módulo 2: **conexiones de red** (local, remota, estado y proceso).",
     "Wazuh accesible desde la red SOC."],
    ["Semana 4", "Lun 11 ene (3 h)\nVie 15 ene (2 h)",
     "Agentes en Ubuntu y Windows en estado «Active»; Sysmon; reglas del cortafuegos de la tabla 11.",
     "Módulo 3: **usuarios e inicios de sesión**. Informe en JSON.",
     "**OE1** cumplido: laboratorio conectado."],
    ["Semana 5", "Lun 18 ene (3 h)\nVie 22 ene (2 h)",
     "Ataque 1: fuerza bruta SSH con Hydra desde Kali; regla propia 100100 y alerta de nivel 10. Fail2ban.",
     "Módulo 4: **persistencia**. Informe en Markdown y cadena de custodia completa.",
     "**OE2** y **OE5** cumplidos."],
    ["Semana 6", "Lun 25 ene (3 h)\nVie 29 ene (2 h)",
     "Ataque 2: ejecutable simulado con persistencia en Windows. Respuesta activa (bloqueo de 10 min). Probar el script de reglas con vuelta atrás.",
     "Probar la herramienta en Windows y Ubuntu; control de errores; empaquetado; versión **v0.1**. Verificación de hashes.",
     "**OE3, OE4 y OE6.**\n**29 ene: corte de alcance.**"],
    ["Semana 7", "Lun 1 feb (3 h)\nVie 5 feb (2 h)",
     "**Primer ensayo completo** de la demo (ataque → alerta → bloqueo → pruebas → informe). Anotar y corregir fallos.",
     "Corregir los fallos de la herramienta que salgan en el ensayo.",
     "Memoria: 3.3 Revisión de recursos y 3.4 Documentación de ejecución, con capturas."],
    ["Semana 8", "Lun 8 feb (3 h)\nVie 12 feb (2 h)",
     "Ensayos 2 y 3 seguidos sin fallos. Exportar las OVA al SSD externo.",
     "Grabar el vídeo de respaldo de 3 min. **12 feb: código congelado (v1.0).**",
     "**OE7** cumplido.\nMemoria: 3.5 Manuales."],
    ["Semana 9", "Lun 15 feb (3 h)\nVie 19 feb (2 h)",
     "Memoria: capítulo 4 (valoración de objetivos, incidencias, cambios, pruebas y SLA).",
     "Memoria: formato, bibliografía y conclusión. Validación W3C de la web.",
     "**19 feb:** memoria completa al tutor. **OE8** revisado con datos reales."],
    ["Semana 10", "Lun 22 feb (3 h)\nVie 26 feb (2 h)",
     "Corregir según el tutor. Ensayo cronometrado de la presentación.",
     "Corregir según el tutor. Revisión final del repositorio y la web.",
     "Versión final de la memoria y la presentación."],
    ["Semana 11", "Lun 1 mar (3 h)", "Entrega.", "Entrega.", "**Entrega del proyecto.**"],
]
tabla(["Semana", "Sesiones", "Lorena · laboratorio", "Dani · herramienta y web", "Entregable / hito"],
      semanas, [1.8, 2.5, 4.4, 4.0, 3.9], size=8.5, totales=(2,))
pie_tabla("Tabla 13. Cronograma de ejecución. Las fechas de sesión son las del calendario de clase; las tareas son la previsión del equipo.")

h2("3.1.2 Hitos de control")
p("Cada hito es una comprobación de **sí o no**: o funciona en el laboratorio, o no se da por cumplido. Si un hito se retrasa "
  "más de una semana, se aplica el plan de recorte del apartado 3.2.2.")
tabla(["Hito", "Fecha", "Se cumple si…", "Objetivo"], [
    ["H1", "18-12-2026", "Presentamos necesidad, solución, maquetas y estado real en 15–20 min", "—"],
    ["H2", "21-12-2026", "pfSense enruta entre LAN y Ataque y reparte direcciones por DHCP", "OE1"],
    ["H3", "15-01-2027", "Los agentes aparecen como «Active» en el panel de Wazuh", "OE1"],
    ["H4", "22-01-2027", "La fuerza bruta dispara la regla 100100 y la herramienta tiene sus 4 módulos", "OE2, OE5"],
    ["H5", "29-01-2027", "Ataque 2 detectado, bloqueo automático y hashes verificados. **Corte de alcance**", "OE3, OE4, OE6"],
    ["H6", "05-02-2027", "Primer ensayo completo de principio a fin", "OE7"],
    ["H7", "12-02-2027", "Tres ensayos seguidos sin fallos, vídeo grabado y código v1.0 etiquetado en Git", "OE7"],
    ["H8", "19-02-2027", "Memoria completa enviada al tutor", "—"],
    ["H9", "01-03-2027", "Entrega del proyecto", "OE1–OE8"],
], [1.2, 2.3, 10.2, 2.9])
pie_tabla("Tabla 14. Hitos de control.")

h2("3.1.3 Carga de horas de clase")
tabla(["Bloque", "Semanas", "Horas de clase por persona", "Contenido principal"], [
    ["Montaje", "1–3", "10 h", "Planificación, pfSense, Wazuh, esqueleto y 2 módulos de la herramienta"],
    ["Detección y herramienta", "4–6", "15 h", "Agentes, ataques, respuesta activa, módulos 3 y 4, informe"],
    ["Demo y documentación", "7–8", "10 h", "Ensayos, vídeo de respaldo, código congelado, capturas y manuales"],
    ["Cierre", "9–11", "13 h", "Capítulo 4, revisión del tutor, presentación y entrega"],
    ["Total", "11", "48 h", "—"],
], [3.6, 1.8, 3.6, 7.6], totales=(4,))
pie_tabla("Tabla 15. Horas de clase por bloque (lunes 3 h, viernes 2 h).")
p("La planificación es **ajustada**: las 48 horas de clase solo alcanzan si cada semana se cierra lo previsto. El margen "
  "lo da el trabajo fuera de clase y el corte de alcance del 29 de enero, que deja dos semanas solo para ensayar y documentar.")

# ---------- 3.2 riesgos ----------

h1("3.2 Riesgos")
h2("3.2.1 Identificación de riesgos")
p("Hemos identificado los riesgos que pueden afectar a la ejecución a partir del diseño del capítulo 2 (dos PCs, cinco "
  "máquinas virtuales, cuatro redes, Wazuh y una herramienta propia) y de nuestra situación real. Se agrupan por tipo:")
riesgos = [
    ["R01", "Planificación", "**Retraso acumulado.** Empezamos la ejecución con solo las VM creadas y la herramienta sin empezar, y hay 48 h de clase."],
    ["R02", "Planificación", "**La memoria se deja para el final** y no da tiempo a documentar con capturas."],
    ["R03", "Equipo", "**Falta uno de los dos** (enfermedad u otra entrega). El laboratorio está repartido en dos PCs: sin uno de ellos no hay demo completa."],
    ["R04", "Técnico", "**Wazuh no se instala bien o los agentes no conectan** (puertos 1514/1515, certificados, versión)."],
    ["R05", "Técnico", "**Falla el enlace por cable entre los dos PCs** o el adaptador puente de VirtualBox está mal configurado."],
    ["R06", "Técnico", "**Una regla de pfSense deja sin red** a todo el laboratorio o a una de sus redes."],
    ["R07", "Recursos", "**Falta memoria RAM en el PC-B**: las VM usan unos 11 GB de 16 (tabla 1)."],
    ["R08", "Recursos", "**Caduca la evaluación de Windows** (90 a 180 días) antes del 1 de marzo."],
    ["R09", "Técnico", "**Windows Defender borra el ejecutable simulado** o bloquea la herramienta forense."],
    ["R10", "Técnico", "**La herramienta no tiene permisos** para leer algunos procesos o conexiones y el informe sale incompleto."],
    ["R11", "Forense", "**Las horas de las VM no coinciden** y la cadena de custodia (hora UTC) pierde valor."],
    ["R12", "Alcance", "**La herramienta crece sin control** (más módulos de los 4 previstos)."],
    ["R13", "Técnico", "**La respuesta activa bloquea una IP legítima** y nos deja fuera de un equipo."],
    ["R14", "Datos", "**Se pierde o se corrompe una VM** o el disco de un PC."],
    ["R15", "Presentación", "**La demo en vivo falla** el día de la presentación."],
    ["R16", "Ético-legal", "**El ataque sale del laboratorio** y afecta a la red de casa o del aula."],
]
tabla(["ID", "Tipo", "Riesgo"], riesgos, [1.2, 2.6, 12.8], size=9)
pie_tabla("Tabla 16. Riesgos identificados.")

h2("3.2.2 Plan de prevención de riesgos")
p("Estas son las **directrices generales** que seguimos para que las incidencias no lleguen a tener impacto:")
viñeta("**Copia antes de tocar, prueba antes de aplicar y vuelta atrás si falla.** Es la regla del apartado 2.4.3 y vale para "
       "cualquier cambio en el laboratorio, en la herramienta o en la web.")
viñeta("**Un cambio cada vez, y anotado.** Cada cambio en el laboratorio se apunta en una bitácora del repositorio "
       "(qué, quién, cuándo y cómo deshacerlo), para saber qué lo ha roto si algo deja de funcionar.")
viñeta("**Revisión semanal.** Cada lunes, los primeros 10 minutos de la sesión comparamos lo hecho con la tabla 13 y "
       "revisamos la matriz de riesgos (apartado 3.2.5).")
viñeta("**Hitos de sí o no** (tabla 14). Si un hito se retrasa más de una semana, se recorta alcance en vez de "
       "alargar el calendario.")
viñeta("**Documentar a la vez que se hace.** Las capturas se hacen el mismo día que se consigue algo, no al final.")
viñeta("**Plan B siempre listo.** Desde el primer ensayo hay capturas, y desde el 12 de febrero, vídeo de respaldo.")
viñeta("**Nadie es imprescindible.** Los dos sabemos arrancar las dos mitades del laboratorio y el código está en GitHub.")
viñeta("**Uso ético.** Los ataques solo se lanzan dentro de las redes internas del laboratorio, nunca contra redes ajenas.")

h3("Plan de recorte (si el 29 de enero algo no funciona)")
p("Se quita, en este orden, lo que menos aporta a la demo. El **núcleo** no se recorta: laboratorio conectado, Wazuh, "
  "ataque de fuerza bruta, herramienta con sus 4 módulos e informe con SHA-256.")
tabla(["Orden", "Se quita…", "Qué se pierde"], [
    ["1", "Windows cliente 2 (opcional)", "Nada de la demo; ya era opcional en el capítulo 2"],
    ["2", "Empaquetado de la herramienta en un ejecutable", "Se ejecuta con Python; solo cambia la comodidad"],
    ["3", "Comparación entre el bloqueo de Fail2ban y el de Wazuh", "Un detalle técnico, no el caso"],
    ["4", "Respuesta activa automática", "El bloqueo se hace a mano y se explica en la memoria (OE4 no cumplido)"],
    ["5", "Ataque 2 (ejecutable simulado en Windows)", "La demo se queda con la fuerza bruta (OE3 no cumplido)"],
], [1.4, 6.4, 8.8])
pie_tabla("Tabla 17. Orden de recorte de alcance.")

h2("3.2.3 Evaluación y priorización")
p("Cada riesgo se valora con una **probabilidad** (Baja, Media o Alta) y un **impacto** (Bajo, Medio o Alto). Para "
  "ordenarlos, cada nivel vale 1, 2 o 3 y se multiplican: **6 a 9 es prioridad alta**, 3 o 4 media y 1 o 2 baja. "
  "La tabla está ordenada de mayor a menor prioridad.")
matriz = [
    ["R01 · Retraso acumulado", "Alta", "Alto", "9 · Alto", "Cronograma semanal con hitos de sí o no, trabajo fuera de clase y corte de alcance el 29-01", "Ambos"],
    ["R03 · Falta uno de los dos", "Media", "Alto", "6 · Alto", "Los dos saben arrancar ambas mitades; OVA en el SSD; vídeo de respaldo", "Ambos"],
    ["R04 · Wazuh o agentes fallan", "Media", "Alto", "6 · Alto", "OVA oficial preinstalada; comprobar puertos 1514/1515 antes de instalar agentes", "Lorena"],
    ["R05 · Falla el cable entre PCs", "Media", "Alto", "6 · Alto", "Probarlo el 8-01 antes que nada; tener un cable y un adaptador de repuesto", "Lorena"],
    ["R08 · Caduca Windows", "Media", "Alto", "6 · Alto", "Anotar la fecha de instalación y comprobar los días que quedan; instantánea antes de que caduque", "Lorena"],
    ["R15 · Falla la demo en vivo", "Media", "Alto", "6 · Alto", "Tres ensayos seguidos sin fallos (OE7), vídeo de 3 min y capturas", "Ambos"],
    ["R02 · Memoria al final", "Media", "Alto", "6 · Alto", "Un apartado de la memoria cada semana desde la 7; capturas el mismo día", "Ambos"],
    ["R06 · pfSense deja sin red", "Media", "Medio", "4 · Medio", "Historial de configuración de pfSense e instantánea antes de cambiar reglas", "Lorena"],
    ["R07 · Falta RAM en el PC-B", "Media", "Medio", "4 · Medio", "No arrancar el cliente 2; apagar Kali o el cliente 1 cuando no se usen", "Lorena"],
    ["R09 · Defender borra el simulado", "Media", "Medio", "4 · Medio", "Carpeta de exclusión solo en la VM del laboratorio; el simulado es inofensivo", "Lorena"],
    ["R10 · Herramienta sin permisos", "Media", "Medio", "4 · Medio", "Ejecutar como administrador; registrar en el informe lo que no se pudo leer", "Dani"],
    ["R11 · Horas desincronizadas", "Media", "Medio", "4 · Medio", "Todas las VM con NTP de pfSense y hora en UTC; comprobarlo antes de cada ensayo", "Ambos"],
    ["R12 · La herramienta crece", "Media", "Medio", "4 · Medio", "Solo 4 módulos; las ideas nuevas van a «líneas futuras»", "Dani"],
    ["R14 · Se pierde una VM", "Baja", "Alto", "3 · Medio", "Instantáneas, OVA exportada en cada hito y Git para el código", "Ambos"],
    ["R16 · El ataque sale del lab", "Baja", "Alto", "3 · Medio", "Kali sin salida a Internet ni a la red SOC; ningún enrutamiento entre el Wi-Fi y el cable", "Lorena"],
    ["R13 · Bloqueo de una IP legítima", "Baja", "Medio", "2 · Bajo", "Lista blanca en ossec.conf y desbloqueo automático a los 10 min", "Lorena"],
]

def color_nivel(n, i, txt):
    if i == 3:
        return NIVEL_COLOR[txt.split("· ")[1]]
    return None

tabla(["Riesgo", "Prob.", "Impacto", "Nivel", "Medida de mitigación / prevención", "Resp."],
      matriz, [4.0, 1.3, 1.5, 1.6, 6.8, 1.4], size=8.5, colores_fila=color_nivel)
pie_tabla("Tabla 18. Matriz de evaluación y priorización de riesgos (versión inicial, 14-12-2026).")

def nivel_mapa(puntos):
    return NIVEL_COLOR["Alto" if puntos >= 6 else "Medio" if puntos >= 3 else "Bajo"]

tabla(["Probabilidad \\ Impacto", "Bajo (1)", "Medio (2)", "Alto (3)"], [
    ["Alta (3)", "—", "—", "R01"],
    ["Media (2)", "—", "R06, R07, R09, R10, R11, R12", "R02, R03, R04, R05, R08, R15"],
    ["Baja (1)", "—", "R13", "R14, R16"],
], [4.2, 3.2, 4.6, 4.6], colores_fila=lambda n, i, t: None if i == 0 else nivel_mapa((3 - n) * i))
pie_tabla("Tabla 19. Mapa de calor de los riesgos.")
p("**Conclusión de la evaluación.** El riesgo más grave no es técnico, es de **tiempo** (R01). Por eso la medida principal "
  "es el propio cronograma: hitos cortos, revisión cada lunes y un corte de alcance con fecha. Los riesgos técnicos altos "
  "(R04, R05, R08) se concentran en las semanas 2 a 4, así que se atacan primero: lo que antes se prueba, antes se descubre si falla.")

h2("3.2.4 Medidas preventivas")
p("Salvaguardas técnicas concretas que aplicamos desde el principio:")
tabla(["Salvaguarda", "Cómo se aplica", "Riesgos"], [
    ["Instantáneas de VirtualBox", "Con nombre «pre-fase-N» antes de cada hito y antes de cualquier cambio grande", "R04, R06, R14"],
    ["Exportación OVA", "De todas las VM al cerrar cada hito, guardada en el SSD externo", "R03, R14"],
    ["Copias de configuración", "ossec.conf y local_rules.xml de Wazuh; config.xml de pfSense", "R04, R06"],
    ["Script con vuelta atrás", "aplicar-reglas.sh (apartado 2.4.3): copia, valida y restaura solo si falla", "R04"],
    ["Git y etiquetas", "Commits pequeños; etiquetas v0.1 (29-01) y v1.0 (12-02); volver atrás con git revert", "R10, R12, R14"],
    ["Redes aisladas", "Redes internas de VirtualBox; Kali solo ve los dos servicios expuestos a propósito", "R16"],
    ["Hora común", "NTP de pfSense en todas las VM y hora de las pruebas en UTC", "R11"],
    ["Lista blanca", "IP del laboratorio en la lista blanca de la respuesta activa; desbloqueo a los 10 min", "R13"],
    ["Control de la evaluación de Windows", "Anotar la fecha de instalación y revisar los días restantes cada semana", "R08"],
    ["Bitácora de cambios", "Archivo en el repositorio con qué se cambió, quién, cuándo y cómo deshacerlo", "R01, R03"],
    ["Material de respaldo", "Capturas desde el primer ensayo y vídeo de 3 min desde el 12-02", "R15"],
], [4.2, 9.4, 3.0])
pie_tabla("Tabla 20. Medidas preventivas.")

h2("3.2.5 Seguimiento y revisión")
p("La matriz de riesgos es un documento vivo. **Cada lunes**, al empezar la sesión, la revisamos los dos: se marcan los "
  "riesgos que ya no aplican (por ejemplo, R05 cuando el cable funcione), se cambia la probabilidad de los que han "
  "mejorado o empeorado y se añaden los nuevos. Cada cambio queda registrado:")
tabla(["Versión", "Fecha", "Cambio"], [
    ["1.0", "14-12-2026", "Versión inicial: 16 riesgos identificados y evaluados"],
    ["1.1", "21-12-2026", "[Pendiente: primera revisión semanal]"],
], [2.0, 3.0, 11.6])
pie_tabla("Tabla 21. Registro de revisiones de la matriz de riesgos.")

h1("Fuentes consultadas")
for f in (
    "Plantilla para la elaboración del Proyecto Intermodular (TFG), Digitech FP. Se ha usado como guía de los apartados.",
    "Capítulo 2 · Diseño del Proyecto (ACT1 RA2): objetivos OE1–OE8, tablas 1, 5, 10 y 11, y plan de rollback (2.4.3).",
    "Documentos del propio proyecto: PLAN-TFG.md (plan y riesgos iniciales) y calendario de clases del módulo 1713.",
    "Uso de IA: apoyo para ordenar el cronograma, redactar y dar formato a las tablas. Las fechas, el estado del proyecto "
    "y el reparto de tareas son del equipo, y todo el contenido ha sido revisado y puede explicarse.",
):
    viñeta(f)

SALIDA.parent.mkdir(parents=True, exist_ok=True)
doc.save(SALIDA)
print(SALIDA)
