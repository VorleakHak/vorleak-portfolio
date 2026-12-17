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
      { kind: 'house', x: 2, y: 1, w: 4, h: 3, title: 'Home sweet home', text: ['សួស្តី! This is where I grew up, here in Phnom Penh.', 'I live here with my two amazing younger sisters. Being their big sister is my favorite job title.'] },
      { kind: 'pagoda', x: 8, y: 1, w: 4, h: 3, title: 'The pagoda', text: ['I’m Buddhist, and pagodas like this one were part of growing up in Cambodia.', 'It’s where I learned to slow down, be patient, and really pay attention.'] },
      { kind: 'fishmarket', x: 14, y: 1, w: 4, h: 3, title: 'The fish market', text: ['Welcome to the fish market! Everything is cheap, and every price is negotiable.', 'Bargaining here was secretly my first user research: figure out what the other person actually wants.'] },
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
      { kind: 'isak', x: 3, y: 2, w: 5, h: 3, title: 'UWC ISAK Japan', text: ['My school! UWC ISAK Japan is a boarding school up in the mountains of Karuizawa, with students from all over the world.', 'Living with classmates from dozens of countries taught me that “intuitive” depends on who’s using it.'] },
      { kind: 'konbini', x: 12, y: 2, w: 4, h: 3, title: '7-Eleven', text: ['いらっしゃいませ! Welcome to the 7-Eleven.', 'In Japan the konbini is a whole lifestyle: onigiri, egg sandos, and very important late-night snack runs.'] },
      { kind: 'onsen', x: 11, y: 10, w: 4, h: 2, title: 'The onsen', text: ['An onsen: a natural hot spring.', 'Steaming water, cold mountain air, total reset. (Otis is not allowed in. He’s been told.)'] },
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
      'TggggggggggfggggfggT',
      'TgggggggggTfggggfggT',
      'TggggggggggfffffffgT',
      'TrrrrrrrrrrrrrrrrrrT',
      'TgfggggggggggggggfgT',
      'ssssssssssssssssssss',
      'wwwwwwwwwwwwwwwwwwww',
      'wwwwwwwwwwwwwwwwwwww',
    ],
    spawn: [9, 9],
    spots: [
      { kind: 'carmichael', x: 1, y: 1, w: 5, h: 3, title: 'Carmichael Hall, Tufts', text: ['Welcome to Tufts! I’m a junior studying Human Factors Psychology (HCI), with a minor in Engineering Management & Entrepreneurship.', 'In other words: how people think, and how to build for it.'] },
      {
        kind: 'studio', x: 8, y: 1, w: 4, h: 3, title: 'The Studio', text: ['This is where I make things. Pick a project to see how I built it:'],
        links: [
          { label: 'Bilingual intake kiosk', href: '/work/la-colaborativa' },
          { label: 'The Memory Lab game', href: '/work/memory-lab' },
          { label: 'Healthcare page & marketing plan', href: '/work/expressit' },
          { label: 'VR research', href: '/work/owl-head' },
        ],
      },
      { kind: 'faneuil', x: 13, y: 1, w: 6, h: 3, title: 'Faneuil Hall Marketplace', text: ['Street performers, food stalls, and a golden grasshopper on the roof.', 'Markets again! Clearly I have a type.'] },
      { kind: 'jumbo', x: 2, y: 6, w: 2, h: 2, title: 'Jumbo', text: ['Meet Jumbo, the Tufts mascot. Yes, our mascot is an elephant.', 'Go Jumbos! 🐘'] },
      { kind: 'common', x: 12, y: 5, w: 4, h: 3, title: 'Boston Common', text: ['Boston Common, the oldest public park in the country.', 'Perfect for a walk with Otis, in any season.'] },
      {
        kind: 'bench', x: 6, y: 9, w: 2, h: 1, title: 'Let’s talk', text: ['Thanks for walking around with me!', 'I’m open to product design, UX and marketing internships for Summer 2027.'],
        links: [
          { label: 'Email me', href: 'mailto:muninvorleak.hak@tufts.edu' },
          { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vorleakhak/', external: true },
          { label: 'Resume (PDF)', href: '/resume.pdf', external: true },
        ],
      },
      { kind: 'sign-t', x: 17, y: 6, w: 1, h: 1, title: 'T station', text: ['Where to next?'], travel: true },
    ],
  },
];
