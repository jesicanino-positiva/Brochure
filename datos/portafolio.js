// Portafolio Gerencial — Positiva Compañía de Seguros S.A.
// Cada elemento cumple los 7 campos obligatorios para el resumen a nuevos Vicepresidentes.
// Para agregar la imagen del tablero, guardar el archivo PNG en la ruta indicada en `imagen`.

window.PORTAFOLIO_POSITIVA = [
  // ================= SALIN =================
  {
    id: "scg",
    grupo: "salin",
    responsable: "Salin",
    producto: "Tablero SCG Población",
    descripcion: "Tablero del Sistema de Control Gerencial (SCG) que centraliza en tres vistas (Empleadores afiliados, Relaciones laborales e Independientes voluntarios) la información oficial de empresas afiliadas/desafiliadas, secretarías de gobierno, trabajadores activos (dependientes, independientes obligatorios Dec. 723 y voluntarios Dec. 1563) y recaudo.",
    utilidad: "Permite a la Alta Dirección monitorear crecimiento o pérdida de clientes, concentración geográfica y por top 10 de empleadores, perfil de riesgo asegurado (tamaño × clase de riesgo I–V), focalización de P&P según perfil sociodemográfico/teletrabajo y comportamiento del recaudo promedio de 12 meses.",
    periodicidad: "Mensual (actualización el 5.º día hábil de cada mes; recaudo con rezago de 2 meses)",
    datos: "GRAL_MA_EMPRESA, AFI_WF_NOVEDAD_EMPRESA (tipos 50 y 51), IG_GRAL_MV_RELACION_LABORAL, IG_GRAL_MA_PERSONA, IG_SCG_MA_POLIZAS, Modelo Recaudo, Modelo Inventario Empresas (PyP) y Modelo MUSA.",
    usuarios: "Alta Dirección, Vicepresidencias, Sucursales, Gerencia de Afiliaciones, Promoción y Prevención (P&P), Oficina de Estrategia y Desarrollo y OTI (acceso vía GIMI con usuario GCP previa solicitud en ARANDA).",
    imagen: "./secciones/salin/imagenes/scg_tablero.svg",
    ficha: "./secciones/salin/README.md",
    guia: "./secciones/salin/scg-poblacion.html"
  },
  {
    id: "fraude",
    grupo: "salin",
    responsable: "Salin",
    producto: "Fraude",
    descripcion: "Modelo analítico y tablero de alertas tempranas para la detección y prevención de fraude.",
    utilidad: "Permite priorizar investigaciones, mitigar pérdidas económicas y fortalecer el control preventivo.",
    periodicidad: "Por definir (ej. Diaria / Semanal)",
    datos: "Por completar — Siniestros, reclamaciones, prestadores y alertas históricas.",
    usuarios: "Por completar — Gerencias de control, riesgos y operaciones.",
    imagen: "./secciones/salin/imagenes/fraude_tablero.png",
    ficha: "./secciones/salin/README.md"
  },
  {
    id: "agentes",
    grupo: "salin",
    responsable: "Salin",
    producto: "Agentes",
    descripcion: "Soluciones basadas en agentes inteligentes para automatización, consulta y soporte analítico.",
    utilidad: "Agiliza tiempos de respuesta y libera capacidad operativa en procesos repetitivos.",
    periodicidad: "Tiempo real / Bajo demanda",
    datos: "Por completar — Bases de conocimiento autorizadas y repositorios corporativos.",
    usuarios: "Por completar — Equipos operativos, analíticos y gerencias habilitadas.",
    imagen: "./secciones/salin/imagenes/agentes_tablero.png",
    ficha: "./secciones/salin/README.md"
  },

  // ================= CATA =================
  {
    id: "comparativo",
    grupo: "cata",
    responsable: "Cata",
    producto: "Comparativo",
    descripcion: "Tablero comparativo de desempeño frente a períodos anteriores, metas o referencias del sector.",
    utilidad: "Brinda contexto inmediato a los Vicepresidentes para evaluar brechas y oportunidades de mejora.",
    periodicidad: "Por definir (ej. Mensual)",
    datos: "Por completar — Indicadores internos y cifras sectoriales de referencia.",
    usuarios: "Por completar — Vicepresidencias y Gerencias estratégicas.",
    imagen: "./secciones/cata/imagenes/comparativo_tablero.png",
    ficha: "./secciones/cata/README.md"
  },
  {
    id: "ruta-atencion",
    grupo: "cata",
    responsable: "Cata",
    producto: "Ruta Atención",
    descripcion: "Seguimiento integral a las etapas, tiempos y resultados de la ruta de atención al cliente/afiliado.",
    utilidad: "Identifica cuellos de botella, mejora la oportunidad del servicio y eleva la experiencia del usuario.",
    periodicidad: "Por definir (ej. Diaria / Semanal)",
    datos: "Por completar — Canales de atención, PQRS, tiempos de respuesta y atenciones.",
    usuarios: "Por completar — Gerencias de servicio, operaciones y experiencia.",
    imagen: "./secciones/cata/imagenes/ruta_atencion_tablero.png",
    ficha: "./secciones/cata/README.md"
  },
  {
    id: "datasets",
    grupo: "cata",
    responsable: "Cata",
    producto: "Data Sets",
    descripcion: "Catálogo de conjuntos de datos curados y listos para consulta y análisis de negocio.",
    utilidad: "Garantiza consistencia de cifras entre áreas y acelera la creación de nuevos reportes.",
    periodicidad: "Por definir (ej. Diaria / Mensual)",
    datos: "Por completar — Fuentes misionales y administrativas estandarizadas.",
    usuarios: "Por completar — Analistas, gestores de datos y gerencias consumidoras.",
    imagen: "./secciones/cata/imagenes/datasets_tablero.png",
    ficha: "./secciones/cata/README.md"
  },

  // ================= NELSON =================
  {
    id: "musa",
    grupo: "nelson",
    responsable: "Nelson",
    producto: "MUSA",
    descripcion: "Solución analítica y modelo de información MUSA para seguimiento corporativo.",
    utilidad: "Por completar — Decisiones gerenciales y operativas que habilita.",
    periodicidad: "Por definir",
    datos: "Por completar — Fuentes y sistemas origen integrados en MUSA.",
    usuarios: "Por completar — Gerencias y vicepresidencias usuarias.",
    imagen: "./secciones/nelson/imagenes/musa_tablero.png",
    ficha: "./secciones/nelson/README.md"
  },
  {
    id: "gd",
    grupo: "nelson",
    responsable: "Nelson",
    producto: "GD",
    descripcion: "Iniciativa y tablero de Gobierno / Gestión de Datos institucional.",
    utilidad: "Asegura calidad, trazabilidad y confiabilidad de los datos usados por la Alta Dirección.",
    periodicidad: "Por definir",
    datos: "Por completar — Inventarios, reglas de calidad y dominios de datos.",
    usuarios: "Por completar — Comité de Datos, Gerencias y responsables de dominio.",
    imagen: "./secciones/nelson/imagenes/gd_tablero.png",
    ficha: "./secciones/nelson/README.md"
  },
  {
    id: "datos-p",
    grupo: "nelson",
    responsable: "Nelson",
    producto: "Datos P.",
    descripcion: "Consolidado de información y controles asociados a Datos P.",
    utilidad: "Por completar — Valor para el control, cumplimiento o seguimiento gerencial.",
    periodicidad: "Por definir",
    datos: "Por completar — Bases y fuentes corporativas asociadas.",
    usuarios: "Por completar — Gerencias y áreas usuarias.",
    imagen: "./secciones/nelson/imagenes/datos_p_tablero.png",
    ficha: "./secciones/nelson/README.md"
  },

  // ================= JESI (HERRAMIENTAS) =================
  {
    id: "cloud-storage",
    grupo: "jesi",
    responsable: "Jesi",
    producto: "Cloud Storage (01 · Guardar)",
    descripcion: "En palabras simples: una bodega infinita y segura en la nube para todos los archivos, insumos e históricos de Positiva, sin servidores físicos propios.",
    utilidad: "Centraliza la información de todas las áreas con respaldos automáticos, trazabilidad, control de accesos y pago solo por el espacio utilizado.",
    periodicidad: "Continua / Diaria",
    datos: "Insumos diarios de pólizas, afiliaciones, siniestros, cuentas médicas, reportes regulatorios e históricos de áreas.",
    usuarios: "Equipos de datos, OED y áreas proveedoras de insumos (314 usuarios activos en el ecosistema).",
    imagen: "./secciones/jesi/imagenes/cloud_storage_tablero.png",
    ficha: "./secciones/jesi/brochure_herramientas.html"
  },
  {
    id: "bigquery",
    grupo: "jesi",
    responsable: "Jesi",
    producto: "BigQuery (02 · Analizar · +2.900 Tablas Activas)",
    descripcion: "En palabras simples: una calculadora gigante, como un Excel sin límites capaz de cruzar millones de registros en segundos sobre más de 2.900 tablas organizadas.",
    utilidad: "Integra toda la operación aseguradora en una única fuente de verdad, limpia y gobernada, para responder preguntas estratégicas sin instalaciones manuales.",
    periodicidad: "Tiempo real / Diaria",
    datos: "93 conjuntos de datos activos: seguros, afiliaciones, siniestros ATEL, fraude, cuentas médicas, riesgos, inversiones y experiencia del cliente.",
    usuarios: "Equipos de analítica y motor base de los tableros ejecutivos para las 7 Vicepresidencias.",
    imagen: "./secciones/jesi/imagenes/bigquery_tablero.png",
    ficha: "./secciones/jesi/brochure_herramientas.html"
  },
  {
    id: "looker",
    grupo: "jesi",
    responsable: "Jesi",
    producto: "Looker Pro (03 · Mostrar · 30 Licencias · 17 Tableros)",
    descripcion: "En palabras simples: el tablero de control del carro para monitorear el negocio de Positiva en tiempo real y con cifras unificadas.",
    utilidad: "Respalda 17 tableros corporativos activos (MUSA, cifras Fasecolda, SCG-Afiliaciones, Cartera RL, Rutas de atención y Tutelas) y elimina reportes manuales.",
    periodicidad: "Tiempo real / Diaria según tablero",
    datos: "Fuentes oficiales validadas en BigQuery para indicadores corporativos, misionales, comerciales y de riesgo.",
    usuarios: "30 licencias Looker Pro activas en OED, OTI, OGIR, Negocios, Experiencia, Médica, VP Técnica e Indemnizaciones.",
    imagen: "./secciones/jesi/imagenes/looker_tablero.png",
    ficha: "./secciones/jesi/brochure_herramientas.html"
  },
  {
    id: "antigravity",
    grupo: "jesi",
    responsable: "Jesi",
    producto: "Antigravity (04 · Construir · +130 Aplicaciones Activas)",
    descripcion: "En palabras simples: un taller de software y analítica donde la IA trabaja como parte del equipo técnico bajo supervisión humana.",
    utilidad: "Acelera la creación de aplicaciones, automatizaciones y agentes de IA sobre más de 130 servicios activos en la nube, dejando evidencias claras antes de aprobar.",
    periodicidad: "Bajo demanda / Uso continuo",
    datos: "Repositorios autorizados, documentación técnica y lineamientos institucionales bajo Política de IA.",
    usuarios: "OED, Analítica, OTI y áreas técnicas habilitadas (71 Licencias Pro activas en el ecosistema).",
    imagen: "./secciones/jesi/imagenes/antigravity_tablero.png",
    ficha: "./secciones/jesi/brochure_herramientas.html"
  },
  {
    id: "google-skills",
    grupo: "jesi",
    responsable: "Jesi",
    producto: "Google Skills (G9) (05 · Aprender · 314 Usuarios · 99 Áreas)",
    descripcion: "En palabras simples: la escuela en línea de Google para dominar nube, analítica e IA con cursos cortos y laboratorios prácticos.",
    utilidad: "Impulsa la adopción práctica en los 314 usuarios activos de las distintas gerencias y certifica capacidades por rol.",
    periodicidad: "Seguimiento mensual / Acceso continuo",
    datos: "Avance de rutas de aprendizaje por rol, laboratorios completados, insignias y certificaciones.",
    usuarios: "314 usuarios activos distribuidos en 99 áreas y sucursales a nivel nacional.",
    imagen: "./secciones/jesi/imagenes/google_skills_tablero.png",
    ficha: "./secciones/jesi/brochure_herramientas.html"
  },

  // ================= NIDIA =================
  {
    id: "bsc-simple",
    grupo: "nidia",
    responsable: "Nidia",
    producto: "BSC - Simple",
    descripcion: "Cuadro de mando integral conectado a la gestión de procesos y planeación (SIMPLE).",
    utilidad: "Permite monitorear el cumplimiento de metas estratégicas y el avance de planes institucionales.",
    periodicidad: "Por definir (ej. Mensual / Trimestral)",
    datos: "Indicadores estratégicos, metas de planeación y reportes de procesos en SIMPLE.",
    usuarios: "Presidencia, Vicepresidencias, Planeación y Líderes de proceso.",
    imagen: "./secciones/nidia/imagenes/bsc_simple_tablero.png",
    ficha: "./secciones/nidia/README.md"
  },
  {
    id: "atel",
    grupo: "nidia",
    responsable: "Nidia",
    prioritario: true,
    producto: "ATEL",
    descripcion: "Modelo y tablero especializado en Accidentes de Trabajo y Enfermedad Laboral.",
    utilidad: "Soporta decisiones críticas de siniestralidad, prevención, reserva y gestión ARL.",
    periodicidad: "Por definir (ej. Diaria / Mensual)",
    datos: "Siniestralidad laboral, afiliaciones, prestaciones asistenciales y económicas ATEL.",
    usuarios: "Vicepresidencias y Gerencias misionales / ARL / Médica.",
    imagen: "./secciones/nidia/imagenes/atel_tablero.png",
    ficha: "./secciones/nidia/README.md"
  },

  // ================= CAMILO =================
  {
    id: "politica-ia",
    grupo: "camilo",
    responsable: "Camilo",
    producto: "Política IA",
    descripcion: "Marco institucional de lineamientos para el uso ético, seguro y gobernado de la IA.",
    utilidad: "Mitiga riesgos legales y reputacionales mientras habilita innovación responsable.",
    periodicidad: "Vigente / Revisión periódica",
    datos: "Normativa aplicable, inventario de casos de uso y controles de gobierno.",
    usuarios: "Alta Dirección, Vicepresidencias, Tecnología y toda la organización.",
    imagen: "./secciones/camilo/imagenes/politica_ia_tablero.png",
    ficha: "./secciones/camilo/README.md"
  },
  {
    id: "gestores",
    grupo: "camilo",
    responsable: "Camilo",
    producto: "Gestores",
    descripcion: "Modelo de articulación de gestores para conectar las necesidades de negocio con analítica.",
    utilidad: "Prioriza iniciativas de mayor impacto y acelera la adopción de tableros en cada gerencia.",
    periodicidad: "Seguimiento semanal / mensual",
    datos: "Demanda de requerimientos, métricas de adopción y entregas por área.",
    usuarios: "Todas las Vicepresidencias y Gerencias de negocio.",
    imagen: "./secciones/camilo/imagenes/gestores_tablero.png",
    ficha: "./secciones/camilo/README.md"
  },
  {
    id: "arquitectura",
    grupo: "camilo",
    responsable: "Camilo",
    producto: "Arquitectura",
    descripcion: "Vista ejecutiva de la arquitectura de datos y analítica desde fuentes hasta consumo BI/IA.",
    utilidad: "Da visibilidad sobre seguridad, escalabilidad e integración de las plataformas.",
    periodicidad: "Actualización continua",
    datos: "Mapa de fuentes corporativas, capas de almacenamiento, modelos y herramientas BI.",
    usuarios: "Vicepresidencias, Tecnología, Seguridad de la Información y Analítica.",
    imagen: "./secciones/camilo/imagenes/arquitectura_tablero.png",
    ficha: "./secciones/camilo/README.md"
  },

  // ================= PROYECTOS DE ÁREAS =================
  {
    id: "ogir",
    grupo: "areas",
    responsable: "Proyectos de Áreas",
    producto: "Proyectos — OGIR",
    descripcion: "Modelos y tableros enfocados en la Oficina de Gestión Integral de Riesgos.",
    utilidad: "Permite monitorear exposición, alertas y controles de riesgo institucional.",
    periodicidad: "Por definir (ej. Mensual / Trimestral)",
    datos: "Matrices de riesgo, eventos, indicadores de control y alertas OGIR.",
    usuarios: "OGIR y Alta Dirección.",
    imagen: "./secciones/proyectos-areas/imagenes/ogir_tablero.png",
    ficha: "./secciones/proyectos-areas/README.md"
  },
  {
    id: "inversiones",
    grupo: "areas",
    responsable: "Proyectos de Áreas",
    producto: "Proyectos — Inversiones",
    descripcion: "Soluciones analíticas para el seguimiento del portafolio e inversiones financieras.",
    utilidad: "Apoya decisiones de rentabilidad, liquidez, diversificación y exposición financiera.",
    periodicidad: "Por definir (ej. Diaria / Mensual)",
    datos: "Portafolio financiero, indicadores de mercado y reportes de inversiones.",
    usuarios: "Área de Inversiones y Vicepresidencia Financiera.",
    imagen: "./secciones/proyectos-areas/imagenes/inversiones_tablero.png",
    ficha: "./secciones/proyectos-areas/README.md"
  },
  {
    id: "medica",
    grupo: "areas",
    responsable: "Proyectos de Áreas",
    producto: "Proyectos — Médica",
    descripcion: "Tableros y modelos de soporte a la gestión médica, pertinencia y siniestralidad.",
    utilidad: "Optimiza oportunidad en atención, control de costos médicos y calidad asistencial.",
    periodicidad: "Por definir (ej. Diaria / Mensual)",
    datos: "Autorizaciones, prestaciones asistenciales, cuentas médicas y siniestros.",
    usuarios: "Gerencia Médica y Vicepresidencias misionales.",
    imagen: "./secciones/proyectos-areas/imagenes/medica_tablero.png",
    ficha: "./secciones/proyectos-areas/README.md"
  },
  {
    id: "vp-negocios",
    grupo: "areas",
    responsable: "Proyectos de Áreas",
    producto: "Proyectos — VP - Negocios",
    descripcion: "Soluciones analíticas para gestión comercial, producción, retención y clientes.",
    utilidad: "Facilita seguimiento a metas comerciales, crecimiento por ramo y desempeño por sucursal.",
    periodicidad: "Por definir (ej. Diaria / Mensual)",
    datos: "Primas, pólizas, recaudo, afiliaciones y gestión comercial.",
    usuarios: "Vicepresidencia de Negocios, Gerencias Comerciales y Sucursales.",
    imagen: "./secciones/proyectos-areas/imagenes/vp_negocios_tablero.png",
    ficha: "./secciones/proyectos-areas/README.md"
  }
];

