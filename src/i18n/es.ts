import type { Dictionary } from './types';

export const es: Dictionary = {
  meta: {
    roleBadge: 'ORANGE CX COCKPIT ANALYTICS',
    availability: 'DISPONIBLE PARA PROYECTOS & INGENIERÍA // MADRID',
  },
  nav: {
    hero: 'Inicio',
    about: 'Historia',
    'sim-to-real': 'Sim-to-Real',
    telemetry: 'Telemetría 60Hz',
    experience: 'Experiencia',
    stack: 'Stack',
    achievements: 'Palmarés',
    contact: 'Contacto',
    cta: '>_ PIT-WALL RADIO',
  },
  ignition: {
    systemTitle: 'HT // TELEMETRY & DATA OS v4.0',
    steps: [
      'CALIBRANDO SENSORES DE TELEMETRÍA A 60 HZ...',
      'SINCRONIZANDO MALLA AERODINÁMICA & LIDAR...',
      'CONECTANDO PIPELINES ETL & COCKPIT ANALYTICS...',
      'SISTEMA PIT-WALL LISTO PARA IGNICIÓN',
    ],
    enterLabel: 'INICIANDO TELEMETRÍA',
  },
  hud: {
    sectorLabel: 'SECTOR ACTIVO',
    velocityLabel: 'VEL. SCROLL',
    longitudinalG: 'FUERZA G LONG.',
    renderFps: 'MOTOR RENDER',
    audioOn: 'AUDIO ON',
    audioOff: 'AUDIO MUTE',
    webglStandby: 'TÚNEL DE VIENTO 3D // CAPA ACTIVA',
  },
  hero: {
    eyebrow: 'DATA ANALYTICS // SOFTWARE ENGINEERING // MOTORSPORT',
    headlineStart: 'Uniendo ',
    headlineAccent: 'código, datos',
    headlineEnd: ' y rendimiento de alta competición.',
    bio: 'Estudiante de Ingeniería Informática y analista en el equipo de CX Cockpit Analytics en Orange España. Ex-SimRacer de élite y analista de telemetría, trasladando la precisión del pit-wall al desarrollo de software y pipelines de datos en tiempo real.',
    primaryCta: 'Explorar Telemetría Live',
    secondaryCta: 'Abrir Canal de Contacto',
    highlights: [
      {
        value: '24H 🏆',
        title: 'Ganador 24h de Daytona',
        subtitle: 'iRacing Special Event · Estrategia, doble stint nocturno y telemetría',
        accent: 'papaya',
      },
      {
        value: 'TOP 10',
        title: 'F1 Esports España',
        subtitle: 'F1 Challenger Series & KR Gaming máxima división',
        accent: 'lidar',
      },
      {
        value: '+5 AÑOS',
        title: 'Ingeniería de Telemetría',
        subtitle: 'MoTeC i2 Pro, Python FastF1, .ibt SDK & setups',
        accent: 'green',
      },
      {
        value: 'ORANGE',
        title: 'CX Cockpit Analytics',
        subtitle: 'Pipelines ETL, SQL/Python y cuadros de mando ejecutivos',
        accent: 'papaya',
      },
    ],
  },
  about: {
    chapter: 'CAPÍTULO 01 // LA HISTORIA',
    title: 'Del simulador a la toma de decisiones basada en datos',
    paragraphs: [
      'Mi carrera en tecnología comenzó mucho antes de escribir mi primera consulta SQL o compilar algoritmos en la universidad. Nació analizando cientos de canales de telemetría milisegundo a milisegundo para exprimir centésimas en campeonatos oficiales de Fórmula 1 y carreras de resistencia de 24 horas.',
      'Competir en las F1 Esports Challenger Series y ganar las 24 Horas de Daytona en iRacing me grabó una lección innegociable: la telemetría nunca miente. Los datos crudos permiten diagnosticar degradación térmica de compuestos, ineficiencias en la trazada y ventanas críticas de consumo bajo presión extrema.',
      'Hoy aplico esa misma mentalidad en el equipo de CX Cockpit Analytics en Orange España mientras curso Ingeniería Informática: monitorizar flujos masivos en tiempo real, automatizar pipelines ETL fiables y diseñar cuadros de mando que convierten métricas complejas en decisiones operativas inmediatas.',
    ],
    paragraphTags: [
      '01 // ORIGEN EN TELEMETRÍA DE 60 HZ',
      '02 // PRECISIÓN BAJO ESTRÉS DE 24 HORAS',
      '03 // ARQUITECTURA DE DATOS EN ORANGE CX',
    ],
    calloutTitle: 'Ingeniería aplicada al rendimiento físico y digital',
    calloutBody:
      'Combinación singular de modelado analítico, adquisición automatizada de datos en Python y validación empírica en pista real al volante de monoplazas de Fórmula 4, maquinaria GT3 y conducción sobre hielo ártico.',
    consoleTitle: 'SYSTEM_PROFILE // TELEMETRY_KERNEL',
    consoleStatus: 'STABLE_BUILD · LATENCY 12ms · READY',
    runDiagnosticLabel: 'EJECUTAR KERNEL',
    runningLabel: 'COMPILANDO...',
    diagnosticOutput: {
      orange: [
        '[ETL_INGEST] 1.42M eventos de experiencia de cliente validados sin pérdida',
        '[SQL_ENGINE] Vistas analíticas de NPS / CSAT / FCR agregadas en 11.4 ms',
        '[POWER_BI] Modelo semántico DAX sincronizado con CX Executive Cockpit ✓',
      ],
      motorsport: [
        '[DAYTONA_24H] Doble stint nocturno verificado · 0x incidentes · P1 Absoluto',
        '[JARAMA_F4] Delta de descompresión hidráulica T1 (-0.08s) correlacionado',
        '[MOTEC_SYNC] Telemetría de 60 Hz alineada con modelo físico GT3 / Ice ✓',
      ],
      academic: [
        '[QUERY_OK] 1 registro devuelto desde academic_kernel (0.38 ms)',
        '[DEGREE] Grado en Ingeniería Informática · Data Science, Systems & Software',
        '[STACK_LINK] Algoritmia C/C++ + Python Data + Bases Relacionales activas ✓',
      ],
    },
    lidarModule: {
      header: 'ESCÁNER VOLUMÉTRICO LIDAR // GEMELO BIOMÉTRICO',
      subHeader: '18,432 PUNTOS GPU · PROFUNDIDAD EN TIEMPO REAL',
      modes: {
        lidar: 'NUBE LIDAR',
        thermal: 'IR TÉRMICO',
        contour: 'MALLA CAD',
      },
      slotHint: 'MODO CASCO F1 ACTIVO · HUECO LISTO PARA RETRATO 3D',
      dragHint: 'MUEVE EL CURSOR PARA ESCANEAR EL RELIEVE 3D',
    },
  },
  simToReal: {
    chapter: 'CAPÍTULO 02 // VALIDACIÓN FÍSICA',
    title: 'Sim-to-Real: Del Dato al Asfalto',
    subtitle:
      'Correlación directa entre modelos físicos de simulación e instrumentación real en pista (MoTeC, Bosch Motorsport y baja adherencia extrema).',
    filterLabel: 'SESIONES DE PISTA VERIFICADAS [04]',
    sessions: [
      {
        id: 'jarama',
        code: 'TRK-01 // F4',
        category: 'MONOPLAZA F4 REAL',
        circuit: 'CIRCUITO DEL JARAMA',
        countryCode: 'ES · 3.850 KM',
        headline: 'Correlación de frenada regresiva y dinámica de monoplaza',
        summary:
          'Jornada privada en monoplaza de Fórmula 4 en Madrid. Validación empírica de curvas de presión hidráulica, fuerzas G laterales y transferencia longitudinal de masas frente al modelo de simulación.',
        specs: [
          { label: 'CARGA AERO', value: 'High Aero F4' },
          { label: 'ADQUISICIÓN', value: 'MoTeC i2 Sync' },
          { label: 'ENFOQUE', value: 'Braking Delta' },
        ],
        deepDive: {
          badge: 'VALIDACIÓN TELEMÉTRICA // NUVOLARI (T1)',
          title: 'Formula 4 Private Test // Circuito del Jarama',
          objectiveLabel: 'OBJETIVO DE INGENIERÍA',
          objective:
            'Medir la discrepancia entre el pedal de célula de carga del simulador frente a la resistencia hidráulica real de la bomba de doble pistón del Fórmula 4.',
          findingLabel: 'HALLAZGO EMPÍRICO',
          finding:
            'Identificación de una descompresión de freno 0.08 s más agresiva en la entrada de la curva 1 (Nuvolari), mejorando la rotación del eje delantero sin bloquear ni sobrecalentar neumáticos.',
          deltaHighlight: '-0.08s liberación hidráulica en T1',
        },
      },
      {
        id: 'silverstone',
        code: 'TRK-02 // GT3',
        category: 'GT COMPETICIÓN',
        circuit: 'SILVERSTONE GP CIRCUIT',
        countryCode: 'UK · 5.891 KM',
        headline: 'Alta carga aerodinámica y electrónica Bosch Motorsport',
        summary:
          'Sesión privada en el trazado británico de Gran Premio con maquinaria GT3. Análisis del ABS de competición, modulación en curvas rápidas (Copse, Maggotts/Becketts) y ventana térmica Pirelli DHF.',
        specs: [
          { label: ' VEL. PASO', value: '> 220 km/h' },
          { label: 'SISTEMA', value: 'Bosch Racing' },
          { label: 'G-LATERAL', value: '> 2.2 G' },
        ],
        deepDive: {
          badge: 'ESTUDIO AERODINÁMICO // COPSE & CLUB',
          title: 'GT3 Private Track Session // Silverstone GP',
          objectiveLabel: 'OBJETIVO DE INGENIERÍA',
          objective:
            'Monitorizar la plataforma aerodinámica (splitter delantero y alerón trasero) por encima de 220 km/h en Copse Corner y correlacionar presiones en caliente.',
          findingLabel: 'HALLAZGO EMPÍRICO',
          finding:
            'Calibración fina del control de tracción (TC2) y mapas de ABS Bosch para eliminar pérdidas de tracción longitudinal a la salida de Club Corner con goma degradada.',
          deltaHighlight: '> 2.2 G laterales sostenidos en Copse',
        },
      },
      {
        id: 'ivalo',
        code: 'TRK-03 // ICE',
        category: 'DYNAMIC CONTROL',
        circuit: 'IVALO ARCTIC LAKE',
        countryCode: 'FI · -22 °C',
        headline: 'McLaren Arctic Experience: física de chasis sobre hielo puro',
        summary:
          'Programa especializado sobre lagos helados en Laponia finlandesa. Estudio del ángulo de guiñada (yaw rate), neumáticos de clavos y bloqueo de diferencial bajo fricción mínima (μ < 0.15).',
        specs: [
          { label: 'SUPERFICIE', value: 'Hielo Puro (μ < 0.15)' },
          { label: 'TEMP. AMB.', value: '-22 °C' },
          { label: 'TÉCNICA', value: 'Pendulum Turn' },
        ],
        deepDive: {
          badge: 'BAJA ADHERENCIA EXTREMA // LAPONIA',
          title: 'McLaren Arctic Driving Experience // Ivalo',
          objectiveLabel: 'OBJETIVO DE INGENIERÍA',
          objective:
            'Dominar la transferencia longitudinal y transversal de pesos sobre hielo puro para inducir rotación controlada antes del vértice sin depender de agarre mecánico.',
          findingLabel: 'HALLAZGO EMPÍRICO',
          finding:
            'Dosificación milimétrica del acelerador para estabilizar el vector de deriva (slip angle) y maximizar la tracción de los clavos en la fase de salida.',
          deltaHighlight: 'Control de guiñada a μ < 0.15 (-22 °C)',
        },
      },
      {
        id: 'monaco',
        code: 'TRK-04 // OPS',
        category: 'PIT-WALL & STRATEGY',
        circuit: 'MÓNACO GP & DUBÁI 24H',
        countryCode: 'MC / AE · FIA OPS',
        headline: 'Operativa de pit-wall, telemetría en vivo y estrategia bajo presión',
        summary:
          'Inmersión directa en el paddock del GP de Mónaco de F1 y las 24 Horas de Dubái. Observación de redes de telemetría en garaje, protocolos de radio ingeniero-piloto y arquitectura de decisión.',
        specs: [
          { label: 'ENTORNO', value: 'FIA F1 & 24H Series' },
          { label: 'COMMS', value: 'Pit-Wall Mesh' },
          { label: 'PARALELISMO', value: 'Orange CX Live' },
        ],
        deepDive: {
          badge: 'ARQUITECTURA DE DECISIÓN EN TIEMPO REAL',
          title: 'Paddock & Pit-Wall Operations // Mónaco & Dubái',
          objectiveLabel: 'OBJETIVO DE INGENIERÍA',
          objective:
            'Analizar cómo los ingenieros de carrera aíslan canales térmicos críticos y recalculan ventanas óptimas de parada ante periodos imprevistos de Safety Car o Code 60.',
          findingLabel: 'PARALELISMO CORPORATIVO',
          finding:
            'La misma fiabilidad de pipelines y latencia cero exigida en un muro de boxes es la arquitectura que aplicamos en Orange para monitorizar KPIs críticos e incidentes de cliente.',
          deltaHighlight: 'Recálculo estratégico en tiempo real',
        },
      },
    ],
  },
  telemetryLab: {
    chapter: 'CAPÍTULO 03 // TELEMETRY ENGINEERING LAB',
    title: 'Telemetría Sincronizada & Análisis de Delta',
    subtitle:
      'Comparativa de canales a 60 Hz entre línea base de simulador y telemetría optimizada en pista real.',
    stageNotice:
      'NÚCLEO DE DATOS ACTIVO · PREPARADO PARA SINCRONIZADOR 3D GHOST-CAR (BLOQUE 5)',
    presets: [
      {
        id: 'jarama',
        tabLabel: 'Jarama · F4 Sector 2',
        baselineLabel: 'Lap 14 (Sim Baseline)',
        optimizedLabel: 'Lap 18 (Real F4 Test / Opt)',
        deltaBadge: 'DELTA: -0.248s (GAIN) // 60 HZ MOTEC SYNC',
        apexSpeed: '142.4 km/h',
        insights: [
          {
            label: 'Punto de Frenada',
            detail: 'Ataque inicial a 98 bar con regresión lineal 0.08 s más rápida hacia el vértice.',
          },
          {
            label: 'Velocidad en Vértice',
            detail: '+4.2 km/h de paso mínimo gracias a menor saturación térmica en el eje delantero.',
          },
          {
            label: 'Tracción de Salida',
            detail: 'Apertura al 100% de mariposa 11 metros antes sin activar sobreviraje.',
          },
        ],
      },
      {
        id: 'silverstone',
        tabLabel: 'Silverstone · Copse Corner',
        baselineLabel: 'GT3 Sim Setup A',
        optimizedLabel: 'GT3 Real Session (Copse)',
        deltaBadge: 'DELTA: -0.185s (GAIN) // 60 HZ BOSCH SYNC',
        apexSpeed: '236.8 km/h',
        insights: [
          {
            label: 'Compresión Aerodinámica',
            detail: 'Toque leve de freno (18%) para asentar el splitter delantero antes del giro a 240 km/h.',
          },
          {
            label: 'Carga Lateral',
            detail: 'Pico sostenido superior a 2.2 G apoyado en carga aerodinámica de alta velocidad.',
          },
          {
            label: 'Gestión TC2',
            detail: 'Cero intrusión del control de tracción hacia Maggotts manteniendo momento lineal.',
          },
        ],
      },
    ],
  },
  experience: {
    chapter: 'CAPÍTULO 04 // INGENIERÍA & IMPACTO CORPORATIVO',
    title: 'Del Pit-Wall al Cockpit Ejecutivo de Datos',
    corporateLabel: 'CARRERA CORPORATIVA',
    orangeRole: {
      company: 'Orange España',
      role: 'CX Cockpit Analytics',
      department: 'Customer Experience & Operational Intelligence',
      period: '2026 — PRESENTE',
      summary:
        'Integrado en el equipo responsable de la inteligencia analítica de experiencia de cliente (CX), transformando millones de interacciones operativas en cuadros de mando ejecutivos e insights accionables.',
      bullets: [
        'Diseño y automatización de cuadros de mando ejecutivos en Power BI y modelos semánticos DAX.',
        'Construcción de procesos de limpieza, cruce y transformación de datos con SQL y Python para embudos de cliente.',
        'Monitorización continua de KPIs operativos (NPS, CSAT, FCR y tiempos medios de resolución).',
      ],
    },
    projectsLabel: 'INGENIERÍA DE SOFTWARE & DATA PIPELINES',
    featuredProject: {
      title: 'FastF1 & MoTeC Telemetry Pipeline',
      subtitle: 'Python Data Pipeline, .ibt Parser & Visualizer',
      description:
        'Pipeline modular en Python que ingesta telemetría oficial de Fórmula 1 (FastF1 API) y archivos binarios locales (.ibt de iRacing). Ejecuta alineación espacial de vueltas rápidas, mapas de calor de degradación de neumáticos y exportación directa compatible con MoTeC i2 Pro.',
      tags: ['Python 3.12', 'Pandas', 'NumPy', 'FastF1', 'iRacing .ibt SDK', 'Plotly', 'MoTeC Export'],
      repoCta: 'Explorar Perfil en GitHub',
    },
  },
  stack: {
    chapter: 'CAPÍTULO 05 // ARQUITECTURA TÉCNICA',
    title: 'Habilidades Técnicas & Stack de Ingeniería',
    groups: [
      {
        id: 'software',
        code: 'SYS-01 // CORE CODE',
        title: 'Software & Ingeniería',
        subtitle: 'Algoritmia, estructuras de datos y pipelines',
        items: [
          { name: 'Python (Data / FastF1 / ETL)', level: 'Avanzado', pct: 94 },
          { name: 'SQL & Bases de Datos Relacionales', level: 'Avanzado', pct: 90 },
          { name: 'C / C++ (Algoritmos & Sistemas)', level: 'Académico Sólido', pct: 78 },
          { name: 'Git, GitHub Actions & CI/CD', level: 'Productivo', pct: 86 },
        ],
      },
      {
        id: 'analytics',
        code: 'SYS-02 // BI & CX DATA',
        title: 'Analytics & Cockpit BI',
        subtitle: 'Inteligencia operativa y visualización ejecutiva',
        items: [
          { name: 'Power BI & Modelado DAX', level: 'Profesional', pct: 92 },
          { name: 'Pandas, NumPy & Plotly', level: 'Avanzado', pct: 91 },
          { name: 'Diseño de KPIs Operativos (CX)', level: 'Orange España', pct: 90 },
          { name: 'Automatización de Pipelines ETL', level: 'Producción', pct: 87 },
        ],
      },
      {
        id: 'motorsport',
        code: 'SYS-03 // VEHICLE DYNAMICS',
        title: 'Motorsport & Telemetría',
        subtitle: 'Adquisición a 60 Hz y física vehicular',
        items: [
          { name: 'MoTeC i2 Pro Telemetry', level: 'Experto', pct: 96 },
          { name: 'iRacing SDK & Parser Binario .ibt', level: 'Experto', pct: 95 },
          { name: 'Aerodinámica & Setup de Chasis', level: 'Competición', pct: 92 },
          { name: 'Modelos Estratégicos 24 Horas', level: 'Daytona Winner', pct: 95 },
        ],
      },
    ],
  },
  achievements: {
    chapter: 'CAPÍTULO 06 // RENDIMIENTO EN ÉLITE',
    title: 'Palmarés en Competición Internacional',
    items: [
      {
        year: '2024',
        title: 'Campeón FIA F4 Regional Tour (iRacing)',
        series: 'FIA F4 Official Platform',
        badge: 'P1 CAMPEÓN ABSOLUTO',
        atmosphere: 'f4-aero',
        description:
          'Título absoluto de temporada regular en monoplazas. Máxima consistencia en clasificación, gestión estratégica de rebufos y optimización aerodinámica en circuitos técnicos.',
      },
      {
        year: '2023',
        title: 'Ganador 24 Horas de Daytona (iRacing) 🏆',
        series: 'iRacing Official Special Event',
        badge: 'VICTORIA 24H ENDURANCE',
        atmosphere: 'daytona-night',
        description:
          'Victoria en una de las pruebas de resistencia más exigentes del mundo. 24 horas ininterrumpidas, doble stint nocturno sin incidentes, ahorro milimétrico de combustible (lift & coast) y estrategia calculada con telemetría en vivo.',
        extraPodia: '🥉 Top 3 en las 24 Horas de Spa-Francorchamps (GT3 multi-clase con meteorología dinámica).',
      },
      {
        year: '2022',
        title: 'Top 10 España & F1 Esports Challenger Series',
        series: 'KR Gaming Esports · Plataforma Oficial F1',
        badge: 'TOP 10 NACIONAL',
        atmosphere: 'esports-lidar',
        description:
          'Piloto oficial de KR Gaming en las máximas divisiones nacionales (SF1 y SCNEF1) y clasificación a las F1 Esports Challenger Series entre los diez pilotos más rápidos de España.',
      },
      {
        year: '2021',
        title: 'WSO F1 Series & Debut de Alta Competición',
        series: 'Open-Wheel Competitive Debut',
        badge: 'FUNDAMENTOS TELEMÉTRICOS',
        atmosphere: 'f4-aero',
        description:
          'Especialización inicial en adquisición de datos de frenada, mapas de diferencial electrónico y consistencia de ritmo en tanda larga.',
      },
    ],
  },
  contact: {
    chapter: 'CAPÍTULO 07 // PIT-WALL COMMS',
    title: '¿Hablamos de Datos, Software o Rendimiento?',
    subtitle:
      'Disponible para oportunidades en Ingeniería de Datos, Software, Analytics e innovación tecnológica en Madrid o internacional.',
    copyEmailLabel: 'COPIAR CORREO DIRECTO',
    copiedLabel: 'CORREO COPIADO AL PORTAPAPELES',
    form: {
      nameLabel: 'NOMBRE / ORGANIZACIÓN',
      namePlaceholder: 'Ej. María García — Head of Data',
      emailLabel: 'CORREO ELECTRÓNICO',
      emailPlaceholder: 'nombre@empresa.com',
      messageLabel: 'MENSAJE O PROPUESTA TÉCNICA',
      messagePlaceholder: 'Cuéntame sobre el equipo, reto técnico o proyecto...',
      submitLabel: 'TRANSMITIR MENSAJE AL PIT-WALL',
      successMessage: 'Transmisión preparada en tu cliente de correo · Respuesta < 24h.',
    },
    footerNote: 'DISEÑADO CON ARQUITECTURA PIT-WALL OS // MADRID · PARÍS · LONDRES',
  },
};
