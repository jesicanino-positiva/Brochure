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

## 3. Agentes
| Campo | Detalle gerencial |
|---|---|
| **1. Producto o servicio** | Agentes |
| **2. Descripción** | *(Describir qué es y qué información o capacidades ofrece en 2–3 líneas ejecutivas)* |
| **3. Utilidad** | *(Cómo agiliza la operación o la toma de decisiones)* |
| **4. Periodicidad** | *(Tiempo real / Bajo demanda / Diaria)* |
| **5. Qué datos se utilizan** | *(Principales fuentes, bases de conocimiento o tablas)* |
| **6. Usuarios / Gerencias que lo utilizan** | *(Vicepresidencias, gerencias o equipos usuarios)* |
| **7. Imagen del tablero** | Guardar en `./imagenes/agentes_tablero.png` |

![Tablero Agentes](./imagenes/agentes_tablero.png)
