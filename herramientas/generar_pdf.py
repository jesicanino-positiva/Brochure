"""Genera Brochure_Gerencial_Positiva.pdf: la pagina principal y las guias en un solo PDF.

Los enlaces del PDF abren las guias interactivas (HTML):
  - sin --base-url: rutas relativas a la carpeta donde queda el PDF (raiz del repo).
    Funcionan al abrir el PDF desde la carpeta sincronizada o descargada.
  - con --base-url https://servidor/brochure/: apuntan al sitio publicado por TI.

Uso:  python herramientas/generar_pdf.py [--base-url URL] [--salida archivo.pdf]
Requiere Microsoft Edge (o Chrome) y el paquete pypdf.
"""
import argparse
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path
from urllib.parse import unquote, urlsplit

from pypdf import PdfReader, PdfWriter
from pypdf.generic import ArrayObject, NameObject, TextStringObject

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

NAVEGADORES = [
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
]


def navegador():
    for ruta in NAVEGADORES:
        if os.path.exists(ruta):
            return ruta
    sys.exit("No se encontró Microsoft Edge ni Google Chrome.")


ABRIR_DESPLEGABLES = (
    "<script>document.addEventListener('DOMContentLoaded',function(){"
    "document.querySelectorAll('details').forEach(function(d){d.open=true;});});</script>"
    # Vistas en pestañas (guias de Salin): en el PDF se muestran todas
    "<style>@media print{.vista{display:grid !important;grid-template-columns:"
    "minmax(0,1.1fr) minmax(0,1fr);gap:28px;align-items:start;margin-bottom:20px}}</style>"
)


def copia_para_imprimir(html, carpeta):
    """Copia temporal con los desplegables (<details>) abiertos.

    El <base> apunta al archivo original para que imagenes, scripts y enlaces
    sigan resolviendo contra la carpeta real del brochure.
    """
    texto = html.read_text(encoding="utf-8")
    extra = '<base href="%s">%s' % (html.as_uri(), ABRIR_DESPLEGABLES)
    i = texto.lower().find("<head>")
    if i < 0:
        return html
    texto = texto[: i + 6] + extra + texto[i + 6:]
    copia = carpeta / ("copia_" + html.name)
    copia.write_text(texto, encoding="utf-8")
    return copia


def imprimir(exe, html, pdf, perfil):
    html = copia_para_imprimir(html, pdf.parent)
    cmd = [
        exe, "--headless=new", "--disable-gpu", "--no-first-run",
        "--user-data-dir=" + perfil, "--no-pdf-header-footer",
        "--run-all-compositor-stages-before-draw", "--virtual-time-budget=15000",
        "--print-to-pdf=" + str(pdf), html.as_uri(),
    ]
    subprocess.run(cmd, check=True, capture_output=True, timeout=180)
    if not pdf.exists() or pdf.stat().st_size == 0:
        sys.exit("No se pudo imprimir " + str(html))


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


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base-url", default="", help="URL donde TI publique el brochure")
    ap.add_argument("--salida", default=str(RAIZ / "Brochure_Gerencial_Positiva.pdf"))
    args = ap.parse_args()

    exe = navegador()
    tmp = Path(tempfile.mkdtemp(prefix="brochure_pdf_"))
    perfil = tmp / "perfil"
    writer = PdfWriter()
    enlaces = {"interactivos": 0, "web": 0, "quitados": 0}
    try:
        for i, (archivo, marcador) in enumerate(PAGINAS):
            html = RAIZ / archivo
            pdf = tmp / ("%02d.pdf" % i)
            print("Imprimiendo", archivo)
            imprimir(exe, html, pdf, str(perfil))
            inicio = len(writer.pages)
            for pagina in PdfReader(str(pdf)).pages:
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
                writer.add_page(pagina)
            writer.add_outline_item(marcador, inicio)
        writer.add_metadata({"/Title": "Brochure Gerencial — Positiva Compañía de Seguros",
                             "/Author": "Oficina de Estrategia y Desarrollo"})
        writer.page_mode = "/UseOutlines"
        with open(args.salida, "wb") as f:
            writer.write(f)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    print("PDF:", args.salida, "·", len(writer.pages), "páginas ·",
          enlaces["interactivos"], "enlaces a guías interactivas ·",
          enlaces["web"], "enlaces web ·", enlaces["quitados"], "enlaces a fichas MD quitados")


if __name__ == "__main__":
    main()
