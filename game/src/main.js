// Tide Duel boot and turn choreography: input, AI pacing, event theatre.

import { SUITS } from './cards.js';
import {
  createGame, startTurn, playCard, discardForEnergy, endTurn,
} from './engine.js';
import { chooseAiAction, forecastIntent } from './ai.js';
import { grabUi, buildStatic, renderAll, floater, toast, banner, shakeCaptain } from './render.js';
import { creatureSvg } from './art.js';
import { sfx, setMuted, isMuted } from './audio.js';
import { applyShot } from './shots.js';

const ui = grabUi();
buildStatic();

const shotConfig = window.__SHOT__ ?? (() => {
  const q = new URLSearchParams(location.search);
  return q.get('shot') ? { name: q.get('shot'), seed: Number(q.get('seed') ?? 7) } : null;
})();

let state = createGame(shotConfig?.seed ?? ((Math.random() * 1e9) | 0));
let discardMode = false;
let busy = false;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Scale the fixed 1280x720 stage to fit the window, letterboxed.
function fitStage() {
  const scale = Math.min(innerWidth / 1280, innerHeight / 720);
  ui.stage.style.transform = `translate(-50%, -50%) scale(${scale})`;
}
addEventListener('resize', fitStage);
fitStage();

function render(opts = {}) {
  const intent = state.phase === 'you' && !state.winner ? forecastIntent(state) : null;
  renderAll(state, { intent, discardMode, ...opts });
}

// Turn engine events into floaters, shakes and sounds.
function present(events) {
  for (const ev of events) {
    if (ev.type === 'damage') {
      if (ev.through > 0) {
        floater(`-${ev.through}`, 'dmg', ev.target);
        shakeCaptain(ev.target);
        sfx.hit(ev.through >= 5);
      } else if (ev.blocked > 0) {
        floater('BLOCKED', 'info', ev.target);
        sfx.blocked();
      }
    } else if (ev.type === 'shield' && ev.amount > 0) {
      floater(`+${ev.amount} ⛨`, 'shd', ev.who);
      sfx.shield();
    } else if (ev.type === 'heal' && ev.amount > 0) {
      floater(`+${ev.amount} ♥`, 'heal', ev.who);
      sfx.heal();
    } else if (ev.type === 'energy') {
      floater(`+${ev.amount} ⚡`, 'info', ev.who);
    } else if (ev.type === 'combo') {
      const suit = SUITS[ev.suit];
      toast(`${suit.glyph} ${suit.name} combo! ${suit.comboText}.`);
      sfx.combo();
    } else if (ev.type === 'burn') {
      toast(ev.who === 'you' ? 'Hand full — a card washes away!' : 'Brine\'s hand is full — a card washes away!');
    } else if (ev.type === 'fatigue') {
      toast(ev.who === 'you' ? 'Your deck is empty — the deep bites!' : 'Brine\'s deck is empty — the deep bites!');
    } else if (ev.type === 'draw' && ev.who === 'you') {
      sfx.draw();
    }
  }
}

function showEnd() {
  const won = state.winner === 'you';
  const screen = document.getElementById('end-screen');
  screen.classList.toggle('defeat', !won);
  document.getElementById('end-creature').innerHTML =
    creatureSvg(won ? 'tidecaller-kraken' : 'dread-angler');
  document.getElementById('end-title').textContent = won ? 'VICTORY' : 'DEFEAT';
  document.getElementById('end-subtitle').textContent = won ? '胜利' : '败北';
  document.getElementById('end-line').textContent = won
    ? 'Captain Brine\'s colours sink beneath the waves. The reef is yours, hunter.'
    : 'The tide takes your colours down. Brine keeps the reef — this time.';
  const s = state.stats;
  document.getElementById('end-stats').innerHTML = [
    [state.round, 'TURNS 回合'],
    [s.damageDealt, 'DAMAGE 伤害'],
    [s.cardsPlayed, 'CARDS 出牌'],
    [s.combos, 'COMBOS 连携'],
  ].map(([v, k]) => `<div class="stat-box"><div class="v">${v}</div><div class="k">${k}</div></div>`).join('');
  screen.classList.remove('hidden');
  if (won) sfx.win(); else sfx.lose();
}

async function afterAction(events) {
  present(events);
  render();
  if (state.winner) {
    busy = true;
    await wait(950);
    showEnd();
    busy = false;
    return true;
  }
  return false;
}

async function playerPlay(index) {
  if (busy || state.phase !== 'you' || state.winner) return;
  if (discardMode) {
    const events = discardForEnergy(state, 'you', index);
    if (!events) return;
    discardMode = false;
    sfx.discard();
    toast('Overboard it goes: +1 energy.');
    await afterAction(events);
    return;
  }
  const events = playCard(state, 'you', index);
  if (!events) { toast('Not enough energy for that beast.'); return; }
  sfx.play();
  await afterAction(events);
}

async function aiTurn() {
  busy = true;
  await wait(650);
  let guard = 0;
  while (!state.winner && guard++ < 14) {
    const action = chooseAiAction(state);
    if (action.kind === 'end') break;
    if (action.kind === 'discard') {
      const events = discardForEnergy(state, 'foe', action.handIndex);
      sfx.discard();
      toast('Brine throws a card overboard for energy.');
      present(events ?? []);
      render();
      await wait(700);
      continue;
    }
    const events = playCard(state, 'foe', action.handIndex);
    if (!events) break;
    sfx.play();
    if (await afterAction(events)) return;
    await wait(820);
  }
  if (state.winner) { busy = false; return; }
  present(endTurn(state, 'foe'));
  const events = startTurn(state, 'you');
  banner('YOUR TURN');
  sfx.turn();
  render({ dealtYou: 1 });
  present(events);
  busy = false;
}

async function playerEndTurn() {
  if (busy || state.phase !== 'you' || state.winner) return;
  discardMode = false;
  present(endTurn(state, 'you'));
  const events = startTurn(state, 'foe');
  banner("BRINE'S TURN");
  render({ dealtFoe: 1 });
  present(events);
  await aiTurn();
}

function newGame() {
  state = createGame((Math.random() * 1e9) | 0);
  discardMode = false;
  document.getElementById('title-screen').classList.add('hidden');
  document.getElementById('end-screen').classList.add('hidden');
  startTurn(state, 'you', { firstTurn: true });
  banner('YOUR TURN');
  sfx.turn();
  render({ dealtYou: 5, dealtFoe: 5 });
  toast('Click a glowing card to play it. Two of a suit triggers a combo!', 3200);
}

// ---------- input ----------
ui.youHand.addEventListener('click', (e) => {
  const slot = e.target.closest('.slot');
  if (slot) playerPlay(Number(slot.dataset.index));
});
ui.endTurn.addEventListener('click', playerEndTurn);
ui.discardBtn.addEventListener('click', () => {
  if (busy || state.phase !== 'you') return;
  discardMode = !discardMode;
  toast(discardMode ? 'Pick a card to throw overboard for +1 energy.' : 'Discard cancelled.');
  render();
});
document.getElementById('start-btn').addEventListener('click', newGame);
document.getElementById('again-btn').addEventListener('click', newGame);
const muteBtn = document.getElementById('mute-btn');
muteBtn.addEventListener('click', () => {
  setMuted(!isMuted());
  muteBtn.classList.toggle('muted', isMuted());
});
addEventListener('keydown', (e) => {
  if (e.key >= '1' && e.key <= '7') playerPlay(Number(e.key) - 1);
  else if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault();
    if (!document.getElementById('title-screen').classList.contains('hidden')) newGame();
    else if (!document.getElementById('end-screen').classList.contains('hidden')) newGame();
    else playerEndTurn();
  } else if (e.key === 'd' || e.key === 'D') ui.discardBtn.click();
  else if (e.key === 'm' || e.key === 'M') muteBtn.click();
});

// ---------- boot ----------
if (shotConfig) {
  const { toast: shotToast } = applyShot(state, shotConfig.name);
  if (shotConfig.name !== 'title') {
    document.getElementById('title-screen').classList.add('hidden');
  }
  render();
  if (shotConfig.name === 'victory' || shotConfig.name === 'defeat') showEnd();
  if (shotToast) toast(shotToast, 60000);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    setTimeout(() => { window.__shotReady = true; }, 80);
  }));
} else {
  render();
}
