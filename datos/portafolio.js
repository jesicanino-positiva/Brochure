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
    producto: "Proyecto de Fraude · Visión 360",
    descripcion: "Solución de analítica avanzada que articula dos rutas complementarias sobre el ciclo del siniestro (Afiliación, Siniestros, Incapacidades y Medicamentos): un Modelo de Anomalías con Machine Learning (predicción de origen, CIE-10 y PCL) y un Modelo de Reglas Funcionales trazables (consultas de tablero y reglas 1A, 1B, 2A, 3, 4 y 5), más estudios exploratorios focalizados.",
    utilidad: "Convierte grandes volúmenes transaccionales en una lista corta, priorizada y justificada de alertas para la Oficina de Fraude, protegiendo los recursos financieros ante pagos atípicos de incapacidades o medicamentos y orientando controles preventivos en afiliación y radicación.",
    periodicidad: "Por corte actualizado (corte 2026 en reglas y estudios focalizados; operación continua en repositorio y tablero de anomalías)",
    datos: "SIARP y FURAT: afiliaciones (variaciones de IBC, profesión vs. salario, cercanía al siniestro), siniestros (origen, diagnóstico CIE-10, PCL), prestaciones económicas (incapacidades pagadas excluyendo tutelas) y prestaciones asistenciales (medicamentos e IPS).",
    usuarios: "Oficina de Fraude, Vicepresidencias, Gerencia Médica, Operaciones ARL y áreas de Control y Riesgos.",
    imagen: "./secciones/salin/imagenes/fraude_tablero.svg",
    ficha: "./secciones/salin/README.md",
    guia: "./secciones/salin/fraude-vision360.html"
  },
  {
    id: "agentes",
    grupo: "salin",
    responsable: "Salin",
    producto: "Agentes Clínicos de IA — Triage de Siniestros",
    descripcion: "Sistema de tres agentes clínicos basados en IA sobre GCP (POSORA para calificación de origen, GALENO para calificación diagnóstica CIE-10 en doble pasada y RAMAZAI para pérdida de capacidad laboral PCL) que leen cada accidente de trabajo, proponen una calificación inicial justificada y alertan qué casos requieren revisión médica prioritaria.",
    utilidad: "Amplía la capacidad del equipo médico, prioriza la carga en casos ambiguos o incompletos, estandariza criterios reduciendo reprocesos, visibiliza brechas de calidad del dato en el FURAT y garantiza trazabilidad ante entes de control con validación humana obligatoria en el 100 % de los casos (Decretos 1507/2014 y 1352/2013).",
    periodicidad: "Continua por evento / Bajo demanda (entrega actual por correo electrónico; próxima integración directa en ISARL)",
    datos: "Extracción de ISARL alojada en tablas de solo lectura en GCP con datos seudonimizados: relato y datos del FURAT, relaciones laborales, procedimientos realizados (CUPS), incapacidades (sin solapes) y rehabilitación.",
    usuarios: "Gerencia Médica / Equipo de Medicina Laboral, Vicepresidencias misionales, Operaciones ARL y Auditoría / Control (Positiva dueña de la decisión; aliado técnico Wimbu SAS — Contrato 0927-2026).",
    imagen: "./secciones/salin/imagenes/agentes_tablero.svg",
    ficha: "./secciones/salin/README.md",
    guia: "./secciones/salin/agentes-triage.html"
  },

  // ================= CATA =================
    {
    id: "comparativo",
    grupo: "cata",
    responsable: "Cata",
    producto: "Modelo Comparativo SIARP vs. BPO (BALU)",
    descripcion: "Contrasta diariamente, registro a registro y campo a campo, la información maestra de afiliaciones del sistema core SIARP frente a las bases operadas por el proveedor BALU (BPO), cubriendo Empresas, Relaciones Laborales y Personas mediante 41 reglas activas de calidad en GCP.",
    utilidad: "Permite controlar la calidad e integridad de los datos de afiliación entre Positiva y BALU (BPO Actual), identificar brechas críticas antes de que afecten el recaudo, la atención de siniestros o los reportes regulatorios, y hacer seguimiento semanal a la reducción de diferencias subsanadas conjuntamente con BALU.",
    periodicidad: "Diaria (tablero disponible antes de las 08:00 a.m. COT con corte del día) + Envío por correo electrónico de Reporte Semanal Ejecutivo con resumen de las variaciones semanales.",
    datos: "SIARP (extracciones diarias: IG_GRAL_MA_EMPRESA, PERSONA, RELACION_LABORAL, CONTRATO_PERSONA, REPRESENTANTE_LEGAL, SEDE_EMPRESA, SUCURSAL_CENTRO) vs. BALU (cargas diarias: IG_DIARIO_BALU_*) en capas Bronce, Plata y Oro de BigQuery (41 reglas activas: 11 Empresas, 14 Relaciones Laborales y 16 Personas).",
    usuarios: "Gerencia de Afiliaciones y Novedades, Gerencia  Recaudo y Cartera, Gerencia Medica, Oficina de Estrategia y Desarrollo (OEYD), Oficina de Tecnologías de la Información (OTI) y equipo técnico de BALU (acceso de solo lectura en BigQuery para subsanación diaria).",
    preguntas: "¿Estamos reduciendo brechas con BALU? (ej. en Empresas -0,23% y Personas -10,53% semanal, mientras RL alertó +7,69%). ¿Qué empresas/trabajadores activos en SIARP faltan en BALU (reglas 401, 101, 201)? ¿Hay diferencias en salario, tarifa, actividad económica, teletrabajo o fechas de vinculación?",
    imagen: "./secciones/cata/imagenes/comparativo_tablero_2.png",
    ficha: "./secciones/cata/README.md"
  },
  {
    id: "ruta-atencion",
    grupo: "cata",
    responsable: "Cata",
    producto: "Rutas de Atención y Alertas Tempranas de Siniestros",
    descripcion: "Reconstruye la trazabilidad integral de siniestros AT/EP desde FURAT/FUREP, origen y gravedad hasta prestaciones asistenciales, facturación, incapacidades (IT), rehabilitación y PCL, clasificando cada caso en 9 rutas de atención y 10 alertas tempranas en 6 vistas de Looker Studio.",
    utilidad: "Detecta cuellos de botella en oportunidad médica y administrativa, controla costos asistenciales y días de incapacidad, previene fugas posteriores a PCL y prioriza casos críticos, crónicos, vitalicios y multi-siniestrados.",
    periodicidad: "Diaria (Información del siniestro, FURAT, FUREG, Calificación, Rehabilitación, entre otros). Mensual (Cierre mensual de Diagnostico y Rehabilitación)",
    datos: "18+ tablas de SIARP y SII-FA integradas en BigQuery (SEGUIMIENTO_SINIESTRO): Siniestros, FURAT/FUREP, Origen, Gravedad, Diagnósticos CIE-10 y salud mental, Incapacidades IT, Rehabilitación, PCL, Crónico/Vitalicio, CUPS, Facturas, Glosas y Pagos.",
    usuarios: "Gerencia Médica, Vicepresidencia de Operaciones / ARL, Prestaciones Asistenciales y Económicas, Rehabilitación Integral y OYED.",
    preguntas: "¿Dónde hay cuellos de botella? (ej. 894 casos >3 días sin gravedad, 8.266 sin ingreso a rehabilitación, 12.415 sin cierre). ¿Qué sectores y diagnósticos concentran costo e incapacidad? ¿Existen incapacidades o prestaciones posteriores a PCL (13.740 casos)?",
    imagen: "./secciones/cata/imagenes/ruta_atencion_tablero.png",
    ficha: "./secciones/cata/README.md"
  },
  {
    id: "datasets",
    grupo: "cata",
    responsable: "Cata",
    producto: "Datasets y ETLs Corporativos (Diarios y Mensuales)",
    descripcion: "Bodega de datos gobernada (arquitectura Bronce/Plata/Oro) que consolida, procesa y estandariza datos desde las bases transaccionales (SIARP, SISE, SII-FA, BALU, fuentes actuariales/regulatorias, archivos planos). Asegura una única fuente de verdad para la toma de decisiones (tableros de control), automatización (agentes), Modelos analíticos predictiva y ejecución de cierres de cifras mensuales de la compañía  (17 modelos mensuales), bajo un esquema de observabilidad permanente de pipelines diarios.",
    utilidad: "Asegura una única fuente de verdad entre Vicepresidencias, visibiliza el orden de dependencias y el corte exacto de cada modelo, evita reprocesos y habilita el autoservicio analítico. Además, es la fuente de información para los reportes a entes de control.",
    periodicidad: "Diaria (deltas de datos de población, afiliación (SIARP y BALU), recaudo, rutas médicas, producción y SIIFA). Semanal (rutas médicas) y Mensuales (17 Cierres de mensuales de la compañía).",
    datos: "11.825 M de registros en más de 1.400 tablas: 101 Tablas Diarias (Población, Afiliación (SIARP y BALU), Recaudo, Rutas médicas, Producción y SIIFA), y 570 Tablas Mensuales (Dimensiones, Población, Expuestos, IBNR, Siniestralidad y Constituciones, Producción, LRS, Reserva Matemática, Circular 035, Inventario Empresas, MUSA, ALISSTA, Informe Ejecutivo, Estadísticas presidenciales).  Además de 11 tableros en Looker generados por la Oficina.",
    usuarios: "Toda la compañia.",
    preguntas: "¿Puede mi Vicepresidencia usar directamente la información de GCP? Sí: los equipos habilitados consultan datos gobernados en BigQuery (+11.825 M de registros en +1.400 tablas) y 11 tableros en Looker sin reprocesos manuales. ¿Qué puedo hacer con la información de la bodega? Permite cruzar datos de afiliación, recaudo, producción y siniestralidad bajo una única fuente de verdad para decisiones estratégicas, agentes IA, modelos predictivos y reportes a entes de control.",
    imagen: "./secciones/cata/imagenes/datasets_tablero.png",
    ficha: "./secciones/cata/README.md"
  },

  // ================= NELSON =================
  {
    id: "musa",
    grupo: "nelson",
    responsable: "Nelson",
    producto: "MUSA (Modelo Unificado de Segmentación Analítica)",
    descripcion: "Modelo analítico y tablero que segmenta empresas activas del ramo de Riesgos Laborales (ARL) según su PyG, resultado técnico y variables de comportamiento, recaudo, cartera y mercado, con histórico de 5 años alineado con estados financieros.",
    utilidad: "Permite conocer el PyG por empresa y grupo empresarial, definir modelos de atención diferenciados, fortalecer la negociación comercial, estructurar planes frente a la siniestralidad y priorizar la prospección de clientes.",
    periodicidad: "Mensual (con rezago de 1 mes e histórico de 5 años)",
    datos: "Estados financieros y PyG ARL (prima emitida, siniestralidad incurrida —SOA, reserva matemática, IBNR, reembolsos—, comisiones, inversión PYP, gastos administrativos y Fondo ARL 1%), recaudo, cartera y atributos de empresa (tamaño, empleados, AT, EL y mortales) en GCP.",
    usuarios: "VP de Negocios, VP Técnica, Gerencias Comerciales, Gerencia Médica / Prevención, Sucursales y Oficina de Estrategia y Desarrollo.",
    imagen: "./secciones/nelson/imagenes/musa_tablero.svg",
    ficha: "./secciones/nelson/README.md",
    guia: "./secciones/nelson/resumen_ejecutivo.html#sec-musa"
  },
  {
    id: "gd",
    grupo: "nelson",
    responsable: "Nelson",
    producto: "Gobierno de Datos (GIMI)",
    descripcion: "Programa continuo y marco institucional de Gobierno, Inteligencia y Métricas de la Información (Manual EST_2_1_MA04), alineado con DAMA-DMBOK2, ISO 27001, TOGAF, CMMI y MinTIC, que establece políticas, controles y roles (RACI) durante todo el ciclo de vida del dato.",
    utilidad: "Asegura fuentes únicas de verdad confiables, trazables y seguras para la Alta Dirección; elimina silos, mitiga riesgos regulatorios y operativos, y consolida la cultura de datos para analítica e IA.",
    periodicidad: "Continua (monitoreo permanente, copias diarias e inventario anual EST_2_1_FR14)",
    datos: "Catálogo corporativo y metadatos (GCP / Dataplex / Modelo de Inteligencia de Negocios), inventario de activos (EST_2_1_FR14), reglas e indicadores de calidad, linaje, matriz RACI y trazabilidad de accesos (Aranda).",
    usuarios: "Comité de Presidencia, Comité de Gobierno de Datos, Oficina de Estrategia y Desarrollo (GIMI), Dueños de Información, Gestores de Datos, OTI, Seguridad de la Información y Analítica.",
    imagen: "./secciones/nelson/imagenes/gd_tablero.svg",
    ficha: "./secciones/nelson/README.md",
    guia: "./secciones/nelson/resumen_ejecutivo.html#sec-gd"
  },
  {
    id: "datos-p",
    grupo: "nelson",
    responsable: "Nelson",
    producto: "Protección de Datos Personales (Datos P.)",
    descripcion: "Marco normativo, operativo y de control institucional (Manual EST_2_1_MA03 V05) que protege los datos personales, sensibles y el derecho a la intimidad de asegurados, afiliados ACCAI, colaboradores y terceros, bajo la Ley 1581 de 2012, Decreto 1377 y Ley 2300 de 2023.",
    utilidad: "Mitiga riesgos legales, sancionatorios (SIC / SFC) y reputacionales; garantiza el tratamiento seguro de datos sensibles (historias clínicas, biométricos, menores), regula canales y horarios de contacto, y asegura atención oportuna a consultas, reclamos y supresiones.",
    periodicidad: "Permanente / Continua (RNBD continuo, consultas 10–15 días hábiles, reclamos 15 días hábiles, formación anual)",
    datos: "Registro Nacional de Bases de Datos (RNBD – SIC), autorizaciones y avisos de privacidad (MIS_4_3_2_FR16), inventario de bases personales y sensibles, solicitudes PQRD (EST_2_1_1_CPR05), canales autorizados y reportes de incidentes.",
    usuarios: "Oficial y Equipo de Datos Personales, Oficina de Estrategia y Desarrollo, Comité de Seguridad de la Información, Servicio al Cliente, Jurídica, OTI, OGIR y Áreas Críticas de todas las Vicepresidencias.",
    imagen: "./secciones/nelson/imagenes/datos_p_tablero.svg",
    ficha: "./secciones/nelson/README.md",
    guia: "./secciones/nelson/resumen_ejecutivo.html#sec-dp"
  },

  // ================= JESI (HERRAMIENTAS) =================
  {
    id: "cloud-storage",
    grupo: "jesi",
    responsable: "Jesi",
    producto: "Cloud Storage",
    descripcion: "En palabras simples: una bodega infinita y segura en la nube para todos los archivos, insumos e históricos de Positiva, sin servidores físicos propios.",
    utilidad: "Centraliza la información de todas las áreas con respaldos automáticos, trazabilidad, control de accesos y pago solo por el espacio utilizado.",
    periodicidad: "Continua / Diaria",
    datos: "Insumos diarios de pólizas, afiliaciones, siniestros, cuentas médicas, reportes regulatorios e históricos de áreas.",
    usuarios: "Equipos de datos, OED y áreas proveedoras de insumos (314 usuarios activos en el ecosistema).",
    imagen: "./secciones/jesi/imagenes/cloud_storage_tablero.svg",
    ficha: "./secciones/jesi/brochure_herramientas.html"
  },
  {
    id: "bigquery",
    grupo: "jesi",
    responsable: "Jesi",
    producto: "BigQuery",
    descripcion: "En palabras simples: una calculadora gigante, como un Excel sin límites capaz de cruzar millones de registros en segundos sobre aproximadamente 2.900 tablas organizadas.",
    utilidad: "Integra toda la operación aseguradora en una única fuente de verdad, limpia y gobernada, para responder preguntas estratégicas sin instalaciones manuales.",
    periodicidad: "Tiempo real / Diaria",
    datos: "93 conjuntos de datos activos: seguros, afiliaciones, siniestros ATEL, fraude, cuentas médicas, riesgos, inversiones y experiencia del cliente.",
    usuarios: "Equipos de analítica y motor base de los tableros ejecutivos para las 6 Vicepresidencias, Oficinas y 25 Sucursales.",
    imagen: "./secciones/jesi/imagenes/bigquery_tablero.svg",
    ficha: "./secciones/jesi/brochure_herramientas.html"
  },
  {
    id: "looker-gimi",
    grupo: "jesi",
    responsable: "Jesi",
    producto: "Looker Pro y Portal GIMI",
    descripcion: "En palabras simples: el tablero de control del negocio en tiempo real. Looker Pro es la herramienta de analítica visual y GIMI (Gestión de Gobierno, Inteligencia y Métricas de Información) es el portal en Herramientas Positiva donde se publican los tableros transversales de la Compañía.",
    utilidad: "Ofrece un único punto de entrada seguro para consultar 17 tableros corporativos activos (MUSA, cifras Fasecolda, control corporativo, SCG-Afiliaciones, Cartera RL, Rutas de atención, Call Center Médica y Tutelas) sin buscar enlaces dispersos ni armar reportes manuales.",
    periodicidad: "Disponible 24/7 · Actualización diaria o según cada tablero",
    datos: "Fuentes oficiales validadas en BigQuery para indicadores corporativos, misionales, comerciales, médicos y de riesgo.",
    usuarios: "30 licencias Looker Pro y acceso en GIMI por SGU para las 6 Vicepresidencias, Oficinas, Gerencias Nacionales y 25 Sucursales (97% de cobertura).",
    imagen: "./secciones/jesi/imagenes/gimi_portal.jpg",
    ficha: "./secciones/jesi/brochure_herramientas.html"
  },
  {
    id: "antigravity",
    grupo: "jesi",
    responsable: "Jesi",
    producto: "Antigravity",
    descripcion: "En palabras simples: un taller de software y analítica donde la IA trabaja como parte del equipo técnico bajo supervisión humana.",
    utilidad: "Acelera la creación de aplicaciones, automatizaciones y agentes de IA sobre más de 130 servicios activos en la nube, dejando evidencias claras antes de aprobar.",
    periodicidad: "Bajo demanda / Uso continuo",
    datos: "Repositorios autorizados, documentación técnica y lineamientos institucionales bajo Política de IA.",
    usuarios: "OED, Analítica, OTI y áreas técnicas habilitadas (71 Licencias Pro activas en el ecosistema).",
    imagen: "./secciones/jesi/imagenes/antigravity_tablero.svg",
    ficha: "./secciones/jesi/brochure_herramientas.html"
  },
  {
    id: "google-skills",
    grupo: "jesi",
    responsable: "Jesi",
    producto: "Google Skills",
    descripcion: "En palabras simples: la escuela en línea de Google para dominar nube, analítica e IA. Primera convocatoria en marcha con 3 rutas: Introduction to Looker (115 · básico), Data Analyst (48 · intermedio) y Cloud Digital Leader (37 · básico).",
    utilidad: "Desarrolla capacidades prácticas con acta de compromiso, seguimiento semanal, espacio de apoyo los martes (2:00 a 4:00 p. m.) e insignias digitales de Google Skills.",
    periodicidad: "Cohortes de 1 a 1,5 meses · Apoyo semanal (martes)",
    datos: "200 postulaciones (153 participantes únicos), avance por curso, actas de compromiso e insignias digitales completadas.",
    usuarios: "48 áreas y sucursales en el primer grupo (Médica, VP Técnica, Indemnizaciones, OED, Abastecimiento, Vida, Sucursal Bogotá, Financiera, VP Inversiones y Jurídica).",
    imagen: "./secciones/jesi/imagenes/google_skills_tablero.svg",
    ficha: "./secciones/jesi/brochure_herramientas.html"
  },
  {
    id: "solicitud-usuarios-sgu",
    grupo: "jesi",
    responsable: "Jesi",
    producto: "Solicitud de Usuarios y Accesos (SGU)",
    descripcion: "Procedimiento institucional (EST_1_4_4_FR05) para gestionar de forma controlada el acceso a Tableros GIMI y herramientas de Google Cloud desde el Sistema de Gestión de Usuarios (SGU).",
    utilidad: "Garantiza accesos gobernados según las funciones de cada cargo (con 2 aprobaciones), activación segura en 48 horas y acompañamiento de la Oficina de Estrategia y Desarrollo.",
    periodicidad: "Bajo demanda · Activación en 48 h tras aprobaciones",
    datos: "Solicitudes en SGU (aranda.positiva.gov.co/SGU/), tableros GIMI o perfiles GCP requeridos y aprobaciones.",
    usuarios: "Todas las Vicepresidencias, Gerencias y colaboradores que requieran acceso (soporte: jesica.nino@positiva.gov.co).",
    imagen: "./secciones/jesi/imagenes/solicitud_usuarios_sgu.svg",
    ficha: "./secciones/jesi/README.md"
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

