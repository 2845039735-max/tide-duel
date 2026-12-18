// Tide Duel rules engine: pure state transitions that return an event list
// the renderer animates. No DOM in here, so the AI can simulate freely.

import { CARD_BY_ID, buildDeck } from './cards.js';

export const MAX_HP = 20;
export const MAX_SHIELD = 9;
export const HAND_LIMIT = 8;
export const TURN_ENERGY = 3;

// The tide rises: energy grows as the duel deepens so late turns turn lethal.
export function energyForRound(round) {
  return TURN_ENERGY + (round >= 7 ? 2 : round >= 4 ? 1 : 0);
}

// Small deterministic RNG so screenshot states and replays are stable.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function freshSide(deck) {
  return {
    hp: MAX_HP, shield: 0, energy: 0, maxEnergy: TURN_ENERGY,
    hand: [], deck, discard: [], played: [],
    suitsPlayed: { tide: 0, fang: 0, shell: 0 },
    combosFired: {}, discardedForEnergy: false, fatigue: 0,
  };
}

export function createGame(seed = (Math.random() * 1e9) | 0) {
  const rng = mulberry32(seed);
  const state = {
    seed, rng, round: 1, phase: 'title', winner: null,
    you: freshSide(buildDeck(rng)),
    foe: freshSide(buildDeck(rng)),
    stats: { cardsPlayed: 0, damageDealt: 0, combos: 0, biggestHit: 0 },
  };
  drawCards(state, 'you', 5, []);
  drawCards(state, 'foe', 6, []); // second player starts a card up
  state.foe.shield = 3; // Brine begins behind his reef wall
  return state;
}

export const other = (who) => (who === 'you' ? 'foe' : 'you');

export function drawCards(state, who, count, events) {
  const side = state[who];
  for (let i = 0; i < count; i++) {
    if (!side.deck.length) {
      side.fatigue += 1;
      events.push({ type: 'fatigue', who, amount: side.fatigue });
      dealDamage(state, who, side.fatigue, false, events);
      continue;
    }
    const cardId = side.deck.pop();
    if (side.hand.length >= HAND_LIMIT) {
      side.discard.push(cardId);
      events.push({ type: 'burn', who, cardId });
    } else {
      side.hand.push(cardId);
      events.push({ type: 'draw', who, cardId });
    }
  }
}

export function dealDamage(state, target, amount, pierce, events) {
  if (amount <= 0) return;
  const side = state[target];
  let blocked = 0;
  if (!pierce && side.shield > 0) {
    blocked = Math.min(side.shield, amount);
    side.shield -= blocked;
  }
  const through = amount - blocked;
  side.hp = Math.max(0, side.hp - through);
  events.push({ type: 'damage', target, amount, blocked, through, pierce: !!pierce });
  if (target === 'foe') {
    state.stats.damageDealt += through;
    state.stats.biggestHit = Math.max(state.stats.biggestHit, through);
  }
  if (side.hp <= 0 && !state.winner) {
    state.winner = other(target);
    state.phase = 'over';
    events.push({ type: 'death', who: target });
  }
}

function gainShield(state, who, amount, events) {
  if (amount <= 0) return;
  const side = state[who];
  const before = side.shield;
  side.shield = Math.min(MAX_SHIELD, side.shield + amount);
  events.push({ type: 'shield', who, amount: side.shield - before });
}

function heal(state, who, amount, events) {
  if (amount <= 0) return;
  const side = state[who];
  const before = side.hp;
  side.hp = Math.min(MAX_HP, side.hp + amount);
  events.push({ type: 'heal', who, amount: side.hp - before });
}

// Begin a side's turn: clear last turn's played row, refill energy, draw.
// The very first turn of the game skips the draw for the player.
export function startTurn(state, who, { firstTurn = false } = {}) {
  const events = [];
  const side = state[who];
  side.shield = Math.floor(side.shield / 2); // yesterday's wall crumbles
  side.discard.push(...side.played);
  side.played = [];
  side.suitsPlayed = { tide: 0, fang: 0, shell: 0 };
  side.combosFired = {};
  side.discardedForEnergy = false;
  side.maxEnergy = energyForRound(state.round);
  side.energy = side.maxEnergy;
  state.phase = who;
  if (firstTurn) side.energy = Math.max(1, side.maxEnergy - 1); // first player starts a beat slower
  else drawCards(state, who, 2, events);
  events.push({ type: 'turnStart', who });
  return events;
}

export function canPlay(state, who, handIndex) {
  const side = state[who];
  const card = CARD_BY_ID[side.hand[handIndex]];
  return !!card && state.phase === who && !state.winner && card.cost <= side.energy;
}

// Play the card at handIndex. Returns events, or null when illegal.
export function playCard(state, who, handIndex) {
  if (!canPlay(state, who, handIndex)) return null;
  const side = state[who];
  const foe = other(who);
  const [cardId] = side.hand.splice(handIndex, 1);
  const card = CARD_BY_ID[cardId];
  const events = [{ type: 'play', who, cardId }];
  side.energy -= card.cost;
  side.played.push(cardId);
  side.suitsPlayed[card.suit] += 1;
  if (who === 'you') state.stats.cardsPlayed += 1;

  dealDamage(state, foe, card.atk, card.effect.pierce, events);
  gainShield(state, who, card.shd, events);
  heal(state, who, card.effect.heal ?? 0, events);
  if (card.effect.surge) {
    side.energy += card.effect.surge;
    events.push({ type: 'energy', who, amount: card.effect.surge });
  }
  if (card.effect.draw) drawCards(state, who, card.effect.draw, events);

  // Suit combo: the second card of a suit in one turn surges, once per suit.
  if (side.suitsPlayed[card.suit] >= 2 && !side.combosFired[card.suit] && !state.winner) {
    side.combosFired[card.suit] = true;
    if (who === 'you') state.stats.combos += 1;
    events.push({ type: 'combo', who, suit: card.suit });
    if (card.suit === 'tide') drawCards(state, who, 1, events);
    if (card.suit === 'fang') dealDamage(state, foe, 3, false, events);
    if (card.suit === 'shell') gainShield(state, who, 3, events);
  }
  return events;
}

// Once per turn: throw a card overboard to gain 1 energy.
export function discardForEnergy(state, who, handIndex) {
  const side = state[who];
  if (state.phase !== who || state.winner || side.discardedForEnergy) return null;
  if (!side.hand[handIndex]) return null;
  const [cardId] = side.hand.splice(handIndex, 1);
  side.discard.push(cardId);
  side.discardedForEnergy = true;
  side.energy += 1;
  return [
    { type: 'discard', who, cardId },
    { type: 'energy', who, amount: 1 },
  ];
}

// End a turn: unspent energy hardens into shield, one point each.
export function endTurn(state, who) {
  const side = state[who];
  const events = [];
  if (side.energy > 0 && !state.winner) {
    events.push({ type: 'bankEnergy', who, amount: side.energy });
    gainShield(state, who, Math.min(2, side.energy), events);
  }
  side.energy = 0;
  if (who === 'foe') state.round += 1;
  events.push({ type: 'turnEnd', who });
  return events;
}
