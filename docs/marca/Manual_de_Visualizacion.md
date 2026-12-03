# Manual de Visualización de Datos y Piezas Digitales
## Positiva Compañía de Seguros S.A.

| Campo | Detalle |
|---|---|
| **Documento base** | Manual de Manejo de Marca V04 (`MIS_4_1_3_MA06`, Fecha: 01/11/2024) |
| **Versión del Manual de Visualización** | 1.0 |
| **Alcance** | Tableros (Looker / BI), visualizaciones web, brochures digitales, reportes ejecutivos, gráficos estadísticos, diagramas de arquitectura y presentaciones (`MIS_4_1_3_FR07`) |
| **Aprobación institucional de marca** | Gerencia de Mercadeo y Comunicaciones (`yefferson.bonilla@positiva.gov.co`, `olver.lopez@positiva.gov.co`) |

---

## 1. Propósito y Principios de Marca

Este manual traduce los lineamientos obligatorios del **Manual de Manejo de Marca V04 (`MIS_4_1_3_MA06`)** a reglas concretas para el diseño y construcción de **todas las visualizaciones** del proyecto *Brochure de Herramientas y Soluciones de la Organización* y de los tableros analíticos que lo acompañan.

Toda visualización debe reflejar los **5 atributos oficiales de la marca Positiva** (Sección 4, pág. 6):

1. **Familiar:** Comunicación clara, directa y con lenguaje accesible que permita entender métricas y herramientas sin jerga innecesaria.
2. **Cercana:** Diseño empático, ordenado y fácil de navegar en plataformas digitales.
3. **Colombiana:** Enfoque en el impacto real para los colombianos y las áreas de la Compañía (formatos numéricos y de fecha locales cuando aplique).
4. **Amable:** Jerarquía visual limpia, sin saturación, que guíe la lectura con naturalidad.
5. **Positiva:** Actitud optimista, innovadora y orientada a soluciones. **Regla estricta (Sección 6.4, pág. 23):** *Ninguna imagen, gráfico ni texto debe transmitir mensajes negativos, tristes, grises o fríos.*

---

## 2. Sistema Oficial de Color para Visualizaciones

Fuente: **Sección 5.8 Color corporativo** (pág. 15).

### 2.1 Colores Principales

| Nombre oficial | HEX (Web / BI) | Pantone® | CMYK | RGB (Manual) | Uso principal en visualizaciones |
|---|---|---|---|---|---|
| **Naranja Positiva** | `#FF7500` | `2018 C` | `0 / 65 / 100 / 0` | `225 / 117 / 0` *(ver nota)* | Color corporativo principal: encabezados, serie protagonista, KPIs clave, botones CTA, acentos y bordes de énfasis. |
| **Azul Positiva Oscuro** | `#003145` | Complementario | — | `0 / 49 / 69` | Color complementario principal: textos de títulos y subtítulos, serie secundaria principal, barras de navegación, ejes y encabezados de tabla. |
| **Blanco Puro** | `#FFFFFF` | — | `0 / 0 / 0 / 0` | `255 / 255 / 255` | Fondo principal preferido para lienzos, tarjetas y versión en positivo del logo. |

> **Nota técnica de estandarización digital:** En la página 15 del Manual V04 aparece el código hexadecimal `#FF7500` (equivalente a RGB `255, 117, 0`) junto a la referencia RGB `225, 117, 0`. Para garantizar consistencia total entre web, Looker, Python y PowerPoint, **en todo entorno digital se estandariza `#FF7500`** como valor único de Naranja Positiva.

### 2.2 Escalas Oficiales de Variación (Paleta Completa)

#### Gama Cálida — Variaciones de Naranja Positiva
Usar para destacar el foco principal, series prioritarias o escalas secuenciales de énfasis:

| Token | HEX | Uso sugerido |
|---|---|---|
| `--positiva-orange-900` | `#FF4500` | Alerta cálida / valor máximo en escala naranja |
| `--positiva-orange-800` | `#FF5500` | Hover de botones / énfasis intenso |
| `--positiva-orange-700` | `#FF6500` | Serie categórica cálida 2 |
| `--positiva-orange-500` | `#FF7500` | **Naranja Positiva (Principal)** |
| `--positiva-orange-400` | `#FF8000` | Serie cálida intermedia |
| `--positiva-orange-300` | `#FF8500` | Acentos suaves / áreas sombreadas |
| `--positiva-orange-200` | `#FF9000` | Serie cálida secundaria |
| `--positiva-orange-100` | `#FF9500` | Valor inicial en escala secuencial cálida |

#### Gama Fría / Neutra — Variaciones del Complementario (`#003145`)
Usar para estructura, contexto, series comparativas, grillas y textos:

| Token | HEX | Uso sugerido |
|---|---|---|
| `--positiva-slate-50` | `#EDEFF2` | Fondo secundario de página, filas alternas de tabla, tarjetas suaves |
| `--positiva-slate-100` | `#E1E5EA` | Líneas de cuadrícula (gridlines), bordes de tarjetas, divisores |
| `--positiva-slate-200` | `#B3C0C9` | Datos de referencia / contexto inactivo / bordes de inputs |
| `--positiva-slate-400` | `#627887` | Texto secundario, etiquetas de ejes, notas al pie |
| `--positiva-slate-500` | `#496271` | Serie comparativa terciaria, subtítulos de apoyo |
| `--positiva-slate-700` | `#224459` | Serie comparativa secundaria |
| `--positiva-slate-800` | `#1F4259` | Encabezados secundarios, textos destacados |
| `--positiva-slate-900` | `#1B3B51` | Textos principales de lectura |
| `--positiva-navy` | `#003145` | **Azul Positiva Oscuro (Complementario Principal)** |

### 2.3 Secuencias Recomendadas para Gráficos

1. **Serie única (1 variable):** `#FF7500` (o `#003145` si es un gráfico de contexto junto a un KPI en naranja).
2. **Comparación de 2 series (Actual vs. Meta / Propio vs. Referencia):**
   - Serie protagonista: `#FF7500`
   - Serie de referencia/comparación: `#003145` (o `#B3C0C9` para contexto histórico).
3. **Paleta categórica ordenada (hasta 6 categorías):**
   `#FF7500` → `#003145` → `#496271` → `#FF9500` → `#224459` → `#B3C0C9`
   *(Si una gráfica requiere más de 6 categorías, agrupar los valores menores en "Otros" con `#B3C0C9` en lugar de introducir colores externos a la marca).*
4. **Escala secuencial neutra (mapas de calor / coropléticos):**
   `#EDEFF2` → `#B3C0C9` → `#627887` → `#224459` → `#003145`
5. **Escala secuencial de énfasis (intensidad alta):**
   `#EDEFF2` → `#FF9500` → `#FF8000` → `#FF7500` → `#FF4500`
6. **Escala divergente (negativo / neutro / positivo):**
   `#003145` → `#627887` → `#EDEFF2` → `#FF9000` → `#FF4500`

### 2.4 Reglas Estrictas de Color y Contraste

- **Tintas planas (Secciones 5.4 y 5.7, págs. 11 y 14):** El logo y los bloques corporativos deben usar **colores planos, sin degradados**. En gráficos de barras, tortas/donas y tarjetas, evitar degradados decorativos que distorsionen la lectura.
- **Fondos permitidos:** Preferir siempre **fondo blanco (`#FFFFFF`)** o gris claro neutro (`#EDEFF2`). Evitar fondos oscuros/negros salvo en encabezados institucionales controlados o bloques de contraste con `#003145`.
- **Contraste WCAG AA:**
  - Texto sobre `#FFFFFF` o `#EDEFF2`: usar `#003145` o `#1B3B51` (cuerpo) y `#627887` (etiquetas secundarias). **No usar `#FF7500` para párrafos largos de texto pequeño** sobre blanco (reservarlo para títulos grandes en negrita ≥ 18 pt, KPIs, íconos y acentos).
  - Texto sobre `#FF7500`: usar exclusivamente `#FFFFFF` en peso Semibold o Bold (nunca negro sobre naranja; el uso negro sobre naranja está reservado exclusivamente a fachadas según Sección 5.11, pág. 18).
  - Texto sobre `#003145`: usar `#FFFFFF` o `#EDEFF2`.

---

## 3. Tipografía Corporativa

Fuente: **Sección 6.1 Tipografía corporativa** (pág. 20).

### 3.1 Familias Oficiales

| Tipografía | Uso obligatorio | Regla de restricción |
|---|---|---|
| **Montserrat** | **Única familia para toda composición de textos** en visualizaciones, dashboards, web, brochures, gráficos, tablas y presentaciones. Pesos recomendados: `Regular (400)`, `SemiBold (600)`, `Bold (700)`, `ExtraBold (800)` y `Condensed` cuando el espacio en ejes sea reducido. | Mantener neutralidad visual y alta legibilidad. En plataformas donde no esté instalada localmente, cargar desde Google Fonts (`Montserrat`) con respaldo `Arial, sans-serif`. |
| **ITC Giovanni Std** | **Exclusiva para la construcción del logotipo** `POSITIVA COMPAÑÍA DE SEGUROS`. | **PROHIBIDO** usarla en títulos de gráficos, párrafos, tablas, botones o etiquetas de datos. |

### 3.2 Jerarquía Tipográfica para Visualizaciones

| Elemento | Fuente y Peso | Tamaño (Web / BI) | Tamaño (Presentación) | Color |
|---|---|---|---|---|
| **Título de tablero / portada** | Montserrat Bold (700) / ExtraBold (800) | `24–32 px` | `24–28 pt` | `#FF7500` o `#003145` |
| **Título de visualización / tarjeta** | Montserrat Bold (700) | `16–18 px` | `14–16 pt` | `#003145` |
| **Subtítulo / unidad de medida** | Montserrat Regular (400) | `12–13 px` | `10–11 pt` | `#627887` |
| **Valor de KPI (cifra principal)** | Montserrat Bold (700) *(tabular-nums)* | `28–36 px` | `28–36 pt` | `#003145` o `#FF7500` |
| **Etiquetas de ejes y leyendas** | Montserrat Regular (400) / SemiBold (600) | `11–12 px` | `9–10 pt` | `#496271` |
| **Etiquetas de datos (data labels)** | Montserrat SemiBold (600) *(tabular-nums)* | `11–12 px` | `9–10 pt` | `#1B3B51` |
| **Cuerpo de texto / descripciones** | Montserrat Regular (400) | `14–15 px` | `11–12 pt` | `#1B3B51` |
| **Notas al pie / fuente de datos** | Montserrat Regular (400) | `10–11 px` | `8–9 pt` | `#627887` |

> **Buenas prácticas numéricas:** Activar siempre números tabulares (`font-variant-numeric: tabular-nums`) en tablas y KPIs para que las columnas de cifras queden alineadas verticalmente.

---

## 4. Uso del Logo, Isotipo y Elementos Institucionales

Fuente: **Secciones 5.1 a 5.11, 6.2, 6.3, 6.5 y 8** (págs. 7–18, 21–24, 28–31).

### 4.1 Versiones y Elección del Imagotipo

- **Versión vigente:** Utilizar únicamente el imagotipo **2015 – Actual** (Sección 5, pág. 7). Está prohibido usar versiones anteriores (2008–2014).
- **Imagotipo Horizontal (Preferido):** Proporción base `1X` (isotipo) + `3X` (logotipo `POSITIVA` + complementario `COMPAÑÍA DE SEGUROS`). Debe ser la opción por defecto en encabezados de tableros, páginas web y presentaciones (Sección 5.1, pág. 8).
- **Imagotipo Vertical (Excepcional):** Proporción `4X` ancho × `3X` alto. Usar **únicamente** cuando el formato tenga tendencia vertical marcada o deba convivir con otros logos que resten visibilidad al horizontal (Sección 5.5, pág. 12).
- **Complementario obligatorio:** Siempre conservar la frase **"Compañía de Seguros"** en su proporción original.

### 4.2 Área de Reserva y Tamaños Mínimos

| Regla | Imagotipo Horizontal | Imagotipo Vertical | Referencia |
|---|---|---|---|
| **Área de reserva** | Medida de la letra **"O"** de *Positiva* libre por los 4 lados | Medida de la letra **"O"** de *Positiva* libre por los 4 lados | Secc. 5.3 y 5.6 (págs. 10, 13) |
| **Tamaño mínimo digital** | **144 px** de ancho | **74 px** de ancho | Secc. 5.9 (pág. 16) |
| **Tamaño mínimo impreso** | **2,5 cm** de ancho | **1,5 cm** de ancho | Secc. 5.9 (pág. 16) |

*Ningún título, filtro, borde o gráfico puede invadir el área de reserva del logo.*

### 4.3 Versiones de Color y Fondos Permitidos (Secciones 5.4, 5.7 y 5.11)

- **Positivo (logo naranja `#FF7500`):** Usar **únicamente sobre fondos claros** (preferiblemente `#FFFFFF`).
- **Negativo (logo blanco `#FFFFFF`):** Usar **preferiblemente sobre fondo Naranja Positiva `#FF7500`**.
- **Sobre fotografía:** Solo si el color y nivel de detalle no comprometen la legibilidad.
- **Versión opcional (negro/gris):** Requiere aprobación previa de la Gerencia de Mercadeo y Comunicaciones.
- **Logo negro sobre naranja o naranja sobre negro:** **PROHIBIDO** en digital y documentos (solo permitido en fachadas, pág. 18).
- **Otros fondos de color (verde, azul, rojo, café, etc.):** **PROHIBIDOS**, salvo campañas institucionales especiales aprobadas (p. ej. responsabilidad social).

### 4.4 Usos Prohibidos del Logo y del Isotipo (Secciones 5.10 y 6.2)

Queda estrictamente prohibido:
1. Usar versiones en policromía o con degradados.
2. Cambiar los colores corporativos.
3. Aplicar sombras paralelas (`drop-shadow`), brillos o biseles.
4. Deformar o estirar desproporcionadamente.
5. Reemplazar la tipografía `ITC Giovanni Std` del logotipo.
6. Cambiar la ubicación o el tamaño relativo del isotipo respecto al logotipo.
7. Rotar o inclinar la marca o el isotipo.
8. Alterar, intervenir con gráficos externos o aplicar texturas al interior del isotipo.

> **Isotipo independiente (Sección 6.2, pág. 21):** Puede usarse (por ejemplo, como favicon o ícono de navegación) sin rotarlo ni alterarlo, siempre que **predomine el uso del logo completo** en la pieza o conjunto de piezas.

### 4.5 Estructura Visual de 4 Elementos (Piezas Institucionales / Externas)

Según la **Sección 6.5 (pág. 24)**, toda pieza gráfica institucional (portadas de brochure, informes externos, infografías descargables) debe respetar los **4 elementos fundamentales**:

1. **Presencia de Marca:** Imagotipo *Positiva Compañía de Seguros* en el encabezado.
2. **Logo Vigilado:** *"Vigilado Superintendencia Financiera de Colombia"* ubicado **siempre en el costado izquierdo en posición vertical**.
3. **Redes Sociales Oficiales (Sección 7.1, pág. 26):**
   - Facebook: `Positiva Compañía de Seguros` / `PositivaPrevención`
   - X (Twitter): `@Positivacol`
   - Instagram: `Positivacol` / `Positiva.prevención`
   - LinkedIn: `Positiva Compañía de Seguros` / `Positiva Prevención`
   - YouTube: `Positiva Colombia`
   - TikTok: `@positivaseguros`
4. **Cierre Institucional:** **Logo Gobierno – Ministerio de Hacienda** (Sección 8.3, pág. 31), indivisible y respetando su área de reserva.

> **Slogan (Sección 6.3, pág. 22):** El uso del tag *"La Aseguradora de Todos los Colombianos"* es **exclusivo de la Gerencia de Mercadeo y Comunicaciones**. No incluirlo en visualizaciones ni brochures sin autorización explícita.

### 4.6 Co-Branding con Herramientas Tecnológicas (Sección 8, págs. 28–30)

Al presentar herramientas de terceros en el Brochure (Looker, BigQuery, Cloud Storage, Google Skills, Antigravity):
- **Cuando encabeza Positiva (Sección 8.1):** El logo de Positiva va **siempre a la izquierda** en la parte superior, y el logo aliado/herramienta a la derecha, respetando el área de reserva de ambos.
- **Cuando Positiva firma junto a otra marca (Sección 8.2):** El logo de Positiva va a la derecha, precedido por el logo aliado.
- Nunca alterar los logotipos de terceros ni sobreponerlos sobre el logo de Positiva.

---

## 5. Estándares por Tipo de Visualización de Datos

Para asegurar claridad, rigor analítico y coherencia con la identidad Positiva:

### 5.1 Tarjetas de KPI (Scorecards)
- Fondo `#FFFFFF`, borde superior de énfasis de `3–4 px` en `#FF7500` (KPI principal) o `#003145` (KPI de soporte), borde perimetral `#E1E5EA` de `1 px`.
- Estructura vertical: Etiqueta en `Montserrat SemiBold 12 px` (`#627887`) → Cifra en `Montserrat Bold 28–36 px` (`#003145`) → Variación o contexto en `12 px`.
- Máximo **4 a 6 tarjetas KPI** por fila para evitar saturación.

### 5.2 Gráficos de Barras y Columnas
- Ordenar siempre de mayor a menor (salvo categorías con orden natural como meses o rangos).
- Comenzar el eje numérico siempre en **cero (0)**.
- Usar `#FF7500` para la serie principal o la barra que se desea resaltar, y `#003145` o `#B3C0C9` para el resto.
- Líneas de cuadrícula horizontales sutiles en `#E1E5EA`; eliminar bordes innecesarios y fondos con ruido.
- Preferir **barras horizontales** cuando los nombres de categoría tengan más de 12 caracteres (ej. nombres de áreas o herramientas).

### 5.3 Gráficos de Líneas y Series de Tiempo
- Grosor de línea principal: `2.5–3 px` en `#FF7500`; línea de comparación/meta en `#003145` (continua o punteada).
- Máximo **4 series** por gráfico; si hay más, usar *small multiples* (paneles pequeños).
- Etiquetar directamente el punto final o usar leyendas superiores alineadas a la izquierda.

### 5.4 Gráficos de Dona / Anillo (Proporciones)
- Usar solo para **2 a 5 categorías** que sumen 100%. Nunca usar gráficos 3D ni tortas explotadas.
- Mostrar el total o porcentaje protagonista en el centro del anillo en `Montserrat Bold` (`#003145`).

### 5.5 Tablas de Datos y Matrices
- Encabezado con fondo `#003145` y texto `#FFFFFF` en `Montserrat SemiBold 12–13 px` (o fondo `#EDEFF2` con texto `#003145` para tablas ligeras).
- Filas alternas en `#FFFFFF` y `#EDEFF2`, divisores horizontales de `1 px` en `#E1E5EA`.
- Textos alineados a la izquierda; números y porcentajes alineados a la derecha con `tabular-nums`.

### 5.6 Diagramas de Arquitectura y Flujos (Camilo / Jesi / Nelson)
- Cajas principales en `#FFFFFF` con borde `#003145` (`1.5 px`) y encabezado o acento `#FF7500`.
- Conectores/flechas en `#496271` o `#627887`; flujo principal destacado en `#FF7500`.
- Tipografía estrictamente `Montserrat`, íconos limpios y consistentes.

### 5.7 Estilo Fotográfico e Ilustraciones (Sección 6.4, pág. 23)
- Si se incluyen fotografías (empresarial, familiar o negocios), deben reflejar **momentos positivos**, trabajo en equipo, bienestar, actitud alegre y **rostros latinos en ambientes cercanos**.
- Prohibidas imágenes grises, frías, tristes o con estética sombría.

---

## 6. Guía Rápida por Herramienta de Implementación

| Herramienta | Cómo aplicar este manual |
|---|---|
| **Web / HTML / Brochure** | Importar [`positiva_brand.css`](./positiva_brand.css) y la fuente Google Fonts `Montserrat` (`400;600;700;800`). Usar exclusivamente las variables `--positiva-*`. |
| **Looker / Looker Studio** | Configurar el tema del tablero con paleta primaria `#FF7500`, secundaria `#003145`, secuencia `#FF7500, #003145, #496271, #FF9500, #224459, #B3C0C9`, fuente `Montserrat`, fondo de página `#EDEFF2` y tarjetas `#FFFFFF`. |
| **Python (Plotly / Matplotlib)** | Cargar los tokens desde [`tokens_marca.json`](./tokens_marca.json) para `colorway`, `font.family = "Montserrat"`, `plot_bgcolor = "#FFFFFF"` y `gridcolor = "#E1E5EA"`. |
| **Presentaciones (PowerPoint)** | Utilizar las plantillas institucionales oficiales **`MIS_4_1_3_FR07`** disponibles en SIMPLE (subproceso Imagen, Marca, Publicidad, Posicionamiento y Comunicaciones, Sección 9.3, pág. 35). |
| **Video / Demos grabadas** | Seguir Sección 7.2 (pág. 27): incluir intro institucional, créditos de funcionario, posición de marca en esquina superior derecha y cierre institucional (Hacienda), en alta calidad. |

---

## 7. Gobernanza y Política de Imagen y Marca

Fuente: **Sección 11 Política de imagen y marca** (págs. 39–40) y contraportada (pág. 47).

- **Visto Bueno obligatorio:** Toda pieza gráfica institucional, material promocional o comunicación oficial que incorpore la marca Positiva debe contar con la revisión y aprobación de la **Gerencia de Mercadeo y Comunicaciones** antes de su publicación o producción.
- **Contactos oficiales de aprobación:** `yefferson.bonilla@positiva.gov.co` y `olver.lopez@positiva.gov.co`.
- **Responsabilidad normativa:** El uso indebido de la imagen corporativa sin aprobación puede acarrear reprocesos con cargo al presupuesto del área y está sujeto a reporte disciplinario conforme a la Política de Imagen y Marca vigente (Memorandos 2017 y 2018, Ley 734 Art. 55 numeral 4).

---

## 8. Lista de Chequeo QA (Obligatoria antes de publicar)

Marcar cada ítem antes de integrar cualquier visualización o sección al Brochure:

- [ ] **Paleta:** ¿Usa exclusivamente colores de `tokens_marca.json` (`#FF7500`, `#003145` y sus escalas oficiales)?
- [ ] **Sin degradados indebidos:** ¿El logo y los bloques corporativos usan tintas planas sin degradados ni sombras?
- [ ] **Tipografía:** ¿Todos los textos, ejes, KPIs y tablas usan `Montserrat` (y nunca `ITC Giovanni Std`)?
- [ ] **Contraste:** ¿El texto es completamente legible (sin texto pequeño naranja sobre blanco, ni negro sobre naranja)?
- [ ] **Logo vigente y limpio:** ¿Se usa la versión 2015–Actual sin deformar, rotar, alterar ni invadir su área de reserva (letra "O")?
- [ ] **Tamaño mínimo:** ¿El logo mide al menos `144 px` (horizontal) o `74 px` (vertical)?
- [ ] **Estructura institucional (si es pieza externa/portada):** ¿Incluye Marca Positiva, *Vigilado SFC* vertical a la izquierda, redes oficiales y cierre *Gobierno/Hacienda*?
- [ ] **Slogan:** ¿Se omitió *"La Aseguradora de Todos los Colombianos"* salvo que exista autorización escrita de Mercadeo?
- [ ] **Tono y claridad:** ¿Transmite un mensaje positivo, cercano y claro, con título accionable, unidades explícitas y fuente de datos?
- [ ] **Aprobación:** Si la pieza saldrá a publicación oficial, ¿se gestionó el Visto Bueno con la Gerencia de Mercadeo y Comunicaciones?

