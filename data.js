/**
 * FocusTube Datenbasis & Anti-Clickbait-Transformationen
 * Vorkategorisierte Kanäle und echte Videos aus dem Feed von @henningp.8303.
 */

export const LEARNING_GOALS = [
  {
    id: 'Finanzen & Makro',
    label: 'Finanzen & Makroökonomie',
    description: 'Märkte, Geldpolitik, Unternehmensbewertung und Wirtschaftssysteme'
  },
  {
    id: 'Immobilien & Steuern',
    label: 'Immobilien & Steuerstrategie',
    description: 'Finanzierung, Vermögensaufbau, Steueroptimierung und Investment-Praxis'
  },
  {
    id: 'Geopolitik & Spieltheorie',
    label: 'Geopolitik & Spieltheorie',
    description: 'Internationale Konflikte, Machtdynamiken und strategische Analysen'
  },
  {
    id: 'Geopolitik & Gesellschaft',
    label: 'Gesellschaft & Geschichte',
    description: 'Tiefgehende Recherchen zu Gesellschaft, Technologie und Zeitgeschichte'
  },
  {
    id: 'Wirtschaftsgeschichte',
    label: 'Wirtschaftsgeschichte',
    description: 'Historische Finanzdynastien, Industrieaufbau und Krisenmechanismen'
  },
  {
    id: 'Neurowissenschaft & Fokus',
    label: 'Neurowissenschaft & Fokus',
    description: 'Dopamin-Regulation, Lernpsychologie und kognitive Leistungsfähigkeit'
  },
  {
    id: 'Gesundheit & Biologie',
    label: 'Gesundheit & Biologie',
    description: 'Physiologie, Faszien, Hydration und präventive Gesundheit'
  },
  {
    id: 'Trading & Märkte',
    label: 'Trading & Krypto-Märkte',
    description: 'Marktzyklen, Risikomanagement und Kryptowährungen'
  }
];

export const INITIAL_CHANNELS = [
  // --- LERNEN & WISSEN ---
  {
    handle: '@PBoyle',
    name: 'Patrick Boyle',
    category: 'learning',
    topic: 'Finanzen & Makro',
    qualityBase: 95,
    description: 'Finanzprofessor & Ex-Hedgefonds-Manager: tiefgehende Markt- & Unternehmensanalysen'
  },
  {
    handle: '@HistoryXFinance',
    name: 'History Meets Finance',
    category: 'learning',
    topic: 'Wirtschaftsgeschichte',
    qualityBase: 92,
    description: 'Wirtschaftsgeschichte, industrielle Aufstiege und historische Finanzkrisen'
  },
  {
    handle: '@immocation',
    name: 'immocation',
    category: 'learning',
    topic: 'Immobilien & Steuern',
    qualityBase: 86,
    description: 'Praxiswissen zu Immobilieninvestments, Finanzierung und Steuern'
  },
  {
    handle: '@CasuallyFinance',
    name: 'Casual Finance',
    category: 'learning',
    topic: 'Finanzen & Makro',
    qualityBase: 88,
    description: 'Makroökonomische Zusammenhänge und Kapitalmärkte kompakt erklärt'
  },
  {
    handle: '@tjpowertalks',
    name: 'Tj Power',
    category: 'learning',
    topic: 'Neurowissenschaft & Fokus',
    qualityBase: 93,
    description: 'Neurowissenschaftler zu Dopamin, Lernstrategien und mentaler Klarheit'
  },
  {
    handle: '@maxfisher',
    name: 'Max Fisher',
    category: 'learning',
    topic: 'Geopolitik & Gesellschaft',
    qualityBase: 94,
    description: 'Journalistische Tiefenanalysen zu Politik, Anthropologie und Globalisierung'
  },
  {
    handle: '@johnnyharris',
    name: 'Johnny Harris',
    category: 'learning',
    topic: 'Geopolitik & Gesellschaft',
    qualityBase: 91,
    description: 'Visuell aufbereitete geopolitische und historische Dokumentationen'
  },
  {
    handle: '@dominiksdesk',
    name: 'Dominik',
    category: 'learning',
    topic: 'Geopolitik & Spieltheorie',
    qualityBase: 90,
    description: 'Analysen zu Technologie, US-Politik und spieltheoretischen Konflikten'
  },
  {
    handle: '@oscar_patel',
    name: 'Oscar Patel',
    category: 'learning',
    topic: 'Gesundheit & Biologie',
    qualityBase: 84,
    description: 'Biologie, Faszienarbeit, Atmung und ganzheitliche Physiologie'
  },
  {
    handle: '@FlorianHommOfficial',
    name: 'Florian Homm',
    category: 'learning',
    topic: 'Finanzen & Makro',
    qualityBase: 80,
    description: 'Finanzmarkt-Kommentare, Kapitalallokation und Makro-Debatten'
  },
  {
    handle: '@GrenzgaengerStudios',
    name: 'Grenzgänger Studios',
    category: 'learning',
    topic: 'Geopolitik & Gesellschaft',
    qualityBase: 88,
    description: 'Langformat-Dokus zu Pressefreiheit und gesellschaftlichen Grundsatzfragen'
  },
  {
    handle: '@fxalexg__',
    name: 'fxalexg',
    category: 'learning',
    topic: 'Trading & Märkte',
    qualityBase: 74,
    description: 'Prop-Trading-Praxis, Marktstruktur und Risikomanagement'
  },
  {
    handle: '@MMCryptoDE',
    name: 'MMCrypto DE',
    category: 'learning',
    topic: 'Trading & Märkte',
    qualityBase: 70,
    description: 'Deutschsprachige Krypto- und Bitcoin-Marktupdates'
  },

  // --- UNTERHALTUNG (MIT TAGESBUDGET) ---
  {
    handle: '@MidwestSafety',
    name: 'Midwest Safety',
    category: 'entertainment',
    topic: 'Bodycam & Action',
    qualityBase: 55,
    description: 'Polizei-Bodycam-Dokumentationen (flutet oft den Feed)'
  },
  {
    handle: '@schaefchen',
    name: 'OG Schaefchen',
    category: 'entertainment',
    topic: 'Autos & Motorsport',
    qualityBase: 62,
    description: 'Supersportwagen, Nürburgring und Umbauprojekte'
  },
  {
    handle: '@FreerunningSchlappen',
    name: 'Freerunning Schlappen',
    category: 'entertainment',
    topic: 'Parkour & Outdoor',
    qualityBase: 64,
    description: 'Parkour-Sessions, Challenges und Reise-Vlogs'
  },
  {
    handle: '@SalimSamatou1',
    name: 'Salim Samatou',
    category: 'entertainment',
    topic: 'Podcast & Talk',
    qualityBase: 72,
    description: 'Lange Talk-Runden zu Politik, Wirtschaft und Popkultur'
  },
  {
    handle: '@TommyGMcGee',
    name: 'Tommy G',
    category: 'entertainment',
    topic: 'Reportage & Street',
    qualityBase: 68,
    description: 'Street-Reportagen und ungewöhnliche Milieu-Einblicke'
  },
  {
    handle: '@FredBeyer',
    name: 'Fred Beyer',
    category: 'entertainment',
    topic: 'Vlog & Comedy',
    qualityBase: 58,
    description: 'Abenteuer-Vlogs und Entertainment'
  },
  {
    handle: '@XanderBudnick',
    name: 'Xander Budnick',
    category: 'entertainment',
    topic: 'Expedition & Natur',
    qualityBase: 78,
    description: 'Extreme Wildnis-Expeditionen und Bergsteigen'
  },
  {
    handle: '@maximbudnick',
    name: 'Maxim Budnick',
    category: 'entertainment',
    topic: 'Expedition & Natur',
    qualityBase: 78,
    description: 'Langformat-Naturabenteuer in Arktis und Wildnis'
  },
  {
    handle: '@MrSteeleFPV',
    name: 'Mr Steele',
    category: 'entertainment',
    topic: 'FPV & Drohnen',
    qualityBase: 70,
    description: 'FPV-Drohnenflüge und technische Insights hinter die Kulissen'
  },
  {
    handle: '@SeaFueFishing',
    name: 'SeaFue',
    category: 'entertainment',
    topic: 'Outdoor & Angeln',
    qualityBase: 65,
    description: 'Ruhige Angel- und Naturausflüge'
  },
  {
    handle: '@LuckyL.030',
    name: 'Lucky L 030',
    category: 'entertainment',
    topic: 'Vlog & Lifestyle',
    qualityBase: 56,
    description: 'Lifestyle- und Business-Vlogs'
  }
];

export const BLOCKED_SHORTS_SAMPLE = [
  {
    id: 'kf7T_2pTwu4',
    title: 'Your Eye Bags Aren’t From A Lack Of Sleep',
    views: '16.143 Aufrufe',
    reason: 'YouTube Short (< 60s) – automatischer Dopamin-Blocker'
  },
  {
    id: 'NSqhOppd8jY',
    title: 'Das war knapp...',
    views: '36.448 Aufrufe',
    reason: 'YouTube Short (< 60s) – Clickbait ohne Lerneffekt'
  },
  {
    id: 'yYyvQIM9fH8',
    title: 'Deine DNA entscheidet, was du essen solltest',
    views: '21.114 Aufrufe',
    reason: 'YouTube Short (< 60s) – aus Fokus-Feed entfernt'
  },
  {
    id: 'RI0OkqrqB-w',
    title: "Iz reminding me about the number one rule in life: don't swim with hippos",
    views: '22.944 Aufrufe',
    reason: 'YouTube Short (< 60s) – Unterhaltungs-Clip blockiert'
  },
  {
    id: '4bcNjV4w18A',
    title: 'How To Do Fasciapulling',
    views: '19.316 Aufrufe',
    reason: 'YouTube Short (< 60s) – besser als Langformat-Guide ansehen'
  }
];

export const INITIAL_VIDEOS = [
  {
    id: 'Ic1Jf7VlXRM',
    originalTitle: 'Anthropic Opened Its Books. What Is It Really Worth?',
    calmTitle: 'Finanzanalyse von Anthropic: Umsatz, Burn-Rate und reale Bewertung',
    channelHandle: '@PBoyle',
    channelName: 'Patrick Boyle',
    durationSec: 2349,
    durationText: '39:09',
    publishedText: 'vor 2 Wochen',
    publishedOrder: 36,
    category: 'learning',
    topic: 'Finanzen & Makro',
    qualityScore: 98,
    whyRecommended: 'Tiefgehende Bilanz- und Bewertungsanalyse ohne Hype – ideal für finanzielle Urteilskraft.',
    chapters: [
      { timeSec: 0, label: 'Einleitung & Bewertungskontext im KI-Sektor' },
      { timeSec: 420, label: 'Umsatzstruktur und Compute-Kosten im Detail' },
      { timeSec: 1140, label: 'Vergleich mit klassischen SaaS-Multiples' },
      { timeSec: 1860, label: 'Risiken, Wettbewerb und Fazit' }
    ]
  },
  {
    id: 'wUbbcOIKzDA',
    originalTitle: 'Neuroscientist Explains: How To Escape A Dopamine Hole',
    calmTitle: 'Neurowissenschaftliche Strategien zur Dopamin-Regulation im Alltag',
    channelHandle: '@tjpowertalks',
    channelName: 'Tj Power',
    durationSec: 773,
    durationText: '12:53',
    publishedText: 'vor 2 Wochen',
    publishedOrder: 40,
    category: 'learning',
    topic: 'Neurowissenschaft & Fokus',
    qualityScore: 97,
    whyRecommended: 'Direkt anwendbare Methodik gegen Überstimulation und Dopamin-Erschöpfung.',
    chapters: [
      { timeSec: 0, label: 'Wie schnelle Reize die Dopamin-Baseline senken' },
      { timeSec: 210, label: 'Erkennen von passiven Konsum-Schleifen' },
      { timeSec: 480, label: 'Praktisches Protokoll für nachhaltigen Fokus' }
    ]
  },
  {
    id: 'vIeaOPn81XQ',
    originalTitle: 'Neuroscientist Explains: Learn Anything DISGUSTINGLY Fast',
    calmTitle: 'Neurowissenschaftliche Methoden für schnelleres und tieferes Lernen',
    channelHandle: '@tjpowertalks',
    channelName: 'Tj Power',
    durationSec: 978,
    durationText: '16:18',
    publishedText: 'vor 12 Tagen',
    publishedOrder: 34,
    category: 'learning',
    topic: 'Neurowissenschaft & Fokus',
    qualityScore: 96,
    whyRecommended: 'Vermittelt evidenzbasierte Lerntechniken für aktiven Skill-Aufbau.',
    chapters: [
      { timeSec: 0, label: 'Neuroplastizität und Aufmerksamkeitssteuerung' },
      { timeSec: 310, label: 'Aktives Abrufen statt passivem Konsum' },
      { timeSec: 690, label: 'Schlaf, Pausen und Gedächtniskonsolidierung' }
    ]
  },
  {
    id: 'selzVbmvLBM',
    originalTitle: 'How This Swedish Family Turned $5 into a $200B Empire',
    calmTitle: 'Wirtschaftsgeschichte der Familie Wallenberg: Von 5 Dollar zum Industriekonzern',
    channelHandle: '@HistoryXFinance',
    channelName: 'History Meets Finance',
    durationSec: 1253,
    durationText: '20:53',
    publishedText: 'vor 20 Std.',
    publishedOrder: 5,
    category: 'learning',
    topic: 'Wirtschaftsgeschichte',
    qualityScore: 95,
    whyRecommended: 'Strukturierte Fallstudie zu langfristigem Unternehmertum über Generationen.',
    chapters: [
      { timeSec: 0, label: 'Gründung und frühe Bankenstrategie in Schweden' },
      { timeSec: 380, label: 'Industrielle Beteiligungen und Krisenmanagement' },
      { timeSec: 890, label: 'Governance-Modell und langfristige Kapitalallokation' }
    ]
  },
  {
    id: '20CgG5pUv9Q',
    originalTitle: 'Why Egypt Guards This River With an Army',
    calmTitle: 'Geopolitik des Nils: Wasserressourcen, Staudämme und regionale Sicherheit',
    channelHandle: '@johnnyharris',
    channelName: 'Johnny Harris',
    durationSec: 2487,
    durationText: '41:27',
    publishedText: 'vor 7 Tagen',
    publishedOrder: 26,
    category: 'learning',
    topic: 'Geopolitik & Gesellschaft',
    qualityScore: 94,
    whyRecommended: 'Kartenbasierte Doku über einen der zentralen Ressourcenkonflikte Afrikas.',
    chapters: [
      { timeSec: 0, label: 'Historische Abhängigkeit Ägyptens vom Nil' },
      { timeSec: 620, label: 'Der Grand-Ethiopian-Renaissance-Staudamm' },
      { timeSec: 1450, label: 'Diplomatische Verhandlungen und strategische Risiken' }
    ]
  },
  {
    id: 'yU8JpuK5NZs',
    originalTitle: 'The Binance Hack Isn’t Funny!',
    calmTitle: 'Hintergründe zu Krypto-Börsen-Hacks, Liquidität und Marktintegrität',
    channelHandle: '@PBoyle',
    channelName: 'Patrick Boyle',
    durationSec: 2437,
    durationText: '40:37',
    publishedText: 'vor 9 Tagen',
    publishedOrder: 32,
    category: 'learning',
    topic: 'Finanzen & Makro',
    qualityScore: 94,
    whyRecommended: 'Sachliche Aufarbeitung von Sicherheitslücken und Systemrisiken an Krypto-Märkten.',
    chapters: [
      { timeSec: 0, label: 'Ablauf des Sicherheitsvorfalls' },
      { timeSec: 700, label: 'Marktreaktionen und Liquiditätsengpässe' },
      { timeSec: 1650, label: 'Regulatorische Konsequenzen' }
    ]
  },
  {
    id: 'wDU27f84hAs',
    originalTitle: 'Humans’ origin story is being radically revised',
    calmTitle: 'Neue archäologische Erkenntnisse zur frühen Menschheitsgeschichte',
    channelHandle: '@maxfisher',
    channelName: 'Max Fisher',
    durationSec: 2991,
    durationText: '49:51',
    publishedText: 'vor 8 Tagen',
    publishedOrder: 30,
    category: 'learning',
    topic: 'Geopolitik & Gesellschaft',
    qualityScore: 95,
    whyRecommended: 'Hochwertiges Langformat mit klarer wissenschaftlicher Quellenbasis.',
    chapters: [
      { timeSec: 0, label: 'Klassisches Modell der menschlichen Ausbreitung' },
      { timeSec: 940, label: 'Neue Funde und genetische Datierung' },
      { timeSec: 2050, label: 'Bedeutung für unser Bild früher Gesellschaften' }
    ]
  },
  {
    id: 'dOHqXKxA8UU',
    originalTitle: 'America is a different country now',
    calmTitle: 'Struktureller Wandel in Politik und Gesellschaft der USA',
    channelHandle: '@maxfisher',
    channelName: 'Max Fisher',
    durationSec: 2139,
    durationText: '35:39',
    publishedText: 'vor 1 Tag',
    publishedOrder: 11,
    category: 'learning',
    topic: 'Geopolitik & Gesellschaft',
    qualityScore: 93,
    whyRecommended: 'Ruhige, datenorientierte Analyse langfristiger gesellschaftlicher Trends.',
    chapters: [
      { timeSec: 0, label: 'Institutionelle Verschiebungen der letzten Dekade' },
      { timeSec: 720, label: 'Wirtschaftliche und regionale Faktoren' },
      { timeSec: 1520, label: 'Ausblick auf globale Bündnisse' }
    ]
  },
  {
    id: 'P1PF8AN0SFs',
    originalTitle: 'Eskalation im Iran-Krieg: Was die Spieltheorie vorhersagt',
    calmTitle: 'Spieltheoretische Analyse der Eskalationsdynamik im Nahen Osten',
    channelHandle: '@dominiksdesk',
    channelName: 'Dominik',
    durationSec: 2999,
    durationText: '49:59',
    publishedText: 'vor 2 Wochen',
    publishedOrder: 38,
    category: 'learning',
    topic: 'Geopolitik & Spieltheorie',
    qualityScore: 92,
    whyRecommended: 'Nutzt formale Spieltheorie statt emotionaler Tageskommentare.',
    chapters: [
      { timeSec: 0, label: 'Akteure, Anreize und Payoff-Matrizen' },
      { timeSec: 880, label: 'Abschreckung vs. Eskalationsleiter' },
      { timeSec: 2100, label: 'Mögliche Gleichgewichte und Szenarien' }
    ]
  },
  {
    id: 'UkxAjFjzdI0',
    originalTitle: 'Warum Peter Thiel und Silicon Valley bei der Menschheit zögern',
    calmTitle: 'Technologische Beschleunigung und philosophische Positionen im Silicon Valley',
    channelHandle: '@dominiksdesk',
    channelName: 'Dominik',
    durationSec: 1808,
    durationText: '30:08',
    publishedText: 'vor 2 Tagen',
    publishedOrder: 12,
    category: 'learning',
    topic: 'Geopolitik & Spieltheorie',
    qualityScore: 90,
    whyRecommended: 'Beleuchtet Ideengeschichte und Machtfragen moderner Tech-Eliten.',
    chapters: [
      { timeSec: 0, label: 'Stagnationsthese vs. KI-Fortschritt' },
      { timeSec: 650, label: 'Politische und ethische Implikationen' },
      { timeSec: 1320, label: 'Einordnung für Europa' }
    ]
  },
  {
    id: '0VkLuC-jnAc',
    originalTitle: 'Das Eigenkapital ist alle. 6 Wege, wie ihr trotzdem die nächste Immobilie kauft',
    calmTitle: '6 Finanzierungsstrategien für Immobilien bei begrenztem Eigenkapital',
    channelHandle: '@immocation',
    channelName: 'immocation',
    durationSec: 834,
    durationText: '13:54',
    publishedText: 'vor 1 Std.',
    publishedOrder: 1,
    category: 'learning',
    topic: 'Immobilien & Steuern',
    qualityScore: 89,
    whyRecommended: 'Konkrete Handlungsoptionen für Finanzierungsengpässe und Strukturierung.',
    chapters: [
      { timeSec: 0, label: 'Ausgangslage: Wenn liquides Eigenkapital fehlt' },
      { timeSec: 180, label: 'Wege 1–3: Nachbeleihung, Verkäuferdarlehen, Partner' },
      { timeSec: 510, label: 'Wege 4–6: Wertsteigerung, Ersatzsicherheiten, Timing' }
    ]
  },
  {
    id: 'fJrjIy6uu94',
    originalTitle: 'Steuerberater erklärt: Warum Vermögende kaum Steuern zahlen – und Angestellte 42 %',
    calmTitle: 'Steuerrechtliche Unterschiede zwischen Einkommensteuer und Vermögensstrukturierung',
    channelHandle: '@immocation',
    channelName: 'immocation',
    durationSec: 554,
    durationText: '9:14',
    publishedText: 'vor 3 Wochen',
    publishedOrder: 41,
    category: 'learning',
    topic: 'Immobilien & Steuern',
    qualityScore: 88,
    whyRecommended: 'Kompakte Übersicht zu gesetzlichen Abschreibungs- und Strukturregeln.',
    chapters: [
      { timeSec: 0, label: 'Lohnsteuer vs. Einkünfte aus Kapital und Vermietung' },
      { timeSec: 210, label: 'Rolle von Abschreibungen und Holding-Strukturen' },
      { timeSec: 420, label: 'Was Angestellte legal davon nutzen können' }
    ]
  },
  {
    id: 'KP4vGedOuvs',
    originalTitle: 'Ohne eigenes Geld: So holst du Investoren in dein Immobilienprojekt',
    calmTitle: 'Strukturierung von Joint Ventures und privatem Kapital in Immobilienprojekten',
    channelHandle: '@immocation',
    channelName: 'immocation',
    durationSec: 3707,
    durationText: '1:01:47',
    publishedText: 'vor 5 Tagen',
    publishedOrder: 19,
    category: 'learning',
    topic: 'Immobilien & Steuern',
    qualityScore: 87,
    whyRecommended: 'Ausführlicher Praxis-Deep-Dive zu Investorengesprächen und Verträgen.',
    chapters: [
      { timeSec: 0, label: 'Deal-Sourcing als Grundlage für Investoren' },
      { timeSec: 1200, label: 'Rechtliche Aufteilung und Haftungsfragen' },
      { timeSec: 2600, label: 'Kalkulationsbeispiel und Exit-Szenarien' }
    ]
  },
  {
    id: 'Wl5em6H0T0M',
    originalTitle: 'Ingenieur kauft 22 Wohnungen, bevor er kündigt',
    calmTitle: 'Fallstudie: Nebenberuflicher Aufbau eines Wohnungsportfolios (22 Einheiten)',
    channelHandle: '@immocation',
    channelName: 'immocation',
    durationSec: 3178,
    durationText: '52:58',
    publishedText: 'vor 10 Tagen',
    publishedOrder: 33,
    category: 'learning',
    topic: 'Immobilien & Steuern',
    qualityScore: 85,
    whyRecommended: 'Konkrete Zahlen zu Cashflow, Finanzierung und Zeitmanagement.',
    chapters: [
      { timeSec: 0, label: 'Die ersten drei Objekte neben dem Vollzeitjob' },
      { timeSec: 1400, label: 'Skalierung über Mehrfamilienhäuser' },
      { timeSec: 2450, label: 'Übergang in die finanzielle Unabhängigkeit' }
    ]
  },
  {
    id: '74Zw19WXJv8',
    originalTitle: '18 Millionen Schulden, 40 Jahre alt: So sieht unsere finanzielle Freiheit aus',
    calmTitle: 'Fremdkapitalhebel und Cashflow-Management bei großen Immobilienportfolios',
    channelHandle: '@immocation',
    channelName: 'immocation',
    durationSec: 2736,
    durationText: '45:36',
    publishedText: 'vor 7 Tagen',
    publishedOrder: 9,
    category: 'learning',
    topic: 'Immobilien & Steuern',
    qualityScore: 84,
    whyRecommended: 'Einblick in Zinsrisiko, Tilgungsplanung und Bestandsverwaltung.',
    chapters: [
      { timeSec: 0, label: 'Portfolio-Aufbau und Verschuldungsgrad' },
      { timeSec: 1100, label: 'Umgang mit Zinsänderungen' }
    ]
  },
  {
    id: 'YUyoWFlaOKg',
    originalTitle: 'The Smart People Have Started Looking for the Exit',
    calmTitle: 'Institutionelle Kapitalströme und Marktbewertungen im aktuellen Zyklus',
    channelHandle: '@CasuallyFinance',
    channelName: 'Casual Finance',
    durationSec: 1029,
    durationText: '17:09',
    publishedText: 'vor 5 Tagen',
    publishedOrder: 7,
    category: 'learning',
    topic: 'Finanzen & Makro',
    qualityScore: 87,
    whyRecommended: 'Analysiert Insider-Verkäufe, Liquiditätsindikatoren und Risikoaufschläge.',
    chapters: [
      { timeSec: 0, label: 'Signale aus dem institutionellen Sektor' },
      { timeSec: 450, label: 'Bewertungskennzahlen im historischen Vergleich' }
    ]
  },
  {
    id: 'dWdhu3_OI2A',
    originalTitle: "Nobody Wants To Admit the Real Estate Crisis That's Already Here",
    calmTitle: 'Gewerbeimmobilien und Refinanzierungsrisiken in den USA und Europa',
    channelHandle: '@CasuallyFinance',
    channelName: 'Casual Finance',
    durationSec: 937,
    durationText: '15:37',
    publishedText: 'vor 2 Wochen',
    publishedOrder: 35,
    category: 'learning',
    topic: 'Finanzen & Makro',
    qualityScore: 86,
    whyRecommended: 'Relevant für das Zusammenspiel aus Bankbilanzen und Immobilienpreisen.',
    chapters: [
      { timeSec: 0, label: 'Leerstand bei Büroimmobilien' },
      { timeSec: 420, label: 'Auswirkungen auf Regionalbanken' }
    ]
  },
  {
    id: 'NyOeLB0WVNE',
    originalTitle: 'Elon Musk’s Power Plant on Wheels',
    calmTitle: 'Energie-Infrastruktur, Batteriespeicher und Geschäftsmodelle hinter Elektroflotten',
    channelHandle: '@PBoyle',
    channelName: 'Patrick Boyle',
    durationSec: 1861,
    durationText: '31:01',
    publishedText: 'vor 3 Wochen',
    publishedOrder: 42,
    category: 'learning',
    topic: 'Finanzen & Makro',
    qualityScore: 93,
    whyRecommended: 'Wirtschaftliche Einordnung von Stromnetzen, Speicherkapazität und Bewertung.',
    chapters: [
      { timeSec: 0, label: 'Energiebedarf von Rechenzentren und Netzen' },
      { timeSec: 840, label: 'Wirtschaftlichkeit mobiler und stationärer Speicher' }
    ]
  },
  {
    id: 'dYZtNteIvdY',
    originalTitle: 'Henry Ford Put America on Wheels (And Hitler Noticed)',
    calmTitle: 'Industriegeschichte: Fords Fließbandproduktion und internationale Verflechtungen',
    channelHandle: '@HistoryXFinance',
    channelName: 'History Meets Finance',
    durationSec: 1603,
    durationText: '26:43',
    publishedText: 'vor 8 Tagen',
    publishedOrder: 29,
    category: 'learning',
    topic: 'Wirtschaftsgeschichte',
    qualityScore: 91,
    whyRecommended: 'Historische Analyse zu Massenproduktion, Effizienz und Geopolitik.',
    chapters: [
      { timeSec: 0, label: 'Aufstieg der Ford Motor Company' },
      { timeSec: 780, label: 'Globale industrielle Exportstrategien der 1930er' }
    ]
  },
  {
    id: 'yXzgiMFlxg0',
    originalTitle: 'The Rothschild Loan That Handed Britain Egypt',
    calmTitle: 'Finanzgeschichte: Die Suezkanal-Finanzierung und koloniale Staatsanleihen',
    channelHandle: '@HistoryXFinance',
    channelName: 'History Meets Finance',
    durationSec: 1513,
    durationText: '25:13',
    publishedText: 'vor 3 Wochen',
    publishedOrder: 43,
    category: 'learning',
    topic: 'Wirtschaftsgeschichte',
    qualityScore: 92,
    whyRecommended: 'Zeigt präzise, wie Staatsverschuldung geopolitische Kontrolle verändert hat.',
    chapters: [
      { timeSec: 0, label: 'Finanzierung des Suezkanals' },
      { timeSec: 690, label: 'Staatsanleihen und Machtverschiebung 1875' }
    ]
  },
  {
    id: 'SxJ7GIkvuXU',
    originalTitle: 'Julian Assange & die Grenzen der Pressefreiheit | 45 Minuten gegen das Vergessen | KEIN KOMMENTAR',
    calmTitle: 'Dokumentation: Julian Assange, WikiLeaks und Grenzen der Pressefreiheit',
    channelHandle: '@GrenzgaengerStudios',
    channelName: 'Grenzgänger Studios',
    durationSec: 3000,
    durationText: '50:00',
    publishedText: 'vor 2 Tagen',
    publishedOrder: 13,
    category: 'learning',
    topic: 'Geopolitik & Gesellschaft',
    qualityScore: 89,
    whyRecommended: 'Strukturierte Langzeit-Dokumentation zu Rechtsstaatlichkeit und Medien.',
    chapters: [
      { timeSec: 0, label: 'Chronologie der Veröffentlichungen' },
      { timeSec: 1450, label: 'Juristische Verfahren und internationale Reaktionen' }
    ]
  },
  {
    id: 'KhzbUgCI6Aw',
    originalTitle: 'Neuroscientist Explains: WORST Habits In Your 20s',
    calmTitle: 'Kognitive Gewohnheiten und langfristige Gehirngesundheit im jungen Erwachsenenalter',
    channelHandle: '@tjpowertalks',
    channelName: 'Tj Power',
    durationSec: 1557,
    durationText: '25:57',
    publishedText: 'vor 5 Tagen',
    publishedOrder: 20,
    category: 'learning',
    topic: 'Neurowissenschaft & Fokus',
    qualityScore: 91,
    whyRecommended: 'Praxisnahe Impulse für Routinen, Schlaf und mentale Energie.',
    chapters: [
      { timeSec: 0, label: 'Reizüberflutung und Konzentrationsverlust' },
      { timeSec: 680, label: 'Alltagsgewohnheiten mit Hebelwirkung' }
    ]
  },
  {
    id: 'DuXxgl_LxYM',
    originalTitle: 'How Negative Emotions Tighten The Fascia | Full Guide',
    calmTitle: 'Zusammenhang zwischen Stressreaktionen, Nervensystem und Faszienstruktur',
    channelHandle: '@oscar_patel',
    channelName: 'Oscar Patel',
    durationSec: 2160,
    durationText: '36:00',
    publishedText: 'vor 8 Tagen',
    publishedOrder: 27,
    category: 'learning',
    topic: 'Gesundheit & Biologie',
    qualityScore: 85,
    whyRecommended: 'Ausführlicher Leitfaden zu Körperhaltung, Stressabbau und Mobilität.',
    chapters: [
      { timeSec: 0, label: 'Physiologie des Bindegewebes' },
      { timeSec: 920, label: 'Praktische Übungen zur Entspannung' }
    ]
  },
  {
    id: 'mS3i_IpzzXc',
    originalTitle: "We Aren't Aging, We Are Dehydrating | Unfiltered Video",
    calmTitle: 'Zelluläre Hydration, Elektrolyte und Hautgesundheit im Überblick',
    channelHandle: '@oscar_patel',
    channelName: 'Oscar Patel',
    durationSec: 1258,
    durationText: '20:58',
    publishedText: 'vor 3 Tagen',
    publishedOrder: 17,
    category: 'learning',
    topic: 'Gesundheit & Biologie',
    qualityScore: 82,
    whyRecommended: 'Kompakter Beitrag zu Wasserhaushalt und Mineralstoff-Aufnahme.',
    chapters: [
      { timeSec: 0, label: 'Unterschied zwischen Wasseraufnahme und zellulärer Hydration' },
      { timeSec: 540, label: 'Ernährung und Mineralstoffe' }
    ]
  },
  {
    id: '0Bbcyi8wtJs',
    originalTitle: "Botox Isn't The Answer, Releasing The Fascia Is",
    calmTitle: 'Gesichtsmuskulatur, Faszienentspannung und natürliche Durchblutung',
    channelHandle: '@oscar_patel',
    channelName: 'Oscar Patel',
    durationSec: 875,
    durationText: '14:35',
    publishedText: 'vor 6 Tagen',
    publishedOrder: 23,
    category: 'learning',
    topic: 'Gesundheit & Biologie',
    qualityScore: 80,
    whyRecommended: 'Praxis-Übungen zur Lösung von Muskelverspannungen im Kiefer- und Stirnbereich.',
    chapters: [
      { timeSec: 0, label: 'Anatomie der Gesichtsmuskulatur' },
      { timeSec: 410, label: 'Massagetechniken und Atmung' }
    ]
  },
  {
    id: '7T8xwozhnmQ',
    originalTitle: '⚠️⚠️⚠️ Wir haben das Geld – und setzen es falsch ein! – Erfolgsformel Deutschland!',
    calmTitle: 'Analyse zu Staatshaushalt, Investitionsquote und Wirtschaftspolitik in Deutschland',
    channelHandle: '@FlorianHommOfficial',
    channelName: 'Florian Homm',
    durationSec: 1319,
    durationText: '21:59',
    publishedText: 'vor 7 Tagen',
    publishedOrder: 25,
    category: 'learning',
    topic: 'Finanzen & Makro',
    qualityScore: 79,
    whyRecommended: 'Standort- und Kapitalallokationsdebatte mit Fokus auf deutsche Wirtschaftspolitik.',
    chapters: [
      { timeSec: 0, label: 'Steuereinnahmen und Ausgabenstruktur' },
      { timeSec: 600, label: 'Vergleich internationaler Investitionsquoten' }
    ]
  },
  {
    id: 'o7AAMkluCiI',
    originalTitle: 'Was uns in Krisenzeiten wirklich trägt | Homm & Flavio von Witzleben',
    calmTitle: 'Gespräch über wirtschaftliche Krisenresilienz und Vermögensschutz',
    channelHandle: '@FlorianHommOfficial',
    channelName: 'Florian Homm',
    durationSec: 2719,
    durationText: '45:19',
    publishedText: 'vor 2 Std.',
    publishedOrder: 2,
    category: 'learning',
    topic: 'Finanzen & Makro',
    qualityScore: 78,
    whyRecommended: 'Aktuelles Gespräch zur Einschätzung geopolitischer und finanzieller Risiken.',
    chapters: [
      { timeSec: 0, label: 'Einschätzung der aktuellen Makrolage' },
      { timeSec: 1350, label: 'Persönliche Krisenstrategien und Diversifikation' }
    ]
  },
  {
    id: 'LHqNK7ryRL8',
    originalTitle: 'Deutschland will nicht mehr? Harvard-Absolvent Homm und Bonelli blicken hinter die Fassade!',
    calmTitle: 'Diskussion zur Wettbewerbsfähigkeit und Bürokratie am Standort Deutschland',
    channelHandle: '@FlorianHommOfficial',
    channelName: 'Florian Homm',
    durationSec: 2774,
    durationText: '46:14',
    publishedText: 'vor 3 Tagen',
    publishedOrder: 16,
    category: 'learning',
    topic: 'Finanzen & Makro',
    qualityScore: 77,
    whyRecommended: 'Einordnung struktureller Herausforderungen im deutschen Mittelstand.',
    chapters: [
      { timeSec: 0, label: 'Standortfaktoren im internationalen Vergleich' },
      { timeSec: 1200, label: 'Reformansätze für Arbeitsmarkt und Energie' }
    ]
  },
  {
    id: '7HX4Dkl4TFs',
    originalTitle: 'Trump verliert den Kongress: Ab dem 3. Januar hat er ein Riesenproblem',
    calmTitle: 'Auswirkungen der US-Kongressmehrheiten auf Gesetzgebung und Haushalt',
    channelHandle: '@dominiksdesk',
    channelName: 'Dominik',
    durationSec: 1735,
    durationText: '28:55',
    publishedText: 'vor 8 Tagen',
    publishedOrder: 28,
    category: 'learning',
    topic: 'Geopolitik & Spieltheorie',
    qualityScore: 88,
    whyRecommended: 'Institutionelle Analyse der Machtbalance zwischen Weißem Haus und Kongress.',
    chapters: [
      { timeSec: 0, label: 'Wahlausgang und Sitzverteilung' },
      { timeSec: 780, label: 'Blockade-Szenarien und Fiskalpolitik' }
    ]
  },
  {
    id: 'rJcbnxIkpAs',
    originalTitle: 'I Got Funded $1M by a Regulated Firm to Prove It’s Not Luck',
    calmTitle: 'Dokumentation einer Trading-Challenge unter regulierten Risikoregeln',
    channelHandle: '@fxalexg__',
    channelName: 'fxalexg',
    durationSec: 7606,
    durationText: '2:06:46',
    publishedText: 'vor 2 Tagen',
    publishedOrder: 14,
    category: 'learning',
    topic: 'Trading & Märkte',
    qualityScore: 74,
    whyRecommended: 'Langes Praxisprotokoll zu Positionsgrößen und Drawdown-Kontrolle.',
    chapters: [
      { timeSec: 0, label: 'Regelwerk und Drawdown-Limits' },
      { timeSec: 2400, label: 'Ausführung der Trades im Markt' }
    ]
  },
  {
    id: 'oobGQ4pAwS0',
    originalTitle: 'Bitcoin.. wir müssen ehrlich sein.. [verrückte Vorhersage]',
    calmTitle: 'Aktuelle Bitcoin-Markteinschätzung und technische Preiszonen',
    channelHandle: '@MMCryptoDE',
    channelName: 'MMCrypto DE',
    durationSec: 538,
    durationText: '8:58',
    publishedText: 'vor 3 Std.',
    publishedOrder: 3,
    category: 'learning',
    topic: 'Trading & Märkte',
    qualityScore: 68,
    whyRecommended: 'Kurzes Marktupdate zu aktuellen Bitcoin-Unterstützungszonen.',
    chapters: [
      { timeSec: 0, label: 'Chartanalyse im Tageschart' },
      { timeSec: 260, label: 'Liquiditätszonen und Szenarien' }
    ]
  },

  // --- UNTERHALTUNG (BEWUSST LIMITIERT) ---
  {
    id: 'NmV22jRADaI',
    originalTitle: 'Climbing Mt Everest',
    calmTitle: 'Expeditions-Dokumentation: Besteigung des Mount Everest',
    channelHandle: '@XanderBudnick',
    channelName: 'Xander Budnick',
    durationSec: 4432,
    durationText: '1:13:52',
    publishedText: 'vor 8 Tagen',
    publishedOrder: 31,
    category: 'entertainment',
    topic: 'Expedition & Natur',
    qualityScore: 78,
    whyRecommended: 'Ruhige Natur- und Ausdauerdoku ohne schnellen Schnitt.',
    chapters: [
      { timeSec: 0, label: 'Basislager und Akklimatisierung' },
      { timeSec: 1800, label: 'Aufstieg durch den Khumbu-Eisbruch' },
      { timeSec: 3400, label: 'Gipfeletappe und Abstieg' }
    ]
  },
  {
    id: 'fKL-s0oClaQ',
    originalTitle: "17 Days in Greenland's Realm of the Gods",
    calmTitle: '17 Tage Expedition durch Grönland: Naturaufnahmen und Logistik',
    channelHandle: '@maximbudnick',
    channelName: 'Maxim Budnick',
    durationSec: 7136,
    durationText: '1:58:56',
    publishedText: 'vor 2 Wochen',
    publishedOrder: 39,
    category: 'entertainment',
    topic: 'Expedition & Natur',
    qualityScore: 77,
    whyRecommended: 'Entschleunigte Outdoor-Expedition in der Arktis.',
    chapters: [
      { timeSec: 0, label: 'Anreise und Routenplanung' },
      { timeSec: 2800, label: 'Durchquerung der Fjordlandschaft' }
    ]
  },
  {
    id: 'zaVNIGStpzo',
    originalTitle: 'Die Wahrheit hinter dem Nvidia-Skandal…',
    calmTitle: 'Podcast-Gespräch mit Shayan Garcia zu Tech-Märkten und Geopolitik',
    channelHandle: '@SalimSamatou1',
    channelName: 'Salim Samatou',
    durationSec: 5965,
    durationText: '1:39:25',
    publishedText: 'vor 1 Tag',
    publishedOrder: 10,
    category: 'entertainment',
    topic: 'Podcast & Talk',
    qualityScore: 72,
    whyRecommended: 'Unterhaltsamer Langformat-Talk zu aktuellen Tech-Schlagzeilen.',
    chapters: [
      { timeSec: 0, label: 'Einstieg und Marktentwicklung' },
      { timeSec: 2100, label: 'Diskussion um Halbleiter-Lieferketten' }
    ]
  },
  {
    id: 'treDHMp7F8E',
    originalTitle: 'Drone Jobs as a One Man Show Can be Dangerous | RAW TRX',
    calmTitle: 'Alltag eines Solo-FPV-Drohnenpiloten bei kommerziellen Drehs',
    channelHandle: '@MrSteeleFPV',
    channelName: 'Mr Steele',
    durationSec: 2578,
    durationText: '42:58',
    publishedText: 'vor 5 Tagen',
    publishedOrder: 21,
    category: 'entertainment',
    topic: 'FPV & Drohnen',
    qualityScore: 70,
    whyRecommended: 'Technischer Einblick in FPV-Setups und Risikobewertung am Set.',
    chapters: [
      { timeSec: 0, label: 'Vorbereitung und Equipment-Check' },
      { timeSec: 1100, label: 'Flugaufnahmen und Nachbesprechung' }
    ]
  },
  {
    id: 'H9BSYGXS1XM',
    originalTitle: 'How Drugs Get Into Prison',
    calmTitle: 'Reportage über Sicherheitsabläufe und Schmuggelwege in US-Gefängnissen',
    channelHandle: '@TommyGMcGee',
    channelName: 'Tommy G',
    durationSec: 2172,
    durationText: '36:12',
    publishedText: 'vor 4 Tagen',
    publishedOrder: 18,
    category: 'entertainment',
    topic: 'Reportage & Street',
    qualityScore: 68,
    whyRecommended: 'Milieu-Reportage mit Interviews.',
    chapters: [{ timeSec: 0, label: 'Interview-Teil & Dokumentation' }]
  },
  {
    id: 'exleG_dK6MI',
    originalTitle: 'I BOUGHT THE ULTIMATE SUPER SUV! (Every Crypto Scammers Dream Car)',
    calmTitle: 'Fahrzeugvorstellung: Super-SUV im Werkstatt- und Straßentest',
    channelHandle: '@schaefchen',
    channelName: 'OG Schaefchen',
    durationSec: 1157,
    durationText: '19:17',
    publishedText: 'vor 2 Tagen',
    publishedOrder: 15,
    category: 'entertainment',
    topic: 'Autos & Motorsport',
    qualityScore: 60,
    whyRecommended: 'Reine Automobil-Unterhaltung (im Tageslimit enthalten).',
    chapters: [{ timeSec: 0, label: 'Fahrzeug-Walkaround & Fahreindrücke' }]
  },
  {
    id: 'sxMtMGzAOJ4',
    originalTitle: 'Double Flip aufs GESICHT! | Parkour Session ohne Ende in Biarritz! 🇫🇷',
    calmTitle: 'Parkour-Session in Biarritz: Trainingsaufnahmen und Spots',
    channelHandle: '@FreerunningSchlappen',
    channelName: 'Freerunning Schlappen',
    durationSec: 3070,
    durationText: '51:10',
    publishedText: 'vor 6 Tagen',
    publishedOrder: 24,
    category: 'entertainment',
    topic: 'Parkour & Outdoor',
    qualityScore: 63,
    whyRecommended: 'Unterhaltsame Parkour-Session (im Tageslimit enthalten).',
    chapters: [{ timeSec: 0, label: 'Spot-Erkundung in Biarritz' }]
  },
  {
    id: '49O63YDtQXk',
    originalTitle: '7 Cops PIT Fleeing Range Rover 15 Times',
    calmTitle: 'Polizei-Bodycam-Dokumentation: Verfolgungsjagd und Einsatzablauf',
    channelHandle: '@MidwestSafety',
    channelName: 'Midwest Safety',
    durationSec: 1016,
    durationText: '16:56',
    publishedText: 'vor 13 Std.',
    publishedOrder: 4,
    category: 'entertainment',
    topic: 'Bodycam & Action',
    qualityScore: 52,
    whyRecommended: 'Hohes Dopamin-Potenzial – in Unterhaltungs-Budget ausgelagert.',
    chapters: [{ timeSec: 0, label: 'Einsatzbeginn und Funkprotokoll' }]
  },
  {
    id: 'b5SStVtz3rc',
    originalTitle: 'Drunk Driver Plows Through 4 First Responders',
    calmTitle: 'Polizei-Bodycam-Dokumentation: Verkehrsunfall und Einsatzkräfte',
    channelHandle: '@MidwestSafety',
    channelName: 'Midwest Safety',
    durationSec: 1259,
    durationText: '20:59',
    publishedText: 'vor 1 Tag',
    publishedOrder: 6,
    category: 'entertainment',
    topic: 'Bodycam & Action',
    qualityScore: 50,
    whyRecommended: 'Action-Bodycam – wird durch Kanal-Flut-Bremse gedrosselt.',
    chapters: [{ timeSec: 0, label: 'Einsatzdokumentation' }]
  },
  {
    id: '0lVV37bZdAI',
    originalTitle: 'Masked Robber Shoots Cop 7 Times Point-Blank',
    calmTitle: 'Polizei-Bodycam-Dokumentation: Überfall und Festnahme',
    channelHandle: '@MidwestSafety',
    channelName: 'Midwest Safety',
    durationSec: 964,
    durationText: '16:04',
    publishedText: 'vor 3 Tagen',
    publishedOrder: 8,
    category: 'entertainment',
    topic: 'Bodycam & Action',
    qualityScore: 50,
    whyRecommended: 'Action-Bodycam – wird durch Kanal-Flut-Bremse gedrosselt.',
    chapters: [{ timeSec: 0, label: 'Einsatzdokumentation' }]
  },
  {
    id: 'QCUzW9019lQ',
    originalTitle: 'I Survived a Kidnapping...AGAIN!',
    calmTitle: 'Reise-Vlog von Fred Beyer: Erlebnisse und Erzählung',
    channelHandle: '@FredBeyer',
    channelName: 'Fred Beyer',
    durationSec: 2779,
    durationText: '46:19',
    publishedText: 'vor 2 Wochen',
    publishedOrder: 37,
    category: 'entertainment',
    topic: 'Vlog & Comedy',
    qualityScore: 54,
    whyRecommended: 'Reine Unterhaltung – für Pausen innerhalb des Tagesbudgets.',
    chapters: [{ timeSec: 0, label: 'Vlog-Abschnitt' }]
  },
  {
    id: 'cuESB4Vg6As',
    originalTitle: '24H mit einem Immobilien Millionär in FFM',
    calmTitle: '24-Stunden-Tagesbegleitung in Frankfurt am Main',
    channelHandle: '@LuckyL.030',
    channelName: 'Lucky L 030',
    durationSec: 1761,
    durationText: '29:21',
    publishedText: 'vor 6 Tagen',
    publishedOrder: 22,
    category: 'entertainment',
    topic: 'Vlog & Lifestyle',
    qualityScore: 55,
    whyRecommended: 'Lifestyle-Vlog (im Unterhaltungs-Limit enthalten).',
    chapters: [{ timeSec: 0, label: 'Tagesablauf in Frankfurt' }]
  }
];

/**
 * Wandelt reißerische YouTube-Titel (auch bei live geladenen API-Videos)
 * in ruhigere, sachlichere Titel ohne Emojis, ALL-CAPS oder Clickbait-Satzzeichen um.
 */
export function calmTitleTransform(rawTitle = '') {
  if (!rawTitle) return '';

  // Emojis und Sonder-Symbole entfernen
  let cleaned = rawTitle
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '')
    .replace(/\[[^\]]*(verrückt|crazy|shocking|must watch|scam|exposed)[^\]]*\]/gi, '')
    .replace(/[!?]{2,}/g, '.')
    .replace(/\.\.{2,}/g, ' – ')
    .replace(/\s+/g, ' ')
    .trim();

  // Vollständige ALL-CAPS-Wörter (> 3 Buchstaben, bekannte Akronyme ausnehmen) entschärfen
  const acronyms = new Set(['USA', 'US', 'KI', 'AI', 'ETF', 'GDP', 'FED', 'EZB', 'BIP', 'FPV', 'SUV', 'FFM', 'BTC', 'CEO', 'IPO', 'API', 'GmbH']);
  cleaned = cleaned
    .split(' ')
    .map((word) => {
      const pure = word.replace(/[^a-zA-ZÄÖÜäöüß]/g, '');
      if (pure.length > 3 && pure === pure.toUpperCase() && !acronyms.has(pure)) {
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      }
      return word;
    })
    .join(' ');

  return cleaned.replace(/^[-–|:\s]+|[-–|:\s]+$/g, '').trim() || rawTitle;
}

export const TREND_RUBRICS = [
  { id: 'adventure', label: '🏔️ Natur & Expedition', category: 'learning' },
  { id: 'reportage', label: '🧪 Reportage & Selbsttest', category: 'learning' },
  { id: 'knowledge', label: '🎬 Dokus & Analyse', category: 'learning' },
  { id: 'news', label: '🌍 Welt-News & Tiefe', category: 'learning' },
  { id: 'f1', label: '🏎️ Formel 1 (Sky)', category: 'entertainment' },
  { id: 'nfl', label: '🏈 NFL (~10m)', category: 'entertainment' },
  { id: 'darts', label: '🎯 Darts', category: 'entertainment' }
];

export const CURATED_WHITELIST_CHANNELS = [
  // --- NATUR, EXPEDITION & OUTDOOR-ABENTEUER (WIE MAXIM & XANDER BUDNICK) ---
  {
    handle: '@maximbudnick',
    name: 'Maxim Budnick',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Expedition & Natur',
    minDurationSec: 480,
    maxDurationSec: 7200,
    description: 'Langformat-Naturabenteuer in Arktis, Gebirge und entlegener Wildnis'
  },
  {
    handle: '@XanderBudnick',
    name: 'Xander Budnick',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Expedition & Wildnis',
    minDurationSec: 480,
    maxDurationSec: 7200,
    description: 'Extreme Wildnis-Expeditionen, Solo-Trips und Bergabenteuer'
  },
  {
    handle: '@BeauMiles',
    name: 'Beau Miles',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Natur & Ausdauer',
    minDurationSec: 420,
    maxDurationSec: 5400,
    description: 'Ruhige, nachdenkliche Ausdauer- und Naturabenteuer mit Charakter'
  },
  {
    handle: '@OutdoorBoys',
    name: 'Outdoor Boys',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Bushcraft & Winter',
    minDurationSec: 480,
    maxDurationSec: 5400,
    description: 'Wintercamping in Alaska, Shelter-Bau und echte Outdoor-Praxis'
  },
  {
    handle: '@JimBairdAdventurer',
    name: 'Jim Baird',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Kanu & Expedition',
    minDurationSec: 480,
    maxDurationSec: 5400,
    description: 'Mehrwöchige Kanu- und Backcountry-Expeditionen im hohen Norden'
  },
  {
    handle: '@LostLakes',
    name: 'Lost Lakes',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Kanu & Wildnis',
    minDurationSec: 480,
    maxDurationSec: 5400,
    description: 'Solo-Kanutouren, Winter-Expeditionen und authentisches Wildnisleben'
  },
  {
    handle: '@HarmenHoek',
    name: 'Harmen Hoek',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Silent Trekking',
    minDurationSec: 420,
    maxDurationSec: 5400,
    description: 'Ruhige Solo-Trekkingtouren durch entlegene Bergwelten ohne Hype'
  },
  {
    handle: '@kraigadams',
    name: 'Kraig Adams',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Fernwandern',
    minDurationSec: 420,
    maxDurationSec: 4800,
    description: 'Ruhige Fernwander-Dokus durch Alpen, Patagonien, Island und Japan'
  },
  {
    handle: '@duzer',
    name: 'Ryan Van Duzer',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Bikepacking & Trails',
    minDurationSec: 420,
    maxDurationSec: 4800,
    description: 'Langstrecken-Bikepacking und ehrliche Outdoor-Begegnungen'
  },
  {
    handle: '@evazubeck',
    name: 'Eva zu Beck',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Expedition & Reise',
    minDurationSec: 420,
    maxDurationSec: 4200,
    description: 'Solo-Overlanding und Entdeckungsreisen in entlegene Regionen'
  },
  {
    handle: '@forestyforest',
    name: 'Foresty Forest',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Rockies & Bergsteigen',
    minDurationSec: 420,
    maxDurationSec: 4200,
    description: 'Bodenständiges Vanlife in den kanadischen Rockies & Gipfeltouren'
  },
  {
    handle: '@MatthewPosa',
    name: 'Matthew Posa',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Backcountry Camping',
    minDurationSec: 600,
    maxDurationSec: 7200,
    description: 'Entschleunigte Kanu-, Wald- und Wintercamping-Touren'
  },
  {
    handle: '@campingwithsteve',
    name: 'Camping with Steve',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Camping & Outdoor',
    minDurationSec: 420,
    maxDurationSec: 3600,
    description: 'Ruhiges, sympathisches Camping bei jedem Wetter'
  },
  {
    handle: '@OutdoorChefLife',
    name: 'Outdoor Chef Life',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Küste & Foraging',
    minDurationSec: 420,
    maxDurationSec: 3600,
    description: 'Küstensammeln, Fischen und Kochen direkt in der Natur'
  },
  {
    handle: '@shiey',
    name: 'Shiey',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Erkundung & Reise',
    minDurationSec: 480,
    maxDurationSec: 7200,
    description: 'Ungefilterte Reisen und Erkundungen abseits klassischer Pfade'
  },
  {
    handle: '@mav',
    name: 'Mav',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Overlanding & Natur',
    minDurationSec: 480,
    maxDurationSec: 4800,
    description: 'Entspannte Truck-Camping-Trips, Angeln und abgelegene Landschaften'
  },
  {
    handle: '@ItchyBoots',
    name: 'Itchy Boots',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Moto-Expedition',
    minDurationSec: 480,
    maxDurationSec: 4200,
    description: 'Solo-Motorradexpeditionen durch abgelegene Gegenden der Welt'
  },
  {
    handle: '@c90adventures',
    name: 'C90 Adventures',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Überland-Abenteuer',
    minDurationSec: 600,
    maxDurationSec: 7200,
    description: 'Originelle Langstrecken-Expeditionen mit viel DIY-Einfallsreichtum'
  },
  {
    handle: '@erik_normark',
    name: 'Erik Normark',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Natur & Bushcraft',
    minDurationSec: 480,
    maxDurationSec: 5400,
    description: 'Ultra-ruhige, filmisch gedrehte Natur- und Waldtouren aus Schweden'
  },
  {
    handle: '@MySelfReliance',
    name: 'My Self Reliance',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Blockhütte & Wildnis',
    minDurationSec: 480,
    maxDurationSec: 5400,
    description: 'Autarkes Blockhütten- und Naturleben in Ontario auf Kino-Niveau'
  },
  {
    handle: '@MartijnDoolaard',
    name: 'Martijn Doolaard',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Alpen & Handwerk',
    minDurationSec: 480,
    maxDurationSec: 5400,
    description: 'Bildgewaltige, entschleunigte Restaurierung zweier Steinhäuser in den Alpen'
  },
  {
    handle: '@AdventureArchives',
    name: 'Adventure Archives',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Wildnis-Dokus',
    minDurationSec: 600,
    maxDurationSec: 7200,
    description: 'Ruhig und cineastisch erzählte Mehrtagestouren durch entlegene Natur'
  },
  {
    handle: '@al_humphreys',
    name: 'Alastair Humphreys',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Microadventures',
    minDurationSec: 360,
    maxDurationSec: 4800,
    description: 'Nachdenkliche Natur- und Mikroabenteuer ohne laute YouTube-Inszenierung'
  },
  {
    handle: '@MediocreAmateur',
    name: 'Mediocre Amateur',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Alpin & Expedition',
    minDurationSec: 480,
    maxDurationSec: 5400,
    description: 'Ehrliche, hochwertig gefilmte Berg- und Klettertouren'
  },
  {
    handle: '@RooflessCat',
    name: 'Roofless Cat',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Bikepacking & Reise',
    minDurationSec: 480,
    maxDurationSec: 7200,
    description: 'Ehrliche Langstrecken-Radreisen und Outdoor-Dokus'
  },
  {
    handle: '@MissionErde',
    name: 'Robert Marc Lehmann',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Natur & Artenschutz',
    minDurationSec: 420,
    maxDurationSec: 5400,
    description: 'Tierwelt, Tauchexpeditionen und Naturschutz-Reportagen vor Ort'
  },
  {
    handle: '@FritzMeinecke',
    name: 'Fritz Meinecke',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Outdoor & Survival',
    minDurationSec: 480,
    maxDurationSec: 7200,
    description: 'Große Outdoor-, Bikepacking- und Survival-Touren'
  },
  {
    handle: '@hannahassil',
    name: 'Hannah Assil',
    rubric: 'adventure',
    category: 'learning',
    topic: 'Wildnis & Trekking',
    minDurationSec: 420,
    maxDurationSec: 4800,
    description: 'Ruhige Wildnis-Touren, Bushcraft und Naturbeobachtungen'
  },

  // --- NEWPRESS, VISUELLER JOURNALISMUS & SELBSTEXPERIMENTE (JOHNNY HARRIS, TOMATOLIX & THE FRANKLIN) ---
  {
    handle: '@johnnyharris',
    name: 'Johnny Harris',
    rubric: 'reportage',
    category: 'learning',
    topic: 'Visueller Journalismus',
    minDurationSec: 480,
    maxDurationSec: 5400,
    description: 'Newpress: cineastische Vor-Ort-Recherchen, Kartenjournalismus und starkes Storytelling'
  },
  {
    handle: '@samellis',
    name: 'Search Party',
    rubric: 'reportage',
    category: 'learning',
    topic: 'Journalismus & Karten',
    minDurationSec: 420,
    maxDurationSec: 3600,
    description: 'Newpress (Sam Ellis, Ex-Vox): hochpräziser visueller Welt- & Sportjournalismus'
  },
  {
    handle: '@christophe',
    name: 'Tunnel Vision',
    rubric: 'reportage',
    category: 'learning',
    topic: 'Newpress & Recherche',
    minDurationSec: 420,
    maxDurationSec: 4800,
    description: 'Newpress (Christophe Haubursin, Ex-Vox): tiefgehende Story-Recherchen & Kultur-Obsessionen'
  },
  {
    handle: '@maxfisher',
    name: 'The Bigger Picture',
    rubric: 'reportage',
    category: 'learning',
    topic: 'Newpress & Weltlage',
    minDurationSec: 420,
    maxDurationSec: 4800,
    description: 'Newpress (Max Fisher, Ex-NYT): globale Machtdynamiken, Gesellschaft & Geopolitik'
  },
  {
    handle: '@Howtown',
    name: 'Howtown',
    rubric: 'reportage',
    category: 'learning',
    topic: 'Wissenschaft & Story',
    minDurationSec: 360,
    maxDurationSec: 3600,
    description: 'Ex-Vox (Joss Fong & Adam Cole): brillant recherchierter visueller Wissenschafts-Journalismus'
  },
  {
    handle: '@PhilEdwardsInc',
    name: 'Phil Edwards',
    rubric: 'reportage',
    category: 'learning',
    topic: 'Kultur- & Alltagsdoku',
    minDurationSec: 360,
    maxDurationSec: 3600,
    description: 'Ex-Vox: außergewöhnlich erzählte Mikro-Geschichten hinter Kultur, Medien & Design'
  },
  {
    handle: '@moreperfectunion',
    name: 'More Perfect Union',
    rubric: 'reportage',
    category: 'learning',
    topic: 'Investigativ-Reportage',
    minDurationSec: 360,
    maxDurationSec: 3600,
    description: 'Tiefgehende Vor-Ort-Reportagen zu Wirtschaft, Infrastruktur und Konzernmacht'
  },
  {
    handle: '@answerinprogress',
    name: 'Answer in Progress',
    rubric: 'reportage',
    category: 'learning',
    topic: 'Autoren-Mini-Dokus',
    minDurationSec: 420,
    maxDurationSec: 3600,
    description: 'Neugierige, liebevoll produzierte Video-Essays mit eigener Handschrift'
  },
  {
    handle: '@Vox',
    name: 'Vox',
    rubric: 'reportage',
    category: 'learning',
    topic: 'Hintergrund & Design',
    minDurationSec: 300,
    maxDurationSec: 2400,
    description: 'Stilprägende visuelle Erklärjournalismus-Stücke zu Politik, Kultur & Design'
  },
  {
    handle: '@vanneistat',
    name: 'Van Neistat',
    rubric: 'reportage',
    category: 'learning',
    topic: 'Autorenfilm & Handwerk',
    minDurationSec: 360,
    maxDurationSec: 3600,
    description: 'Unverwechselbares Autoren-Filmmaking über Handwerk, Leben und Geisteshaltung'
  },
  {
    handle: '@tomatolix',
    name: 'tomatolix',
    rubric: 'reportage',
    category: 'learning',
    topic: 'Selbstexperimente',
    minDurationSec: 420,
    maxDurationSec: 5400,
    description: 'Tiefgehende Selbstexperimente und ehrliche Einblicke in fremde Lebenswelten'
  },
  {
    handle: '@the.franklin',
    name: 'The Franklin',
    rubric: 'reportage',
    category: 'learning',
    topic: 'Reportage & Story',
    minDurationSec: 420,
    maxDurationSec: 5400,
    description: 'Stark erzählte Reportagen, Selbsttests und besondere Phänomene'
  },
  {
    handle: '@STRG_F',
    name: 'STRG_F',
    rubric: 'reportage',
    category: 'learning',
    topic: 'Investigativ-Doku',
    minDurationSec: 420,
    maxDurationSec: 3600,
    description: 'Investigative Recherchen zu Gesellschaft, Wirtschaft und Verbrechen'
  },
  {
    handle: '@fearlessandfar',
    name: 'Fearless & Far',
    rubric: 'reportage',
    category: 'learning',
    topic: 'Kulturen & Expedition',
    minDurationSec: 480,
    maxDurationSec: 4200,
    description: 'Respektvolle Begegnungen mit traditionellem Handwerk und Kulturen'
  },
  {
    handle: '@PeterSantenello',
    name: 'Peter Santenello',
    rubric: 'reportage',
    category: 'learning',
    topic: 'On-the-Ground Doku',
    minDurationSec: 600,
    maxDurationSec: 5400,
    description: 'Unaufgeregte Gespräche und Einblicke in unterschiedlichste Regionen'
  },
  {
    handle: '@IndigoTraveller',
    name: 'Indigo Traveller',
    rubric: 'reportage',
    category: 'learning',
    topic: 'Welt-Reportage',
    minDurationSec: 480,
    maxDurationSec: 4800,
    description: 'Reportagen vor Ort in selten besuchten Ländern ohne Sensationsgier'
  },
  {
    handle: '@YesTheory',
    name: 'Yes Theory',
    rubric: 'reportage',
    category: 'learning',
    topic: 'Menschliche Stories',
    minDurationSec: 480,
    maxDurationSec: 5400,
    description: 'Große Reise- und Begegnungsprojekte rund um die Welt'
  },

  // --- WELT-NEWS & HINTERGRÜNDE ---
  {
    handle: '@ARTEde',
    channelId: 'UC-smeLB9AnOTeypr1YyjJ3A',
    name: 'ARTEde',
    rubric: 'news',
    category: 'learning',
    topic: 'Welt-News & Dokus',
    minDurationSec: 240,
    maxDurationSec: 3600,
    description: 'Europäische Hintergrund-Dokus zu Weltpolitik, Wirtschaft & Gesellschaft'
  },
  {
    handle: '@DWDeutsch',
    channelId: 'UCMIgOXM2JEQ2Pv2d0_PVfcg',
    name: 'DW Deutsch',
    rubric: 'news',
    category: 'learning',
    topic: 'Welt-News & Hintergründe',
    minDurationSec: 240,
    maxDurationSec: 2700,
    description: 'Aktuelle Weltpolitik, internationale Reportagen & Hintergrundanalysen'
  },
  {
    handle: '@TLDRNewsGlobal',
    channelId: 'UC-uhvujip5deVcEtLxnW8qg',
    name: 'TLDR News Global',
    rubric: 'news',
    category: 'learning',
    topic: 'Welt-News kompakt',
    minDurationSec: 240,
    maxDurationSec: 1500,
    description: 'Tagesaktuelle Weltpolitik ruhig, nüchtern und kompakt erklärt'
  },
  {
    handle: '@FinancialTimes',
    channelId: 'UCoUxsWakJucWg46KW5RsvPw',
    name: 'Financial Times',
    rubric: 'news',
    category: 'learning',
    topic: 'Finanzen & Weltlage',
    minDurationSec: 240,
    maxDurationSec: 2400,
    description: 'Journalistische Tiefenberichte zu Weltwirtschaft, Märkten und Geopolitik'
  },
  {
    handle: '@TheEconomist',
    channelId: 'UC0p5jTq6Xx_DosDFxVXnWaQ',
    name: 'The Economist',
    rubric: 'news',
    category: 'learning',
    topic: 'Weltgeschehen & Ökonomie',
    minDurationSec: 240,
    maxDurationSec: 2400,
    description: 'Fundierte globale Analysen zu Politik, Energie, KI und Gesellschaft'
  },
  {
    handle: '@CaspianReport',
    channelId: 'UC2C_jShtL725hvbm1arSV9w',
    name: 'CaspianReport',
    rubric: 'news',
    category: 'learning',
    topic: 'Geopolitik & Strategie',
    minDurationSec: 360,
    maxDurationSec: 2700,
    description: 'Sachliche geopolitische Analysen und Machtverschiebungen weltweit'
  },

  // --- STORYTELLING, WIRTSCHAFT, HANDWERK & WISSEN ---
  {
    handle: '@Simplicissimus',
    channelId: 'UCKGMHVipEvuZudhHD05FOYA',
    name: 'Simplicissimus',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Recherche & Wirtschaft',
    minDurationSec: 360,
    maxDurationSec: 3000,
    description: 'Stark erzählte deutschsprachige Recherchen zu Wirtschaft, Macht & Gesellschaft'
  },
  {
    handle: '@mysteriosundkomplex',
    name: 'Mysteriös & Komplex',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Wirtschaft & Technik',
    minDurationSec: 300,
    maxDurationSec: 3000,
    description: 'Henning Laakmann: tiefgehende Erklärungen zu Wirtschaft, Technik, Infrastruktur & Alltag'
  },
  {
    handle: '@TerraXLeschundCo',
    name: 'Terra X Lesch & Co',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Physik & Kosmos',
    minDurationSec: 300,
    maxDurationSec: 2700,
    description: 'Naturwissenschaften, Klima und Kosmologie sachlich erklärt'
  },
  {
    handle: '@LEMMiNO',
    name: 'LEMMiNO',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Dokumentarfilm',
    minDurationSec: 600,
    maxDurationSec: 7200,
    description: 'Kino-Niveau bei Recherche, Grafik, Sounddesign und Langform-Storytelling'
  },
  {
    handle: '@hoog-youtube',
    name: 'Hoog',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Visuelle 3D-Doku',
    minDurationSec: 480,
    maxDurationSec: 4800,
    description: 'Hochwertig animierte Dokumentationen über Systeme, Kriminalfälle & Gesellschaft'
  },
  {
    handle: '@AbstractDocumentary',
    name: 'Abstract',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Investigativ-Doku',
    minDurationSec: 600,
    maxDurationSec: 7200,
    description: 'Ruhige, cineastische Geschichts- und Recherche-Dokus auf LEMMiNO-Niveau'
  },
  {
    handle: '@PrimalSpace',
    name: 'Primal Space',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Raumfahrt & Technik',
    minDurationSec: 420,
    maxDurationSec: 3600,
    description: 'Aufwendig animierte Dokumentationen rund um Raumfahrt und Ingenieurwesen'
  },
  {
    handle: '@BarelySociable',
    name: 'Barely Sociable',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Langform-Recherche',
    minDurationSec: 600,
    maxDurationSec: 7200,
    description: 'Gründliche Dokumentationen zu historischen, wirtschaftlichen und Netz-Rätseln'
  },
  {
    handle: '@FredrikKnudsen',
    name: 'Fredrik Knudsen',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Down the Rabbit Hole',
    minDurationSec: 900,
    maxDurationSec: 18000,
    description: 'Episch recherchierte Langform-Dokus zu außergewöhnlichen Menschen & Ereignissen'
  },
  {
    handle: '@SuperEyepatchWolf',
    name: 'Super Eyepatch Wolf',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Kultur & Story-Essays',
    minDurationSec: 600,
    maxDurationSec: 7200,
    description: 'Fesselnde Video-Essays über Subkulturen, Medien und ungewöhnliche Biografien'
  },
  {
    handle: '@Defunctland',
    name: 'Defunctland',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Kultur- & Technik-Doku',
    minDurationSec: 600,
    maxDurationSec: 7200,
    description: 'Dokumentarfilme auf Spielfilmniveau über vergessene Großprojekte & Design'
  },
  {
    handle: '@BobbyBroccoli',
    name: 'BobbyBroccoli',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Wissenschafts-Doku',
    minDurationSec: 600,
    maxDurationSec: 7200,
    description: 'Packend recherchierte Langform-Dokus zu Physik, Forschung und Skandalen'
  },
  {
    handle: '@neoexplains',
    name: 'neo',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Visuelle Doku',
    minDurationSec: 360,
    maxDurationSec: 3600,
    description: 'Erstklassig animierte Kurz-Dokus über Systeme, Architektur und Weltgeschehen'
  },
  {
    handle: '@business',
    channelId: 'UCUMZ7gohGI9HcU9VNsr2FJQ',
    name: 'Bloomberg Originals',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Wirtschaft & Konzerne',
    minDurationSec: 300,
    maxDurationSec: 2700,
    description: 'Mini-Dokus über Industrien, Kapitalmärkte, Tech-Strategien und Krisen'
  },
  {
    handle: '@ThePlainBagel',
    channelId: 'UCF_c1UT0rR7NTv-0eR6uZIA',
    name: 'The Plain Bagel',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Finanzen & Analyse',
    minDurationSec: 360,
    maxDurationSec: 2400,
    description: 'Nüchterne, unterhaltsame Finanzanalysen ohne Hype oder Verkaufsshow'
  },
  {
    handle: '@ModernMBA',
    name: 'Modern MBA',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Unternehmens-Fallstudien',
    minDurationSec: 480,
    maxDurationSec: 3600,
    description: 'Tiefe Business-Case-Studies abseits von Startup-Klischees'
  },
  {
    handle: '@Asianometry',
    name: 'Asianometry',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Halbleiter & Industrie',
    minDurationSec: 420,
    maxDurationSec: 3000,
    description: 'Hochpräzise Analysen zu Chips, Industriepolitik und Wirtschaftsgeschichte'
  },
  {
    handle: '@Wendoverproductions',
    channelId: 'UC9RM-iSvTu1uPJb8X5yp3EQ',
    name: 'Wendover Productions',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Logistik & Systeme',
    minDurationSec: 420,
    maxDurationSec: 2400,
    description: 'Warum moderne Infrastruktur, Luftfahrt, Energie und Lieferketten so funktionieren'
  },
  {
    handle: '@Kraut',
    name: 'Kraut',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Geopolitik & Geschichte',
    minDurationSec: 600,
    maxDurationSec: 7200,
    description: 'Tiefgründige historische und geopolitische Langform-Essays'
  },
  {
    handle: '@PerunAU',
    name: 'Perun',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Strategie & Ökonomie',
    minDurationSec: 1200,
    maxDurationSec: 7200,
    description: 'Unübertroffene analytische Tiefe zu Verteidigungsökonomie und Logistik'
  },
  {
    handle: '@EpichistoryTv',
    name: 'Epic History TV',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Weltgeschichte',
    minDurationSec: 600,
    maxDurationSec: 7200,
    description: 'Aufwendig produzierte, kartengestützte Geschichts-Dokumentationen'
  },
  {
    handle: '@realtimehistory',
    name: 'Real Time History',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Zeitgeschichte',
    minDurationSec: 480,
    maxDurationSec: 5400,
    description: 'Quellennahe, ruhige Geschichts-Dokus jenseits von Schulbuch-Klischees'
  },
  {
    handle: '@TheOperationsRoom',
    name: 'The Operations Room',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Kartenanalyse',
    minDurationSec: 420,
    maxDurationSec: 4200,
    description: 'Hochpräzise, sachliche Karten-Rekonstruktionen historischer Operationen'
  },
  {
    handle: '@PolyMatter',
    channelId: 'UCgNg3vwj3xt7QOrcIDaHdFg',
    name: 'PolyMatter',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Wirtschaft & Geopolitik',
    minDurationSec: 420,
    maxDurationSec: 2700,
    description: 'Tiefgehende Doku-Essays zu Wirtschaftsentwicklung und globalem Wettbewerb'
  },
  {
    handle: '@ColdFusion',
    channelId: 'UCfIMV8lWhm_ACbZ55X8P8kw',
    name: 'ColdFusion',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Tech- & Wirtschaftsgeschichte',
    minDurationSec: 420,
    maxDurationSec: 2700,
    description: 'Spannende Geschichten hinter großen Tech-Konzernen, Durchbrüchen und Abstürzen'
  },
  {
    handle: '@Veritasium',
    channelId: 'UCHnyfMqiRRG1u-2MsSQLbXA',
    name: 'Veritasium',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Wissenschaft & Mechanik',
    minDurationSec: 420,
    maxDurationSec: 3000,
    description: 'Packende Experimente und Aha-Effekte aus Physik, Technik und Naturwissenschaft'
  },
  {
    handle: '@smartereveryday',
    name: 'SmarterEveryDay',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Physik & Technik',
    minDurationSec: 420,
    maxDurationSec: 3600,
    description: 'Neugiergetriebene Hochgeschwindigkeits- und Ingenieurs-Erkundungen'
  },
  {
    handle: '@RealEngineering',
    name: 'Real Engineering',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Ingenieurskunst',
    minDurationSec: 420,
    maxDurationSec: 3000,
    description: 'Wie Flugzeuge, Raketen, Brücken und Werkstoffe wirklich konstruiert werden'
  },
  {
    handle: '@PracticalEngineeringChannel',
    name: 'Practical Engineering',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Infrastruktur & Bau',
    minDurationSec: 360,
    maxDurationSec: 2400,
    description: 'Tiefbau, Wasserbau, Stromnetze und Infrastruktur mit Modellen erklärt'
  },
  {
    handle: '@MustardChannel',
    name: 'Mustard',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Technikgeschichte',
    minDurationSec: 420,
    maxDurationSec: 2400,
    description: 'Geschichten legendärer Flugzeuge, Züge und technischer Meilensteine'
  },
  {
    handle: '@StuffMadeHere',
    name: 'Stuff Made Here',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Robotik & Erfindungen',
    minDurationSec: 480,
    maxDurationSec: 3600,
    description: 'Komplexe mechanische Prototypen, CAD und Werkstatt-Problemlösung'
  },
  {
    handle: '@CleoAbram',
    name: 'Cleo Abram',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Zukunft & Forschung',
    minDurationSec: 360,
    maxDurationSec: 2400,
    description: 'Verständliche Deep-Dives in Kernfusion, Quantencomputer und Medizin'
  },
  {
    handle: '@JaredOwen',
    name: 'Jared Owen',
    rubric: 'knowledge',
    category: 'learning',
    topic: '3D-Technikanimation',
    minDurationSec: 360,
    maxDurationSec: 2400,
    description: 'Detailreiche 3D-Querschnitte von Schiffen, Bauwerken und Maschinen'
  },
  {
    handle: '@NileRed',
    name: 'NileRed',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Chemie & Labor',
    minDurationSec: 480,
    maxDurationSec: 4800,
    description: 'Ruhige, geduldige Langform-Chemieexperimente aus dem Labor'
  },
  {
    handle: '@3blue1brown',
    name: '3Blue1Brown',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Mathematik & KI',
    minDurationSec: 420,
    maxDurationSec: 3600,
    description: 'Visuelle Intuition für Mathematik, Wahrscheinlichkeit und neuronale Netze'
  },
  {
    handle: '@JacobGeller',
    name: 'Jacob Geller',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Kultur & Essays',
    minDurationSec: 600,
    maxDurationSec: 5400,
    description: 'Literarisch-filmische Essays über Architektur, Geschichte, Kunst & Psychologie'
  },
  {
    handle: '@SolarSands',
    name: 'Solar Sands',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Kunst & Architektur',
    minDurationSec: 480,
    maxDurationSec: 5400,
    description: 'Tiefgehende Essays über Ästhetik, Bauwerke und Kunstgeschichte'
  },
  {
    handle: '@Nerdwriter1',
    name: 'Nerdwriter1',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Film & Storytelling',
    minDurationSec: 360,
    maxDurationSec: 2400,
    description: 'Präzise Video-Essays über Filmregie, Malerei, Literatur und Kultur'
  },
  {
    handle: '@CoolWorldsLab',
    name: 'Cool Worlds',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Astrophysik',
    minDurationSec: 600,
    maxDurationSec: 5400,
    description: 'Columbia-Astrophysiker David Kipping: echte Forschung ohne Sensationsgier'
  },
  {
    handle: '@astrumspace',
    name: 'Astrum',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Weltraum & Wissenschaft',
    minDurationSec: 480,
    maxDurationSec: 4800,
    description: 'Bildgewaltige, wissenschaftlich saubere Dokumentationen über das Sonnensystem'
  },
  {
    handle: '@TechnologyConnections',
    name: 'Technology Connections',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Technik im Detail',
    minDurationSec: 600,
    maxDurationSec: 5400,
    description: 'Originelle, tief recherchierte Ingenieurs-Analysen zu Alltagstechnik'
  },
  {
    handle: '@BreakingLab',
    channelId: 'UCE2hJ9CYR57BYhk3TjGVG6w',
    name: 'Breaking Lab',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Wissenschaft & Zukunft',
    minDurationSec: 300,
    maxDurationSec: 2100,
    description: 'Fundierte deutsche Wissenschafts- und Tech-Erklärungen'
  },
  {
    handle: '@kurzgesagt',
    channelId: 'UCsXVk37bltHxD1rDPwtNM8Q',
    name: 'Kurzgesagt – In a Nutshell',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Wissenschaft & Biologie',
    minDurationSec: 360,
    maxDurationSec: 1800,
    description: 'Visuell stark erzählte Wissenschaft und komplexe Systeme kompakt erklärt'
  },
  {
    handle: '@mymechanics',
    name: 'My Mechanics',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Handwerk & Restaurierung',
    minDurationSec: 420,
    maxDurationSec: 3600,
    description: 'Präzise Werkstatt-Restaurierungen komplett ohne Hektik oder Gerede'
  },
  {
    handle: '@AlecSteele',
    name: 'Alec Steele',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Schmiedekunst & Bau',
    minDurationSec: 480,
    maxDurationSec: 3600,
    description: 'Traditionelle Schmiedekunst und handwerkliche Langzeitprojekte'
  },
  {
    handle: '@primitivetechnology9550',
    name: 'Primitive Technology',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Naturhandwerk',
    minDurationSec: 300,
    maxDurationSec: 2400,
    description: 'Stilles Bauen, Brennen und Werkeln nur mit Naturmaterialien'
  },
  {
    handle: '@townsends',
    name: 'Townsends',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Historisches Handwerk',
    minDurationSec: 360,
    maxDurationSec: 2400,
    description: 'Ruhige Einblicke in Geschichte, Holzbau und Alltagskultur des 18. Jh.'
  },
  {
    handle: '@StefanMilo',
    name: 'Stefan Milo',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Archäologie & Geschichte',
    minDurationSec: 480,
    maxDurationSec: 3600,
    description: 'Fesselnde archäologische Spurensuche zur Frühgeschichte der Menschheit'
  },
  {
    handle: '@FallofCivilizations',
    name: 'Fall of Civilizations',
    rubric: 'knowledge',
    category: 'learning',
    topic: 'Geschichts-Dokus',
    minDurationSec: 1200,
    maxDurationSec: 18000,
    description: 'Epische, ruhige Langform-Dokus über Aufstieg und Fall historischer Reiche'
  },

  // --- SPORT & UNTERHALTUNG (GEZIELT GEFILTERT) ---
  {
    handle: '@SkySportFormel1',
    name: 'Sky Sport Formel 1',
    rubric: 'f1',
    category: 'entertainment',
    topic: 'Formel 1 (Quali & Rennen)',
    titleInclude: '(?:qualifying|quali|sprint[- ]?quali|rennen|race\\b|highlights.*(?:gp|grand prix)|(?:gp|grand prix).*highlights)',
    titleExclude: '(?:training|fp1|fp2|fp3|pressekonferenz|interview|vorbericht|warm[- ]?up|analyse nach)',
    minDurationSec: 180,
    maxDurationSec: 1800,
    description: 'Nur Qualifying- & Renn-Highlights von Sky Sport Formel 1'
  },
  {
    handle: '@NFL',
    channelId: 'UCDVYQ4Zhbm3S2dlz7P1GBDg',
    name: 'NFL',
    rubric: 'nfl',
    category: 'entertainment',
    topic: 'NFL (~10m Highlights)',
    titleInclude: 'highlights',
    titleExclude: "(?:mic'?d up|top \\d+|sounds of|press conference|postgame|live|full game)",
    minDurationSec: 420,
    maxDurationSec: 960,
    description: 'Kompakte ~10-Minuten-Spielzusammenfassungen der NFL'
  },
  {
    handle: '@OfficialPDC',
    channelId: 'UCRvCwDp_1DwOlOpnlJf9iYw',
    name: 'PDC (Darts)',
    rubric: 'darts',
    category: 'entertainment',
    topic: 'Darts Highlights',
    titleInclude: '(?:highlights|final|semi|quarter|best of|9[- ]?dart|day \\d+)',
    titleExclude: '(?:live stream|full match|weigh[- ]?in|press conference)',
    minDurationSec: 180,
    maxDurationSec: 1200,
    description: 'Ausgewählte Match- & Turnier-Highlights der Professional Darts Corporation'
  }
];
