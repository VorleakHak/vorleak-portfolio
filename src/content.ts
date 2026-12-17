/**
 * ALL SITE TEXT LIVES HERE.
 *
 * Edit words in this file. You shouldn't need to touch layout code.
 *
 * Conventions:
 *  - Any string that starts with "TODO:" shows up on the site as a yellow
 *    placeholder, so an unfinished spot is hard to miss. Replace the whole
 *    string (including "TODO:") with your real text.
 *  - Image `src` paths point inside /public. Drop a file with that exact name
 *    into /public and it appears automatically. Until then a labeled
 *    placeholder block shows instead.
 *  - Run `npm run todos` to list every remaining TODO.
 */

// ---------- Types ----------

export type Media = {
  /** Path inside /public, e.g. "/images/memory-lab/01-welcome.jpg" */
  src: string;
  /** Text shown on the placeholder block until the real image exists */
  label: string;
  /** Alt text for screen readers. Describe what the image shows. */
  alt: string;
  /** Optional display tweaks: CSS aspect ratio ("4 / 3"), tablet frame, or "contain" to show the whole image uncropped */
  ratio?: string;
  frame?: 'none' | 'tablet';
  fit?: 'cover' | 'contain';
};

export type Block =
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'callout'; tone?: 'insight' | 'decision'; title: string; text?: string; items?: string[] }
  | { type: 'cards'; items: { title: string; text: string }[] }
  | { type: 'figures'; items: Media[] }
  | { type: 'todo'; text: string }
  | { type: 'link'; label: string; href: string }
  | { type: 'walkthrough'; items: (Media & { caption: string })[] }
  | { type: 'reflection'; prompts: string[] }
  /** Big headline numbers */
  | { type: 'stats'; items: { value: string; label: string }[] }
  /** Simple data table. First column is treated as the row header. */
  | { type: 'table'; caption: string; headers: string[]; rows: string[][] };

export type Section = {
  /** Used for the anchor link + progress tracker */
  id: string;
  heading: string;
  blocks: Block[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  /** Short name for cards/nav */
  shortTitle: string;
  oneLiner: string;
  /** Small pill on the card, e.g. "In progress" */
  badge?: string;
  /** What this project proves (chips on the home page card) */
  tags: string[];
  /** Card color theme */
  theme: 'tangerine' | 'sky' | 'lilac' | 'butter';
  /** 'featured' = big rows at the top of Work (most relevant). 'more' = compact cards under "Other experience". */
  tier?: 'featured' | 'more';
  cover: Media;
  /** Optional second image the card cross-fades to on hover */
  preview?: Media;
  /** "At a glance" box at the top of the case study: a recruiter should get the story in 10 seconds */
  tldr?: { problem: string; did: string; outcome: string };
  snapshot: { label: string; value: string }[];
  sections: Section[];
};

// ---------- Site-wide ----------

export const site = {
  name: 'Vorleak Hak',
  title: 'Vorleak Hak: Product design, UX & marketing',
  description:
    'Product designer and marketer studying Human Factors Psychology (HCI) at Tufts. Case studies in kiosk and service design, a playable learning game, and brand growth strategy.',
  /** Social preview image (1200×630). Put the file at /public/og-image.png */
  ogImage: '/og-image.png',
  email: 'muninvorleak.hak@tufts.edu',
  linkedin: 'https://www.linkedin.com/in/vorleakhak/',
  /** Put your resume PDF at /public/resume.pdf (no phone number on it!) */
  resume: '/resume.pdf',
};

// ---------- Hero ----------

export const hero = {
  greeting: "Hi, I'm Vorleak.",
  /** The headline is this lead-in + an italic, highlighted ending that types itself out,
   *  then swaps through the phrases below (first one is shown without JS / reduced motion). */
  headline: 'I turn how people think into',
  headlineEndings: ['products they love to use.', 'interfaces that feel effortless.', 'brands they remember.'],
  /** One-line welcome on the home page (the full bio lives on the About page) */
  intro: "Welcome in! I'm a Tufts junior in Human Factors Psychology (HCI), designing for the people on the other side of the screen: understand them, imagine what's possible, then build it.",
  /** Shown right under the headline */
  focus: ['Product design', 'UX', 'Marketing & brand'],
  subhead: [
    'Human Factors Psychology (HCI) @ Tufts',
    'Engineering Management & Entrepreneurship minor',
  ],
  /** The "What I bring" strip under the intro. Each links to the case study that proves it. */
  strengthsHeading: 'What I bring',
  strengths: [
    { title: 'Designs end to end', text: 'From first sketch to a launched product', href: '/work/la-colaborativa' },
    { title: 'Prototypes & builds', text: 'From Figma to a live product in HTML, CSS & JS', href: '/work/memory-lab' },
    { title: 'Builds brands people notice', text: 'Brand identity, campaigns & social content', href: '/work/expressit' },
    { title: 'Starts with people', text: 'Every design decision starts with the user', href: '/about' },
  ],
};

// ---------- Section headings on the home page ----------

export const home = {
  work: {
    eyebrow: 'Featured work',
    heading: 'Selected *case studies*',
    lead: 'How I frame messy problems, make tradeoffs, and ship.',
  },
  me: {
    eyebrow: 'About',
    title: 'Get to *know me*',
    heading: 'Side *quests*',
    lead: 'Things I’ve done when I’m not designing',
  },
  journey: {
    eyebrow: 'Experience',
    heading: 'Where I’ve *been*',
    resumeNote: 'The full story is in my resume',
  },
  skills: {
    eyebrow: 'Toolkit',
    heading: 'Skills *& tools*',
  },
};

// ---------- About ----------
// Shown in the opening section, right under the headline, so it's the first thing visitors read.

export const about = {
  paragraphs: [
    "I'm a junior at Tufts studying Human Factors Psychology (HCI), and I care about design that makes a real difference in people's lives. Raised in Phnom Penh, I've lived in Japan and now the U.S., and moving between them taught me that what feels intuitive depends on who's using it. That's why I start with the people, whether I'm designing an intake kiosk for a nonprofit or shaping how a brand shows up for its customers. To me, good design and good marketing do the same thing: make people feel understood.",
  ],
  headshot: {
    src: '/images/headshot.jpg',
    label: 'Headshot photo',
    alt: 'Portrait of Vorleak Hak smiling outdoors in front of palm trees',
  } satisfies Media,
  /** Small caption under the photo */
  caption: "Fig. 01 — Vorleak Hak, Tufts '28",
  facts: [
    "Tufts '28 · Human Factors Psychology (HCI)",
    'Phnom Penh → Japan → Boston',
    'Speaks English, Khmer, Thai & French',
  ],
};

// ---------- Case studies ----------
// Order here = order on the home page. The first one is shown largest.

export const caseStudies: CaseStudy[] = [
  // ===== 1. La Colaborativa (featured first) =====
  // Sources: ENP 161 final report + final presentation + resume.
  // Never name real staff or the client contact on the site (persona names are fictional).
  {
    slug: 'la-colaborativa',
    title: 'Accessible Bilingual Intake: Kiosk + Paper',
    shortTitle: 'La Colaborativa × Tufts',
    oneLiner:
      'Redesigned intake for a nonprofit that sees up to 500 walk-ins a day: a bilingual kiosk and paper form that flag emergencies at first contact.',
    badge: 'Launched',
    tags: ['Product design', 'Service design', 'Accessibility'],
    theme: 'sky',
    cover: {
      src: '/images/la-colaborativa/kiosk-photo.png',
      label: 'La Colaborativa: kiosk on its stand',
      alt: 'The La Colaborativa check-in kiosk on its stand, showing the screen "Are you a new or existing member?" with New Member and Existing Member buttons',
      ratio: '5 / 4',
    },
    preview: {
      src: '/images/la-colaborativa/kiosk-04-urgency.png',
      label: 'Kiosk urgency screen',
      alt: '',
    },
    tldr: {
      problem: 'A busy nonprofit’s front door was fully manual, with no way to flag urgent cases.',
      did: 'Led the project and designed a bilingual kiosk plus an equal paper form.',
      outcome: 'Launched June 2026 and in daily use, connected to their Salesforce CRM.',
    },
    snapshot: [
      { label: 'Role', value: 'Project Manager / Client Communication Manager & Designer' },
      { label: 'Client', value: 'La Colaborativa, Chelsea, MA' },
      { label: 'Context', value: 'Human factors product design course, client project' },
      { label: 'Timeline', value: 'Jan – June 2026' },
      { label: 'Methods', value: 'Site visit, staff interviews, document + literature review, personas, usability testing' },
      { label: 'Tools', value: 'Figma (kiosk prototype), CAD (kiosk stand), print form design' },
      { label: 'Status', value: 'Launched June 2026: paper form + kiosk in use, integrated with Salesforce' },
    ],
    sections: [
      {
        id: 'problem',
        heading: 'The problem',
        blocks: [
          {
            type: 'p',
            text: 'La Colaborativa is a Latina-led nonprofit in Chelsea, Massachusetts. Housing, food, immigration, legal, and healthcare support all start at **one front door, with up to 500 walk-ins a day.**',
          },
          {
            type: 'p',
            text: 'That front door was entirely manual: **no standard intake, no way to flag urgent cases,** and no link to their database. An earlier form had been dropped because it was too slow.',
          },
          {
            type: 'callout',
            tone: 'insight',
            title: 'The constraint',
            text: 'People arrive in crisis and staff have almost no margin, so a slow or confusing intake isn’t an inconvenience. It’s a barrier to getting help.',
          },
        ],
      },
      {
        id: 'users',
        heading: 'Users & research',
        blocks: [
          {
            type: 'p',
            text: 'We **visited the site, interviewed front desk staff and case managers,** and read their triage documents. Four things stood out:',
          },
          {
            type: 'cards',
            items: [
              { title: 'Intake is emotional', text: 'Staff calmed people down one by one, with no help from the process.' },
              { title: 'Language and literacy', text: 'A text-heavy form, on paper or on screen, shuts many people out.' },
              { title: 'Urgency was a guess', text: 'Nothing separated an emergency from a routine visit.' },
              { title: 'Trust comes first', text: 'People who feel watched at check-in are less likely to come back.' },
            ],
          },
          {
            type: 'p',
            text: 'We designed for **three personas:** a Spanish-speaking mother new to technology, a bilingual 18-year-old wary of sharing data, and a front desk staff member trying to move people faster.',
          },
        ],
      },
      {
        id: 'process',
        heading: 'Process',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Bridge to the client', text: 'Ran weekly check-ins and turned staff feedback into design requirements.' },
              { title: 'Words that calm', text: 'Wrote 15–20 bilingual “Calmline” messages, each with a clear next step.' },
              { title: 'Led the launch', text: 'Trained staff on the form and kiosk in June 2026.' },
            ],
          },
          {
            type: 'figures',
            items: [
              {
                src: '/images/la-colaborativa/team-session.jpg',
                label: 'A working session with La Colaborativa staff and our team',
                alt: 'Vorleak taking a selfie at a conference table with the project team and La Colaborativa staff, a La Colaborativa banner reading "Housing is a Human Right" in the background',
                ratio: '4 / 3',
              },
            ],
          },
          {
            type: 'callout',
            tone: 'decision',
            title: 'Decision: two front doors, one system',
            text: 'A touchscreen kiosk for people comfortable with it, and a bilingual paper form as an equal path for anyone who isn’t. Both ask the same questions and flag urgency the same way.',
          },
          {
            type: 'p',
            text: 'Before designing screens, we mapped the flow: **language first, then new or returning, with urgency asked early** on both paths.',
          },
          {
            type: 'figures',
            items: [
              {
                src: '/images/la-colaborativa/kiosk-sitemap.svg',
                label: 'Kiosk intake sitemap (v3)',
                alt: 'Kiosk intake sitemap: Home and language select, then self-serve or audio assisted, then new or returning visitor. New visitors go to urgency level, registration, personal info, and services needed; returning visitors go to urgency level, check-in, purpose of visit, and staff notification. Both paths end at a confirmation screen.',
                ratio: '680 / 782',
                fit: 'contain',
              },
            ],
          },
          {
            type: 'p',
            text: 'Reviewing the first paper form surfaced **six problems.** Each one changed the design:',
          },
          {
            type: 'cards',
            items: [
              { title: 'Language was buried → Step 1', text: 'Language choice moved to the very first step, written in each language’s own script.' },
              { title: 'Text too small → bigger, one page', text: 'All text enlarged, and each language fits on a single page.' },
              { title: 'Tiny bubbles → doubled', text: 'Bigger targets for unsteady hands, and fewer scanning errors.' },
              { title: 'Color-only sections → contrast', text: 'Structure carried by shading and line weight, so it works for colorblind users.' },
              { title: 'Vague urgency → border weight', text: 'Emergency, Urgent, and Routine boxes readable at a glance, without color.' },
              { title: 'No next step → hand-off note', text: '“When finished, please hand this form to a staff member. You will be assisted shortly.”' },
            ],
          },
          {
            type: 'figures',
            items: [
              {
                src: '/images/la-colaborativa/paper-form-en.png',
                label: 'Final paper form, English side',
                alt: 'English side of the client intake form: preferred language first, then member type, three urgency boxes with heavy, medium, and light borders, personal information, services needed, household, and a hand-off note',
                ratio: '3 / 4',
                fit: 'contain',
              },
              {
                src: '/images/la-colaborativa/paper-form-es.png',
                label: 'Final paper form, Spanish side',
                alt: 'Spanish side of the intake form, Formulario de Admisión, mirroring the English layout',
                ratio: '3 / 4',
                fit: 'contain',
              },
            ],
          },
        ],
      },
      {
        id: 'built',
        heading: 'What we built',
        blocks: [
          {
            type: 'p',
            text: 'The kiosk flow, screen by screen, with the reasoning behind each one:',
          },
          { type: 'link', label: 'Try the live prototype', href: 'https://dog-jade-22308515.figma.site/' },
          {
            type: 'walkthrough',
            items: [
              {
                src: '/images/la-colaborativa/kiosk-01-language.png',
                label: 'Choose a language, or ask for audio',
                alt: 'Kiosk welcome screen: "Choose your language / Elige tu idioma" with English and Español buttons, and an Audio Help / Ayuda de Audio button',
                caption: 'Language is the first choice, labeled in both languages. Audio Help is right there for anyone who can’t read the screen.',
                frame: 'none',
                ratio: '1 / 1',
                fit: 'contain',
              },
              {
                src: '/images/la-colaborativa/kiosk-02-member-type.png',
                label: 'New or returning',
                alt: 'Kiosk screen "Are you a new or existing member?" with large New Member and Existing Member buttons and a Step 1 of 3 progress bar',
                caption: 'Two big choices with icons, and a “Step 1 of 3” counter, so people always know how much is left.',
                frame: 'none',
                ratio: '1 / 1',
                fit: 'contain',
              },
              {
                src: '/images/la-colaborativa/kiosk-03-fill-mode.png',
                label: 'Type it, or say it',
                alt: 'Kiosk screen "How would you like to fill out your form?" with Fill Out Myself and Audio-Assisted options',
                caption: 'Audio-assisted mode reads each question aloud and lets people speak their answers, for clients who don’t read or write.',
                frame: 'none',
                ratio: '1 / 1',
                fit: 'contain',
              },
              {
                src: '/images/la-colaborativa/kiosk-04-urgency.png',
                label: 'How urgent is it?',
                alt: 'Kiosk screen "How urgent is your situation?" with Emergency, Urgent, and Routine options, each with an icon and examples',
                caption: 'Emergency, Urgent, or Routine, with plain examples for each. Picking Emergency automatically alerts staff, so nobody in crisis has to explain it at the desk.',
                frame: 'none',
                ratio: '1 / 1',
                fit: 'contain',
              },
              {
                src: '/images/la-colaborativa/kiosk-05-form.png',
                label: 'Only the essentials',
                alt: 'Client intake form screen with an Emergency tag, name, date of birth, phone, email, and an address search field',
                caption: 'Short, structured fields, with the urgency tag carried along. Address search cuts down on typing.',
                frame: 'none',
                ratio: '1 / 1',
                fit: 'contain',
              },
              {
                src: '/images/la-colaborativa/kiosk-06-confirmation.png',
                label: 'You’ve been heard',
                alt: 'Thank-you screen: "A case manager will assist you IMMEDIATELY. Please remain at the front desk," with an option to send a confirmation text and a "What to bring" note',
                caption: 'The emergency confirmation was the favorite feature in testing: instant reassurance, plus a confirmation text and what to bring.',
                frame: 'none',
                ratio: '1 / 1',
                fit: 'contain',
              },
            ],
          },
          {
            type: 'p',
            text: 'The kiosk is a freestanding iPad stand, with the screen at **4.5 feet so everyone can reach it.** Version 2 hides the cable inside the pole.',
          },
          {
            type: 'figures',
            items: [
              {
                src: '/images/la-colaborativa/kiosk-cad-v1.png',
                label: 'Kiosk stand, version 1',
                alt: 'CAD render of the freestanding kiosk: a round base, a tall pole, and an angled iPad holder',
                ratio: '4 / 3',
                fit: 'contain',
              },
              {
                src: '/images/la-colaborativa/kiosk-cad-v2.png',
                label: 'Version 2: cable runs inside a hollow pole',
                alt: 'Cross-section CAD render of the kiosk pole with arrows pointing to the cable entry points at the top and bottom',
                ratio: '4 / 3',
                fit: 'contain',
              },
            ],
          },
        ],
      },
      {
        id: 'outcome',
        heading: 'Outcome & impact',
        blocks: [
          {
            type: 'callout',
            tone: 'insight',
            title: 'In use today',
            text: 'Launched in June 2026. La Colaborativa uses both the paper form and the kiosk, connected to its Salesforce CRM, and reports a smoother front desk.',
          },
          {
            type: 'p',
            text: 'Before launch, we tested both versions against **five success criteria** we set up front.',
          },
          {
            type: 'stats',
            items: [
              { value: '5/5', label: 'success criteria met, by both prototypes' },
              { value: '100%', label: 'completed without assistance (3/3 on each)' },
              { value: '~3.75', label: 'minutes, average on paper (target: 5 or less)' },
              { value: '~4.5', label: 'minutes, average on the kiosk' },
            ],
          },
          {
            type: 'table',
            caption: 'Results against success criteria',
            headers: ['Criterion', 'Target', 'Paper form', 'Kiosk'],
            rows: [
              ['Complete without assistance', '≥80%', '3/3 (100%) ✓', '3/3 (100%) ✓'],
              ['Average completion time', '≤5 min', '~3.75 min ✓', '~4.5 min ✓'],
              ['Errors per user', '≤2', '0–1 ✓', '0 ✓'],
              ['Understand next steps', '>50%', '2/3 ✓', '3/3 ✓'],
              ['Hesitation points per user', '≤3', '0–3 ✓', '0–3 ✓'],
            ],
          },
          {
            type: 'callout',
            tone: 'insight',
            title: 'What staff valued most',
            text: 'The three-tier urgency flag. Border weights let the triage team sort a stack of forms in seconds, and on the kiosk an emergency alerts staff automatically.',
          },
          {
            type: 'callout',
            tone: 'decision',
            title: 'What testing changed',
            items: [
              'Typing under stress was hard, so we leaned on audio and tap-to-select.',
              'We reworded the employment question for people with informal work.',
            ],
          },
        ],
      },
    ],
  },

  // ===== 2. The Memory Lab =====
  // Source: the live game (vorleakhak.github.io/PSY53---Memory-Lab-Mini-Game).
  {
    slug: 'memory-lab',
    title: 'The Memory Lab',
    shortTitle: 'Learning game',
    oneLiner:
      'A browser game where you catch your own memory in the act, then learn why it happened.',
    tags: ['Product design', 'Game design', 'Built & shipped'],
    theme: 'tangerine',
    cover: {
      src: '/images/memory-lab/04-reveal.jpg',
      label: 'Memory Lab: results screen',
      alt: 'Memory Lab results screen: "Experiment Complete!" with scores of 8/12 recalled, 3/3 primacy, 3/3 recency, a color-coded memory curve, and a Serial Position Effect explanation',
      ratio: '16 / 10',
    },
    preview: {
      src: '/images/memory-lab/02-lab.jpg',
      label: 'Memory Lab experiment menu',
      alt: '',
    },
    tldr: {
      problem: 'Memory effects are easy to read about and hard to believe.',
      did: 'Designed in Figma, then built a six-experiment browser game myself.',
      outcome: 'Live and playable. 25 people played, and most were surprised by their own results.',
    },
    snapshot: [
      { label: 'Role', value: 'Solo researcher, designer & builder' },
      { label: 'Context', value: 'Class final project, Tufts' },
      { label: 'Timeline', value: 'Jan – May 2026' },
      { label: 'Format', value: 'Interactive browser game, 6 experiments' },
      { label: 'Tools', value: 'Figma + Figma Make (prototype); HTML, CSS, JavaScript; GitHub Pages' },
      { label: 'Status', value: 'Live and playable' },
    ],
    sections: [
      {
        id: 'problem',
        heading: 'The problem',
        blocks: [
          {
            type: 'p',
            text: 'Memory is the part of psychology I find most fascinating: how much we forget, and how confidently we misremember. This started as a class project and became a passion project.',
          },
          {
            type: 'p',
            text: 'But **reading about a memory effect isn’t the same as noticing it in yourself.** I wanted the player’s own results to be the lesson.',
          },
        ],
      },
      {
        id: 'users',
        heading: 'Users & research',
        blocks: [
          {
            type: 'p',
            text: 'The player: **a student with a few minutes to spare and no patience for a lecture.**',
          },
          {
            type: 'callout',
            tone: 'insight',
            title: 'Key insight',
            text: 'People trust their own data. Show them their memory curve first, and the explanation lands as an “oh, that’s why.”',
          },
          {
            type: 'p',
            text: '**25 people played it,** so I could see whether the “catch yourself” moment happened for people other than me.',
          },
        ],
      },
      {
        id: 'process',
        heading: 'Process',
        blocks: [
          {
            type: 'p',
            text: 'I **prototyped everything in Figma before writing code,** with a flowchart, one color and type system, and reusable components instead of six one-off designs.',
          },
          {
            type: 'p',
            text: 'Six classic memory effects, grouped into folders so the lab feels like exploring, not a test:',
          },
          {
            type: 'cards',
            items: [
              { title: 'Memory Curve', text: 'Serial position effect: why you remember the first and last words best.' },
              { title: 'Recall vs. Recognition', text: 'Why picking the right answer is easier than producing it.' },
              { title: 'Depth Dive', text: 'Levels of processing: thinking about meaning makes words stick.' },
              { title: 'Cue Match', text: 'Encoding specificity: the cue has to match how the memory was stored.' },
              { title: 'Priming Lab', text: 'Semantic priming: hidden words speed up your brain without you noticing.' },
              { title: 'Illusion of Truth', text: 'Familiarity makes false statements feel true.' },
            ],
          },
          {
            type: 'callout',
            tone: 'decision',
            title: 'Decision: play first, explain second',
            text: 'Every experiment runs the same loop: play a short task, see your own results, then get a reveal that names the effect and explains why it happened.',
          },
          {
            type: 'callout',
            tone: 'decision',
            title: 'Decision: bite-sized and replayable',
            text: 'Each experiment takes a couple of minutes and stands on its own, with a “Try Another” button at the end, so players can stop anytime or keep going.',
          },
        ],
      },
      {
        id: 'built',
        heading: 'What I built',
        blocks: [
          { type: 'link', label: 'Play the Memory Lab', href: 'https://vorleakhak.github.io/PSY53---Memory-Lab-Mini-Game/' },
          {
            type: 'walkthrough',
            items: [
              {
                src: '/images/memory-lab/01-welcome.jpg',
                label: 'A warm welcome',
                alt: 'Memory Lab welcome screen: "A Working Memory Project," the title Memory Lab, a one-line description of six interactive experiments, and an Open the Lab button',
                caption: 'One sentence and one button. The promise is clear: six experiments, each revealing something happening in your own brain.',
                frame: 'none',
                ratio: '16 / 10',
                fit: 'contain',
              },
              {
                src: '/images/memory-lab/02-lab.jpg',
                label: 'Pick an experiment',
                alt: 'The lab screen: three folders (Recall & Recognition, Context & Encoding, Implicit Memory), with the first folder open showing Memory Curve and Recall vs. Recognition as playing cards',
                caption: 'Experiments live in folders and pop out as playing cards on hover, which makes choosing feel like play instead of a menu.',
                frame: 'none',
                ratio: '16 / 10',
                fit: 'contain',
              },
              {
                src: '/images/memory-lab/03-study.jpg',
                label: 'Play the task',
                alt: 'Memory Curve experiment in progress: the word TROPHY in large type, "Word 3 of 12," and a progress bar',
                caption: 'One word at a time, with a progress bar and clear instructions. Nothing on screen competes with the task.',
                frame: 'none',
                ratio: '16 / 10',
                fit: 'contain',
              },
              {
                src: '/images/memory-lab/04-reveal.jpg',
                label: 'See your results, then the reveal',
                alt: 'Results screen with scores, a color-coded memory curve showing which words were remembered, and a Serial Position Effect explanation',
                caption: 'Your own memory curve comes first, color-coded by beginning, middle, and end. Only then does the reveal name the effect and explain it.',
                frame: 'none',
                ratio: '16 / 10',
                fit: 'contain',
              },
            ],
          },
        ],
      },
      {
        id: 'outcome',
        heading: 'Outcome & impact',
        blocks: [
          {
            type: 'stats',
            items: [
              { value: '25', label: 'people played it' },
              { value: '6', label: 'experiments across 3 areas of memory' },
              { value: 'Live', label: 'shipped on GitHub Pages' },
            ],
          },
          {
            type: 'callout',
            tone: 'insight',
            title: 'What players said',
            text: 'The most common reaction was surprise at how their own memory tricked them. That’s exactly the moment I designed for.',
          },
        ],
      },
    ],
  },

  // ===== 3. Owl Head (Tufts IDEA Lab) =====
  // Sources: resume + lab project description + test protocol.
  // Keep internal links (surveys, spreadsheets) and lab location OFF the site.
  {
    slug: 'owl-head',
    title: 'VR Point-of-View Research',
    shortTitle: 'Tufts IDEA Lab · Owl Head',
    oneLiner:
      'A user study on whether people can adapt to a VR view 50–60% wider than normal.',
    badge: 'Ongoing',
    tier: 'more',
    tags: ['UX research', 'Emerging tech (VR)'],
    theme: 'butter',
    cover: {
      src: '/images/owl-head/cover.jpg',
      label: 'Owl Head: VR headset and controllers',
      alt: 'A VR headset with two handheld controllers floating on either side',
      ratio: '16 / 9',
    },
    tldr: {
      problem: 'Can people use a VR view 50–60% wider than normal without getting lost or sick?',
      did: 'Designed and ran an IRB-approved user study with timed trials and surveys.',
      outcome: '5+ UX recommendations now shaping the team’s next steps. Testing continues.',
    },
    snapshot: [
      { label: 'Role', value: 'UI/UX Researcher' },
      { label: 'Team', value: 'OwlHead team at the Tufts IDEA Lab, led by Prof. James Intriligator: engineers + me as UI/UX researcher' },
      { label: 'Timeline', value: 'Jan 2026 – Present' },
      { label: 'Methods', value: 'IRB-approved user study: pre/post surveys, randomized timed trials, in-game performance logging' },
      { label: 'Focus', value: 'VR, cognitive adaptability, spatial compression, immersive tech' },
      { label: 'Tools', value: 'Unity VR simulation, VR headset + controllers, Qualtrics, Google Sheets' },
      { label: 'Status', value: 'Ongoing: testing resumes this semester; more trials before conclusions' },
    ],
    sections: [
      {
        id: 'problem',
        heading: 'The problem',
        blocks: [
          {
            type: 'p',
            text: 'In a normal VR headset, the view moves exactly as fast as your head. **Owl Head breaks that rule:** the view moves faster, so you can see further than your eyes normally could.',
          },
          {
            type: 'figures',
            items: [
              {
                src: '/images/owl-head/cover.svg',
                label: 'Head-synced view vs. remapped POV',
                alt: 'Diagram of a head seen from above: a narrower teal wedge shows the normal head-synced view, and a wider ochre wedge shows the remapped point of view, labeled +50–60% effective field of view',
                ratio: '16 / 10',
              },
            ],
          },
          {
            type: 'p',
            text: 'The engineers had built a system that widens the view by **50–60%.** My job was the human side.',
          },
          {
            type: 'callout',
            tone: 'insight',
            title: 'The research question',
            text: 'Can people stay oriented, accurate, and comfortable with a view this wide?',
          },
        ],
      },
      {
        id: 'users',
        heading: 'Study design',
        blocks: [
          {
            type: 'p',
            text: 'Participants play a fast number game in VR: **left trigger for even, right for odd.** That gives us speed and accuracy to measure, not just how the view “feels.”',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Consent: IRB consent form, then a short briefing',
              'Pre-survey',
              'Tutorial in normal field of view',
              'Three 2-minute trials in expanded vision, in a randomized order',
              '3-minute breaks with a motion-sickness check',
              'Post-survey',
            ],
          },
          {
            type: 'callout',
            tone: 'decision',
            title: 'Decision: randomize the trial order',
            text: 'Each participant gets their own trial sequence, so learning the game over time doesn’t get mistaken for an effect of the view.',
          },
          {
            type: 'callout',
            tone: 'decision',
            title: 'Decision: comfort comes first',
            text: 'Expanded vision can cause nausea. We check in during every break, and anyone who feels sick skips straight to the post-survey. That’s also data.',
          },
          {
            type: 'p',
            text: 'Each session gives us **in-game performance logs plus before-and-after surveys.**',
          },
        ],
      },
      {
        id: 'process',
        heading: 'Analysis so far',
        blocks: [
          {
            type: 'p',
            text: 'I ran **3+ sessions and analyzed 10+ trials,** looking for:',
          },
          {
            type: 'list',
            ordered: true,
            items: ['Usability patterns', 'Motion-perception challenges', 'Interaction trade-offs'],
          },
        ],
      },
      {
        id: 'built',
        heading: 'What I delivered',
        blocks: [
          {
            type: 'p',
            text: '5+ early UX recommendations on spatial awareness, comfort, and field-of-view expansion, used to shape the team’s iteration priorities while testing continues.',
          },
        ],
      },
      {
        id: 'outcome',
        heading: 'Outcome & impact',
        blocks: [
          {
            type: 'stats',
            items: [
              { value: '+50–60%', label: 'effective field of view from the system we’re testing' },
              { value: '3+', label: 'user-testing sessions designed and run' },
              { value: '10+', label: 'participant trials analyzed' },
              { value: '5+', label: 'early UX recommendations' },
            ],
          },
          {
            type: 'p',
            text: 'Still in progress: we’re running more trials before drawing conclusions. Next, the lab plans a version that works outside the headset.',
          },
        ],
      },
    ],
  },

  // ===== 4. ExpressIt (compact card under Other experience) =====
  // CONFIDENTIAL: never add revenue, budget figures, vendor names,
  // competitor names, board discussions, or individual people's names.
  {
    slug: 'expressit',
    title: 'Healthcare Page Redesign & 2027 Marketing Plan',
    shortTitle: 'ExpressIt Delivery',
    oneLiner:
      'A marketing plan for a B2B courier, and a redesigned healthcare page that shows each kind of buyer why the premium is worth it.',
    badge: 'Delivered',
    tags: ['Marketing strategy', 'Web & UX', 'Brand'],
    theme: 'lilac',
    cover: {
      src: '/images/expressit/team.jpg',
      label: 'ExpressIt: project team with the client',
      alt: 'Vorleak taking a selfie with the project team and client in a bright room with large windows',
      ratio: '16 / 9',
    },
    tldr: {
      problem: 'A premium courier whose strengths were invisible online.',
      did: 'Co-captained the 2027 marketing plan and led the healthcare page redesign.',
      outcome: 'Presented the full plan to the client in December 2026.',
    },
    snapshot: [
      { label: 'Role', value: 'Co-captain; healthcare page lead (research & UX)' },
      { label: 'Team', value: 'Six Tufts students, working directly with the company’s owners and leadership' },
      { label: 'Context', value: 'Entrepreneurial marketing course, client project' },
      { label: 'Timeline', value: 'Fall 2026' },
      { label: 'Deliverables', value: '2027 marketing plan and client presentation' },
      { label: 'Methods', value: 'Personas, SEO and AI-search audits, competitor design audit' },
    ],
    sections: [
      {
        id: 'problem',
        heading: 'The problem',
        blocks: [
          {
            type: 'p',
            text: 'ExpressIt is a family-owned, women-owned same-day courier. Its service is premium: **trained employee drivers, not gig contractors.** But buyers compare on price, and none of that shows up online.',
          },
          {
            type: 'p',
            text: 'Healthcare was the biggest opportunity, but its page **spoke to everyone at once** and gave visitors no clear next step.',
          },
          {
            type: 'callout',
            tone: 'insight',
            title: 'The question',
            text: 'How do you make a premium visible before someone has experienced it?',
          },
        ],
      },
      {
        id: 'research',
        heading: 'Research',
        blocks: [
          {
            type: 'p',
            text: 'We started with **three buyer personas,** built with the client:',
          },
          {
            type: 'cards',
            items: [
              { title: 'The warehouse manager', text: 'Needs every run covered, and someone who answers the phone.' },
              { title: 'The clinical lab manager', text: 'Needs specimens on time, intact, and documented.' },
              { title: 'The supply distributor', text: 'Needs same-day parts, even in peak season.' },
            ],
          },
          {
            type: 'p',
            text: 'I ran the searches healthcare buyers actually type, and asked AI assistants their questions. Competitors with a page for each type of buyer showed up every time. **ExpressIt didn’t show up at all.**',
          },
          {
            type: 'p',
            text: 'Then I audited competitors’ pages as a designer:',
          },
          {
            type: 'cards',
            items: [
              { title: 'What works', text: 'One page per type of buyer, a single obvious quote button, and real proof like certifications near the top.' },
              { title: 'What doesn’t', text: 'Busy text over photos, the same action in different button colors, and filler before any proof.' },
            ],
          },
          {
            type: 'callout',
            tone: 'insight',
            title: 'Key insight',
            text: 'Search engines and AI assistants reward pages built for one specific buyer. So do people.',
          },
        ],
      },
      {
        id: 'strategy',
        heading: 'The plan',
        blocks: [
          {
            type: 'p',
            text: 'Three objectives, each **sized for a small team, with AI doing the heavy lifting:**',
          },
          {
            type: 'cards',
            items: [
              { title: 'Founder voice on LinkedIn', text: 'An AI assistant turns the founders’ podcast into LinkedIn posts in their voice.' },
              { title: 'Make the record visible', text: 'A slogan on driver gear and LinkedIn: “Every Delivery. Every Time. ExpressIt.”' },
              { title: 'Own healthcare search (my part)', text: 'Rebuild the healthcare page around specific buyers, to win search and quote requests.' },
            ],
          },
          {
            type: 'callout',
            tone: 'decision',
            title: 'Decision: one success metric',
            text: 'Every objective is measured by inbound leads, because that matches how the owners already judge marketing.',
          },
        ],
      },
      {
        id: 'built',
        heading: 'The redesign',
        blocks: [
          {
            type: 'p',
            text: 'I turned the research into eight recommendations. The goal: **a visitor knows who it’s for and what to do next within five seconds.**',
          },
          {
            type: 'cards',
            items: [
              { title: 'Clear in five seconds', text: 'A new headline that says exactly who it’s for, with compliance proof right underneath.' },
              { title: 'Find your team', text: 'Seven tabs, from biotech to pharmacy, each speaking to one type of buyer.' },
              { title: 'Easy to compare', text: 'A service table that answers what buyers would otherwise call about.' },
              { title: 'One action, one color', text: 'A single button color and a short quote form, so every visit can become a lead.' },
            ],
          },
        ],
      },
      {
        id: 'outcome',
        heading: 'Outcome',
        blocks: [
          {
            type: 'p',
            text: 'We presented the full 2027 plan to the client in December 2026, with **quarterly targets tied to inbound leads** so the owners can see what’s working.',
          },
        ],
      },
    ],
  },
];

// ---------- Other experience ----------

export type ExperienceItem = {
  title: string;
  org: string;
  dates: string;
  bullets: string[];
  /** 'research' = "Research & design" section (most relevant). 'other' = "Other experience". */
  tier: 'research' | 'other';
  /** Small labels shown above the bullets: what this role proves */
  focus?: string[];
  /** Optional: links the entry to a case study page */
  caseStudy?: string;
};

// Order inside each tier = order on the page. Most relevant first.
export const experience: ExperienceItem[] = [
  // Order = order on the site (design + marketing first)
  {
    tier: 'research',
    title: 'UI/UX Researcher, Owl Head Project',
    org: 'Tufts IDEA Lab',
    dates: 'Jan 2026 – Present',
    focus: ['User testing', 'Emerging tech (VR)', 'Study design'],
    caseStudy: 'owl-head',
    bullets: [
      'Designed and ran 3+ early-stage sessions of an IRB-approved user study on a VR point-of-view remapping system, combining pre/post surveys with in-game performance data on how people adapt to an expanded field of view.',
      'Analyzed 10+ participant trials to identify usability patterns, motion-perception challenges, and interaction trade-offs.',
      'Turned the findings into 5+ early UX recommendations on spatial awareness, comfort, and field-of-view expansion, informing the team’s iteration priorities.',
    ],
  },
  {
    tier: 'other',
    title: 'Brand & Marketing Lead',
    org: "Sophie Bea's Granola",
    dates: 'Jan 2026 – Present',
    focus: ['Go-to-market'],
    bullets: [
      'Ran a competitive analysis of 15+ granola products at Whole Foods, comparing pricing, packaging, and positioning to find gaps in the market.',
      'Turned consumer research and competitive findings into go-to-market recommendations and strategy decks for client and retail discussions.',
      'Led brand identity development, designing 3+ packaging concepts and consumer-facing marketing assets.',
    ],
  },
  {
    tier: 'research',
    title: 'Marketing & Outreach Intern',
    org: 'Tufts StAAR Center',
    dates: 'Aug 2025 – Present',
    focus: ['Usability analysis', 'Accessibility'],
    bullets: [
      'Ran usability analyses of the website and Instagram and implemented UX improvements for accessibility.',
      'Designed and managed 20+ multi-platform campaigns, increasing student engagement and program visibility by 40%.',
      'Partnered with university staff to streamline communication and raise awareness of campus resources.',
    ],
  },
  {
    tier: 'other',
    title: 'Sales & Marketing Intern',
    org: 'WASH. (Wash Naturals), Boston',
    dates: 'June 2026 – Present',
    focus: ['Customer insight'],
    bullets: [
      'Generated $3,000+ in direct sales in two months through consultative customer conversations; recognized as Top Performer.',
      'Created and managed 25+ Instagram and TikTok posts, driving 20% organic follower growth in two months.',
      'Gathered direct customer feedback at retail and pop-up events (including SoWa Market), informing promotional materials and event strategy.',
    ],
  },
  {
    tier: 'research',
    title: 'Qualitative Research & Data Analyst Intern',
    org: "Brigham and Women's Hospital",
    dates: 'June 2026 – Present',
    focus: ['Qualitative research', 'Thematic analysis', 'Interview data', 'Cross-cultural research'],
    bullets: [
      'Coded 10+ interview transcripts and contributed to thematic analysis for a qualitative healthcare research project in Kratie Province, Cambodia, identifying patterns across participants’ experiences.',
      'Transcribed, translated (Khmer ↔ English), and quality-checked 30+ interview transcripts, coordinating meetings with Cambodian physicians and multidisciplinary researchers to ensure accurate data collection and project execution.',
      'Developed training materials and presentation decks for healthcare teams, supporting research implementation and communication across clinical partners.',
    ],
  },
];

// ---------- Off the clock ----------
// The "get to know me" cards. Drop a photo at `photo` (e.g. /public/images/me/theatre.jpg) and it replaces the icon.

export const offClock: { icon: 'theatre' | 'cook' | 'paw' | 'globe' | 'talk' | 'brain'; title: string; text: string; photo?: string; href?: string }[] = [
  { icon: 'theatre', title: 'Musical theatre', text: 'My favorite kind of storytelling: big feelings, perfect timing.', photo: '/images/me/theatre.jpg' },
  { icon: 'cook', title: 'In the kitchen', text: 'Culinary enthusiast. I test a recipe, then iterate on it.', photo: '/images/me/cooking.jpg' },
  { icon: 'paw', title: 'Dog lover', text: 'Will absolutely stop to say hi to your dog.', photo: '/images/me/dog.jpg' },
  { icon: 'globe', title: 'Three homes', text: 'Phnom Penh, Japan, Boston. “Intuitive” depends on who’s using it.' },
  { icon: 'talk', title: 'Four languages', text: 'English, Khmer, Thai & French.' },
  { icon: 'brain', title: 'Memory nerd', text: 'Fascinated by how our brains quietly trick us. It inspired the Memory Lab.', href: '/work/memory-lab' },
];

// ---------- Skills ----------
// The home page shows this short toolkit. (The detailed `skills` list below is kept for reference.)

export const toolkit = [
  { group: 'Design', items: ['Figma', 'Figma Make', 'Prototyping', 'Canva', 'HTML & CSS'] },
  { group: 'Marketing & brand', items: ['Brand identity', 'Social content', 'Campaigns', 'Go-to-market', 'Google Analytics'] },
  { group: 'Research', items: ['User interviews', 'Usability testing', 'Competitive analysis'] },
  { group: 'Also', items: ['Python', 'R', 'Design thinking'] },
];


export const skills = [
  {
    group: 'Product & research',
    items: [
      'User research',
      'Usability testing',
      'Design thinking',
      'Competitive analysis',
      'CLIMBER analysis',
      'Qualitative coding & thematic analysis',
      'Prototyping',
      'Go-to-market strategy',
      'Stakeholder communication',
    ],
  },
  { group: 'Design', items: ['Figma', 'Figma Make', 'Canva'] },
  { group: 'Technical', items: ['HTML', 'CSS', 'Python', 'R / RStudio', 'C++', 'Google Analytics', 'Statistics for behavioral sciences', 'Data analytics'] },
  { group: 'Workplace', items: ['Microsoft 365', 'Google Workspace', 'Qualtrics'] },
  {
    group: 'Languages',
    items: ['English (native)', 'Khmer (native)', 'Thai (conversational)', 'French (conversational)'],
  },
];

export const certifications = [
  {
    name: 'Social & Behavioral Research (Human Subjects), Basic Course',
    issuer: 'CITI Program · Tufts University',
    date: 'Sep 2026',
    image: {
      src: '/images/certs/citi-social-behavioral-research.jpg',
      label: 'CITI Program certificate',
      alt: 'CITI Program certificate: Social & Behavioral Research, Basic Course, completed September 14, 2026, under requirements set by Tufts University/Tufts Medical Center',
    } satisfies Media,
  },
  {
    name: 'Inbound Marketing Certified',
    issuer: 'HubSpot Academy',
    date: 'Sep 2026',
    image: {
      src: '/images/certs/hubspot-inbound-marketing.jpg',
      label: 'HubSpot Academy certificate',
      alt: 'HubSpot Academy Inbound Marketing Certified certificate for Vorleak Hak, valid September 16, 2026 to October 15, 2028',
    } satisfies Media,
  },
];

export const coursework = [
  'Human Factors Product Design',
  'Management of Innovation',
  'Consumer Product Ventures',
  'Entrepreneurial Finance & Marketing',
  'Technical & Managerial Communication',
  'Statistics for Behavioral Sciences',
];

// ---------- Contact ----------

export const contact = {
  heading: "Let's *talk.*",
  line: 'Open to product design, UX, and marketing internships for Summer 2027.',
};

// ---------- Side quests (About page pinboard) ----------
// Each photo is pinned to the wall; click/tap flips it to the quest log on the back.
export type SideQuest = {
  src: string; alt: string;
  caption: string;          // handwritten under the photo
  quest: string;            // quest name on the back
  where: string;
  reward: string;           // a fun one-liner
  focus?: string;           // CSS object-position for the square crop
  link?: { label: string; href: string };
};
export const sideQuests: SideQuest[] = [
  { src: '/images/me/kous-troloak.jpg', alt: 'Vorleak at 12, kneeling on stage in a green traditional Khmer outfit, holding coconut shells', caption: 'Kous troloak, age 12', quest: 'Perform kous troloak, a traditional Khmer coconut dance', where: 'On stage, age 12', reward: 'Rhythm, nerves of steel, zero cracked coconuts', focus: '50% 62%' },
  { src: '/images/me/kimono.jpg', alt: 'Vorleak in a white and pink floral kimono, making a peace sign on a red bridge over a pond', caption: 'Kimono day ✌️', quest: 'Wear a kimono in Japan', where: 'Japan', reward: 'Peace sign: mandatory', focus: '72% 50%' },
  { src: '/images/me/greatest-showman.jpg', alt: 'Vorleak singing into a microphone on stage under orange light, in a vest and tie', caption: 'Me as Hugh Jackman', quest: 'Play Hugh Jackman in “The Other Side” from The Greatest Showman', where: 'On stage', reward: 'Standing on a table, fully in character', focus: '50% 38%' },
  { src: '/images/me/snow-monkeys.jpg', alt: 'Vorleak laughing with her best friend Rosalie in front of a hot spring full of snow monkeys', caption: 'Snow monkeys w/ Rosalie', quest: 'See the snow monkeys soak in a hot spring with my best friend Rosalie', where: 'Nagano, Japan', reward: 'Laughed so hard I couldn’t look at the camera', focus: '50% 72%' },
  { src: '/images/me/ski-instructors.jpg', alt: 'Vorleak and her friend Shanida in matching orange ski-instructor jackets, taking a selfie on a sunny path', caption: 'Ski instructors era', quest: 'Become a ski instructor in Karuizawa with my friend Shanida', where: 'Karuizawa, Japan', reward: 'Matching orange jackets (very visible on the slopes)', focus: '45% 40%' },
  { src: '/images/me/otis.jpg', alt: 'Otis, a fluffy orange and white English Shepherd, lying in the grass with a yellow duck toy', caption: 'Otis + his favorite toy', quest: 'Give Otis his favorite toy', where: 'The backyard', reward: 'The toy survived 2 seconds. Worth it.', focus: '50% 38%', link: { label: 'Otis is in my game too', href: '/play' } },
  { src: '/images/me/oysters.jpg', alt: 'A huge round platter of raw oysters on ice with lemon and sauces', caption: '80 oysters. One go.', quest: 'Eat 80 oysters in one sitting', where: 'Waypoint, Cambridge (10/10 recommend!)', reward: 'Bragging rights, forever', focus: '50% 50%' },
  { src: '/images/me/chicken.jpg', alt: 'Vorleak in a green rain poncho, smiling and holding a chicken while a friend claps', caption: 'Chicken whisperer', quest: 'Hold a chicken during my civic semester', where: 'Thailand', reward: 'One very calm chicken and a round of applause', focus: '45% 45%' },
];
