export interface ShoeCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  zaqqModel: string;
  zaqqTagline: string;
  highlights: string[];
  ctaLabel: string;
  ctaUrl: string;
  icon: string;
}

export const SHOE_CATEGORIES: ShoeCategory[] = [
  {
    id: 'sneaker',
    title: 'Bequeme Sneaker für den Alltag',
    subtitle: 'Für Stadt, Arbeit & 10.000+ Schritte ohne müde Füße',
    description:
      'Klassische Sneaker pressen die Zehen zusammen und haben harte Gummisohlen. Der ZAQQ QOOPER kombiniert sportlichen Street-Style mit federleichter Flexibilität und voller Zehenfreiheit.',
    zaqqModel: 'ZAQQ QOOPER',
    zaqqTagline: 'Ultraleichter Leder- & Vegan-Sneaker mit vernähter Sohle',
    highlights: [
      'Nur ca. 210 g pro Schuh',
      'Anatomische Zehenbox ohne Druck auf den Ballen',
      'Atmungsaktives, schadstofffreies Innenfutter',
    ],
    ctaLabel: 'ZAQQ QOOPER auf zaqq.de ansehen →',
    ctaUrl: 'https://www.zaqq.de',
    icon: '👟',
  },
  {
    id: 'business',
    title: 'Bequeme Business- & Büroschuhe',
    subtitle: 'Seriöse Anzug- & Bürooptik bei voller Fußgesundheit',
    description:
      'Wer im Büro oder auf Messen lange steht, leidet oft unter harten Ledersohlen und Absätzen. Der ZAQQ BRIQ sieht aus wie ein edler Rahmengenähter, fühlt sich aber an wie ein Hausschuh.',
    zaqqModel: 'ZAQQ BRIQ',
    zaqqTagline: 'Eleganter Business-Schnürer in feinster Handarbeit',
    highlights: [
      'Nullabsatz entlastet Lendenwirbelsäule & Knie',
      'Handgenähte, flüsterleise Sohle ohne Klappern',
      'Feinstes Nappaleder, passt sich der Fußform an',
    ],
    ctaLabel: 'ZAQQ BRIQ Business-Modelle entdecken →',
    ctaUrl: 'https://www.zaqq.de',
    icon: '👞',
  },
  {
    id: 'outdoor',
    title: 'Bequeme Wanderschuhe & Outdoor',
    subtitle: 'Sicherer Grip auf Waldwegen ohne klobiges Gewicht',
    description:
      'Schwere Bergstiefel ermüden die Beine und provozieren Blasen. Der ZAQQ EXPEQ bietet wasserdichten Wetterschutz, rutschfeste Profilsohle und volle Bewegungsfreiheit.',
    zaqqModel: 'ZAQQ EXPEQ',
    zaqqTagline: 'Wasserdichter Outdoor- & Wanderstiefel mit Nullabsatz',
    highlights: [
      'Hochabriebfeste Outdoor-Sohle mit sicherem Halt',
      'Kein Einknicken durch bodennahe Schwerpunktlage',
      'Extrem leicht im Vergleich zu herkömmlichen Wanderstiefeln',
    ],
    ctaLabel: 'ZAQQ EXPEQ Outdoor-Schuhe ansehen →',
    ctaUrl: 'https://www.zaqq.de',
    icon: '🥾',
  },
  {
    id: 'winter',
    title: 'Bequeme Winterschuhe',
    subtitle: 'Warme Füße durch Bewegungsfreiheit & Merinowolle',
    description:
      'Kalte Füße entstehen im Winter oft durch zu enge Schuhe, die die Durchblutung abdrücken. Der ZAQQ QUINTIC hält mit weichem Lammfell oder Merinowolle warm und lässt den Zehen Raum.',
    zaqqModel: 'ZAQQ QUINTIC',
    zaqqTagline: 'Kuschelig gefütterter Winterboot mit breiter Zehenbox',
    highlights: [
      'Durchblutungsfördernd durch aktives Zehenspiel',
      'Kälteisolierende Naturkautschuk-Sohle',
      'Weiches, anschmiegsames Leder ohne harte Fersenkappe',
    ],
    ctaLabel: 'ZAQQ QUINTIC Winterboots entdecken →',
    ctaUrl: 'https://www.zaqq.de',
    icon: '❄️',
  },
  {
    id: 'breite-fuesse',
    title: 'Bequeme Schuhe für breite Füße',
    subtitle: 'Endlich Schluss mit Drücken am Ballen & Hallux Valgus',
    description:
      'Statt den Fuß in schmale Leisten zu zwängen, folgt der ZAQQ PEAQ der natürlichen Fächerform der Zehen – ideal bei Weite H, K, Spreizfuß oder empfindlichem Hallux.',
    zaqqModel: 'ZAQQ PEAQ',
    zaqqTagline: 'Maximaler Vorfußraum bei modernem Alltags-Design',
    highlights: [
      'Extra-Raum für Hallux Valgus & Kleinzehenballen',
      'Kein Reiben durch nahtarme Innenverarbeitung',
      'Flexibles Obermaterial ohne steife Verstärkungen',
    ],
    ctaLabel: 'ZAQQ PEAQ für breite Füße ansehen →',
    ctaUrl: 'https://www.zaqq.de',
    icon: '🦶',
  },
];
