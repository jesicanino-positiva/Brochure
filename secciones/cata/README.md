# Guía Ejecutiva — Portafolio Analítico (Sección Cata)
**Audiencia:** Nuevos Vicepresidentes · **Positiva Compañía de Seguros S.A.**  
**Estándar visual:** [`Manual_de_Visualizacion.md`](../../docs/marca/Manual_de_Visualizacion.md) · **Alcance:** Resumen ejecutivo (máx. 3 hojas por tema) con datos disponibles, tableros, corte de información, ejemplos y preguntas gerenciales que responde cada solución.

---

## 1. Modelo Comparativo SIARP vs. BPO (BALU)

### Ficha Ejecutiva (7 Campos Obligatorios)

| # | Campo | Detalle gerencial |
|---|---|---|
| **1** | **Producto o servicio** | **Modelo Comparativo SIARP vs. BPO (Operador Logístico BALU)** — Tablero Looker Studio `Comparativo SIARP vs BPO_v1` y vistas de conciliación en BigQuery. |
| **2** | **Descripción** | Solución analítica automatizada en Google Cloud que contrasta diariamente, registro a registro y campo a campo, la información maestra de afiliaciones del sistema core **SIARP** frente a las bases operadas por el proveedor **BALU** (BPO), cubriendo **Empresas**, **Relaciones Laborales**, **Personas** y auditoría de volumen de **Sedes/Centros de Trabajo** *(entidad en fase de evaluación)*. |
| **3** | **Utilidad** | Permite controlar la calidad e integridad de los datos de afiliación entre Positiva y el BPO, identificar brechas críticas antes de que afecten el recaudo, la atención de siniestros o los reportes regulatorios, y hacer seguimiento semanal a la reducción de diferencias subsanadas conjuntamente con BALU. |
| **4** | **Periodicidad y corte de datos** | **Diaria** (extracción delta a las 06:00 a.m. COT y ejecución Dataform a las 06:20 a.m. COT; tablero disponible antes de las **08:00 a.m. COT** con corte del día) + **Reporte Semanal Ejecutivo** con balance de variaciones favorables/desfavorables. |
| **5** | **Qué datos se utilizan** | **SIARP (Capa Bronce → Plata):** `IG_GRAL_MA_EMPRESA`, `IG_GRAL_MA_PERSONA`, `IG_GRAL_MV_RELACION_LABORAL`, `IG_GCP_GRAL_MV_CONTRATO_PERSONA`, `IG_GRAL_MA_REPRESENTANTE_LEGAL`, `IG_GRAL_MA_SEDE_EMPRESA`, `IG_GRAL_MA_SUCURSAL_CENTRO`.<br>**BALU (Capa Bronce):** cargas diarias `IG_DIARIO_BALU_EMPRESAS`, `IG_DIARIO_BALU_PERSONA`, `IG_DIARIO_BALU_REL_LAB`, `IG_DIARIO_BALU_SEDE_EMPRESA_SUCURSAL`.<br>**Capa Oro (BigQuery):** tablas particionadas por fecha con **41 reglas activas** (11 de Empresas, 14 de Relaciones Laborales y 16 de Personas). |
| **6** | **Usuarios / Gerencias que lo utilizan** | **Gerencia de Afiliaciones**, **Oficina de Estrategia y Desarrollo (OYED)**, **Oficina de Tecnologías de la Información (OTI)**, Vicepresidencias misionales y equipo técnico de **BALU** (acceso de solo lectura en BigQuery para subsanación diaria). |
| **7** | **Imagen del tablero** | `./imagenes/comparativo_tablero.png` *(Vista: Reporte Semanal Ejecutivo sin datos personales expuestos).* |

![Tablero Comparativo SIARP vs. BPO (BALU)](./imagenes/comparativo_tablero.png)

### Vistas del Tablero y Alcance de Control
1. **Reporte Semanal Ejecutivo:** Resumen consolidado con semáforo de evolución (favorable/desfavorable) por entidad y top de reglas con mayor volumen, mayor aumento y mayor reducción de diferencias.
2. **Comparación de Volúmenes SIARP vs. BALU:** Auditoría diaria de conteos totales entre fuentes (ej. ~542,8 mil empresas, ~3,7 M relaciones laborales activas y ~3,3 M personas).
3. **Detalle Diario por Entidad (Empresas, Relaciones Laborales y Personas):** Serie histórica de diferencias, distribución por año de afiliación efectiva, ranking por regla y buscador de casos para gestión operativa de subsanación.

### Preguntas Gerenciales que Responde y Ejemplos Prácticos
- **¿Estamos reduciendo las brechas de información con el operador logístico BALU?**  
  *Ejemplo:* En el corte semanal (23–30 nov 2026), **Empresas** redujo diferencias en **-0,23%** (6.114 casos) y **Personas** en **-10,53%** (204.383 casos), mientras **Relaciones Laborales** alertó un alza de **+7,69%** (1.286.201 casos), enfocando la gestión inmediata en las reglas de mayor impacto.
- **¿Qué empresas o trabajadores activos en SIARP no figuran en BALU (o viceversa), poniendo en riesgo la cobertura o la facturación?**  
  *Ejemplo:* Las reglas **401** (1.225 empresas activas en SIARP no presentes en BALU) y **101 / 201** (relaciones laborales y personas activas en SIARP ausentes en el operador) permiten priorizar la sincronización diaria.
- **¿Existen inconsistencias en variables críticas de cotización o contratación (salario, tarifa, actividad económica, teletrabajo, fechas de contrato)?**  
  *Ejemplo:* El tablero cuantifica diferencias puntuales en **Fecha Inicio Vinculación** (regla 106), **Marcador de Teletrabajo** (regla 112), **Salario Mensual** (regla 105) y **Tarifa / Actividad Económica** (reglas 404 y 412), permitiendo a Afiliaciones y BALU corregir causa raíz antes del cierre mensual.

---

## 2. Rutas de Atención

### Ficha Ejecutiva (7 Campos Obligatorios)

| # | Campo | Detalle gerencial |
|---|---|---|
| **1** | **Producto o servicio** | **Analítica de Rutas de Atención y Alertas Tempranas de Siniestros** — Tablero Looker Studio `Analítica Rutas` y modelo integrado `SEGUIMIENTO_SINIESTRO` en BigQuery. |
| **2** | **Descripción** | Modelo analítico integral que reconstruye la trazabilidad completa de los siniestros laborales (AT/EP) desde el aviso (FURAT/FUREP), calificación de origen y gravedad, prestaciones asistenciales, facturación, incapacidades temporales (IT), rehabilitación integral hasta la calificación de Pérdida de Capacidad Laboral (PCL) y cierre, clasificando cada caso en **9 rutas de atención** y **10 alertas tempranas**. |
| **3** | **Utilidad** | Permite a la Alta Dirección y a la operación médica/ARL controlar la oportunidad en cada hito clínico y administrativo, contener el costo asistencial y los días de incapacidad, prevenir desviaciones (como incapacidades o prestaciones posteriores a PCL) y priorizar el seguimiento a siniestros críticos, crónicos, vitalicios y multi-siniestrados. |
| **4** | **Periodicidad y corte de datos** | **Diaria** (orquestación en Cloud Composer `rutas_atencion_diario` a las **12:00 a.m. COT** + extracciones delta SII-FA a las **06:00 a.m. COT**). Cobertura histórica acumulada **2004 – 2026** (corte al día anterior; ej. corte `03 dic 2026`: **3,5 B** pagado en facturas, **302,4 mil** empresas con siniestros y **2,1 M** personas siniestradas). |
| **5** | **Qué datos se utilizan** | **18+ tablas transaccionales de SIARP y SII-FA integradas en GCP:** Siniestros, FURAT, FUREP, Sin Formato, Calificación de Origen, Clasificación de Gravedad, Diagnósticos (CIE-10 y salud mental), Solicitudes, Detalle de Incapacidades (IT), Rehabilitación Integral y Causales de Cierre, Calificación PCL, Marcación Crónico/Vitalicio, Transacciones Operativas, CUPS, Facturación, Glosas, Pagos, Empresas y Personas. |
| **6** | **Usuarios / Gerencias que lo utilizan** | **Gerencia Médica**, **Vicepresidencia de Operaciones / ARL**, **Gerencia de Prestaciones Asistenciales y Económicas**, **Rehabilitación Integral**, **Oficina de Estrategia y Desarrollo (OYED)** y equipos de seguimiento y control de siniestralidad. |
| **7** | **Imagen del tablero** | `./imagenes/ruta_atencion_tablero.png` *(Vista: Seguimiento de Siniestros — indicadores agregados sin datos personales).* |

![Tablero Analítica Rutas de Atención](./imagenes/ruta_atencion_tablero.png)

### Vistas del Tablero, Clasificación de Rutas y Sistema de Alertas
- **6 Vistas en Looker Studio:** *(1)* Seguimiento Siniestro (resumen general, mapa municipal, origen y gravedad), *(2)* Control y Cierres (rehabilitación, integración laboral, citas, tiempos y costos promedio por gravedad/PCL), *(3)* Sector Económico (922 actividades y ocupaciones), *(4)* Diagnósticos y Trastornos (Top 10 CIE-10 y trastornos mentales), *(5)* Rutas (distribución de casos por ruta) y *(6)* Alertas (detalle operativo por alerta).
- **9 Rutas de Atención:** `Ruta 1` (sin PCL ni prestaciones, IT ≤ 15 días), `Ruta 2` (sin PCL, con prestaciones, IT < 30 días), `Ruta 3` (sin PCL, con prestaciones, IT > 30 días), `Ruta 4` (con PCL sin IT posterior), `Ruta 5` (con PCL, activo laboral y con IT posterior), `Ruta 6` (con PCL, no activo/desconocido y con IT posterior), `Ruta 7` (Vitalicios con demanda asistencial), `Ruta Monitoreo` (origen común/sin determinar/SOAT sin demanda) y `Marca Fallecido`.
- **10 Alertas Tempranas (`Alerta 0` a `Alerta 9`):** Multi-siniestrados (>3 eventos), sin FURAT/FUREP (>3 días), sin determinación de origen (>30 días), sin clasificación de gravedad (>3 días), sin ingreso a rehabilitación (>3 días), sin cierre de rehabilitación (según gravedad: 30/90/180 días), sin PCL (>30 días post-cierre), costos asistenciales por encima de umbrales por gravedad, prestaciones posteriores a PCL con PCL < 5% e incapacidades posteriores a PCL.

### Preguntas Gerenciales que Responde y Ejemplos Prácticos
- **¿Dónde se están generando cuellos de botella en la atención de siniestros y qué casos requieren intervención inmediata?**  
  *Ejemplo:* Las alertas detectan de forma automática **894 siniestros** con más de 3 días sin clasificación de gravedad (`Alerta 3`), **8.266 casos** sin ingreso oportuno a rehabilitación (`Alerta 4`) y **12.415 casos** pendientes de cierre de rehabilitación (`Alerta 5`).
- **¿Qué actividades económicas, diagnósticos y patologías concentran la mayor siniestralidad, días de incapacidad y costo médico?**  
  *Ejemplo:* El tablero identifica los sectores líderes (Construcción, Extracción de Hulla, Cultivo de Banano/Plátano, Hospitales), los diagnósticos más frecuentes (Contractura Muscular M624, Heridas de dedos S610, Contusión de rodilla S800) y el comportamiento de trastornos mentales (Reacción al estrés agudo F430, Trastornos de adaptación F432, Ansiedad y depresión F412).
- **¿Existen fugas de costo por incapacidades o prestaciones otorgadas después de la calificación de PCL?**  
  *Ejemplo:* La vista *Control y Cierres* y las `Alertas 8 y 9` visibilizan **13.740 casos** con incapacidades posteriores a PCL y permiten comparar costo promedio de factura y días de incapacidad entre casos con y sin PCL.

---

## 3. Datasets y Procesos ETL (Ejecución Diaria vs. Mensual)

### Ficha Ejecutiva (7 Campos Obligatorios)

| # | Campo | Detalle gerencial |
|---|---|---|
| **1** | **Producto o servicio** | **Catálogo Corporativo de Datasets y ETLs en GCP (Diarios y Mensuales)** — Tablero de control `Actualización Modelos` y arquitectura de ingesta en Cloud Composer, Dataform y BigQuery. |
| **2** | **Descripción** | Ecosistema estandarizado de tuberías de datos (ETLs) que extraen, transforman y disponibilizan la información transaccional de los sistemas core de Positiva (**SIARP**, **SISE**, **SII-FA**, **BALU** y archivos actuariales/regulatorios) en conjuntos de datos gobernados (Capas Bronce, Plata y Oro en BigQuery), diferenciados por su cadencia de ejecución **diaria** o **mensual**. |
| **3** | **Utilidad** | Garantiza una **única fuente de verdad** para toda la Compañía, brinda trazabilidad sobre el orden de ejecución y la frescura (corte) de cada modelo analítico, reduce reprocesos manuales entre gerencias y habilita el autoservicio analítico en Looker Studio y modelos de IA. |
| **4** | **Periodicidad y corte de datos** | **Esquema híbrido:**<br>• **ETLs Diarias (4 DAGs / pipelines):** Ejecución automática en madrugada (**12:00 a.m. – 06:25 a.m. COT**), corte a **día vencido / día en curso (D-0 / D-1)**.<br>• **ETLs Mensuales (17 modelos oficiales en tablero):** Ejecución escalonada durante el mes siguiente al cierre contable/operativo (ej. corte periodo `202610` / `202609` ejecutado entre el **3 y el 24 de noviembre**, **100,0%** de cumplimiento). |
| **5** | **Qué datos se utilizan** | Sistemas transaccionales **ISARL / SIARP** (Sybase ASE), **SISE** (recaudo/cartera/pólizas), **SII-FA** (prestaciones/facturación), cargas diarias del operador **BALU**, archivos planos regulatorios (**532 / 533 / Circular 035**) e insumos de **Actuaría**. |
| **6** | **Usuarios / Gerencias que lo utilizan** | **Todas las Vicepresidencias**, **Oficina de Estrategia y Desarrollo (OYED)**, **Gerencia Actuarial**, **Gerencia Financiera y de Recaudo**, **Gerencia de Afiliaciones**, **Gerencia Médica**, **Control de Gestión (SCG)**, **OTI** y equipos de analítica/BI. |
| **7** | **Imagen del tablero** | `./imagenes/datasets_tablero.png` *(Vista: Tablero Looker Studio `Actualización Modelos` con estado de ejecución de los 17 modelos mensuales).* |

![Tablero Actualización de Modelos y Datasets](./imagenes/datasets_tablero.png)

### Mapa Ejecutivo de ETLs: Ejecución Diaria vs. Ejecución Mensual

#### A. Procesos ETL de Ejecución DIARIA (Extracción Incremental / Delta y Operación Diaria)
| Pipeline / DAG | Horario (COT) | Tablas / Datasets principales | Modelos y Tableros que alimenta |
|---|---|---|---|
| **Extracciones Delta ISARL** (`extracciones_delta_isarl_prd`) | 06:00 a.m. | **Población (4):** Relaciones Laborales, Personas, Empresas, Contrato Persona.<br>**Comparativo (3):** Rep. Legal, Sede Empresa, Sucursal Centro.<br>**SII-FA / Rutas (5):** CUPS, Transacción Operativa, Facturas, Glosas, Pagos. | Comparativo SIARP vs. BALU, Rutas de Atención, consultas diarias de población y prestaciones. |
| **Extracciones Delta SISE** (`extracciones_delta_sise_prd`) | 06:00 a.m. | **Recaudo y Cartera (9):** Planilla ARP, PV Header, Tramo, Tipo Vinculador, Cartera Interés Mora, PVCOL, Cobranzas Header/Importe, Cartera Clientes. | Seguimiento diario de recaudo, cartera y cobranza. |
| **Rutas de Atención Diario** (`rutas_atencion_diario`) | 12:00 a.m. | **13 tablas de siniestralidad:** FURAT, FUREP, Siniestro, Sin Formato, PCL, Gravedad, Diagnósticos, Incapacidades IT, Origen, Solicitudes, Siniestro Modificado, Crónico/Vitalicio, Rehabilitación. | Tablero `Analítica Rutas` (6 vistas, 9 rutas y 10 alertas tempranas). |
| **Comparativo SIARP vs. BALU** (Dataform `produccion`) | 06:20 a.m. | Capas Plata (`ent_*`) y Oro (`IG_CMP_*_COMPARATIVO`, `IG_CMP_CONTEO_COMPARATIVO`, `IG_CMP_CONTEO_TABLAS_BASE`, `IG_CMP_RESUMEN_DIFERENCIAS`). | Tablero `Comparativo SIARP vs BPO_v1` y consumo directo de BALU. |

#### B. Procesos ETL de Ejecución MENSUAL (17 Modelos Oficiales en Tablero `Actualización Modelos`)
| Bloque Temático | Modelos Mensuales (Orden de ejecución oficial) | Ventana habitual de actualización |
|---|---|---|
| **Base Maestra y Población** | 1. `DIMENSIONES MENSUALES` · 2. `POBLACIÓN` · 3. `EXPUESTOS` · 12. `INVENTARIO EMPRESAS` · 23. `SCG POBLACIÓN` | Días 3 al 11 del mes |
| **Actuarial, Reservas y Siniestralidad** | 5. `IBNR` · 6. `SINIESTRALIDAD Y CONSTITUCIONES` · 8. `LRS` · 9. `RESERVA MATEMÁTICA` · 10. `MOVIMIENTO RESERVAS - CIRCULAR 035` · 20. `CARGA ARCHIVOS ACTUARIA` | Días 12 al 24 del mes |
| **Producción, Gestión y Reportes** | 7. `PRODUCCIÓN` · 13. `MUSA` · 14. `ALISSTA` · 15. `INFORME EJECUTIVO` | Días 3 al 18 del mes |
| **Archivos Planos Regulatorios** | 18. `ETL ARCHIVOS PLANOS 532` · 18. `ETL ARCHIVOS PLANOS 533` | Días 20 al 24 del mes |

*(Adicionalmente, en el ciclo mensual de operación BI se validan modelos complementarios como **Recaudo** y **Tasas ATEL**).*

### Preguntas Gerenciales que Responde y Ejemplos Prácticos
- **¿Con qué corte de información estoy tomando decisiones hoy en cada comité directivo?**  
  *Ejemplo:* El tablero `Actualización Modelos` permite verificar en segundos que los **17 modelos mensuales** tienen ejecución al **100,0%**, con su periodo exacto (`202610` / `202609`) y fecha exacta de actualización (ej. `POBLACIÓN` actualizada el 11 nov, `PRODUCCIÓN` el 18 nov, `RESERVA MATEMÁTICA` el 24 nov).
- **¿Qué decisiones puedo tomar con información diaria y cuáles requieren cierre mensual?**  
  *Ejemplo:* Para control operativo de afiliaciones (SIARP vs. BALU), gestión de alertas de siniestros (Rutas de Atención) y monitoreo de recaudo/cartera se cuenta con **insumos diarios (deltas)**; mientras que para estados técnicos, reservas matemáticas, IBNR, Circular 035, MUSA e Informe Ejecutivo se utiliza la **cadencia mensual consolidada**.
- **¿Cómo aseguramos que las cifras de las distintas vicepresidencias coincidan entre sí?**  
  *Ejemplo:* El orden estricto de dependencias (iniciando con `1. DIMENSIONES MENSUALES` y `2. POBLACIÓN` antes de `EXPUESTOS`, `SINIESTRALIDAD`, `PRODUCCIÓN` y `SCG`) garantiza que todas las áreas consuman exactamente los mismos maestros y cortes oficiales.
