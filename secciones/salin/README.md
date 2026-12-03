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

## 2. Fraude
| Campo | Detalle gerencial |
|---|---|
| **1. Producto o servicio** | Fraude |
| **2. Descripción** | *(Describir qué es y qué información muestra en 2–3 líneas ejecutivas)* |
| **3. Utilidad** | *(Qué decisiones de control, prevención o mitigación habilita)* |
| **4. Periodicidad** | *(Tiempo real / Diaria / Semanal / Mensual / Trimestral)* |
| **5. Qué datos se utilizan** | *(Principales fuentes, sistemas origen o tablas)* |
| **6. Usuarios / Gerencias que lo utilizan** | *(Vicepresidencias, gerencias o equipos usuarios)* |
| **7. Imagen del tablero** | Guardar en `./imagenes/fraude_tablero.png` |

![Tablero Fraude](./imagenes/fraude_tablero.png)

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
