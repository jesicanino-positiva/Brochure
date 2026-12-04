# Brochure Gerencial — Portafolio de Modelos, Tableros y Herramientas
## Positiva Compañía de Seguros S.A.

**Objetivo:** Presentar un **resumen gerencial para los nuevos Vicepresidentes** que visibilice la información disponible en los distintos modelos, tableros y herramientas de la organización, qué datos se utilizan y cómo aportan a la toma de decisiones de cada gerencia, cumpliendo al 100% la identidad visual corporativa.

---

## Estructura Obligatoria por Producto o Servicio (7 Puntos)

Cada modelo, tablero, herramienta o proyecto de área documentado en este Brochure debe incluir exactamente estos **7 elementos** en lenguaje ejecutivo, claro y orientado a valor de negocio:

1. **Producto o servicio**
2. **Descripción**
3. **Utilidad** *(para la toma de decisiones y la operación)*
4. **Periodicidad** *(tiempo real, diaria, semanal, mensual, trimestral o bajo demanda)*
5. **Qué datos se utilizan** *(fuentes, tablas o insumos principales)*
6. **Usuarios / Gerencias que lo utilizan**
7. **Imagen del tablero** *(captura en alta resolución ubicada en `secciones/<responsable>/imagenes/`)*

---

## Documentación de Marca y Visualización (Obligatoria)

1. **[Manual de Manejo de Marca V04 (`MIS_4_1_3_MA06`)](./docs/marca/Manual_de_manejo_de_marca_V04.pdf)** — Documento institucional oficial (Versión 04, 01/11/2024).
2. **[Manual de Visualización](./docs/marca/Manual_de_Visualizacion.md)** — Reglas concretas de color (`#FF7500` / `#003145`), tipografía (`Montserrat`), logo, gráficos, co-branding, gobernanza y Checklist QA.
3. **[Tokens de Marca (`tokens_marca.json`)](./docs/marca/tokens_marca.json)** — Paletas y reglas en formato JSON para Looker, Python/Plotly y automatizaciones.
4. **[Hoja de Estilos (`positiva_brand.css`)](./docs/marca/positiva_brand.css)** — Variables CSS y componentes base listos para piezas web.

---

## Distribución de Responsabilidades

Detalle completo y guía de redacción ejecutiva en [`docs/plan/responsabilidades.md`](./docs/plan/responsabilidades.md).

| Responsable | Productos / Servicios asignados | Ficha de trabajo |
|---|---|---|
| **Salin** | SCG · Fraude · Agentes | [`secciones/salin/README.md`](./secciones/salin/README.md) |
| **Cata** | Comparativo · Ruta Atención · Data Sets | [`secciones/cata/README.md`](./secciones/cata/README.md) |
| **Nelson** | MUSA · GD · Datos P. | [`secciones/nelson/README.md`](./secciones/nelson/README.md) |
| **Jesi** | Herramientas: Looker · Antigravity · Google Skills (G9) · BigQuery · Cloud Storage | [`secciones/jesi/README.md`](./secciones/jesi/README.md) |
| **Gestión Estratégica y Misional** | BSC - Simple · **ATEL** *(prioritario)* | [`secciones/nidia/README.md`](./secciones/nidia/README.md) · [Guía Interactiva](./secciones/nidia/guia_ejecutiva_bsc_atel.html) |
| **Camilo** | Política IA · Gestores · Arquitectura | [`secciones/camilo/README.md`](./secciones/camilo/README.md) |
| **Proyectos de Áreas** | OGIR · Inversiones · Médica · VP - Negocios | [`secciones/proyectos-areas/README.md`](./secciones/proyectos-areas/README.md) |

---

## Cómo Contribuir

1. Abrir la ficha asignada en `secciones/<tu-nombre>/README.md` y diligenciar los **7 puntos gerenciales** por cada producto o servicio.
2. Guardar la captura de cada tablero en `secciones/<tu-nombre>/imagenes/<nombre>_tablero.png` (resolución recomendada `1920×1080` o `16:9`, sin datos sensibles expuestos si no corresponde y cumpliendo el [Manual de Visualización](./docs/marca/Manual_de_Visualizacion.md)).
3. Actualizar la ficha correspondiente en [`index.html`](./index.html) para que los nuevos Vicepresidentes puedan navegar el resumen gerencial completo con su imagen del tablero.
4. Antes de divulgación oficial externa, gestionar el **Visto Bueno** con la Gerencia de Mercadeo y Comunicaciones (`yefferson.bonilla@positiva.gov.co`, `olver.lopez@positiva.gov.co`).

---

## Versión PDF (para compartir en OneDrive / SharePoint)

El generador crea tres PDF, con marcadores por sección: `Brochure_Gerencial_Positiva.pdf` (completo: página principal + 9 guías), `Brochure_Gerencial_Positiva_Resumen.pdf` (solo la página principal) y `Brochure_Gerencial_Positiva_Guias.pdf` (solo las 9 guías). Las pestañas y filtros no funcionan en un PDF, por eso **cada ficha enlaza a su guía interactiva**:

- Los enlaces son relativos: funcionan cuando el PDF se abre **desde la carpeta del brochure** (sincronizada con OneDrive o descargada completa), junto a `index.html` y `secciones/`. Abierto desde la vista web de SharePoint/OneDrive, los enlaces no abren las guías.
- Para regenerarlo después de cambiar el contenido (requiere Microsoft Edge y `pip install pypdf playwright`; usa el Edge instalado):

  ```
  python herramientas/generar_pdf.py
  ```

- Cuando TI publique el brochure en un servidor interno, regenerarlo con la dirección definitiva para que los enlaces funcionen desde cualquier lugar:

  ```
  python herramientas/generar_pdf.py --base-url https://<servidor>/brochure/
  ```
