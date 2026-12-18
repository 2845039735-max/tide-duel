// Captain Brine's brain: a greedy evaluator with a readable style.
// He favours damage when you are hurt, walls when he is, and he will throw
// a card overboard for energy when it unlocks a heavy beast. His intent for
// next turn is telegraphed so the player can counter it.

import { CARD_BY_ID } from './cards.js';
import { MAX_HP, energyForRound } from './engine.js';

// How much a card is worth to the AI right now, per point of energy.
function cardValue(state, card) {
  const foe = state.foe;
  const you = state.you;
  const behind = you.hp - foe.hp;                     // >0: losing the race
  let v = card.atk * 1.3 + card.shd * (behind >= 4 ? 1.2 : 0.7);
  if (card.effect.pierce && you.shield >= 3) v += 1.6;
  if (card.effect.draw) v += card.effect.draw * 1.7;
  if (card.effect.surge) v += card.effect.surge * 1.1;
  if (card.effect.heal) v += Math.min(card.effect.heal, MAX_HP - foe.hp) * (behind >= 4 ? 1.3 : 0.9);
  if (you.hp <= 8) v += card.atk * 0.5;               // smell blood
  if (foe.hp <= 8) v += card.shd * 0.55;              // turtle up
  const lethal = card.atk >= you.hp + (card.effect.pierce ? 0 : you.shield);
  if (lethal && card.atk > 0) v += 12;                // finish it
  if (behind >= 6 && card.shd > 0) v += 1.2;          // stabilise or sink
  if (foe.suitsPlayed[card.suit] === 1 && !foe.combosFired[card.suit]) v += 2.0; // combo
  if (foe.suitsPlayed[card.suit] === 0) v += 0.35;    // set up a combo
  return v / Math.max(1, card.cost);
}

// Pick the AI's next action: { kind: 'play'|'discard'|'end', handIndex }.
export function chooseAiAction(state) {
  const foe = state.foe;
  let best = null;
  foe.hand.forEach((cardId, i) => {
    const card = CARD_BY_ID[cardId];
    if (card.cost > foe.energy) return;
    const score = cardValue(state, card) + state.rng() * 0.22; // a little swagger
    if (!best || score > best.score) best = { kind: 'play', handIndex: i, score };
  });
  if (best) return best;

  // Nothing affordable: discard the weakest card if +1 energy unlocks a play.
  if (!foe.discardedForEnergy && foe.hand.length > 1) {
    const unlockable = foe.hand.some((id) => CARD_BY_ID[id].cost === foe.energy + 1);
    if (unlockable) {
      let worst = 0;
      foe.hand.forEach((cardId, i) => {
        if (cardValue(state, CARD_BY_ID[cardId]) < cardValue(state, CARD_BY_ID[foe.hand[worst]])) worst = i;
      });
      return { kind: 'discard', handIndex: worst };
    }
  }
  return { kind: 'end' };
}

// Forecast the AI's next turn from its current hand (before its draw), so
// the intent bubble tells the truth about the cards it already holds.
export function forecastIntent(state) {
  const foe = state.foe;
  let energy = energyForRound(state.round);
  const pool = foe.hand.map((id) => CARD_BY_ID[id])
    .sort((a, b) => cardValue(state, b) - cardValue(state, a));
  let attack = 0, shield = 0, draws = 0;
  const suits = { tide: 0, fang: 0, shell: 0 };
  for (const card of pool) {
    if (card.cost > energy) continue;
    energy -= card.cost;
    attack += card.atk;
    shield += card.shd;
    draws += card.effect.draw ?? 0;
    suits[card.suit] += 1;
    if (card.effect.surge) energy += card.effect.surge;
  }
  if (suits.fang >= 2) attack += 3;
  if (suits.shell >= 2) shield += 3;
  if (suits.tide >= 2) draws += 1;
  if (attack >= 4) return { kind: 'attack', amount: attack, label: `⚔ ${attack}` };
  if (shield >= 5) return { kind: 'guard', amount: shield, label: `⛨ ${shield}` };
  if (draws >= 2) return { kind: 'draw', amount: draws, label: '🃏 Drawing' };
  if (attack > 0) return { kind: 'attack', amount: attack, label: `⚔ ${attack}` };
  return { kind: 'guard', amount: shield, label: '⛨ Guarding' };
}
