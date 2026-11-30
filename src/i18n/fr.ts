import type { Dictionary } from './types';

export const fr: Dictionary = {
  meta: {
    roleBadge: 'ORANGE CX COCKPIT ANALYTICS',
    availability: 'DISPONIBLE POUR PROJETS DATA & LOGICIEL // MADRID & INTERNATIONAL',
  },
  nav: {
    hero: 'Accueil',
    about: 'Parcours',
    'sim-to-real': 'Sim-to-Real',
    telemetry: 'Télémétrie 60Hz',
    experience: 'Expérience',
    stack: 'Stack',
    achievements: 'Palmarès',
    contact: 'Contact',
    cta: '>_ RADIO PIT-WALL',
  },
  ignition: {
    systemTitle: 'HT // TELEMETRY & DATA OS v4.0',
    steps: [
      'CALIBRATION DES CANAUX DE TÉLÉMÉTRIE 60 HZ...',
      'SYNCHRONISATION SOUFFLERIE AÉRO & MAILLAGE LIDAR...',
      'CONNEXION DES PIPELINES ETL & COCKPIT ANALYTICS...',
      'SYSTÈME PIT-WALL PRÊT POUR L’ALLUMAGE',
    ],
    enterLabel: 'DÉMARRAGE TÉLÉMÉTRIE',
  },
  hud: {
    sectorLabel: 'SECTEUR ACTIF',
    velocityLabel: 'VIT. SCROLL',
    longitudinalG: 'FORCE G LONG.',
    renderFps: 'MOTEUR RENDU',
    audioOn: 'AUDIO ACTIF',
    audioOff: 'AUDIO MUET',
    webglStandby: 'SOUFFLERIE 3D // COUCHE ACTIVE',
  },
  hero: {
    eyebrow: 'DATA ANALYTICS // INGÉNIERIE LOGICIELLE // MOTORSPORT',
    headlineStart: 'Allier ',
    headlineAccent: 'code, données',
    headlineEnd: ' et performance de haute compétition.',
    bio: 'Étudiant en Ingénierie Informatique et analyste au sein de l’équipe CX Cockpit Analytics chez Orange Espagne. Ancien pilote SimRacing d’élite et analyste télémétrie, transposant la rigueur du pit-wall au développement logiciel et aux pipelines de données temps réel.',
    primaryCta: 'Explorer la Télémétrie Live',
    secondaryCta: 'Ouvrir le Canal Contact',
    highlights: [
      {
        value: '24H 🏆',
        title: 'Vainqueur 24h de Daytona',
        subtitle: 'iRacing Special Event · Stratégie, doubles relais de nuit & télémétrie',
        accent: 'papaya',
      },
      {
        value: 'TOP 10',
        title: 'F1 Esports Espagne',
        subtitle: 'F1 Challenger Series & KR Gaming division élite',
        accent: 'lidar',
      },
      {
        value: '+5 ANS',
        title: 'Ingénierie Télémétrique',
        subtitle: 'MoTeC i2 Pro, Python FastF1, SDK .ibt & réglages châssis',
        accent: 'green',
      },
      {
        value: 'ORANGE',
        title: 'CX Cockpit Analytics',
        subtitle: 'Pipelines ETL automatisés, SQL/Python & tableaux de bord exécutifs',
        accent: 'papaya',
      },
    ],
  },
  about: {
    chapter: 'CHAPITRE 01 // L’HISTOIRE',
    title: 'Du simulateur à la décision pilotée par la donnée',
    paragraphs: [
      'Mon parcours technologique a débuté bien avant ma première requête SQL ou la compilation d’algorithmes à l’université. Il est né de l’analyse milliseconde par milliseconde de centaines de canaux de télémétrie pour gagner des centièmes en championnats officiels de Formule 1 et sur des courses d’endurance de 24 heures.',
      'Concourir en F1 Esports Challenger Series et remporter les 24 Heures de Daytona sur iRacing m’a enseigné une règle absolue : la télémétrie ne ment jamais. Les flux bruts révèlent avec une précision chirurgicale la dégradation thermique des gommes, les pertes en entrée de virage et les fenêtres de consommation sous pression extrême.',
      'Aujourd’hui, j’applique cette même exigence au sein de l’équipe CX Cockpit Analytics chez Orange Espagne tout en poursuivant mon diplôme d’Ingénierie Informatique : superviser des flux temps réel, bâtir des pipelines ETL robustes et concevoir des cockpits décisionnels opérationnels.',
    ],
    paragraphTags: [
      '01 // ORIGINES TÉLÉMÉTRIQUES 60 HZ',
      '02 // RIGUEUR ENDURANCE 24 HEURES',
      '03 // ARCHITECTURE DATA CHEZ ORANGE CX',
    ],
    calloutTitle: 'Ingénierie appliquée à la haute performance',
    calloutBody:
      'Alliance rare entre modélisation analytique, acquisition automatisée sous Python et validation empirique sur circuit réel au volant de monoplaces Formule 4, de GT3 et sur glace arctique.',
    consoleTitle: 'SYSTEM_PROFILE // TELEMETRY_KERNEL',
    consoleStatus: 'STABLE_BUILD · LATENCE 12ms · PRÊT',
    runDiagnosticLabel: 'EXÉCUTER KERNEL',
    runningLabel: 'EXÉCUTION...',
    diagnosticOutput: {
      orange: [
        '[ETL_INGEST] 1,42M d’événements parcours client validés sans perte',
        '[SQL_ENGINE] Vues analytiques NPS / CSAT / FCR agrégées en 11,4 ms',
        '[POWER_BI] Modèle sémantique DAX synchronisé avec le Cockpit CX ✓',
      ],
      motorsport: [
        '[DAYTONA_24H] Double relais nocturne vérifié · 0x incident · Vainqueur P1',
        '[JARAMA_F4] Delta hydraulique virage 1 (-0,08 s) corrélé sur piste',
        '[MOTEC_SYNC] Télémétrie 60 Hz alignée sur F4, GT3 & Glace Arctique ✓',
      ],
      academic: [
        '[QUERY_OK] 1 ligne extraite depuis academic_kernel (0,38 ms)',
        '[DIPLÔME] Ingénierie Informatique · Data Science, Systèmes & Logiciel',
        '[STACK_LINK] Algorithmes C/C++ + Python Data + Bases SQL actifs ✓',
      ],
    },
    lidarModule: {
      header: 'SCANNER VOLUMÉTRIQUE LIDAR // JUMEAU BIOMÉTRIQUE',
      subHeader: '18 432 POINTS GPU · RELIEF 3D TEMPS RÉEL',
      modes: {
        lidar: 'NUAGE LIDAR',
        thermal: 'IR THERMIQUE',
        contour: 'MAILLAGE CAD',
      },
      slotHint: 'JUMEAU CASQUE F1 ACTIF · PRÊT POUR PORTRAIT 3D',
      dragHint: 'DÉPLACEZ LE CURSEUR POUR SONDER LE RELIEF 3D',
    },
  },
  simToReal: {
    chapter: 'CHAPITRE 02 // VALIDATION SUR PISTE',
    title: 'Sim-to-Real : De la Donnée à l’Asphalte',
    subtitle:
      'Corrélation directe entre modèles physiques de simulation et instrumentation réelle en piste (MoTeC, Bosch Motorsport et adhérence polaire).',
    filterLabel: 'SESSIONS PISTE VÉRIFIÉES [04]',
    sessions: [
      {
        id: 'jarama',
        code: 'TRK-01 // F4',
        category: 'MONOPLACE F4 RÉELLE',
        circuit: 'CIRCUIT DU JARAMA',
        countryCode: 'ES · 3,850 KM',
        headline: 'Corrélation du freinage dégressif et dynamique monoplace',
        summary:
          'Essais privés en Formule 4 à Madrid. Validation empirique des courbes de pression hydraulique, des forces G latérales et du transfert de masse face au modèle de simulation.',
        specs: [
          { label: 'APPUI AÉRO', value: 'High Aero F4' },
          { label: 'ACQUISITION', value: 'MoTeC i2 Sync' },
          { label: 'OBJECTIF', value: 'Braking Delta' },
        ],
        deepDive: {
          badge: 'CORRÉLATION TÉLÉMÉTRIQUE // NUVOLARI (T1)',
          title: 'Essais Privés Formule 4 // Circuit du Jarama',
          objectiveLabel: 'OBJECTIF D’INGÉNIERIE',
          objective:
            'Mesurer l’écart entre une pédale à capteur de force (load-cell) sur simulateur et la résistance hydraulique réelle du maître-cylindre double piston d’une Formule 4.',
          findingLabel: 'RÉSULTAT EMPIRIQUE',
          finding:
            'Identification d’une décompression de frein 0,08 s plus franche à l’inscription du virage 1 (Nuvolari), optimisant la rotation du train avant sans blocage thermique.',
          deltaHighlight: '-0,08 s relâchement hydraulique au T1',
        },
      },
      {
        id: 'silverstone',
        code: 'TRK-02 // GT3',
        category: 'GT3 COMPÉTITION',
        circuit: 'SILVERSTONE GP CIRCUIT',
        countryCode: 'UK · 5,891 KM',
        headline: 'Plateforme aéro haute vitesse et électronique Bosch Motorsport',
        summary:
          'Session privée sur le tracé britannique de Grand Prix en GT3. Étude de l’ABS course, modulation des gaz à haute charge (Copse, Maggotts/Becketts) et gestion thermique Pirelli DHF.',
        specs: [
          { label: 'VITESSE CORDE', value: '> 220 km/h' },
          { label: 'SYSTÈME', value: 'Bosch Racing' },
          { label: 'G-LATÉRAL', value: '> 2,2 G' },
        ],
        deepDive: {
          badge: 'ÉTUDE AÉRODYNAMIQUE // COPSE & CLUB',
          title: 'Session Privée GT3 // Silverstone GP',
          objectiveLabel: 'OBJECTIF D’INGÉNIERIE',
          objective:
            'Surveiller la stabilité de l’aileron arrière et l’effet du splitter avant à plus de 220 km/h dans Copse tout en corrélant les pressions à chaud.',
          findingLabel: 'RÉSULTAT EMPIRIQUE',
          finding:
            'Calibration fine du contrôle de traction Bosch (TC2) pour éliminer tout patinage longitudinal à la sortie de Club Corner sur gommes usées.',
          deltaHighlight: '> 2,2 G latéraux maintenus dans Copse',
        },
      },
      {
        id: 'ivalo',
        code: 'TRK-03 // ICE',
        category: 'CONTRÔLE DYNAMIQUE',
        circuit: 'LAC GELÉ D’IVALO',
        countryCode: 'FI · -22 °C',
        headline: 'McLaren Arctic Experience : dynamique châssis sur glace vive',
        summary:
          'Programme spécialisé sur lacs gelés en Laponie finlandaise. Analyse de la vitesse de lacet (yaw rate), pneus cloutés compétition et verrouillage de différentiel à friction minimale (μ < 0,15).',
        specs: [
          { label: 'SURFACE', value: 'Glace Vive (μ < 0,15)' },
          { label: 'TEMPÉRATURE', value: '-22 °C' },
          { label: 'TECHNIQUE', value: 'Appel / Contre-appel' },
        ],
        deepDive: {
          badge: 'ADHÉRENCE POLAIRE EXTRÊME // LAPONIE',
          title: 'McLaren Arctic Driving Experience // Ivalo',
          objectiveLabel: 'OBJECTIF D’INGÉNIERIE',
          objective:
            'Maîtriser le transfert de charge longitudinal et latéral sur glace pure pour déclencher une rotation contrôlée avant le point de corde.',
          findingLabel: 'RÉSULTAT EMPIRIQUE',
          finding:
            'Dosage millimétrique de l’accélérateur stabilisant l’angle de dérive (slip angle) et maximisant la motricité des clous par -22 °C.',
          deltaHighlight: 'Maîtrise du lacet à μ < 0,15 (-22 °C)',
        },
      },
      {
        id: 'monaco',
        code: 'TRK-04 // OPS',
        category: 'PIT-WALL & STRATÉGIE',
        circuit: 'GP DE MONACO & 24H DUBAÏ',
        countryCode: 'MC / AE · FIA OPS',
        headline: 'Opérations pit-wall, maillage télémétrique live et stratégie',
        summary:
          'Immersion dans le paddock du Grand Prix de Monaco de F1 et des 24 Heures de Dubaï. Observation directe des flux télémétriques au stand, des communications ingénieur-pilote et des outils stratégiques.',
        specs: [
          { label: 'ENVIRONNEMENT', value: 'FIA F1 & 24H Series' },
          { label: 'RÉSEAU', value: 'Pit-Wall Mesh' },
          { label: 'PARALLÈLE DATA', value: 'Orange CX Live' },
        ],
        deepDive: {
          badge: 'ARCHITECTURE DÉCISIONNELLE TEMPS RÉEL',
          title: 'Opérations Paddock & Pit-Wall // Monaco & Dubaï',
          objectiveLabel: 'OBJECTIF D’INGÉNIERIE',
          objective:
            'Observer l’isolation des canaux thermiques pneumatiques et le recalcul instantané des fenêtres d’arrêt sous Safety Car ou Code 60.',
          findingLabel: 'PARALLÈLE ENTREPRISE',
          finding:
            'La fiabilité des pipelines et la réactivité exigées sur un muret des stands sont identiques à celles que nous déployons chez Orange pour superviser les KPIs critiques.',
          deltaHighlight: 'Recalcul stratégique en temps réel',
        },
      },
    ],
  },
  telemetryLab: {
    chapter: 'CHAPITRE 03 // LABORATOIRE TÉLÉMÉTRIQUE',
    title: 'Télémétrie Synchronisée 60 Hz & Analyse Delta',
    subtitle:
      'Comparaison haute fréquence entre le tour de référence simulateur et l’optimisation réelle en piste.',
    stageNotice:
      'NOYAU TÉLÉMÉTRIQUE ACTIF · PRÊT POUR SYNCHRONISEUR 3D GHOST-CAR (BLOC 5)',
    presets: [
      {
        id: 'jarama',
        tabLabel: 'Jarama · F4 Secteur 2',
        baselineLabel: 'Tour 14 (Réf. Sim)',
        optimizedLabel: 'Tour 18 (Test F4 Réel / Opt)',
        deltaBadge: 'DELTA : -0,248 s (GAIN) // 60 HZ MOTEC SYNC',
        apexSpeed: '142,4 km/h',
        insights: [
          {
            label: 'Attaque de Freinage',
            detail: 'Pic initial à 98 bars suivi d’une dégressivité 0,08 s plus incisive vers la corde.',
          },
          {
            label: 'Vitesse au Point de Corde',
            detail: '+4,2 km/h conservés grâce à la réduction de la saturation thermique du train avant.',
          },
          {
            label: 'Motricité en Sortie',
            detail: 'Pleine charge d’accélérateur 11 mètres plus tôt sans décrochage du train arrière.',
          },
        ],
      },
      {
        id: 'silverstone',
        tabLabel: 'Silverstone · Virage de Copse',
        baselineLabel: 'GT3 Setup Sim A',
        optimizedLabel: 'Session GT3 Réelle (Copse)',
        deltaBadge: 'DELTA : -0,185 s (GAIN) // 60 HZ BOSCH SYNC',
        apexSpeed: '236,8 km/h',
        insights: [
          {
            label: 'Assiette Aérodynamique',
            detail: 'Léger appui frein (18 %) plaquant le splitter avant pour engager à plus de 240 km/h.',
          },
          {
            label: 'Charge Latérale',
            detail: 'Plus de 2,2 G maintenus grâce à la stabilité aérodynamique haute vitesse.',
          },
          {
            label: 'Gestion Bosch TC2',
            detail: 'Aucune coupure moteur intrusive à la relance vers l’enchaînement Maggotts/Becketts.',
          },
        ],
      },
    ],
  },
  experience: {
    chapter: 'CHAPITRE 04 // INGÉNIERIE DATA & EXPÉRIENCE',
    title: 'Du Muret des Stands au Cockpit Exécutif',
    corporateLabel: 'EXPÉRIENCE EN ENTREPRISE',
    orangeRole: {
      company: 'Orange Espagne',
      role: 'CX Cockpit Analytics',
      department: 'Customer Experience & Operational Intelligence',
      period: '2026 — PRÉSENT',
      summary:
        'Membre de l’équipe en charge du pilotage analytique de l’Expérience Client (CX), transformant des millions d’interactions opérationnelles en cockpits décisionnels et indicateurs temps réel.',
      bullets: [
        'Conception et automatisation de tableaux de bord exécutifs sous Power BI et modélisation DAX.',
        'Développement de pipelines de nettoyage et structuration de données en SQL et Python pour l’analyse des parcours clients.',
        'Suivi en temps réel des KPIs opérationnels clés (NPS, CSAT, FCR et délais moyens de résolution).',
      ],
    },
    projectsLabel: 'INGÉNIERIE LOGICIELLE & OPEN SOURCE',
    featuredProject: {
      title: 'FastF1 & MoTeC Telemetry Pipeline',
      subtitle: 'Pipeline Python, Parseur .ibt & Visualisation',
      description:
        'Outil modulaire en Python ingérant les données officielles de Formule 1 (API FastF1) et les fichiers binaires locaux (.ibt d’iRacing). Corrélation spatiale des tours rapides, cartes thermiques de dégradation pneumatique et export natif vers MoTeC i2 Pro.',
      tags: ['Python 3.12', 'Pandas', 'NumPy', 'FastF1', 'iRacing .ibt SDK', 'Plotly', 'MoTeC Export'],
      repoCta: 'Voir le Profil GitHub',
    },
  },
  stack: {
    chapter: 'CHAPITRE 05 // ARCHITECTURE TECHNIQUE',
    title: 'Compétences Techniques & Stack d’Ingénierie',
    groups: [
      {
        id: 'software',
        code: 'SYS-01 // CORE CODE',
        title: 'Logiciel & Systèmes Data',
        subtitle: 'Algorithmique, bases relationnelles & CI/CD',
        items: [
          { name: 'Python (Data / FastF1 / ETL)', level: 'Avancé', pct: 94 },
          { name: 'SQL & Bases de Données Relationnelles', level: 'Avancé', pct: 90 },
          { name: 'C / C++ (Algorithmes & Systèmes)', level: 'Socle Académique', pct: 78 },
          { name: 'Git, GitHub Actions & CI/CD', level: 'Production', pct: 86 },
        ],
      },
      {
        id: 'analytics',
        code: 'SYS-02 // BI & CX DATA',
        title: 'Analytics & Cockpit BI',
        subtitle: 'Intelligence opérationnelle & visualisation exécutive',
        items: [
          { name: 'Power BI & Modélisation DAX', level: 'Professionnel', pct: 92 },
          { name: 'Pandas, NumPy & Plotly', level: 'Avancé', pct: 91 },
          { name: 'Architecture de KPIs Cockpit CX', level: 'Orange Espagne', pct: 90 },
          { name: 'Automatisation de Pipelines ETL', level: 'En Production', pct: 87 },
        ],
      },
      {
        id: 'motorsport',
        code: 'SYS-03 // VEHICLE DYNAMICS',
        title: 'Motorsport & Télémétrie',
        subtitle: 'Acquisition 60 Hz & dynamique du véhicule',
        items: [
          { name: 'MoTeC i2 Pro Telemetry', level: 'Expert', pct: 96 },
          { name: 'SDK iRacing & Parseur Binaire .ibt', level: 'Expert', pct: 95 },
          { name: 'Aérodynamique & Mise au Point Châssis', level: 'Compétition', pct: 92 },
          { name: 'Modèles Stratégiques Endurance 24h', level: 'Vainqueur Daytona', pct: 95 },
        ],
      },
    ],
  },
  achievements: {
    chapter: 'CHAPITRE 06 // PALMARÈS DE HAUT NIVEAU',
    title: 'Palmarès en Compétition d’Élite',
    items: [
      {
        year: '2024',
        title: 'Champion FIA F4 Regional Tour (iRacing)',
        series: 'Plateforme Officielle FIA F4',
        badge: 'P1 CHAMPION GÉNÉRAL',
        atmosphere: 'f4-aero',
        description:
          'Titre général de la saison régulière en monoplace grâce à la régularité en qualifications, la gestion de l’aspiration et l’optimisation des setups à fort appui.',
      },
      {
        year: '2023',
        title: 'Vainqueur des 24 Heures de Daytona (iRacing) 🏆',
        series: 'Événement Officiel iRacing',
        badge: 'VICTOIRE ENDURANCE 24H',
        atmosphere: 'daytona-night',
        description:
          'Victoire majeure sur l’une des épreuves d’endurance les plus exigeantes au monde : 24 heures consécutives, double relais nocturne sans erreur, gestion carburant au dixième (lift & coast) et stratégie live.',
        extraPodia: '🥉 Top 3 aux 24 Heures de Spa-Francorchamps (GT3 multi-classes sous météo dynamique).',
      },
      {
        year: '2022',
        title: 'Top 10 Espagne & F1 Esports Challenger Series',
        series: 'KR Gaming Esports · Plateforme Officielle F1',
        badge: 'TOP 10 NATIONAL',
        atmosphere: 'esports-lidar',
        description:
          'Pilote officiel KR Gaming dans l’élite espagnole (SF1 & SCNEF1) et qualifié aux F1 Esports Challenger Series parmi les dix pilotes les plus rapides du pays.',
      },
      {
        year: '2021',
        title: 'WSO F1 Series & Débuts en Compétition Monoplace',
        series: 'Débuts Officiels Monoplace',
        badge: 'FONDAMENTAUX TÉLÉMÉTRIE',
        atmosphere: 'f4-aero',
        description:
          'Maîtrise initiale de la télémétrie de freinage, cartographies de différentiel électronique et gestion du rythme de course.',
      },
    ],
  },
  contact: {
    chapter: 'CHAPITRE 07 // RADIO PIT-WALL',
    title: 'Échangeons sur la Data, le Logiciel ou la Performance',
    subtitle:
      'Disponible pour des opportunités en Data Engineering, Développement Logiciel, Business Intelligence et Motorsport à Madrid ou à l’international.',
    copyEmailLabel: 'COPIER L’EMAIL DIRECT',
    copiedLabel: 'EMAIL COPIÉ DANS LE PRESSE-PAPIERS',
    form: {
      nameLabel: 'NOM / ORGANISATION',
      namePlaceholder: 'Ex. Claire Laurent — Directrice Data & IA',
      emailLabel: 'ADRESSE EMAIL',
      emailPlaceholder: 'nom@entreprise.fr',
      messageLabel: 'MESSAGE OU PROPOSITION TECHNIQUE',
      messagePlaceholder: 'Parlez-moi de votre équipe, défi technique ou opportunité...',
      submitLabel: 'TRANSMETTRE AU PIT-WALL',
      successMessage: 'Transmission prête dans votre messagerie · Réponse < 24h.',
    },
    footerNote: 'CONÇU AVEC L’ARCHITECTURE PIT-WALL OS // MADRID · PARIS · LONDRES',
  },
};
