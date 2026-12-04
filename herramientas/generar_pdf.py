"""Genera Brochure_Gerencial_Positiva.pdf: la pagina principal y las guias en un solo PDF.

Los enlaces del PDF abren las guias interactivas (HTML):
  - sin --base-url: rutas relativas a la carpeta donde queda el PDF (raiz del repo).
    Funcionan al abrir el PDF desde la carpeta sincronizada o descargada.
  - con --base-url https://servidor/brochure/: apuntan al sitio publicado por TI.

Uso:  python herramientas/generar_pdf.py [--base-url URL] [--salida archivo.pdf]
Requiere Microsoft Edge (o Chrome) y los paquetes pypdf y playwright
(pip install pypdf playwright; usa el Edge instalado, no descarga navegadores).
"""
import argparse
import io
import shutil
import sys
import tempfile
from pathlib import Path
from urllib.parse import unquote, urlsplit

from pypdf import PdfReader, PdfWriter
from pypdf.generic import ArrayObject, NameObject, TextStringObject

try:
    from playwright.sync_api import sync_playwright
except ImportError:
    sys.exit("Falta el paquete playwright: pip install playwright")

RAIZ = Path(__file__).resolve().parent.parent

# (archivo, marcador) en el orden del brochure
PAGINAS = [
    ("index.html", "Resumen gerencial (24 productos)"),
    ("secciones/salin/scg-poblacion.html", "Salin · Tablero SCG Población"),
    ("secciones/salin/fraude-vision360.html", "Salin · Fraude Visión 360"),
    ("secciones/salin/agentes-triage.html", "Salin · Agentes clínicos de IA"),
    ("secciones/cata/comparativo-siarp-bpo.html", "Cata · Comparativo SIARP vs. BPO"),
    ("secciones/cata/rutas-atencion.html", "Cata · Rutas de atención"),
    ("secciones/cata/datasets-etls.html", "Cata · Datasets y ETLs"),
    ("secciones/nelson/resumen_ejecutivo.html", "Nelson · MUSA, Gobierno de Datos y Datos P."),
    ("secciones/jesi/brochure_herramientas.html", "Jesi · Ecosistema de herramientas"),
    ("secciones/nidia/guia_ejecutiva_bsc_atel.html", "Gestión Estratégica · GIMI, ATEL y BSC"),
]

# Escalas que se prueban en las guias (como "Escala" en el dialogo de imprimir).
# A menor escala la hoja vertical recibe el diseno de escritorio (dos columnas)
# en vez del movil; se elige la que use menos hojas, y ante empate la mayor.
ESCALAS_GUIA = (0.78, 0.74, 0.70)
ESCALA_FIJA = {"index.html": 1.0, "brochure_herramientas.html": 1.0}


def abrir_navegador(pw):
    for canal in ("msedge", "chrome"):
        try:
            return pw.chromium.launch(channel=canal)
        except Exception:
            continue
    sys.exit("No se encontró Microsoft Edge ni Google Chrome.")


ABRIR_DESPLEGABLES = (
    "<script>document.addEventListener('DOMContentLoaded',function(){"
    "document.querySelectorAll('details').forEach(function(d){d.open=true;});});</script>"
    # Vistas en pestañas (guias de Salin): en el PDF se muestran todas
    "<style>@media print{.vista{display:grid !important;grid-template-columns:"
    "minmax(0,1.1fr) minmax(0,1fr);gap:28px;align-items:start;margin-bottom:20px}}</style>"
)


# Ajustes de impresion solo para el PDF (las paginas web no cambian):
# fichas horizontales en la pagina principal y guias mas compactas, sin hojas
# casi vacias.
CSS_INDEX = """<style>@media print{
@page{size:letter landscape;margin:7mm}
html{font-size:10px}
.hero{padding:18px 0 !important}
.main-content{padding-top:12px !important}
.kpi-grid{margin-bottom:12px !important}
footer{display:none !important}
.exec-list{display:block !important}
.exec-card{margin-bottom:8px;overflow:visible !important;display:grid !important;grid-template-columns:1.9fr 1fr !important;break-inside:avoid;page-break-inside:avoid}
.exec-card__body{padding:10px 14px;gap:6px}
.exec-card__head{padding-bottom:6px}
.exec-meta-grid{grid-template-columns:repeat(6,1fr) !important;gap:6px 14px}
.exec-meta-grid .field{grid-column:span 2 !important}
.exec-meta-grid .field:nth-child(1),.exec-meta-grid .field:nth-child(2){grid-column:span 3 !important}
.exec-card__visual{padding:8px 10px;border-left:1px solid #E1E5EA;justify-content:flex-start !important}
.exec-card__visual .field{width:100%;margin-top:4px}
.exec-card__caption a[href$=".md"]{display:none}
}</style>
<script>document.addEventListener('DOMContentLoaded',function(){
document.querySelectorAll('.exec-card').forEach(function(c){
var f=c.querySelectorAll('.exec-meta-grid .field')[5];
if(f){c.querySelector('.exec-card__visual').appendChild(f);}});});</script>"""
CSS_GUIA = """<style>@media print{
footer{display:none !important}
h1,h2,h3,h4{break-after:avoid;page-break-after:avoid}
img,figure,tr{break-inside:avoid}
}</style>
<script>
// Los bloques marcados "no partir" que ocupan mas de media hoja saltan a la
// siguiente y dejan la anterior casi vacia: a esos se les permite partirse.
window.addEventListener('load',function(){
document.querySelectorAll('body *').forEach(function(e){
var b=getComputedStyle(e).breakInside;
if((b==='avoid'||b==='avoid-page')&&e.offsetHeight>480){e.style.breakInside='auto';}});});
</script>"""
CSS_POR_PAGINA = {
    "index.html": CSS_INDEX,
    "brochure_herramientas.html": "",  # el triptico ya tiene su propia escala
}


def copia_para_imprimir(html, carpeta):
    """Copia temporal con los desplegables (<details>) abiertos.

    El <base> apunta al archivo original para que imagenes, scripts y enlaces
    sigan resolviendo contra la carpeta real del brochure.
    """
    texto = html.read_text(encoding="utf-8")
    extra = '<base href="%s">%s%s' % (
        html.as_uri(), ABRIR_DESPLEGABLES, CSS_POR_PAGINA.get(html.name, CSS_GUIA))
    i = texto.lower().find("<head>")
    if i < 0:
        return html
    texto = texto[: i + 6] + extra + texto[i + 6:]
    copia = carpeta / ("copia_" + html.name)
    copia.write_text(texto, encoding="utf-8")
    return copia


def imprimir(pagina_web, html, pdf):
    """Imprime html en pdf y devuelve el numero de hojas."""
    copia = copia_para_imprimir(html, pdf.parent)
    pagina_web.goto(copia.as_uri(), wait_until="load")
    pagina_web.wait_for_timeout(1500)  # graficos y fuentes
    escalas = (ESCALA_FIJA[html.name],) if html.name in ESCALA_FIJA else ESCALAS_GUIA
    mejor = None
    for escala in escalas:
        datos = pagina_web.pdf(
            format="Letter", scale=escala, print_background=True,
            prefer_css_page_size=True,
            margin={"top": "10mm", "bottom": "10mm", "left": "10mm", "right": "10mm"})
        hojas = len(PdfReader(io.BytesIO(datos)).pages)
        if mejor is None or hojas < mejor[0]:
            mejor = (hojas, datos)
    pdf.write_bytes(mejor[1])


def hoja_vacia(pagina):
    """Hoja sin texto ni imagenes (sobrante al final de algunas guias)."""
    if pagina.extract_text().strip():
        return False
    recursos = pagina.get("/Resources") or {}
    return not recursos.get("/XObject")


def destino(uri, base_url):
    """Convierte un file:/// dentro del repo en ruta relativa (o URL publicada)."""
    partes = urlsplit(uri)
    if partes.scheme != "file":
        return uri  # enlaces web externos se dejan igual
    ruta = Path(unquote(partes.path.lstrip("/")))
    try:
        rel = ruta.resolve().relative_to(RAIZ).as_posix()
    except ValueError:
        return None
    if rel.endswith(".md"):
        return None  # las fichas Markdown no sirven en el PDF
    frag = "#" + partes.fragment if partes.fragment else ""
    return (base_url.rstrip("/") + "/" if base_url else "") + rel + frag


def escribir(ruta, partes, sufijo):
    """Escribe un PDF con las secciones dadas, con un marcador por seccion."""
    writer = PdfWriter()
    for marcador, hojas in partes:
        inicio = len(writer.pages)
        for hoja in hojas:
            writer.add_page(hoja)
        writer.add_outline_item(marcador, inicio)
    writer.add_metadata({"/Title": "Brochure Gerencial — Positiva Compañía de Seguros" + sufijo,
                         "/Author": "Oficina de Estrategia y Desarrollo"})
    writer.page_mode = "/UseOutlines"
    with open(ruta, "wb") as f:
        writer.write(f)
    return len(writer.pages)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base-url", default="", help="URL donde TI publique el brochure")
    ap.add_argument("--salida", default=str(RAIZ / "Brochure_Gerencial_Positiva.pdf"))
    args = ap.parse_args()

    tmp = Path(tempfile.mkdtemp(prefix="brochure_pdf_"))
    pw = sync_playwright().start()
    navegador = abrir_navegador(pw)
    pagina_web = navegador.new_page()
    secciones = []  # (marcador, hojas)
    enlaces = {"interactivos": 0, "web": 0, "quitados": 0}
    try:
        for i, (archivo, marcador) in enumerate(PAGINAS):
            html = RAIZ / archivo
            pdf = tmp / ("%02d.pdf" % i)
            print("Imprimiendo", archivo)
            imprimir(pagina_web, html, pdf)
            hojas = []
            for pagina in PdfReader(str(pdf)).pages:
                if hoja_vacia(pagina):
                    continue
                anotaciones = pagina.get("/Annots")
                if anotaciones:
                    nuevas = []
                    for ref in anotaciones:
                        a = ref.get_object()
                        accion = a.get("/A")
                        uri = accion.get_object().get("/URI") if accion else None
                        if uri is None:
                            nuevas.append(ref)
                            continue
                        nuevo = destino(str(uri), args.base_url)
                        if nuevo is None:
                            enlaces["quitados"] += 1
                            continue
                        if nuevo != str(uri):
                            accion.get_object()[NameObject("/URI")] = TextStringObject(nuevo)
                            enlaces["interactivos"] += 1
                        else:
                            enlaces["web"] += 1
                        nuevas.append(ref)
                    pagina[NameObject("/Annots")] = ArrayObject(nuevas)
                hojas.append(pagina)
            secciones.append((marcador, hojas))
        completo = Path(args.salida)
        base = completo.with_suffix("")
        salidas = [
            (completo, secciones, ""),
            (Path(str(base) + "_Resumen.pdf"), secciones[:1], " · Resumen"),
            (Path(str(base) + "_Guias.pdf"), secciones[1:], " · Guías interactivas"),
        ]
        for ruta, partes, sufijo in salidas:
            total = escribir(ruta, partes, sufijo)
            print("PDF:", ruta.name, "·", total, "páginas")
    finally:
        navegador.close()
        pw.stop()
        shutil.rmtree(tmp, ignore_errors=True)
    print("Enlaces:", enlaces["interactivos"], "enlaces a guías interactivas ·",
          enlaces["web"], "enlaces web ·", enlaces["quitados"], "enlaces a fichas MD quitados")


if __name__ == "__main__":
    main()
