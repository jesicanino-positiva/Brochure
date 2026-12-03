# Guía Ejecutiva — Portafolio Analítico (Sección Cata)

**Audiencia:** Nuevos Vicepresidentes y Gerentes · **Positiva Compañía de Seguros S.A.**  
**Estándar visual:** [`Manual_de_Visualizacion.md`](../../docs/marca/Manual_de_Visualizacion.md)

**Guías interactivas HTML:**
- [1. Modelo Comparativo SIARP vs. BPO (BALU)](./comparativo-siarp-bpo.html)
- [2. Rutas de Atención y Alertas Tempranas de Siniestros](./rutas-atencion.html)
- [3. Bodega de Datos en GCP — Datasets y ETLs](./datasets-etls.html)

---

## 1. Modelo Comparativo SIARP vs. BPO (BALU)

### Ficha Ejecutiva (7 Campos Obligatorios)

| # | Campo | Detalle gerencial |
|---|---|---|
| **1** | **Producto o servicio** | **Modelo Comparativo SIARP vs. BPO (BALU)** — Tablero Looker Studio `Comparativo SIARP vs BPO_v1` y vistas de conciliación en BigQuery. |
| **2** | **Descripción** | Contrasta diariamente, registro a registro y campo a campo, la información maestra de afiliaciones del sistema core **SIARP** frente a las bases operadas por el proveedor **BALU** (BPO), cubriendo **Empresas**, **Relaciones Laborales** y **Personas** mediante **41 reglas activas** de calidad en GCP. |
| **3** | **Utilidad** | Permite controlar la calidad e integridad de los datos de afiliación entre Positiva y **BALU (BPO Actual)**, identificar brechas críticas antes de que afecten el recaudo, la atención de siniestros o los reportes regulatorios, y hacer seguimiento semanal a la reducción de diferencias subsanadas conjuntamente con BALU. |
| **4** | **Periodicidad** | **Diaria** (tablero disponible antes de las **08:00 a.m. COT** con corte del día) + **Envío por correo electrónico de Reporte Semanal Ejecutivo** con resumen de las variaciones semanales. |
| **5** | **Qué datos se utilizan** | **SIARP** (extracciones diarias: `IG_GRAL_MA_EMPRESA`, `PERSONA`, `RELACION_LABORAL`, `CONTRATO_PERSONA`, `REPRESENTANTE_LEGAL`, `SEDE_EMPRESA`, `SUCURSAL_CENTRO`) vs. **BALU** (cargas diarias: `IG_DIARIO_BALU_*`) en capas Bronce, Plata y Oro de BigQuery (**41 reglas activas:** 11 Empresas, 14 Relaciones Laborales y 16 Personas). |
| **6** | **Usuarios / Gerencias que lo utilizan** | **Gerencia de Afiliaciones y Novedades**, **Gerencia de Recaudo y Cartera**, **Gerencia Médica**, **Oficina de Estrategia y Desarrollo (OEYD)**, **Oficina de Tecnologías de la Información (OTI)** y equipo técnico de **BALU** (acceso de solo lectura en BigQuery para subsanación diaria). |
| **7** | **Imagen del tablero** | `./imagenes/comparativo_tablero_2.png` · [Abrir guía interactiva HTML](./comparativo-siarp-bpo.html) |

![Tablero Comparativo SIARP vs. BPO (BALU)](./imagenes/comparativo_tablero_2.png)

### Secciones del Tablero y Preguntas Gerenciales
- **Estructura en 6 secciones:** *(1)* Resumen semanal con Gemini (comparación contra semana anterior y variaciones con mayor/menor aumento), *(2)* Cifras Generales, *(3)* Diferencias Empresas, *(4)* Diferencias Relaciones Laborales, *(5)* Diferencias Personas y *(6)* Diferencias Sede Empresa *(en definición de llave `ID_SUCURSAL`)*.
- **Preguntas clave que responde:**
  - ¿Estamos reduciendo brechas con BALU? *(ej. en Empresas -0,23% y Personas -10,53% semanal, mientras RL alertó +7,69%)*.
  - ¿Qué empresas o trabajadores activos en SIARP faltan en BALU? *(reglas 401, 101 y 201)*.
  - ¿Hay diferencias en salario, tarifa, actividad económica, teletrabajo o fechas de vinculación? *(reglas 105, 412, 404, 112 y 106)*.

---

## 2. Rutas de Atención y Alertas Tempranas de Siniestros

### Ficha Ejecutiva (7 Campos Obligatorios)

| # | Campo | Detalle gerencial |
|---|---|---|
| **1** | **Producto o servicio** | **Rutas de Atención y Alertas Tempranas de Siniestros** — Tablero Looker Studio `Analítica Rutas` y modelo integrado `SEGUIMIENTO_SINIESTRO` en BigQuery. |
| **2** | **Descripción** | Reconstruye la trazabilidad integral de siniestros AT/EP desde FURAT/FUREP, origen y gravedad hasta prestaciones asistenciales, facturación, incapacidades (IT), rehabilitación y PCL, clasificando cada caso en **9 rutas de atención** y **10 alertas tempranas** en **6 vistas** de Looker Studio. |
| **3** | **Utilidad** | Detecta cuellos de botella en oportunidad médica y administrativa, controla costos asistenciales y días de incapacidad, previene fugas posteriores a PCL y prioriza casos críticos, crónicos, vitalicios y multi-siniestrados. |
| **4** | **Periodicidad** | **Diaria** (Información del siniestro, FURAT, FUREP, Calificación, Rehabilitación, entre otros) · **Mensual** (Cierre mensual de Diagnóstico y Rehabilitación). |
| **5** | **Qué datos se utilizan** | **18+ tablas de SIARP y SII-FA** integradas en BigQuery (`SEGUIMIENTO_SINIESTRO`): Siniestros, FURAT/FUREP, Origen, Gravedad, Diagnósticos CIE-10 y salud mental, Incapacidades IT, Rehabilitación, PCL, Crónico/Vitalicio, CUPS, Facturas, Glosas y Pagos. |
| **6** | **Usuarios / Gerencias que lo utilizan** | **Gerencia Médica**, **Vicepresidencia de Operaciones / ARL**, **Prestaciones Asistenciales y Económicas**, **Rehabilitación Integral** y **OEYD**. |
| **7** | **Imagen del tablero** | `./imagenes/ruta_atencion_tablero.png` · [Abrir guía interactiva HTML](./rutas-atencion.html) |

![Tablero Analítica Rutas de Atención](./imagenes/ruta_atencion_tablero.png)

### Vistas, Rutas, Alertas y Preguntas Gerenciales
- **6 Vistas en Looker Studio:** Seguimiento Siniestro, Control y Cierres, Sector Económico, Diagnósticos y Trastornos, Rutas y Alertas.
- **9 Rutas y 10 Alertas Tempranas (`Alerta 0` a `Alerta 9`):** seguimiento de oportunidad (FURAT/FUREP, origen, gravedad, ingreso y cierre de rehabilitación, PCL) y contención de costos (umbrales por gravedad, prestaciones e incapacidades posteriores a PCL).
- **Preguntas clave que responde:**
  - ¿Dónde hay cuellos de botella? *(ej. 894 casos >3 días sin gravedad, 8.266 sin ingreso a rehabilitación y 12.415 sin cierre)*.
  - ¿Qué sectores y diagnósticos concentran costo e incapacidad? *(Construcción, Minería de Hulla, Banano/Plátano, Hospitales; diagnósticos M624, S610, S800 y salud mental F430, F432, F412)*.
  - ¿Existen incapacidades o prestaciones posteriores a PCL? *(13.740 casos visibilizados para auditoría médica y financiera)*.

---

## 3. Datasets y ETLs Corporativos (Diarios y Mensuales)

### Ficha Ejecutiva (7 Campos Obligatorios)

| # | Campo | Detalle gerencial |
|---|---|---|
| **1** | **Producto o servicio** | **Datasets y ETLs Corporativos (Diarios y Mensuales)** — Bodega de Datos en Google Cloud Platform (GCP). |
| **2** | **Descripción** | Bodega de datos gobernada (**arquitectura Bronce/Plata/Oro**) que consolida, procesa y estandariza datos desde las bases transaccionales (**SIARP, SISE, SII-FA, BALU**, fuentes actuariales/regulatorias y archivos planos). Asegura una única fuente de verdad para la toma de decisiones (tableros de control), automatización (agentes), modelos analíticos predictivos y ejecución de cierres de cifras mensuales de la compañía (**17 modelos mensuales**), bajo un esquema de observabilidad permanente de pipelines diarios. |
| **3** | **Utilidad** | Asegura una única fuente de verdad entre Vicepresidencias, visibiliza el orden de dependencias y el corte exacto de cada modelo, evita reprocesos y habilita el autoservicio analítico. Además, es la fuente de información para los reportes a entes de control. |
| **4** | **Periodicidad** | **Diaria** (deltas de datos de población, afiliación SIARP y BALU, recaudo, rutas médicas, producción y SII-FA) · **Mensual** (**17 cierres mensuales** de la compañía y cierre mensual de rutas médicas). |
| **5** | **Qué datos se utilizan** | **11.825 M de registros** en más de **1.400 tablas**: **101 Tablas Diarias** (Población, Afiliación SIARP y BALU, Recaudo, Rutas médicas, Producción y SII-FA) y **570 Tablas Mensuales** (Dimensiones, Población, Expuestos, IBNR, Siniestralidad y Constituciones, Producción, LRS, Reserva Matemática, Circular 035, Inventario Empresas, MUSA, ALISSTA, Informe Ejecutivo, Estadísticas Presidenciales). Además de **11 tableros en Looker** generados por la Oficina. |
| **6** | **Usuarios / Gerencias que lo utilizan** | **Toda la compañía.** |
| **7** | **Imagen del tablero** | `./imagenes/datasets_tablero.png` · [Abrir guía interactiva HTML](./datasets-etls.html) |

![Tablero Actualización de Modelos y Datasets](./imagenes/datasets_tablero.png)

### Preguntas Gerenciales que Responde
- **¿Puede mi Vicepresidencia usar directamente la información de GCP?**  
  **Sí:** los equipos habilitados consultan datos gobernados en BigQuery (**+11.825 M de registros** en **+1.400 tablas**) y **11 tableros en Looker** sin reprocesos manuales, teniendo siempre en cuenta la **fecha de corte** disponible en cada tabla.
- **¿Qué puedo hacer con la información de la bodega?**  
  Cruzar datos de afiliación, recaudo, producción y siniestralidad bajo una única fuente de verdad para decisiones estratégicas, agentes IA, modelos predictivos y reportes a entes de control.
