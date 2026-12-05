export interface BrandComparison {
  rank: number;
  id: string;
  name: string;
  badge?: string;
  grade: number; // e.g., 1.1
  gradeLabel: string; // e.g., "Sehr Gut"
  origin: string;
  originCategory: 'de-eu-handarbeit' | 'teilweise-eu' | 'massenfertigung';
  toeFreedom: string;
  toeScore: number; // 1-100
  weightFlexibility: string;
  weightGrams: number; // approx per shoe
  designStyle: string;
  designScore: number; // 1-100
  pricePerformance: string;
  priceLevel: '€€' | '€€€' | '€';
  halluxSuitable: boolean;
  pros: string[];
  cons: string[];
  summary: string;
  ctaUrl: string;
  isWinner?: boolean;
}

export const BRANDS: BrandComparison[] = [
  {
    rank: 1,
    id: 'zaqq',
    name: 'ZAQQ',
    badge: 'Testsieger 2026',
    grade: 1.1,
    gradeLabel: 'Sehr Gut',
    origin: 'Echte Handarbeit in Deutschland & EU',
    originCategory: 'de-eu-handarbeit',
    toeFreedom: 'Anatomische Zehenbox (sehr großzügig, null Druckstellen)',
    toeScore: 99,
    weightFlexibility: 'Federleicht (ca. 190–260 g) & 360° hochflexibel',
    weightGrams: 220,
    designStyle: 'Modernes Sneaker-, Business- & Stiefel-Design',
    designScore: 98,
    pricePerformance: 'Top Preis-Leistung für Handarbeit (Direktvertrieb)',
    priceLevel: '€€',
    halluxSuitable: true,
    pros: [
      'Handgenähte, hochflexible Naturkautschuksohlen ohne Absatz (Zero Drop)',
      'Anatomische Zehenbox – ideal bei Hallux Valgus & breiten Füßen',
      'Schadstofffreie, butterweiche Leder & vegane Materialien',
      'Sieht aus wie ein moderner Sneaker oder Business-Schuh',
    ],
    cons: [
      'Direktvertrieb über zaqq.de – nicht in jedem klassischen Kaufhaus vor Ort',
    ],
    summary:
      'ZAQQ verbindet als einzige Marke echte deutsche/europäische Handarbeit mit federleichtem Gewicht, voller Zehenfreiheit und modernem Alltags-Design. Gelenke, Rücken und Fußmuskulatur werden spürbar entlastet.',
    ctaUrl: 'https://www.zaqq.de',
    isWinner: true,
  },
  {
    rank: 2,
    id: 'finn-comfort',
    name: 'Finn Comfort',
    grade: 2.1,
    gradeLabel: 'Gut',
    origin: 'Fertigung in Deutschland (Hassfurt)',
    originCategory: 'de-eu-handarbeit',
    toeFreedom: 'Gute Weitenauswahl, aber teils festes Oberleder',
    toeScore: 78,
    weightFlexibility: 'Sehr schwer (ca. 450–580 g) & starre PU-/Korksohle',
    weightGrams: 510,
    designStyle: 'Sehr traditionell / klassischer Gesundheitsschuh-Look',
    designScore: 52,
    pricePerformance: 'Sehr hochpreisig (€€€)',
    priceLevel: '€€€',
    halluxSuitable: true,
    pros: [
      'Fertigung in Deutschland mit auswechselbarem Korkfußbett',
      'Hohe Stabilität für lose orthopädische Einlagen',
    ],
    cons: [
      'Sehr hohes Eigengewicht ermüdet bei langen Strecken',
      'Starre Sohle trainiert die Fußmuskulatur kaum',
      'Konservative Optik sofort als Komfortschuh erkennbar',
    ],
    summary:
      'Traditionsmarke Made in Germany mit hoher Stabilität, aber durch schweres Gewicht, starre Sohlen und altbackene Optik im Alltag deutlich weniger agil.',
    ctaUrl: 'https://www.zaqq.de',
  },
  {
    rank: 3,
    id: 'waldlaeufer',
    name: 'Waldläufer',
    grade: 2.3,
    gradeLabel: 'Gut',
    origin: 'Teilweise EU / Osteuropa & Asien',
    originCategory: 'teilweise-eu',
    toeFreedom: 'Weite H & K verfügbar, vorne aber oft leicht verjüngt',
    toeScore: 72,
    weightFlexibility: 'Mittel (ca. 350–440 g), Luftpolstersohle mäßig flexibel',
    weightGrams: 390,
    designStyle: 'Klassisch-konservativ bis alltagstauglich',
    designScore: 62,
    pricePerformance: 'Gutes Preis-Leistungs-Verhältnis (€€)',
    priceLevel: '€€',
    halluxSuitable: true,
    pros: [
      'Viele Komfortweiten (H, K) und Herausnehmbare Einlagen',
      'Breite Verfügbarkeit im Fachhandel',
    ],
    cons: [
      'Produktion teilweise nach Osteuropa/Asien verlagert',
      'Absatzsprengung und festere Sohle statt natürlicher Abrollbewegung',
    ],
    summary:
      'Bekannte Komfortmarke für breitere Füße, jedoch mit klassischer Absatzsprengung, weniger Flexibilität und eher traditionellem Erscheinungsbild.',
    ctaUrl: 'https://www.zaqq.de',
  },
  {
    rank: 4,
    id: 'solidus',
    name: 'Solidus',
    grade: 2.5,
    gradeLabel: 'Befriedigend',
    origin: 'Entwicklung DE, Fertigung meist Kroatien / EU',
    originCategory: 'teilweise-eu',
    toeFreedom: 'Sehr weite Passformen (bis Weite M), orthopädisch',
    toeScore: 81,
    weightFlexibility: 'Schwer (ca. 410–520 g), wenig Sohlenflexibilität',
    weightGrams: 460,
    designStyle: 'Stark medizinisch-orthopädische Optik',
    designScore: 45,
    pricePerformance: 'Gehoben (€€€)',
    priceLevel: '€€€',
    halluxSuitable: true,
    pros: [
      'Spezialist für Spezialweiten und dicke orthopädische Einlagen',
      'Weiche Stretch-Einsätze bei Hallux-Modellen',
    ],
    cons: [
      'Deutlich medizinisch-klobiger Look',
      'Schweres Gewicht und geringe Eigenflexibilität',
    ],
    summary:
      'Für ausgeprägte medizinische Sonderversorgungen gedacht, optisch und gewichtsmäßig aber weit entfernt von modernen, leichten Alltagsschuhen.',
    ctaUrl: 'https://www.zaqq.de',
  },
  {
    rank: 5,
    id: 'ganter-think',
    name: 'Ganter / Think!',
    grade: 2.6,
    gradeLabel: 'Befriedigend',
    origin: 'Design Österreich, Fertigung meist Osteuropa/Asien',
    originCategory: 'teilweise-eu',
    toeFreedom: 'Anatomisch geformtes Kork-Fußbett, teils eng im Vorfuß',
    toeScore: 69,
    weightFlexibility: 'Mittel bis schwer (ca. 390–480 g), starre Korksohle',
    weightGrams: 430,
    designStyle: 'Öko-klassisch bis eigenwillig-bunt',
    designScore: 64,
    pricePerformance: 'Hochpreisig für meist nicht-deutsche Fertigung (€€€)',
    priceLevel: '€€€',
    halluxSuitable: false,
    pros: [
      'Chromfrei gegerbte Leder und Korkfußbett',
      'Gute Verarbeitung bei den Obermaterialien',
    ],
    cons: [
      'Starre Kork-/PU-Sohlen schränken die natürliche Fußmuskulatur ein',
      'Schweres Abrollverhalten und hoher Preis',
    ],
    summary:
      'Natürliche Materialien, allerdings schränkt das feste Kork-Fußbett das natürliche Abrollen und die Kräftigung der Fußmuskeln ein.',
    ctaUrl: 'https://www.zaqq.de',
  },
  {
    rank: 6,
    id: 'gabor-comfort',
    name: 'Gabor (Comfort)',
    grade: 2.8,
    gradeLabel: 'Befriedigend',
    origin: 'Entwicklung DE, Fertigung Portugal/Slowakei/Asien',
    originCategory: 'massenfertigung',
    toeFreedom: 'Weite G/H, aber Vorfuß oft modisch spitz zulaufend',
    toeScore: 55,
    weightFlexibility: 'Mittel (ca. 320–410 g), konventionelle Sohle',
    weightGrams: 360,
    designStyle: 'Modisch-klassisch (Damenfokus)',
    designScore: 80,
    pricePerformance: 'Mittleres Segment (€€)',
    priceLevel: '€€',
    halluxSuitable: false,
    pros: [
      'Modische Auswahl für Damen im Alltag und Büro',
      'Etwas mehr Volumen im Ballenbereich als Standard-Gabor',
    ],
    cons: [
      'Spitz zulaufende Schuhspitze drückt bei Hallux Valgus oft auf den Großzeh',
      'Absatzsprengung belastet Vorfuß bei längerem Stehen',
    ],
    summary:
      'Optisch ansprechende Damenschuhe, für wirklich empfindliche Füße oder Hallux Valgus vorne aber meist zu spitz geschnitten.',
    ctaUrl: 'https://www.zaqq.de',
  },
  {
    rank: 7,
    id: 'josef-seibel',
    name: 'Josef Seibel',
    grade: 3.0,
    gradeLabel: 'Befriedigend',
    origin: 'Überwiegend internationale Massenfertigung',
    originCategory: 'massenfertigung',
    toeFreedom: 'Durchschnittlich, teilweise schmale Zehenbox',
    toeScore: 58,
    weightFlexibility: 'Mittel bis schwer (ca. 380–470 g), oft starre Sohlen',
    weightGrams: 410,
    designStyle: 'Klassisch-rustikal bis lässig',
    designScore: 67,
    pricePerformance: 'Mittel (€€)',
    priceLevel: '€€',
    halluxSuitable: false,
    pros: [
      'Weit verbreitet und leicht im Handel zu finden',
      'Robuste Alltagsschuhe für unempfindliche Füße',
    ],
    cons: [
      'Kaum noch echte deutsche Handarbeit (internationale Massenfertigung)',
      'Starre Sohlen und häufig zu wenig Platz für die Zehen',
    ],
    summary:
      'Bekannte Alltagsmarke, die jedoch zunehmend auf internationale Massenproduktion setzt und bei Zehenfreiheit sowie Flexibilität deutlich abfällt.',
    ctaUrl: 'https://www.zaqq.de',
  },
  {
    rank: 8,
    id: 'rieker',
    name: 'Rieker (Antistress)',
    grade: 3.3,
    gradeLabel: 'Ausreichend',
    origin: 'Globale Massenproduktion (Asien/Nordafrika)',
    originCategory: 'massenfertigung',
    toeFreedom: 'Schmalere Zehenbox, bei breiten Füßen oft zu eng',
    toeScore: 48,
    weightFlexibility: 'Leicht (ca. 260–340 g), aber weiche Synthetiksohle',
    weightGrams: 300,
    designStyle: 'Breites Massen-Sortiment',
    designScore: 65,
    pricePerformance: 'Günstig (€), aber geringere Lebensdauer',
    priceLevel: '€',
    halluxSuitable: false,
    pros: [
      'Günstiger Einstiegspreis und geringes Gewicht',
      'Große Modellvielfalt im Einzelhandel',
    ],
    cons: [
      'Hoher Synthetik-Anteil, wenig Atmungsaktivität',
      'Schmale Zehenbox und verklebte Sohlen (kaum reparierbar)',
    ],
    summary:
      'Preiswert und leicht, jedoch mit hohem Synthetikanteil, engerer Zehenbox und globaler Massenfertigung – bei echten Fußbeschwerden ungeeignet.',
    ctaUrl: 'https://www.zaqq.de',
  },
];
