import type { Dictionary } from './types';

export const en: Dictionary = {
  meta: {
    roleBadge: 'ORANGE CX COCKPIT ANALYTICS',
    availability: 'OPEN FOR ENGINEERING & DATA ROLES // MADRID & GLOBAL',
  },
  nav: {
    hero: 'Overview',
    about: 'Story',
    'sim-to-real': 'Sim-to-Real',
    telemetry: '60Hz Telemetry',
    experience: 'Experience',
    stack: 'Tech Stack',
    achievements: 'Track Record',
    contact: 'Contact',
    cta: '>_ PIT-WALL RADIO',
  },
  ignition: {
    systemTitle: 'HT // TELEMETRY & DATA OS v4.0',
    steps: [
      'CALIBRATING 60 HZ TELEMETRY CHANNELS...',
      'SYNCHRONIZING AERO WIND-TUNNEL & LIDAR MESH...',
      'MOUNTING ETL PIPELINES & COCKPIT ANALYTICS...',
      'PIT-WALL SYSTEM ARMED FOR IGNITION',
    ],
    enterLabel: 'LAUNCHING TELEMETRY',
  },
  hud: {
    sectorLabel: 'ACTIVE SECTOR',
    velocityLabel: 'SCROLL VEL.',
    longitudinalG: 'LONGITUDINAL G',
    renderFps: 'RENDER ENGINE',
    audioOn: 'AUDIO ON',
    audioOff: 'AUDIO MUTE',
    webglStandby: '3D WIND-TUNNEL // LAYER ARMED',
  },
  hero: {
    eyebrow: 'DATA ANALYTICS // SOFTWARE ENGINEERING // MOTORSPORT',
    headlineStart: 'Bridging ',
    headlineAccent: 'code, data,',
    headlineEnd: ' and racing performance.',
    bio: 'Computer Engineering student and analyst on the CX Cockpit Analytics team at Orange Spain. Former elite competitive SimRacer and telemetry engineer translating high-stakes pit-wall methodology into real-time software and enterprise data pipelines.',
    primaryCta: 'Launch Live Telemetry',
    secondaryCta: 'Open Pit-Wall Comms',
    highlights: [
      {
        value: '24H 🏆',
        title: 'Daytona 24h Winner',
        subtitle: 'iRacing Special Event · Fuel strategy, double night stints & live telemetry',
        accent: 'papaya',
      },
      {
        value: 'TOP 10',
        title: 'F1 Esports Spain',
        subtitle: 'F1 Challenger Series & KR Gaming premier tier',
        accent: 'lidar',
      },
      {
        value: '5+ YRS',
        title: 'Telemetry Engineering',
        subtitle: 'MoTeC i2 Pro, Python FastF1, .ibt SDK & vehicle setups',
        accent: 'green',
      },
      {
        value: 'ORANGE',
        title: 'CX Cockpit Analytics',
        subtitle: 'Automated ETL pipelines, SQL/Python & executive KPI cockpits',
        accent: 'papaya',
      },
    ],
  },
  about: {
    chapter: 'CHAPTER 01 // ORIGIN STORY',
    title: 'From high-frequency telemetry to data-driven decisions',
    paragraphs: [
      'My engineering journey started long before writing my first production SQL query or compiling algorithms at university. It began dissecting hundreds of 60 Hz telemetry channels millisecond by millisecond to extract tenths of a second in official Formula 1 championships and 24-hour endurance races.',
      'Competing in the F1 Esports Challenger Series and winning the 24 Hours of Daytona instilled one core principle: telemetry never lies. Raw sensor streams expose thermal compound degradation, apex inefficiencies, and fuel windows with surgical precision under extreme pressure.',
      'Today I bring that exact pit-wall mindset to the CX Cockpit Analytics team at Orange Spain while completing my B.Sc. in Computer Engineering: monitoring live operational streams, engineering reliable ETL pipelines, and crafting executive cockpits that turn complex data into immediate action.',
    ],
    paragraphTags: [
      '01 // 60 HZ TELEMETRY ORIGINS',
      '02 // 24-HOUR ENDURANCE PRECISION',
      '03 // ENTERPRISE DATA AT ORANGE CX',
    ],
    calloutTitle: 'Performance engineering across physical & digital twins',
    calloutBody:
      'Rare intersection of predictive data modeling, automated Python telemetry ingestion, and empirical real-world track correlation aboard Formula 4 open-wheelers, GT3 machinery, and sub-zero Arctic ice testing.',
    consoleTitle: 'SYSTEM_PROFILE // TELEMETRY_KERNEL',
    consoleStatus: 'STABLE_BUILD · LATENCY 12ms · READY',
    runDiagnosticLabel: 'RUN KERNEL',
    runningLabel: 'EXECUTING...',
    diagnosticOutput: {
      orange: [
        '[ETL_INGEST] 1.42M customer experience events validated with zero drop',
        '[SQL_ENGINE] Live NPS / CSAT / FCR analytical views aggregated in 11.4 ms',
        '[POWER_BI] Semantic DAX model synced with CX Executive Cockpit ✓',
      ],
      motorsport: [
        '[DAYTONA_24H] Double night stint verified · 0x incidents · P1 Overall Winner',
        '[JARAMA_F4] Turn 1 hydraulic release delta (-0.08s) correlated',
        '[MOTEC_SYNC] 60 Hz telemetry aligned across F4, GT3 & Arctic Ice ✓',
      ],
      academic: [
        '[QUERY_OK] 1 record fetched from academic_kernel (0.38 ms)',
        '[DEGREE] B.Sc. in Computer Engineering · Data Science, Systems & Software',
        '[STACK_LINK] C/C++ Algorithms + Python Data + Relational DBs online ✓',
      ],
    },
    lidarModule: {
      header: 'VOLUMETRIC LIDAR SCANNER // BIOMETRIC TWIN',
      subHeader: '18,432 GPU POINTS · REAL-TIME DEPTH RELIEF',
      modes: {
        lidar: 'LIDAR CLOUD',
        thermal: 'THERMAL IR',
        contour: 'CAD CONTOUR',
      },
      slotHint: 'F1 HELMET TWIN ACTIVE · SLOT ARMED FOR 3D PORTRAIT',
      dragHint: 'MOVE CURSOR TO PROBE 3D DEPTH RELIEF',
    },
  },
  simToReal: {
    chapter: 'CHAPTER 02 // EMPIRICAL TRACK VALIDATION',
    title: 'Sim-to-Real: From Sensor Streams to Asphalt',
    subtitle:
      'Direct correlation between simulator physics models and real-world track instrumentation (MoTeC, Bosch Motorsport, and extreme low-mu physics).',
    filterLabel: 'VERIFIED TRACK SESSIONS [04]',
    sessions: [
      {
        id: 'jarama',
        code: 'TRK-01 // F4',
        category: 'REAL FORMULA 4',
        circuit: 'CIRCUITO DEL JARAMA',
        countryCode: 'ES · 3.850 KM',
        headline: 'Trail-braking correlation & open-wheel chassis dynamics',
        summary:
          'Private Formula 4 test session in Madrid. Empirical validation of hydraulic brake release curves, lateral G tolerances, and longitudinal weight transfer against iRacing physics models.',
        specs: [
          { label: 'DOWNFORCE', value: 'High Aero F4' },
          { label: 'TELEMETRY', value: 'MoTeC i2 Sync' },
          { label: 'FOCUS', value: 'Braking Delta' },
        ],
        deepDive: {
          badge: 'TELEMETRY CORRELATION // NUVOLARI (T1)',
          title: 'Formula 4 Private Test // Circuito del Jarama',
          objectiveLabel: 'ENGINEERING OBJECTIVE',
          objective:
            'Quantify the delta between a simulator load-cell brake pedal and the real dual-piston hydraulic master cylinder aboard a Formula 4 single-seater.',
          findingLabel: 'EMPIRICAL FINDING',
          finding:
            'Identified a 0.08s faster hydraulic bleed-off into Turn 1 (Nuvolari), sharpening front-axle rotation on entry without locking or overheating the front compound.',
          deltaHighlight: '-0.08s hydraulic brake release at T1',
        },
      },
      {
        id: 'silverstone',
        code: 'TRK-02 // GT3',
        category: 'GT3 COMPETITION',
        circuit: 'SILVERSTONE GP CIRCUIT',
        countryCode: 'UK · 5.891 KM',
        headline: 'High-speed aero platform & Bosch Motorsport electronics',
        summary:
          'Private track test at the iconic British Grand Prix venue in GT3 machinery. Direct analysis of racing ABS intervention, high-load throttle modulation (Copse, Maggotts/Becketts), and Pirelli DHF thermal windows.',
        specs: [
          { label: 'APEX SPEED', value: '> 220 km/h' },
          { label: 'ELECTRONICS', value: 'Bosch Racing' },
          { label: 'LATERAL G', value: '> 2.2 G' },
        ],
        deepDive: {
          badge: 'HIGH-SPEED AERO STUDY // COPSE & CLUB',
          title: 'GT3 Private Track Session // Silverstone GP',
          objectiveLabel: 'ENGINEERING OBJECTIVE',
          objective:
            'Monitor aero balance across front splitter and rear wing above 220 km/h through Copse Corner while correlating hot Pirelli DHF tire pressures.',
          findingLabel: 'EMPIRICAL FINDING',
          finding:
            'Calibrated Bosch traction control (TC2) slip targets to eliminate longitudinal wheelspin exiting Club Corner on thermally degraded rear tires.',
          deltaHighlight: '> 2.2 G sustained lateral load at Copse',
        },
      },
      {
        id: 'ivalo',
        code: 'TRK-03 // ICE',
        category: 'LOW-MU DYNAMICS',
        circuit: 'IVALO ARCTIC LAKE',
        countryCode: 'FI · -22 °C',
        headline: 'McLaren Arctic Experience: chassis physics on pure ice',
        summary:
          'Specialized winter dynamics program on frozen lakes in Finnish Lapland. Empirical study of yaw-rate control, studded competition tires, and differential locking at minimal friction coefficients (μ < 0.15).',
        specs: [
          { label: 'SURFACE', value: 'Pure Ice (μ < 0.15)' },
          { label: 'AMBIENT', value: '-22 °C' },
          { label: 'TECHNIQUE', value: 'Pendulum Turn' },
        ],
        deepDive: {
          badge: 'SUB-ZERO LOW-FRICTION LAB // LAPLAND',
          title: 'McLaren Arctic Driving Experience // Ivalo',
          objectiveLabel: 'ENGINEERING OBJECTIVE',
          objective:
            'Master longitudinal and lateral load transfer on pure ice to induce controlled pre-apex rotation (pendulum turn) where mechanical grip approaches zero.',
          findingLabel: 'EMPIRICAL FINDING',
          finding:
            'Sub-millimeter throttle modulation stabilized sustained slip angles, maximizing stud bite on corner exit under -22 °C Arctic conditions.',
          deltaHighlight: 'Precision yaw control at μ < 0.15 (-22 °C)',
        },
      },
      {
        id: 'monaco',
        code: 'TRK-04 // OPS',
        category: 'PIT-WALL & STRATEGY',
        circuit: 'MONACO GP & DUBAI 24H',
        countryCode: 'MC / AE · FIA OPS',
        headline: 'Live pit-wall telemetry mesh & endurance strategy execution',
        summary:
          'Embedded paddock access at the Formula 1 Monaco Grand Prix and the 24 Hours of Dubai. Direct observation of garage telemetry topologies, race-engineer radio protocols, and pit-wall software.',
        specs: [
          { label: 'ENVIRONMENT', value: 'FIA F1 & 24H Series' },
          { label: 'COMMS', value: 'Pit-Wall Mesh' },
          { label: 'ENTERPRISE LINK', value: 'Orange CX Live' },
        ],
        deepDive: {
          badge: 'REAL-TIME DECISION ARCHITECTURE',
          title: 'Paddock & Pit-Wall Operations // Monaco & Dubai',
          objectiveLabel: 'ENGINEERING OBJECTIVE',
          objective:
            'Examine how performance engineers isolate core vs. surface tire temperature channels and recompute pit windows live under Code 60 or Safety Car neutralizations.',
          findingLabel: 'ENTERPRISE DATA PARALLEL',
          finding:
            'The zero-latency pipeline reliability demanded on an endurance pit-wall mirrors how we architect live customer incident and KPI cockpits at Orange.',
          deltaHighlight: 'Sub-second strategic window recalculation',
        },
      },
    ],
  },
  telemetryLab: {
    chapter: 'CHAPTER 03 // TELEMETRY ENGINEERING LAB',
    title: 'Synchronized 60 Hz Telemetry & Delta Analysis',
    subtitle:
      'High-frequency channel comparison between simulator baseline laps and real-world track optimization.',
    stageNotice:
      'TELEMETRY KERNEL ONLINE · ARMED FOR 3D GHOST-CAR SYNCHRONIZER (BLOCK 5)',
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
            label: 'Braking Attack',
            detail: '98 bar peak hydraulic attack with a 0.08s sharper trail-braking bleed into the apex.',
          },
          {
            label: 'Minimum Apex Speed',
            detail: '+4.2 km/h carried mid-corner by preventing front-outer tire thermal saturation.',
          },
          {
            label: 'Exit Traction',
            detail: '100% throttle commitment 11 meters earlier with zero rear slip instability.',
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
            label: 'Aero Platform Pitch',
            detail: '18% brush brake pins the front splitter for crisp turn-in above 240 km/h.',
          },
          {
            label: 'Sustained Lateral G',
            detail: 'Over 2.2 G lateral load stabilized through balanced high-speed downforce.',
          },
          {
            label: 'Bosch TC2 Release',
            detail: 'Zero traction-control power cut accelerating toward Maggotts & Becketts.',
          },
        ],
      },
    ],
  },
  experience: {
    chapter: 'CHAPTER 04 // ENTERPRISE DATA & SOFTWARE',
    title: 'From the Pit-Wall to the Executive Data Cockpit',
    corporateLabel: 'CORPORATE EXPERIENCE',
    orangeRole: {
      company: 'Orange Spain',
      role: 'CX Cockpit Analytics',
      department: 'Customer Experience & Operational Intelligence',
      period: '2026 — PRESENT',
      summary:
        'Member of the analytical intelligence unit overseeing Customer Experience (CX), turning millions of operational customer interactions into automated executive cockpits and actionable decisions.',
      bullets: [
        'Architecting automated executive dashboards and semantic DAX models in Power BI.',
        'Engineering SQL and Python ETL data-cleaning pipelines for end-to-end customer journey funnels.',
        'Real-time monitoring of critical operational KPIs (NPS, CSAT, FCR, and mean resolution times).',
      ],
    },
    projectsLabel: 'SOFTWARE ENGINEERING & OPEN SOURCE',
    featuredProject: {
      title: 'FastF1 & MoTeC Telemetry Pipeline',
      subtitle: 'Python Data Pipeline, .ibt Parser & Visualizer',
      description:
        'Modular Python engineering tool ingesting official Formula 1 telemetry (FastF1 API) alongside local binary iRacing telemetry (.ibt). Performs spatial lap alignment, tire-degradation heatmaps, and direct MoTeC i2 Pro export.',
      tags: ['Python 3.12', 'Pandas', 'NumPy', 'FastF1', 'iRacing .ibt SDK', 'Plotly', 'MoTeC Export'],
      repoCta: 'Explore GitHub Profile',
    },
  },
  stack: {
    chapter: 'CHAPTER 05 // TECHNICAL ARCHITECTURE',
    title: 'Engineering Stack & Domain Capabilities',
    groups: [
      {
        id: 'software',
        code: 'SYS-01 // CORE CODE',
        title: 'Software & Data Systems',
        subtitle: 'Algorithms, relational architecture & automation',
        items: [
          { name: 'Python (Data / FastF1 / ETL)', level: 'Advanced', pct: 94 },
          { name: 'SQL & Relational Databases', level: 'Advanced', pct: 90 },
          { name: 'C / C++ (Algorithms & Systems)', level: 'Academic Core', pct: 78 },
          { name: 'Git, GitHub Actions & CI/CD', level: 'Production', pct: 86 },
        ],
      },
      {
        id: 'analytics',
        code: 'SYS-02 // BI & CX DATA',
        title: 'Analytics & Executive BI',
        subtitle: 'Operational intelligence & real-time KPIs',
        items: [
          { name: 'Power BI & DAX Modeling', level: 'Professional', pct: 92 },
          { name: 'Pandas, NumPy & Plotly', level: 'Advanced', pct: 91 },
          { name: 'Operational Cockpit KPI Design', level: 'Orange Spain', pct: 90 },
          { name: 'ETL Data Pipeline Automation', level: 'In Production', pct: 87 },
        ],
      },
      {
        id: 'motorsport',
        code: 'SYS-03 // VEHICLE DYNAMICS',
        title: 'Motorsport & Telemetry',
        subtitle: '60 Hz sensor acquisition & race strategy',
        items: [
          { name: 'MoTeC i2 Pro Telemetry', level: 'Expert', pct: 96 },
          { name: 'iRacing SDK & Binary .ibt Parser', level: 'Expert', pct: 95 },
          { name: 'Aerodynamics & Chassis Tuning', level: 'Competition', pct: 92 },
          { name: '24h Endurance Strategy Models', level: 'Daytona Winner', pct: 95 },
        ],
      },
    ],
  },
  achievements: {
    chapter: 'CHAPTER 06 // COMPETITIVE TRACK RECORD',
    title: 'Elite Motorsport & SimRacing Honours',
    items: [
      {
        year: '2024',
        title: 'FIA F4 Regional Tour Champion (iRacing)',
        series: 'FIA F4 Official Platform',
        badge: 'P1 OVERALL CHAMPION',
        atmosphere: 'f4-aero',
        description:
          'Overall regular-season open-wheel title built on qualifying consistency, slipstream energy management, and bespoke high-downforce setups across technical circuits.',
      },
      {
        year: '2023',
        title: '24 Hours of Daytona Winner (iRacing) 🏆',
        series: 'iRacing Official Special Event',
        badge: '24H ENDURANCE WINNER',
        atmosphere: 'daytona-night',
        description:
          'Landmark victory in one of world simracing’s toughest endurance tests: 24 continuous hours, incident-free double night stints, precision lift-and-coast fuel targets, and live telemetry strategy.',
        extraPodia: '🥉 Top 3 at the 24 Hours of Spa-Francorchamps (multi-class GT3 in dynamic wet weather).',
      },
      {
        year: '2022',
        title: 'Top 10 Spain & F1 Esports Challenger Series',
        series: 'KR Gaming Esports · Official F1 Platform',
        badge: 'NATIONAL TOP 10',
        atmosphere: 'esports-lidar',
        description:
          'Official driver for KR Gaming across Spain’s premier leagues (SF1 & SCNEF1), qualifying for the F1 Esports Challenger Series among the top ten fastest drivers nationwide.',
      },
      {
        year: '2021',
        title: 'WSO F1 Series & Competitive Open-Wheel Debut',
        series: 'Open-Wheel Competitive Debut',
        badge: 'TELEMETRY FOUNDATIONS',
        atmosphere: 'f4-aero',
        description:
          'Foundational mastery in brake-trace telemetry, electronic differential mapping, and long-stint tire management.',
      },
    ],
  },
  contact: {
    chapter: 'CHAPTER 07 // PIT-WALL COMMS',
    title: 'Ready to Talk Data, Software, or Performance?',
    subtitle:
      'Available for Data Engineering, Software Engineering, Business Intelligence, and Motorsport Tech opportunities in Madrid or internationally.',
    copyEmailLabel: 'COPY DIRECT EMAIL',
    copiedLabel: 'EMAIL COPIED TO CLIPBOARD',
    form: {
      nameLabel: 'NAME / ORGANIZATION',
      namePlaceholder: 'e.g. Alex Mercer — VP of Data Engineering',
      emailLabel: 'EMAIL ADDRESS',
      emailPlaceholder: 'name@company.com',
      messageLabel: 'PROJECT OR OPPORTUNITY BRIEF',
      messagePlaceholder: 'Tell me about your team, engineering challenge, or role...',
      submitLabel: 'TRANSMIT TO PIT-WALL',
      successMessage: 'Transmission opened in your mail client · Response < 24h.',
    },
    footerNote: 'ENGINEERED WITH PIT-WALL OS ARCHITECTURE // MADRID · PARIS · LONDON',
  },
};
