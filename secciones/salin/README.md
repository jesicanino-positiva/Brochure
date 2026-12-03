# Resumen Gerencial — Sección Salin
**Audiencia:** Nuevos Vicepresidentes · **Estándar visual:** [`Manual_de_Visualizacion.md`](../../docs/marca/Manual_de_Visualizacion.md)

---

## 1. Tablero SCG Población (Sistema de Control Gerencial)
| Campo | Detalle gerencial |
|---|---|
| **1. Producto o servicio** | Tablero SCG Población (`SCG`) — [Abrir guía interactiva para directivos](./scg-poblacion.html) |
| **2. Descripción** | Tablero del Sistema de Control Gerencial (SCG) que reúne en tres vistas (*Empleadores afiliados*, *Relaciones laborales* e *Independientes voluntarios*) la información oficial de empresas afiliadas, desafiliadas, nuevas, trasladadas y secretarías de gobierno, junto con el total de trabajadores (dependientes, independientes obligatorios Dec. 723 y voluntarios Dec. 1563) y el recaudo. |
| **3. Utilidad** | Permite a la Alta Dirección monitorear con cifra única y validada el crecimiento o pérdida de clientes, la concentración geográfica y en el top 10 de empleadores, el perfil de riesgo asegurado (tamaño × clase de riesgo I a V), la focalización de programas de P&P según perfil sociodemográfico/teletrabajo y el comportamiento del recaudo promedio de 12 meses. |
| **4. Periodicidad** | **Mensual** — Se actualiza el 5.º día hábil de cada mes (el recaudo presenta rezago de dos meses; para tendencias se usa el promedio de 12 meses). |
| **5. Qué datos se utilizan** | `GRAL_MA_EMPRESA` (estado y fecha de afiliación), `AFI_WF_NOVEDAD_EMPRESA` (nuevas tipo 50 y trasladadas tipo 51), `IG_GRAL_MV_RELACION_LABORAL` (relaciones laborales activas), `IG_GRAL_MA_PERSONA` (perfil sociodemográfico), `IG_SCG_MA_POLIZAS` (pólizas RL), **Modelo Recaudo**, **Modelo Inventario Empresas (PyP)** y **Modelo MUSA** (segmento). |
| **6. Usuarios / Gerencias que lo utilizan** | Alta Dirección, Vicepresidencias, Sucursales, Gerencia de Afiliaciones, Promoción y Prevención (P&P), Oficina de Estrategia y Desarrollo y OTI. Se consulta en **GIMI** con usuario corporativo GCP (previa solicitud en **ARANDA** a la Oficina de Estrategia y Desarrollo). |
| **7. Imagen del tablero** | Vista esquemática en `./imagenes/scg_tablero.svg` (o captura `./imagenes/scg_tablero.png`) y guía interactiva en [`./scg-poblacion.html`](./scg-poblacion.html) |

![Tablero SCG Población](./imagenes/scg_tablero.svg)

---

## 2. Proyecto de Fraude · Visión 360
| Campo | Detalle gerencial |
|---|---|
| **1. Producto o servicio** | Proyecto de Fraude · Visión 360 del ciclo del siniestro — [Abrir guía interactiva para directivos](./fraude-vision360.html) |
| **2. Descripción** | Solución analítica con dos rutas complementarias sobre **Afiliación, Siniestros, Incapacidades y Medicamentos**: **Ruta 1 (Modelo de anomalías)** que detecta comportamientos atípicos por proceso y contrasta origen, diagnóstico y PCL con un modelo de Machine Learning en un repositorio y tablero centralizado; y **Ruta 2 (Modelo de reglas)** con 7 consultas del tablero (`SIN`, `IT`, `MED`) y 6 reglas funcionales explícitas (`1A, 1B, 2A, 3, 4 y 5`), complementadas con estudios exploratorios (*accidentes deportivos con Isolation Forest* e *incapacidades en minería con Clustering*). |
| **3. Utilidad** | Protege los recursos de la administradora priorizando la capacidad investigativa de la **Oficina de Fraude** hacia los casos con mayores señales de riesgo y cruce entre procesos, con motivos trazables por alerta y exclusión de pagos por tutela. *(Una alerta prioriza la revisión; no constituye un fraude confirmado sin validación de la Oficina de Fraude).* |
| **4. Periodicidad** | **Operación continua / Por corte actualizado** — Modelo de anomalías operando con repositorio centralizado y tablero de mando; modelo de reglas funcionales y estudios exploratorios actualizados a **corte 2026** (entrega en Excel trazable). |
| **5. Qué datos se utilizan** | **SIARP** y **FURAT**: registros de afiliaciones (IBC, actividad, fechas de afiliación y tipos de documento NIT/CC), siniestros (origen, diagnóstico CIE-10, PCL, cargo/labor), prestaciones económicas (incapacidades temporales pagadas, duración acumulada y solicitante) y prestaciones asistenciales (medicamentos, IPS y autorizadores). |
| **6. Usuarios / Gerencias que lo utilizan** | **Oficina de Fraude** (usuaria principal y responsable de validar e investigar cada alerta), Vicepresidencias, Gerencia Médica, Gerencia de Afiliaciones, Operaciones ARL y áreas de Control. |
| **7. Imagen del tablero** | Vista esquemática en `./imagenes/fraude_tablero.svg` (o captura `./imagenes/fraude_tablero.png`) y guía interactiva en [`./fraude-vision360.html`](./fraude-vision360.html) |

![Proyecto de Fraude · Visión 360](./imagenes/fraude_tablero.svg)

---

## 3. Agentes Clínicos de IA — Triage de Siniestros
| Campo | Detalle gerencial |
|---|---|
| **1. Producto o servicio** | Triage de siniestros con agentes clínicos de IA (`POSORA`, `GALENO` y `RAMAZAI`) — [Abrir guía interactiva para directivos](./agentes-triage.html) |
| **2. Descripción** | Tres agentes clínicos basados en IA (Gemini en GCP) que apoyan la calificación inicial de accidentes de trabajo: **POSORA** sugiere el origen (profesional o común), **GALENO** propone el diagnóstico CIE-10 principal/secundarios y causa externa en doble pasada (ciega y auditora frente a IPS), y **RAMAZAI** estima la pérdida de capacidad laboral (PCL) clasificando el caso en 5 estados (*Calificada, Sin secuela, Prematura, Insuficiente, No aplica*). |
| **3. Utilidad** | Libera tiempo de lectura de expedientes para enfocar el criterio médico en el análisis clínico, prioriza los casos ambiguos o con evidencia incompleta, estandariza las calificaciones reduciendo variabilidad y reprocesos, revela brechas de calidad en el FURAT y asegura trazabilidad completa ante entes de control (Ministerio del Trabajo y Supersalud) manteniendo **validación médica humana en el 100 % de los casos**. |
| **4. Periodicidad** | **Continua por siniestro / Bajo demanda** — Actualmente las sugerencias se entregan por correo electrónico al equipo médico y próximamente se consultarán directamente dentro de **ISARL**. |
| **5. Qué datos se utilizan** | Información de accidentes laborales extraída de **ISARL** y dispuesta en tablas de solo lectura en **GCP** (con datos personales seudonimizados/enmascarados): relato y variables del **FURAT**, **relaciones laborales**, procedimientos en salud (**CUPS**), **incapacidades** (días sin duplicar solapes) y **rehabilitación**. |
| **6. Usuarios / Gerencias que lo utilizan** | **Equipo de Medicina Laboral / Gerencia Médica**, Vicepresidencias misionales y áreas de control/auditoría ARL. **Positiva** valida, aprueba y es dueña de la decisión final; **Wimbu SAS** actúa como aliado técnico en GCP (Contrato `0927-2026`). |
| **7. Imagen del tablero** | Vista esquemática en `./imagenes/agentes_tablero.svg` (o captura `./imagenes/agentes_tablero.png`) y guía interactiva en [`./agentes-triage.html`](./agentes-triage.html) |

![Triage de Siniestros con Agentes Clínicos de IA](./imagenes/agentes_tablero.svg)
