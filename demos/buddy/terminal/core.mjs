const HEART = '♥';
const SPECIES = [
  'duck',
  'goose',
  'blob',
  'cat',
  'dragon',
  'octopus',
  'owl',
  'penguin',
  'turtle',
  'snail',
  'ghost',
  'axolotl',
  'capybara',
  'cactus',
  'robot',
  'rabbit',
  'mushroom',
  'chonk',
];

const EYES = ['·', '✦', '×', '◉', '@', '°'];
const HATS = [
  'none',
  'crown',
  'tophat',
  'propeller',
  'halo',
  'wizard',
  'beanie',
  'tinyduck',
];
const RARITIES = ['common', 'uncommon', 'rare', 'epic', 'legendary'];

const RARITY_WEIGHTS = {
  common: 60,
  uncommon: 25,
  rare: 10,
  epic: 4,
  legendary: 1,
};

const HAT_LINES = {
  none: '',
  crown: '   \\^^^/    ',
  tophat: '   [___]    ',
  propeller: '    -+-     ',
  halo: '   (   )    ',
  wizard: '    /^\\     ',
  beanie: '   (___)    ',
  tinyduck: '    ,>      ',
};

const PET_HEARTS = [
  `   ${HEART}    ${HEART}   `,
  `  ${HEART}  ${HEART}   ${HEART}  `,
  ` ${HEART}   ${HEART}  ${HEART}   `,
  `${HEART}  ${HEART}      ${HEART} `,
  '·    ·   ·  ',
];

const QUIRKS = [
  'watching your terminal',
  'waiting for /buddy',
  'counting prompt tokens',
  'guarding the input box',
  'reviewing your keystrokes',
];

const FIRST_NAMES = [
  'Mochi',
  'Pixel',
  'Orbit',
  'Puff',
  'Nib',
  'Comet',
  'Quill',
  'Biscuit',
];

const PERSONALITIES = [
  'calm observer',
  'chaotic gremlin',
  'strict reviewer',
  'sleepy guardian',
  'friendly witness',
];

const BODIES = {
  duck: [
    ['            ', '    __      ', '  <({E} )___  ', '   (  ._>   ', '    `--´    '],
    ['            ', '    __      ', '  <({E} )___  ', '   (  ._>   ', '    `--´~   '],
    ['            ', '    __      ', '  <({E} )___  ', '   (  .__>  ', '    `--´    '],
  ],
  goose: [
    ['            ', '     ({E}>    ', '     ||     ', '   _(__)_   ', '    ^^^^    '],
    ['            ', '    ({E}>     ', '     ||     ', '   _(__)_   ', '    ^^^^    '],
    ['            ', '     ({E}>>   ', '     ||     ', '   _(__)_   ', '    ^^^^    '],
  ],
  blob: [
    ['            ', '   .----.   ', '  ( {E}  {E} )  ', '  (      )  ', '   `----´   '],
    ['            ', '  .------.  ', ' (  {E}  {E}  ) ', ' (        ) ', '  `------´  '],
    ['            ', '    .--.    ', '   ({E}  {E})   ', '   (    )   ', '    `--´    '],
  ],
  cat: [
    ['            ', '   /\\_/\\    ', '  ( {E}   {E})  ', '  (  ω  )   ', '  (")_(")   '],
    ['            ', '   /\\_/\\    ', '  ( {E}   {E})  ', '  (  ω  )   ', '  (")_(")~  '],
    ['            ', '   /\\-/\\    ', '  ( {E}   {E})  ', '  (  ω  )   ', '  (")_(")   '],
  ],
  dragon: [
    ['            ', '  /^\\  /^\\  ', ' <  {E}  {E}  > ', ' (   ~~   ) ', '  `-vvvv-´  '],
    ['            ', '  /^\\  /^\\  ', ' <  {E}  {E}  > ', ' (        ) ', '  `-vvvv-´  '],
    ['   ~    ~   ', '  /^\\  /^\\  ', ' <  {E}  {E}  > ', ' (   ~~   ) ', '  `-vvvv-´  '],
  ],
  octopus: [
    ['            ', '   .----.   ', '  ( {E}  {E} )  ', '  (______)  ', '  /\\/\\/\\/\\  '],
    ['            ', '   .----.   ', '  ( {E}  {E} )  ', '  (______)  ', '  \\/\\/\\/\\/  '],
    ['     o      ', '   .----.   ', '  ( {E}  {E} )  ', '  (______)  ', '  /\\/\\/\\/\\  '],
  ],
  owl: [
    ['            ', '   /\\  /\\   ', '  (({E})({E}))  ', '  (  ><  )  ', '   `----´   '],
    ['            ', '   /\\  /\\   ', '  (({E})({E}))  ', '  (  ><  )  ', '   .----.   '],
    ['            ', '   /\\  /\\   ', '  (({E})(-))  ', '  (  ><  )  ', '   `----´   '],
  ],
  penguin: [
    ['            ', '  .---.     ', '  ({E}>{E})     ', ' /(   )\\    ', '  `---´     '],
    ['            ', '  .---.     ', '  ({E}>{E})     ', ' |(   )|    ', '  `---´     '],
    ['  .---.     ', '  ({E}>{E})     ', ' /(   )\\    ', '  `---´     ', '   ~ ~      '],
  ],
  turtle: [
    ['            ', '   _,--._   ', '  ( {E}  {E} )  ', ' /[______]\\ ', '  ``    ``  '],
    ['            ', '   _,--._   ', '  ( {E}  {E} )  ', ' /[______]\\ ', '   ``  ``   '],
    ['            ', '   _,--._   ', '  ( {E}  {E} )  ', ' /[======]\\ ', '  ``    ``  '],
  ],
  snail: [
    ['            ', ' {E}    .--.  ', '  \\  ( @ )  ', '   \\_`--´   ', '  ~~~~~~~   '],
    ['            ', '  {E}   .--.  ', '  |  ( @ )  ', '   \\_`--´   ', '  ~~~~~~~   '],
    ['            ', ' {E}    .--.  ', '  \\  ( @  ) ', '   \\_`--´   ', '   ~~~~~~   '],
  ],
  ghost: [
    ['            ', '   .----.   ', '  / {E}  {E} \\  ', '  |      |  ', '  ~`~``~`~  '],
    ['            ', '   .----.   ', '  / {E}  {E} \\  ', '  |      |  ', '  `~`~~`~`  '],
    ['    ~  ~    ', '   .----.   ', '  / {E}  {E} \\  ', '  |      |  ', '  ~~`~~`~~  '],
  ],
  axolotl: [
    ['            ', '}~(______)~{', '}~({E} .. {E})~{', '  ( .--. )  ', '  (_/  \\_)  '],
    ['            ', '~}(______){~', '~}({E} .. {E}){~', '  ( .--. )  ', '  (_/  \\_)  '],
    ['            ', '}~(______)~{', '}~({E} .. {E})~{', '  (  --  )  ', '  ~_/  \\_~  '],
  ],
  capybara: [
    ['            ', '  n______n  ', ' ( {E}    {E} ) ', ' (   oo   ) ', '  `------´  '],
    ['            ', '  n______n  ', ' ( {E}    {E} ) ', ' (   Oo   ) ', '  `------´  '],
    ['    ~  ~    ', '  u______n  ', ' ( {E}    {E} ) ', ' (   oo   ) ', '  `------´  '],
  ],
  cactus: [
    ['            ', ' n  ____  n ', ' | |{E}  {E}| | ', ' |_|    |_| ', '   |    |   '],
    ['            ', '    ____    ', ' n |{E}  {E}| n ', ' |_|    |_| ', '   |    |   '],
    [' n        n ', ' |  ____  | ', ' | |{E}  {E}| | ', ' |_|    |_| ', '   |    |   '],
  ],
  robot: [
    ['            ', '   .[||].   ', '  [ {E}  {E} ]  ', '  [ ==== ]  ', '  `------´  '],
    ['            ', '   .[||].   ', '  [ {E}  {E} ]  ', '  [ -==- ]  ', '  `------´  '],
    ['     *      ', '   .[||].   ', '  [ {E}  {E} ]  ', '  [ ==== ]  ', '  `------´  '],
  ],
  rabbit: [
    ['            ', '   (\\__/)   ', '  ( {E}  {E} )  ', ' =(  ..  )= ', '  (")__(")  '],
    ['            ', '   (|__/)   ', '  ( {E}  {E} )  ', ' =(  ..  )= ', '  (")__(")  '],
    ['            ', '   (\\__/)   ', '  ( {E}  {E} )  ', ' =( .  . )= ', '  (")__(")  '],
  ],
  mushroom: [
    ['            ', ' .-o-OO-o-. ', '(__________)', '   |{E}  {E}|   ', '   |____|   '],
    ['            ', ' .-O-oo-O-. ', '(__________)', '   |{E}  {E}|   ', '   |____|   '],
    ['   . o  .   ', ' .-o-OO-o-. ', '(__________)', '   |{E}  {E}|   ', '   |____|   '],
  ],
  chonk: [
    ['            ', '  /\\    /\\  ', ' ( {E}    {E} ) ', ' (   ..   ) ', '  `------´  '],
    ['            ', '  /\\    /|  ', ' ( {E}    {E} ) ', ' (   ..   ) ', '  `------´  '],
    ['            ', '  /\\    /\\  ', ' ( {E}    {E} ) ', ' (   ..   ) ', '  `------´~ '],
  ],
};

function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(input) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pick(rng, values) {
  return values[Math.floor(rng() * values.length)];
}

function rollRarity(rng) {
  const total = Object.values(RARITY_WEIGHTS).reduce((a, b) => a + b, 0);
  let roll = rng() * total;
  for (const rarity of RARITIES) {
    roll -= RARITY_WEIGHTS[rarity];
    if (roll < 0) return rarity;
  }
  return 'common';
}

function wrap(text, width) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > width && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines.length ? lines : [''];
}

function padRight(line, width) {
  return line.length >= width ? line : line + ' '.repeat(width - line.length);
}

function colorize(text, code, enabled = true) {
  if (!enabled || !code) return text;
  return `\u001b[${code}m${text}\u001b[0m`;
}

export function spriteFrameCount(species) {
  return BODIES[species].length;
}

export function renderSprite(companion, frame = 0) {
  const frames = BODIES[companion.species];
  const body = frames[frame % frames.length].map((line) => line.replaceAll('{E}', companion.eye));
  const lines = [...body];
  if (companion.hat !== 'none' && !lines[0].trim()) {
    lines[0] = HAT_LINES[companion.hat];
  }
  if (!lines[0].trim() && frames.every((candidate) => !candidate[0].trim())) {
    lines.shift();
  }
  return lines;
}

export function renderFace(companion) {
  const eye = companion.eye;
  switch (companion.species) {
    case 'duck':
    case 'goose':
      return `(${eye}>`;
    case 'blob':
      return `(${eye}${eye})`;
    case 'cat':
      return `=${eye}ω${eye}=`;
    case 'dragon':
      return `<${eye}~${eye}>`;
    case 'octopus':
      return `~(${eye}${eye})~`;
    case 'owl':
      return `(${eye})(${eye})`;
    case 'penguin':
      return `(${eye}>)`;
    case 'turtle':
      return `[${eye}_${eye}]`;
    case 'snail':
      return `${eye}(@)`;
    case 'ghost':
      return `/${eye}${eye}\\`;
    case 'axolotl':
      return `}${eye}.${eye}{`;
    case 'capybara':
      return `(${eye}oo${eye})`;
    case 'cactus':
      return `|${eye}  ${eye}|`;
    case 'robot':
      return `[${eye}${eye}]`;
    case 'rabbit':
      return `(${eye}..${eye})`;
    case 'mushroom':
      return `|${eye}  ${eye}|`;
    case 'chonk':
      return `(${eye}.${eye})`;
    default:
      return `(${eye})`;
  }
}

export function rollWithSeed(seed) {
  const rng = mulberry32(hashString(seed));
  return {
    rarity: rollRarity(rng),
    species: pick(rng, SPECIES),
    eye: pick(rng, EYES),
    hat: pick(rng, HATS),
    shiny: rng() < 0.01,
    stats: {},
  };
}

export function createDemoCompanion(seed = 'buddy-demo') {
  const bones = rollWithSeed(seed);
  const rng = mulberry32(hashString(`${seed}:soul`));
  return {
    ...bones,
    name: pick(rng, FIRST_NAMES),
    personality: pick(rng, PERSONALITIES),
    hatchedAt: Date.UTC(2026, 3, 1),
  };
}

export function findBuddyTriggerPositions(text) {
  const triggers = [];
  const re = /\/buddy\b/g;
  let match;
  while ((match = re.exec(text)) !== null) {
    triggers.push({ start: match.index, end: match.index + match[0].length });
  }
  return triggers;
}

export function isBuddyTeaserWindow(now = new Date()) {
  return now.getFullYear() === 2026 && now.getMonth() === 3 && now.getDate() <= 7;
}

function buildSpeechBubble(text, width) {
  const bubbleWidth = Math.max(12, Math.min(34, width - 6));
  const lines = wrap(text, bubbleWidth - 4);
  const top = `.${'-'.repeat(bubbleWidth - 2)}.`;
  const body = lines.map((line) => `| ${padRight(line, bubbleWidth - 4)} |`);
  const bottom = `'${'-'.repeat(bubbleWidth - 2)}'`;
  return [top, ...body, bottom];
}

function buildTeaser(now, enableColor) {
  const label = '/buddy';
  const rainbow = [
    colorize('/', '31', enableColor),
    colorize('b', '33', enableColor),
    colorize('u', '32', enableColor),
    colorize('d', '36', enableColor),
    colorize('d', '34', enableColor),
    colorize('y', '35', enableColor),
  ].join('');
  const lines = [
    'Claude Code Buddy Teaser',
    '',
    `command: ${rainbow}`,
    'window: April 1-7, 2026',
    `local date: ${now.toISOString().slice(0, 10)}`,
    '',
    'Press q to quit.',
  ];
  return lines.join('\n').replace(label, rainbow);
}

export function buildBuddyView(options = {}) {
  const {
    companion = createDemoCompanion(),
    frame = 0,
    focused = false,
    reaction = '',
    petTick = null,
    tick = 0,
    width = 80,
    showTeaser = false,
    now = new Date(),
    enableColor = false,
    statusLine = '',
  } = options;

  if (!companion) {
    if (showTeaser) {
      return buildTeaser(now, enableColor);
    }
    return 'Buddy is dormant.';
  }

  const sprite = renderSprite(companion, frame);
  const bubble = reaction ? buildSpeechBubble(reaction, width) : [];
  const petting = petTick !== null && tick - petTick >= 0 && tick - petTick < PET_HEARTS.length;
  const hearts = petting ? [PET_HEARTS[(tick - petTick) % PET_HEARTS.length]] : [];
  const face = renderFace(companion);
  const header = `${companion.name}  ${face}  ${focused ? '[focused]' : '[idle]'}  ${companion.rarity}`;
  const hint = statusLine || '←/→ frame  s speak  p pet  f focus  b teaser  n reroll  q quit';
  const coloredSprite = sprite.map((line) => colorize(line, '36', enableColor));
  const lines = [
    header,
    '',
    ...bubble,
    ...(bubble.length ? [''] : []),
    ...hearts,
    ...coloredSprite,
    '',
    `personality: ${companion.personality}`,
    hint,
  ];
  return lines.join('\n');
}

export function getRandomQuirk(seed) {
  const rng = mulberry32(hashString(`quirk:${seed}`));
  return pick(rng, QUIRKS);
}
