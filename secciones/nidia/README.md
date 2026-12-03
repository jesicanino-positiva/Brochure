# Guía Ejecutiva — Gestión Estratégica y Misional (`Tableros GIMI` · `Informe Estadístico ATEL` · `BSC - Simple`)
**Audiencia:** Nuevos Vicepresidentes · **Positiva Compañía de Seguros S.A.**  
**Estándar visual:** [`Manual_de_Visualizacion.md`](../../docs/marca/Manual_de_Visualizacion.md) (`MIS_4_1_3_MA06` V04 · `#FF7500` / `#003145` · `Montserrat`)  
**Guía Interactiva Autocontenida:** [`guia_ejecutiva_bsc_atel.html`](./guia_ejecutiva_bsc_atel.html) · **Documento Completo:** [`Guia_Ejecutiva_BSC_SIMPLE_ATEL_2026.md`](./Guia_Ejecutiva_BSC_SIMPLE_ATEL_2026.md)

---

## 1. Tableros GIMI (Gestión de Gobierno, Inteligencia y Métricas de Información)

### Ficha Ejecutiva (7 Campos Obligatorios)

| # | Campo obligatorio | Detalle gerencial |
|---|---|---|
| **1** | **Producto o servicio** | **Tableros GIMI (Gestión de Gobierno, Inteligencia y Métricas de Información)** — [Abrir guía interactiva para directivos](./guia_ejecutiva_bsc_atel.html#sec-gimi) |
| **2** | **Descripción** | Portal oficial de analítica en Herramientas Positiva (`GCP`) donde se publican los **12 tableros corporativos** de consulta, organizados en 7 secciones (cifras de la industria e indicadores corporativos, MUSA, Accidentalidad y Enfermedad Laboral, VP Negocios, VP Operaciones, VP Técnica y Secretaría General), más la opción **Gemini** para tableros específicos de gerencias u oficinas. |
| **3** | **Utilidad** | Centraliza en un único portal institucional el insumo oficial de análisis para los diferentes procesos estratégicos, técnicos, comerciales, médicos y operativos de la Compañía sobre la bodega BigQuery (`020-POSITIVA ANALITDES`). |
| **4** | **Periodicidad y corte de datos** | **Diaria / Semanal / Mensual / Bajo demanda** (según el modelo analítico que alimenta cada tablero; los tableros basados en `MUSA` se actualizan a los **45 días**). |
| **5** | **Qué datos se utilizan** | Bodega corporativa en BigQuery alimentada por `SIARP`, `IAXIS`, `SISE / SISE1`, `SAP`, `SCG Afiliaciones`, `Gestor Documental / DOCUM`, Modelo de Costos y Rentabilidad `MUSA` y cifras gremiales de `Fasecolda`. |
| **6** | **Usuarios / Gerencias que lo utilizan** | **Todos los usuarios de Positiva** que requieran consultar los diferentes tableros para sus procesos ([ver guía unificada de solicitud de acceso en SGU](../jesi/brochure_herramientas.html#sgu)). |
| **7** | **Imagen del tablero** | `./imagenes/gimi_portal.png` *(Acceso a GIMI en Portal de Herramientas Positiva)* y `./imagenes/gimi_catalogo_tableros.png` *(selección de tableros GIMI en el formulario SGU)*. |

![Portal Herramientas Positiva - Acceso a GIMI](./imagenes/gimi_portal.png)

![Selección de tableros GIMI en el formulario SGU](./imagenes/gimi_catalogo_tableros.png)

*Nota: el formulario SGU aún muestra por separado algunos tableros que ya se integraron en el portal (por ejemplo, las vistas de MUSA y Estadísticas presidenciales, hoy dentro de `Tablero MUSA` e `Informe Estadístico ATEL`).*

### Catálogo Oficial de los 12 Tableros en GIMI + Opción Gemini
1. **Cifras de la industria e indicadores corporativos (3 tableros):** `Cifras del mercado: Fasecolda`, `Ciudades y ramos: Fasecolda` y `Tablero de control corporativo`.
2. **Modelo Unificado de Segmentación Analítica — MUSA (1 tablero, actualización a 45 días):** `Tablero MUSA` (pestañas *MUSA*, *Informe PyG*, *Secretarías*, *Descargar Sucursales* y *Análisis de Primas*).
3. **Cifras de Accidentalidad y Enfermedad Laboral (1 tablero):** `Informe Estadístico ATEL` (unifica los antiguos tableros de *Estadísticas Presidenciales* y *Tasas ATEL*).
4. **Vicepresidencia de Negocios (1 tablero):** `ChatBot`.
5. **Vicepresidencia de Operaciones (3 tableros):** `Modelo Predictivo de Cartera RL`, `SIARP - Operador Logístico` y `SCG - Afiliaciones`.
6. **Vicepresidencia Técnica (2 tableros):** `Rutas de atención` e `Indicadores Call Center médica`.
7. **Secretaría General (1 tablero):** `Gestión de Tutelas`.
8. **Opción `Gemini` en SGU:** Habilitada para solicitar acceso a **tableros específicos de una gerencia u oficina** que no aparecen en el listado general de los 12 tableros — [ver paso a paso unificado en el Módulo SGU](../jesi/brochure_herramientas.html#sgu-gemini).

### Preguntas Gerenciales que Responde y Ejemplos Prácticos
- **¿Cuáles son los 12 tableros corporativos publicados en GIMI para consulta transversal?**  
  *Ejemplo:* Desde el portal GIMI se consultan el **Tablero MUSA** (PyG, Secretarías, Sucursales y Análisis de Primas), las cifras gremiales de **Fasecolda** (mercado y ciudades/ramos), el **Informe Estadístico ATEL**, **SCG - Afiliaciones**, **Rutas de atención** y **Tutelas**.
- **¿Cómo solicito acceso en el SGU a un tablero general de GIMI o a un tablero propio de mi gerencia?**  
  *Ejemplo:* El paso a paso completo (catálogo de 12 tableros y opción **Gemini**) está centralizado en el [Módulo Unificado de Solicitud de Usuarios y Accesos (SGU)](../jesi/brochure_herramientas.html#sgu-gemini).

---

## 2. Tablero de Informe Estadístico ATEL *(Prioritario)*

### Ficha Ejecutiva (7 Campos Obligatorios)

| # | Campo obligatorio | Detalle gerencial |
|---|---|---|
| **1** | **Producto o servicio** | **Tablero de Informe Estadístico ATEL** *(Prioritario)* — [Abrir guía interactiva para directivos](./guia_ejecutiva_bsc_atel.html#sec-atel) |
| **2** | **Descripción** | Tablero interactivo en **GIMI / Looker** compuesto por **11 vistas** (1 resumen gerencial + 10 sábanas nominales con aproximadamente 792.000 registros históricos) que consolida al corte del **31 de octubre de 2026** un **promedio de 3.683.980,6 trabajadores afiliados** y la siniestralidad acumulada de **Accidentes de Trabajo (83.906 reportados / 78.699 calificados · 93,8%)**, **Enfermedad Laboral (2.219 reportados / 1.503 calificados · 67,7%)** y **AT Mortales (213 reportados / 155 calificados · 72,8%)**. |
| **3** | **Utilidad** | Habilita decisiones de prevención (P&P), control de siniestralidad, calificación de origen y seguimiento a las 3 tasas de incidencia ATEL del BSC por departamento, municipio, sector económico, actividad económica, empleador y mecanismo (incluyendo foco en *Caída de alturas* con 304 casos). |
| **4** | **Periodicidad y corte de datos** | **Mensual** (cierre al último día de cada mes, disponible 20 días después del cierre; último corte disponible: **31 de octubre de 2026**) y consulta **bajo demanda**. |
| **5** | **Qué datos se utilizan** | Promedio de trabajadores afiliados (`SCG / SIARP`), reportes de siniestros (`FURAT / FUREP`), radicaciones de siniestros y dictámenes de calificación laboral y médica. |
| **6** | **Usuarios / Gerencias que lo utilizan** | **Administradores de riesgos, gerentes y líderes BSC de Casa Matriz y Sucursales** (acceso vía portal **GIMI** previa solicitud en **SGU / Aranda**). |
| **7** | **Imagen del tablero** | `./imagenes/atel_tablero.png` *(Vista Ejecutiva Consolidada del Tablero de Informe Estadístico ATEL)*. |

![Tablero Informe Estadístico ATEL](./imagenes/atel_tablero.png)

### Vistas del Tablero (11 Vistas) y Puntos de Atención en la Actualización
- **Página 1 — Analítica Gerencial:** KPIs de **Promedio de Trabajadores Afiliados (`3.683.980,6`)**, AT, EL y Mortales (acumulado año `2026` vs. último corte `31 oct 2026`), evolución mensual ene–oct 2026, matriz departamental (330 registros) y desglose por sector económico.
- **Páginas 2 a 11 — 10 Sábanas Nominales Descargables:** Base Nominal por Corte (`165.699` reg.), AT Reportados (`316.739`), EL Reportados (`8.314`), AT Calificados Laborales (`293.598`), EL Calificados Pro (`6.232`), Mortales Reportados AT (`705`), Mortales Calificados Laborales AT (`528`), Mortales Reportados EL (`13`), Mortales Laborales Calificados EL (`4`) y Siniestros por Caída de Alturas (`304` casos con relato `DESCRIPCION_AT`).
- **Puntos de atención en la información actual:** (1) atributo `tamanioEmp` en `null` en la sábana nominal de la Pág. 2; (2) registros puntuales sin coordenadas o `FECHA_DICTAMEN`; (3) vistas detalladas (Págs. 3–10) que consolidan varias vigencias de ocurrencia; y (4) oportunidad de incorporar días de IT y costo asistencial por siniestro.

### Preguntas Gerenciales que Responde y Ejemplos Prácticos
- **¿Cuál es el promedio oficial de trabajadores afiliados y el volumen de siniestralidad ATEL en 2026?**  
  *Ejemplo:* Al corte del **31 de octubre de 2026**, Positiva registra un **promedio de 3.683.980,6 trabajadores afiliados** (`3.638.328` en el mes de octubre), con **83.906 AT reportados** (`78.699` calificados), **2.219 EL reportadas** (`1.503` calificadas) y **213 AT mortales reportados** (`155` calificados).
- **¿Qué departamentos y sectores económicos concentran la mayor población promedio y siniestralidad?**  
  *Ejemplo:* En población promedio lideran **Bogotá D.C. (`1.147.142,8`)**, **Antioquia (`328.461,1`)** y **Valle del Cauca (`253.000,7`)**. En accidentalidad AT lidera **Agricultura (`17.971` rep.)**; en Enfermedad Laboral lidera **Administración Pública (`597` rep.)**; y en mortalidad laboral lidera **Minas y Canteras (`67` rep. / `65` calif., con `49` en Extracción de Hulla)**.

---

## 3. Tableros BSC en el Aplicativo SIMPLE (Corporativo, Vicepresidencias/Oficinas y 28 Sucursales)

### Ficha Ejecutiva (7 Campos Obligatorios)

| # | Campo obligatorio | Detalle gerencial |
|---|---|---|
| **1** | **Producto o servicio** | **BSC - Simple** (Cuadro de Mando Integral en el aplicativo *Sistema Integrado de Monitoreo, Procesos y Planeación Estratégica*) — [Abrir guía interactiva para directivos](./guia_ejecutiva_bsc_atel.html#sec-bsc) |
| **2** | **Descripción** | Consolida **549 indicadores activos** del Plan Estratégico institucional en tres niveles: **36 indicadores corporativos** (`BSC-PRESIDENCIA-CORPORATIVO`), **14 adicionales de Vicepresidencias y Oficinas** (**50 en Casa Matriz**) y **499 indicadores en los 28 Tableros de Gestión de Sucursales** (25 sucursales con 19 indicadores y 3 sucursales —Amazonas, Chocó y San Andrés— con 8 indicadores). |
| **3** | **Utilidad** | Monitorea el cumplimiento de metas estratégicas y Acuerdos de Gestión mediante semaforización dinámica y análisis **HCA (Hecho – Causa – Acción)** para las **RAE (Reuniones de Análisis Estratégico)**. Para fortalecer la calidad de los análisis HCA en las sucursales, requiere que las Vicepresidencias y Gerencias de Casa Matriz compartan las bases nominales desagregadas que soportan cada corte. |
| **4** | **Periodicidad y corte de datos** | **Mensual** (16 en Corp. / 23 en Casa Matriz / 393 en Sucursales; los indicadores basados en MUSA se actualizan a los **45 días**), **Trimestral** (8 en Corp. / 9 en Casa Matriz / 106 en Sucursales), **Anual** (11 en Corp. / 16 en Casa Matriz), **Bimestral** (1) y **Semestral** (1). |
| **5** | **Qué datos se utilizan** | Estados Financieros, Modelo de Costos y Rentabilidad `MUSA` (actualización a **45 días**), Formato 407 SFC, Valoración de Inversiones, `SIARP`, `IAXIS`, `SISE`, `SAP`, `SCG Afiliaciones`, `Gestor Documental`, `Orion` y `PETI`. |
| **6** | **Usuarios / Gerencias que lo utilizan** | **Todos los usuarios de Positiva** pueden consultar los tableros, pero **quienes pueden actualizar y realizar los análisis HCA del tablero BSC son exclusivamente los Líderes BSC** (en Casa Matriz y en las 28 Sucursales). |
| **7** | **Imagen del tablero** | `./imagenes/bsc_simple_tablero.png` *(Tablero Corporativo)* y `./imagenes/bsc_sucursal_tablero.png` *(Tablero de Gestión Sucursal Santander)*. |

![Tablero BSC - Simple Corporativo](./imagenes/bsc_simple_tablero.png)

![Tablero BSC - Simple Sucursal Santander](./imagenes/bsc_sucursal_tablero.png)

### Vistas del Tablero, Información por Cortes y Diagnóstico HCA
1. **Cobertura del BSC en Casa Matriz (50 indicadores):**
   - **36 indicadores del Tablero `BSC-PRESIDENCIA-CORPORATIVO`:** distribuidos en Finanzas (8), Clientes (6), Procesos Internos (14) y Aprendizaje y Crecimiento (8).
   - **14 indicadores específicos de Vicepresidencias y Oficinas:** VP de Negocios (2), VP de Operaciones (1), VP Financiera (2), VP de Promoción y Prevención (2), VP Técnica (2), Oficina de Estrategia y Desarrollo (2), Oficina de Gestión Integral de Riesgos (2) y Oficina de Tecnologías de la Información (1).
2. **Información por Cortes en los 499 Indicadores de las 28 Sucursales:**
   - **Corte `Septiembre 2026` — 258 indicadores (51,7%):** ejecución comercial de primas (Total, ARL, Vida Individual, Vida Grupo, AP, Conmutación Pensional), Índice Combinado, Siniestralidad (Total, ARL, Vida) y Deterioro de Cartera. *(Los indicadores cuya fuente es el modelo MUSA se actualizan a los **45 días**).*
   - **Corte `Jul-Sep (2026)` [Trimestral T3] — 104 indicadores (20,8%):** incluye **Costo Promedio de Prestaciones Asistenciales** (28 sucursales), **Días Promedio de IT por Siniestro — Disminución de Días de IT** (actualizado a `Jul-Sep 2026` en las 28 sucursales), **Porcentaje de Retención de Clientes** (24 sucursales) y **Número de Intermediarios Productivos** (24 sucursales).
   - **Corte `Octubre 2026` — 84 indicadores (16,8%):** las 3 Tasas de Incidencia ATEL (AT calificados, EL calificados y Mortalidad calificada) en las 28 sucursales.
   - **Corte `Agosto 2026` — 50 indicadores (10,0%):** Calidad en la creación del alta del siniestro (`_019`) y Días promedio en la formalización del aviso del siniestro (`_020`) en las 25 sucursales estándar.
   - **Otros cortes específicos — 3 indicadores (0,6%).**
3. **Oportunidad de Mejora en los Análisis HCA (Hecho – Causa – Acción):**
   - Los análisis registrados actualmente en el módulo HCA de SIMPLE por las sucursales son descriptivos y no identifican la causa raíz debido a que **las Vicepresidencias y Gerencias de Casa Matriz cargan el dato agregado del indicador pero no comparten las bases nominales desagregadas** (por póliza, NIT, intermediario, factura o siniestro) que las sucursales requieren para sustentar la **Causa** y formular una **Acción** focalizada en las RAE.

### Preguntas Gerenciales que Responde y Ejemplos Prácticos
- **¿Cómo van los 36 indicadores corporativos de Presidencia y los 499 indicadores de las 28 Sucursales frente a sus metas?**  
  *Ejemplo:* En el tablero corporativo se monitorean metas clave como **Primas Emitidas ($6,28 billones)**, **Reserva Matemática ($421.751 millones)**, **Índice Combinado (98,9%)** y **Disponibilidad de Servicios TI (99,80%)**, mientras que en cada sucursal se evalúan sus 19 (u 8) indicadores de Acuerdos de Gestión.
- **¿Con qué corte se encuentran actualizados los indicadores de las sucursales en SIMPLE?**  
  *Ejemplo:* Las tasas ATEL están al corte **Octubre 2026** (84 ind.), los indicadores comerciales y de MUSA (que se actualiza a **45 días**) están a **Septiembre 2026** (258 ind.), y tanto **Costo Promedio Asistencial** como **Días Promedio de IT por Siniestro (Disminución de Días de IT)** se encuentran actualizados al trimestre **Jul-Sep (2026)** en las 28 sucursales.
- **¿Qué se requiere desde las Vicepresidencias de Casa Matriz para elevar la calidad de los análisis HCA de las sucursales?**  
  *Ejemplo:* Publicar junto a cada cierre mensual/trimestral la sábana nominal de soporte en GIMI/BigQuery para que los Líderes BSC de las 28 sucursales identifiquen qué empleadores, siniestros o pólizas explican la desviación del indicador.

---

## Gobernanza de Marca y Lista de Chequeo QA (`Manual_de_Visualizacion.md`)

- [x] **Paleta oficial:** Uso exclusivo de `tokens_marca.json` (`#FF7500` Naranja Positiva, `#003145` Azul Positiva Oscuro y escalas neutras).
- [x] **Tintas planas:** Sin degradados ni sombras paralelas en el logo ni en bloques corporativos.
- [x] **Tipografía única:** `Montserrat` (`400, 600, 700, 800`) con `tabular-nums` en todas las tablas y KPIs.
- [x] **Estructura institucional (Sección 4.5):** Marca Positiva Compañía de Seguros (≥ 144 px), sello *Vigilado SFC* vertical a la izquierda, 6 redes oficiales y cierre institucional Gobierno / Ministerio de Hacienda.
- [x] **Visto Bueno de Mercadeo:** Antes de divulgación externa, gestionar aprobación con la Gerencia de Mercadeo y Comunicaciones (`yefferson.bonilla@positiva.gov.co`, `olver.lopez@positiva.gov.co`).
