// DOM rendering for the Tide Duel table: captains, fanned hands, played
// rows, combo rail, piles, and the juice (floaters, toast, banner).

import { CARD_BY_ID, SUITS, effectText } from './cards.js';
import { MAX_HP, TURN_ENERGY } from './engine.js';
import { creatureSvg, foePortraitSvg, youPortraitSvg, SWORD_ICON, SHIELD_ICON } from './art.js';

const $ = (id) => document.getElementById(id);

export const ui = {
  stage: null, foeCaptain: null, youCaptain: null, foeHand: null, youHand: null,
  foePlayed: null, youPlayed: null, foePiles: null, youPiles: null,
  comboRail: null, toast: null, banner: null, floaters: null, turnChip: null,
  endTurn: null, discardBtn: null,
};

export function grabUi() {
  ui.stage = $('stage');
  ui.foeCaptain = $('foe-captain'); ui.youCaptain = $('you-captain');
  ui.foeHand = $('foe-hand'); ui.youHand = $('you-hand');
  ui.foePlayed = $('foe-played'); ui.youPlayed = $('you-played');
  ui.foePiles = $('foe-piles'); ui.youPiles = $('you-piles');
  ui.comboRail = $('combo-rail'); ui.toast = $('toast'); ui.banner = $('banner');
  ui.floaters = $('floaters'); ui.turnChip = $('turn-chip');
  ui.endTurn = $('end-turn'); ui.discardBtn = $('discard-btn');
  return ui;
}

function suitVars(suitId) {
  return Object.entries(SUITS[suitId].vars).map(([k, v]) => `${k}:${v}`).join(';');
}

// One card face. size: 'face' (hand) or 'mini' (played on the table).
export function cardElement(cardId, { size = 'face', playable = false, unaffordable = false, discardTarget = false, keyHint = null } = {}) {
  const card = CARD_BY_ID[cardId];
  const el = document.createElement('div');
  el.className = `card ${size}${playable ? ' playable' : ''}${unaffordable ? ' unaffordable' : ''}${discardTarget ? ' discard-target' : ''}`;
  el.setAttribute('style', suitVars(card.suit));
  el.innerHTML = `
    <div class="inner">
      <div class="art">${creatureSvg(card.id)}</div>
      <div class="cname">${card.name}<small>${card.zh} · ${SUITS[card.suit].name} ${SUITS[card.suit].zh}</small></div>
      <div class="effect">${effectText(card)}</div>
    </div>
    <div class="cost">${card.cost}</div>
    <div class="suit-glyph">${SUITS[card.suit].glyph}</div>
    <div class="stat atk${card.atk === 0 ? ' zero' : ''}"><span class="ico">${SWORD_ICON}</span>${card.atk}</div>
    <div class="stat shd${card.shd === 0 ? ' zero' : ''}"><span class="ico">${SHIELD_ICON}</span>${card.shd}</div>
    ${keyHint ? `<div class="key-hint">${keyHint}</div>` : ''}`;
  return el;
}

export function cardBackElement() {
  const el = document.createElement('div');
  el.className = 'card back';
  el.innerHTML = '<div class="emblem">≋</div>';
  return el;
}

function energyOrbs(side) {
  const energy = side.energy;
  const total = Math.max(side.maxEnergy ?? TURN_ENERGY, energy);
  let html = '<span class="energy-label">ENERGY</span>';
  for (let i = 0; i < total; i++) {
    const cls = i >= energy ? 'orb spent' : i >= (side.maxEnergy ?? TURN_ENERGY) ? 'orb bonus' : 'orb';
    html += `<span class="${cls}"></span>`;
  }
  return html;
}

function captainHtml(who, side, intent) {
  const isFoe = who === 'foe';
  const name = isFoe ? 'CAPTAIN BRINE<small>雾海船长</small>' : 'YOU<small>潮汐猎手</small>';
  const hpPct = Math.max(0, (side.hp / MAX_HP) * 100);
  return `
    ${isFoe && intent ? `<div class="intent">${intent.label}</div>` : ''}
    <div class="portrait">${isFoe ? foePortraitSvg() : youPortraitSvg()}</div>
    <div class="who">
      <div class="name">${name}</div>
      <div class="hp-row">
        <span class="hp-heart">♥</span><span class="hp-num">${side.hp}</span>
        <div class="hp-bar"><div class="hp-fill${side.hp <= 6 ? ' low' : ''}" style="width:${hpPct}%"></div></div>
      </div>
      <span class="shield-badge${side.shield > 0 ? '' : ' off'}">⛨ ${side.shield} SHIELD</span>
      <div class="energy-row">${energyOrbs(side)}</div>
    </div>`;
}

function pilesHtml(side) {
  return `
    <div class="pile"><div class="stack"><span>≋</span></div>
      <div class="count">${side.deck.length}</div><div class="label">DECK 牌库</div></div>
    <div class="pile discard"><div class="stack"><span>✕</span></div>
      <div class="count">${side.discard.length}</div><div class="label">DISCARD 弃牌</div></div>`;
}

function fanTransform(index, count, spread, lift) {
  if (count <= 1) return '';
  const t = (index / (count - 1)) * 2 - 1; // -1 .. 1
  return `transform: rotate(${(t * spread).toFixed(2)}deg) translateY(${(Math.abs(t) * lift).toFixed(1)}px); z-index:${index + 1}`;
}

// Full dynamic re-render. opts: { intent, discardMode, dealtYou, dealtFoe }
export function renderAll(state, opts = {}) {
  const { intent = null, discardMode = false, dealtYou = 0, dealtFoe = 0 } = opts;
  ui.foeCaptain.innerHTML = captainHtml('foe', state.foe, intent);
  ui.youCaptain.innerHTML = captainHtml('you', state.you, null);
  ui.foeCaptain.classList.toggle('active', state.phase === 'foe');
  ui.youCaptain.classList.toggle('active', state.phase === 'you');
  ui.foePiles.innerHTML = pilesHtml(state.foe);
  ui.youPiles.innerHTML = pilesHtml(state.you);
  ui.turnChip.textContent = `TURN ${state.round}`;

  // Opponent hand: card backs, fanned.
  ui.foeHand.innerHTML = '';
  state.foe.hand.forEach((_, i) => {
    const slot = document.createElement('div');
    slot.className = 'slot' + (i >= state.foe.hand.length - dealtFoe ? ' dealt' : '');
    slot.setAttribute('style', fanTransform(i, state.foe.hand.length, 7, 10));
    slot.appendChild(cardBackElement());
    ui.foeHand.appendChild(slot);
  });

  // Player hand: faces, playable glow, keyboard hints.
  ui.youHand.innerHTML = '';
  state.you.hand.forEach((cardId, i) => {
    const card = CARD_BY_ID[cardId];
    const myTurn = state.phase === 'you' && !state.winner;
    const slot = document.createElement('div');
    slot.className = 'slot' + (i >= state.you.hand.length - dealtYou ? ' dealt' : '');
    slot.setAttribute('style', fanTransform(i, state.you.hand.length, 6, 8));
    slot.dataset.index = String(i);
    slot.appendChild(cardElement(cardId, {
      playable: myTurn && !discardMode && card.cost <= state.you.energy,
      unaffordable: myTurn && card.cost > state.you.energy,
      discardTarget: myTurn && discardMode,
      keyHint: myTurn ? String(i + 1) : null,
    }));
    ui.youHand.appendChild(slot);
  });

  // Played rows on the felt.
  for (const [row, side] of [[ui.foePlayed, state.foe], [ui.youPlayed, state.you]]) {
    row.innerHTML = '';
    side.played.forEach((cardId) => {
      const slot = document.createElement('div');
      slot.className = 'slot';
      slot.appendChild(cardElement(cardId, { size: 'mini' }));
      row.appendChild(slot);
    });
  }

  // Combo rail for whoever is acting.
  const actor = state.phase === 'foe' ? state.foe : state.you;
  const railTitle = state.phase === 'foe' ? 'BRINE COMBO' : 'YOUR COMBO';
  ui.comboRail.innerHTML = `<div class="rail-title">${railTitle}</div>` +
    Object.values(SUITS).map((suit) => {
      const played = actor.suitsPlayed[suit.id];
      const fired = actor.combosFired[suit.id];
      const cls = fired ? 'fired' : played === 1 ? 'armed' : '';
      const note = fired ? '✓' : played === 1 ? '1 more!' : '×2';
      return `<div class="combo-pip ${cls}" style="${suitVars(suit.id)}">
        <span class="glyph">${suit.glyph}</span>${suit.name} ${note}</div>`;
    }).join('');

  const myTurn = state.phase === 'you' && !state.winner;
  ui.endTurn.disabled = !myTurn;
  ui.discardBtn.disabled = !myTurn || state.you.discardedForEnergy || state.you.hand.length === 0;
  ui.discardBtn.classList.toggle('armed', discardMode);
}

// ---------- juice ----------
const ANCHORS = {
  foe: { x: 215, y: 66 }, you: { x: 215, y: 592 }, table: { x: 640, y: 330 },
};

export function floater(text, kind, anchor) {
  const { x, y } = ANCHORS[anchor] ?? ANCHORS.table;
  const el = document.createElement('div');
  el.className = `floater ${kind}`;
  el.textContent = text;
  el.style.left = `${x + (Math.random() * 36 - 18)}px`;
  el.style.top = `${y}px`;
  ui.floaters.appendChild(el);
  setTimeout(() => el.remove(), 1200);
}

let toastTimer = null;
export function toast(message, ms = 1900) {
  ui.toast.textContent = message;
  ui.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ui.toast.classList.remove('show'), ms);
}

export function banner(text) {
  ui.banner.textContent = text;
  ui.banner.classList.remove('show');
  void ui.banner.offsetWidth; // restart the animation
  ui.banner.classList.add('show');
}

export function shakeCaptain(who) {
  const el = who === 'foe' ? ui.foeCaptain : ui.youCaptain;
  el.classList.remove('shake');
  void el.offsetWidth;
  el.classList.add('shake');
}

// Title-screen dressing: hero creatures, suit legend, rising bubbles.
export function buildStatic() {
  document.getElementById('title-creatures').innerHTML =
    `<div class="tc">${creatureSvg('tidecaller-kraken')}</div>
     <div class="tc flip">${creatureSvg('reef-shark')}</div>`;
  document.getElementById('suit-legend').innerHTML = Object.values(SUITS).map((suit) =>
    `<div class="legend-chip" style="${suitVars(suit.id)}">
       <span class="glyph">${suit.glyph}</span>${suit.name} ${suit.zh} ×2 → ${suit.comboText}
     </div>`).join('');
  const bubbles = document.getElementById('bubbles');
  for (let i = 0; i < 26; i++) {
    const b = document.createElement('div');
    const size = 4 + Math.random() * 15;
    b.className = 'bubble';
    b.style.width = b.style.height = `${size}px`;
    b.style.left = `${Math.random() * 100}%`;
    b.style.animationDuration = `${9 + Math.random() * 13}s`;
    b.style.animationDelay = `${-Math.random() * 16}s`;
    bubbles.appendChild(b);
  }
}
