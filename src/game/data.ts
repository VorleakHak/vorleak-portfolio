// "Get to know me" game: maps, places, and everything the characters say.
// Edit the `title` / `text` lines freely: they're what players read.
// Map grid legend (20 x 13 tiles):
//   g grass   f flowers   p dirt path   r brick sidewalk   s pavement / riverside
//   w water   b bridge    T tree        ^ mountains (Karuizawa backdrop)

export type Link = { label: string; href: string; external?: boolean };
export type Spot = {
  kind: string;
  x: number; y: number; w: number; h: number;
  title: string;
  text: string[];
  links?: Link[];
  travel?: boolean;
};
export type GameMap = {
  id: 'phnom-penh' | 'karuizawa' | 'boston';
  name: string;
  tagline: string;
  theme: 'pp' | 'kz' | 'bos';
  grid: string[];
  spawn: [number, number];
  spots: Spot[];
};

export const otis = {
  title: 'Otis',
  text: [
    'Woof!',
    'This is Otis, my English Shepherd. He follows me everywhere, even across three countries.',
  ],
};

export const maps: GameMap[] = [
  {
    id: 'phnom-penh',
    name: 'Phnom Penh',
    tagline: 'Cambodia · where I grew up',
    theme: 'pp',
    grid: [
      'TTTTTTTTTTTTTTTTTTTT',
      'TggggggggggggggggggT',
      'TggggggggggggggggggT',
      'TggggggggggggggggggT',
      'TfgggggggggggggggfgT',
      'TppppppppppppppppppT',
      'TggggggggpgggggggfgT',
      'TgfggggggpgggTgTggfT',
      'TggggggggpggggggggfT',
      'ssssssssssssssssssss',
      'wwwwwwwwwwwwwwwwwwww',
      'wwwwwwwwwwwwwwwwwwww',
      'wwwwwwwwwwwwwwwwwwww',
    ],
    spawn: [9, 6],
    spots: [
      { kind: 'house', x: 2, y: 1, w: 4, h: 3, title: 'Home sweet home', text: ['I was raised right here in Phnom Penh, Cambodia.', 'It’s the first of my three homes: Phnom Penh, then Japan, then Boston.'] },
      { kind: 'temple', x: 8, y: 1, w: 4, h: 3, title: 'សួស្តី!', text: ['That’s “hello” in Khmer.', 'I speak four languages: English, Khmer, Thai and French.'] },
      { kind: 'market', x: 14, y: 1, w: 4, h: 3, title: 'The market', text: ['Busy, loud, and somehow you always find what you need.', 'I think great products feel like that: lots going on, but you never feel lost.'] },
      { kind: 'tuktuk', x: 4, y: 7, w: 2, h: 1, title: 'Tuk-tuk', text: ['Beep beep! Need a ride?', '…this one only runs on imagination. Try the airport sign to travel.'] },
      { kind: 'boat', x: 5, y: 10, w: 3, h: 1, title: 'Riverside', text: ['A little boat drifts down the river.', 'Otis is very suspicious of it.'] },
      { kind: 'sign-air', x: 17, y: 8, w: 1, h: 1, title: 'Airport', text: ['Where to next?'], travel: true },
    ],
  },
  {
    id: 'karuizawa',
    name: 'Karuizawa',
    tagline: 'Japan · home number two',
    theme: 'kz',
    grid: [
      '^^^^^^^^^^^^^^^^^^^^',
      '^^^^^^^^^^^^^^^^^^^^',
      'TTTgggggggggggggTTTT',
      'TTggggggggggggggggTT',
      'TggggggggggggggggggT',
      'TppppppppppppppppppT',
      'TggggggggpgggggggggT',
      'TgTggggggpggggggTggT',
      'TggggggggpgggggggggT',
      'wwwwwwwwwbwwwwwwwwww',
      'TggggggggpgggggggggT',
      'TgggTggggggggggTgggT',
      'TTTTTTTTTTTTTTTTTTTT',
    ],
    spawn: [9, 6],
    spots: [
      { kind: 'cottage', x: 3, y: 2, w: 4, h: 3, title: 'Karuizawa', text: ['Home number two: Karuizawa, up in the mountains of Japan.', 'Moving countries taught me that “intuitive” depends on who’s using it.'] },
      { kind: 'cafe', x: 12, y: 2, w: 4, h: 3, title: 'The café', text: ['I’m a culinary enthusiast: I test a recipe, then iterate on it.', 'Basically product design, but tastier.'] },
      { kind: 'lantern', x: 5, y: 10, w: 1, h: 1, title: 'こんにちは!', text: ['That’s “hello” in Japanese.', 'I lived in Japan before moving to the U.S.'] },
      { kind: 'sign-train', x: 17, y: 10, w: 1, h: 1, title: 'Train station', text: ['Where to next?'], travel: true },
    ],
  },
  {
    id: 'boston',
    name: 'Boston',
    tagline: 'Massachusetts · home number three',
    theme: 'bos',
    grid: [
      'TTTTTTTTTTTTTTTTTTTT',
      'TggggggggggggggggggT',
      'TggggggggggggggggggT',
      'TggggggggggggggggggT',
      'TrrrrrrrrrrrrrrrrrrT',
      'TggggggggggggggggggT',
      'TgggggggggTggggggggT',
      'TggggggggggggggggggT',
      'TrrrrrrrrrrrrrrrrrrT',
      'TgfggggggggggggggfgT',
      'ssssssssssssssssssss',
      'wwwwwwwwwwwwwwwwwwww',
      'wwwwwwwwwwwwwwwwwwww',
    ],
    spawn: [9, 9],
    spots: [
      { kind: 'tufts', x: 1, y: 1, w: 5, h: 3, title: 'Tufts University', text: ['I’m a junior studying Human Factors Psychology (HCI), with a minor in Engineering Management & Entrepreneurship.', 'In other words: how people think, and how to build for it.'] },
      {
        kind: 'studio', x: 8, y: 1, w: 4, h: 3, title: 'The Studio', text: ['This is where I make things. Pick a project to see how I built it:'],
        links: [
          { label: 'Bilingual intake kiosk', href: '/work/la-colaborativa' },
          { label: 'The Memory Lab game', href: '/work/memory-lab' },
          { label: 'Healthcare page & marketing plan', href: '/work/expressit' },
          { label: 'VR research', href: '/work/owl-head' },
        ],
      },
      { kind: 'theatre', x: 14, y: 1, w: 5, h: 3, title: 'The theatre', text: ['Musical theatre is my favorite kind of storytelling: big feelings, perfect timing.'] },
      { kind: 'apartment', x: 2, y: 5, w: 4, h: 3, title: 'Home number three', text: ['Boston! Phnom Penh → Japan → here.', 'Three homes, four languages, one very well-traveled dog.'] },
      {
        kind: 'bench', x: 12, y: 9, w: 2, h: 1, title: 'Let’s talk', text: ['Thanks for walking around with me!', 'I’m open to product design, UX and marketing internships for Summer 2027.'],
        links: [
          { label: 'Email me', href: 'mailto:muninvorleak.hak@tufts.edu' },
          { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vorleakhak/', external: true },
          { label: 'Resume (PDF)', href: '/resume.pdf', external: true },
        ],
      },
      { kind: 'sign-t', x: 16, y: 6, w: 1, h: 1, title: 'T station', text: ['Where to next?'], travel: true },
    ],
  },
];
