// Deterministic showcase states for screenshots (?shot=battle|title|victory|defeat).
// Each one poses the real game state mid-story so the render is the game's own.

function setSide(side, { hp, shield, energy, hand, played, deckCount, discardCount, suitsPlayed }) {
  side.hp = hp;
  side.shield = shield;
  side.energy = energy;
  side.hand = [...hand];
  side.played = [...played];
  side.deck = side.deck.slice(0, deckCount);
  side.discard = Array.from({ length: discardCount }, () => 'snapper-pup');
  side.suitsPlayed = suitsPlayed ?? { tide: 0, fang: 0, shell: 0 };
  side.combosFired = {};
  side.discardedForEnergy = false;
}

export function applyShot(state, name) {
  if (name === 'battle') {
    state.round = 4;
    state.phase = 'you';
    setSide(state.you, {
      hp: 14, shield: 4, energy: 2,
      hand: ['moon-jelly', 'viperfish', 'pebble-crab', 'reef-shark', 'bastion-turtle'],
      played: ['reef-sprite', 'snapper-pup'],
      deckCount: 19, discardCount: 5,
      suitsPlayed: { tide: 1, fang: 1, shell: 0 },
    });
    setSide(state.foe, {
      hp: 11, shield: 3, energy: 0,
      hand: ['reef-shark', 'viperfish', 'snapper-pup', 'moon-jelly', 'pebble-crab'],
      played: ['bastion-turtle', 'pearl-oyster'],
      deckCount: 21, discardCount: 6,
    });
    state.stats = { cardsPlayed: 9, damageDealt: 12, combos: 2, biggestHit: 5 };
    return { toast: 'Tide combo armed — one more Tide card draws a card!' };
  }
  if (name === 'victory' || name === 'defeat') {
    const won = name === 'victory';
    state.round = 7;
    state.phase = 'over';
    state.winner = won ? 'you' : 'foe';
    setSide(state.you, {
      hp: won ? 9 : 0, shield: won ? 2 : 0, energy: 0,
      hand: ['current-eel', 'hermit-knight', 'crimson-squid'],
      played: ['abyss-leviathan', 'reef-shark'],
      deckCount: 14, discardCount: 11,
    });
    setSide(state.foe, {
      hp: won ? 0 : 6, shield: 0, energy: 0,
      hand: ['pebble-crab', 'mist-seahorse', 'snapper-pup', 'starfish-sage'],
      played: ['dread-angler', 'coral-golem'],
      deckCount: 15, discardCount: 10,
    });
    state.stats = { cardsPlayed: 14, damageDealt: won ? 23 : 15, combos: 3, biggestHit: 7 };
    return {};
  }
  return {}; // title: fresh game behind the overlay
}
