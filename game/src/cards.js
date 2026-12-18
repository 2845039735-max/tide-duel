// Card pool for Tide Duel: three suits of original sea beasts.
// Every card carries a cost, an attack value and a shield value, plus an
// optional keyword effect. Suits are told apart by colour and glyph:
//   tide  (blue,  wave)  — draw cards and bend energy
//   fang  (red,   tooth) — raw damage, some of it piercing
//   shell (green, shell) — shield walls and healing

export const SUITS = {
  tide: {
    id: 'tide', name: 'Tide', zh: '潮汐', glyph: '≋',
    comboText: 'Draw 1 card',
    vars: {
      '--suit': '#1f7fd0', '--suit-hi': '#5db9f2', '--suit-lo': '#0f4f8a',
      '--art-sky': '#bfe9ff', '--art-sea': '#2e8fd6', '--art-glow': 'rgba(160,225,255,.85)',
    },
  },
  fang: {
    id: 'fang', name: 'Fang', zh: '利齿', glyph: '▼',
    comboText: 'Deal 3 damage',
    vars: {
      '--suit': '#d63c34', '--suit-hi': '#f4786a', '--suit-lo': '#8f1f1a',
      '--art-sky': '#ffe3c2', '--art-sea': '#c9503f', '--art-glow': 'rgba(255,200,160,.85)',
    },
  },
  shell: {
    id: 'shell', name: 'Shell', zh: '甲壳', glyph: '⬟',
    comboText: 'Gain 3 shield',
    vars: {
      '--suit': '#1da37c', '--suit-hi': '#4fd8ae', '--suit-lo': '#0e6b4f',
      '--art-sky': '#d2ffe9', '--art-sea': '#23a37e', '--art-glow': 'rgba(170,255,220,.85)',
    },
  },
};

// effect: { draw, heal, surge, pierce } — pierce makes the attack ignore shield.
export const CARDS = [
  // ---- Tide: flow and card draw ----
  { id: 'reef-sprite', name: 'Reef Sprite', zh: '珊瑚精灵', suit: 'tide', cost: 1, atk: 2, shd: 1, effect: { draw: 1 } },
  { id: 'mist-seahorse', name: 'Mist Seahorse', zh: '雾海马', suit: 'tide', cost: 1, atk: 0, shd: 2, effect: { draw: 1 } },
  { id: 'current-eel', name: 'Current Eel', zh: '激流鳗', suit: 'tide', cost: 2, atk: 4, shd: 0, effect: { surge: 1 } },
  { id: 'moon-jelly', name: 'Moon Jelly', zh: '月光水母', suit: 'tide', cost: 2, atk: 2, shd: 3, effect: { heal: 2 } },
  { id: 'tidecaller-kraken', name: 'Tidecaller Kraken', zh: '唤潮巨章', suit: 'tide', cost: 4, atk: 6, shd: 2, effect: { draw: 2 } },
  { id: 'abyss-leviathan', name: 'Abyss Leviathan', zh: '深渊利维坦', suit: 'tide', cost: 5, atk: 8, shd: 3, effect: { draw: 1 } },

  // ---- Fang: teeth first ----
  { id: 'snapper-pup', name: 'Snapper Pup', zh: '幼鲷', suit: 'fang', cost: 1, atk: 2, shd: 0, effect: {} },
  { id: 'viperfish', name: 'Viperfish', zh: '蝰鱼', suit: 'fang', cost: 2, atk: 3, shd: 0, effect: { pierce: true } },
  { id: 'crimson-squid', name: 'Crimson Squid', zh: '绯红乌贼', suit: 'fang', cost: 2, atk: 3, shd: 2, effect: { draw: 1 } },
  { id: 'sawtooth-marlin', name: 'Sawtooth Marlin', zh: '锯齿旗鱼', suit: 'fang', cost: 3, atk: 5, shd: 1, effect: {} },
  { id: 'reef-shark', name: 'Reef Shark', zh: '礁鲨', suit: 'fang', cost: 3, atk: 6, shd: 0, effect: {} },
  { id: 'dread-angler', name: 'Dread Angler', zh: '恐惧鮟鱇', suit: 'fang', cost: 4, atk: 7, shd: 0, effect: { pierce: true } },

  // ---- Shell: walls and mending ----
  { id: 'pebble-crab', name: 'Pebble Crab', zh: '卵石蟹', suit: 'shell', cost: 1, atk: 0, shd: 3, effect: {} },
  { id: 'pearl-oyster', name: 'Pearl Oyster', zh: '珍珠牡蛎', suit: 'shell', cost: 2, atk: 0, shd: 3, effect: { heal: 2 } },
  { id: 'hermit-knight', name: 'Hermit Knight', zh: '寄居骑士', suit: 'shell', cost: 2, atk: 3, shd: 3, effect: {} },
  { id: 'starfish-sage', name: 'Starfish Sage', zh: '海星贤者', suit: 'shell', cost: 2, atk: 2, shd: 2, effect: { heal: 2 } },
  { id: 'bastion-turtle', name: 'Bastion Turtle', zh: '堡垒海龟', suit: 'shell', cost: 3, atk: 2, shd: 5, effect: {} },
  { id: 'coral-golem', name: 'Coral Golem', zh: '珊瑚魔像', suit: 'shell', cost: 4, atk: 4, shd: 4, effect: {} },
];

export const CARD_BY_ID = Object.fromEntries(CARDS.map((c) => [c.id, c]));

// How many copies of each card go into a 30-card deck.
const DECK_RECIPE = {
  'reef-sprite': 2, 'mist-seahorse': 2, 'current-eel': 2, 'moon-jelly': 2,
  'tidecaller-kraken': 1, 'abyss-leviathan': 1,
  'snapper-pup': 2, 'viperfish': 2, 'crimson-squid': 2, 'sawtooth-marlin': 2,
  'reef-shark': 1, 'dread-angler': 1,
  'pebble-crab': 2, 'pearl-oyster': 2, 'hermit-knight': 2, 'starfish-sage': 1,
  'bastion-turtle': 2, 'coral-golem': 1,
};

export function buildDeck(rng) {
  const deck = [];
  for (const [id, copies] of Object.entries(DECK_RECIPE)) {
    for (let i = 0; i < copies; i++) deck.push(id);
  }
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

// Human-readable effect line shown on the card face.
export function effectText(card) {
  const e = card.effect;
  const parts = [];
  if (e.pierce) parts.push('<b>Pierce</b> — ignores shield');
  if (e.draw) parts.push(`Draw <b>${e.draw}</b> card${e.draw > 1 ? 's' : ''}`);
  if (e.heal) parts.push(`Heal <b>${e.heal}</b> life`);
  if (e.surge) parts.push(`Gain <b>${e.surge}</b> energy`);
  if (!parts.length) {
    if (card.atk >= 5) parts.push('A heavy bite, plain and true.');
    else if (card.shd >= 5) parts.push('A living wall of the reef.');
    else parts.push('Small teeth, big courage.');
  }
  return parts.join('<br>');
}
