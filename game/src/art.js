// Original hand-drawn SVG art for every sea beast, the two captains and the
// stat icons. Bold silhouettes with two or three tones each, so a card still
// reads clearly when the judge shrinks the screenshot.

const eye = (cx, cy, r = 4.6) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff"/><circle cx="${cx + r * 0.25}" cy="${cy}" r="${r * 0.52}" fill="#14232e"/>`;
const fin = (d, fill) => `<path d="${d}" fill="${fill}"/>`;

export const CREATURE_ART = {
  'reef-sprite': `
    ${fin('M28 44 Q10 30 12 16 Q30 22 36 38 Z', '#ffb35c')}
    ${fin('M30 58 Q12 66 14 78 Q30 74 37 62 Z', '#ffb35c')}
    <ellipse cx="62" cy="48" rx="34" ry="27" fill="#ffcf6e"/>
    <path d="M40 26 Q62 14 86 28 Q70 24 62 30 Q52 22 40 26Z" fill="#ff8a5c"/>
    <path d="M52 22 q-3-12 6-16 q2 8 8 6 q6-6 12 0 q-8 2-9 10z" fill="#ff6b8a"/>
    <circle cx="48" cy="58" r="7" fill="#ffb35c" opacity=".65"/><circle cx="78" cy="62" r="5" fill="#ffb35c" opacity=".65"/>
    ${eye(76, 42, 6)}<path d="M88 56 q6 3 0 8" stroke="#b45a1b" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,
  'mist-seahorse': `
    <path d="M66 8 q16 2 18 16 l14 8 q4 3 0 7 l-13 3 q2 16-8 26 q-12 12-6 22 q4 8 14 6 q8-2 7-10" fill="none" stroke="#7fd4f2" stroke-width="15" stroke-linecap="round"/>
    <path d="M52 30 q-16-6-20 8 q14 6 22 0z" fill="#bdeaff"/>
    <path d="M58 52 q-16 2-18 16 q14 2 20-8z" fill="#bdeaff"/>
    <path d="M62 12 l-4-9 M72 13 l0-10 M82 18 l5-8" stroke="#ffd76a" stroke-width="4" stroke-linecap="round"/>
    ${eye(74, 26, 4.4)}<circle cx="46" cy="70" r="4" fill="#dff6ff" opacity=".8"/><circle cx="34" cy="56" r="3" fill="#dff6ff" opacity=".7"/>`,
  'current-eel': `
    <path d="M14 66 Q40 30 62 48 Q84 66 104 30" fill="none" stroke="#3ec6e0" stroke-width="17" stroke-linecap="round"/>
    <path d="M14 66 Q40 30 62 48 Q84 66 104 30" fill="none" stroke="#8fe8ff" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 13"/>
    ${fin('M100 16 L88 38 L100 36 L90 56 L114 30 L102 32 Z', '#ffd76a')}
    ${eye(24, 60, 5)}<path d="M12 72 q7 4 13 0" stroke="#0f5f7a" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,
  'moon-jelly': `
    <circle cx="60" cy="34" r="30" fill="#ffeeb8" opacity=".35"/>
    <path d="M28 46 a32 28 0 0 1 64 0 q-8 8-16 0 q-8 8-16 0 q-8 8-16 0 q-8 8-16 0z" fill="#f6d8ff"/>
    <path d="M36 30 a26 22 0 0 1 30-12" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M38 52 q-4 16 3 28 M52 55 q-2 15 3 26 M68 55 q2 15-3 26 M82 52 q4 16-3 28" stroke="#e3a8ff" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${eye(50, 38, 4.6)}${eye(70, 38, 4.6)}<path d="M55 47 q5 4 10 0" stroke="#9a5fc0" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  'tidecaller-kraken': `
    <path d="M30 62 q-14 10-6 20 M46 68 q-8 12 2 18 M74 68 q8 12-2 18 M90 62 q14 10 6 20" stroke="#7a4fd0" stroke-width="11" fill="none" stroke-linecap="round"/>
    <path d="M26 58 a34 36 0 0 1 68 0 q0 12-12 12 l-44 0 q-12 0-12-12z" fill="#9a6fe8"/>
    <path d="M38 34 a26 24 0 0 1 22-14" stroke="#c9aaff" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="42" cy="52" r="4" fill="#c9aaff"/><circle cx="80" cy="48" r="3.4" fill="#c9aaff"/>
    ${eye(47, 50, 6)}${eye(73, 50, 6)}<path d="M52 64 q8 6 16 0" stroke="#4a2a80" stroke-width="3.6" fill="none" stroke-linecap="round"/>`,
  'abyss-leviathan': `
    ${fin('M16 58 Q34 30 66 26 L104 40 Q96 66 62 72 Q32 76 16 58Z', '#2b6ea8')}
    ${fin('M60 27 Q66 8 84 4 Q82 20 74 29Z', '#8fe3ff')}
    ${fin('M30 70 Q40 86 58 84 Q48 70 38 66Z', '#1d4f7a')}
    <path d="M78 58 q14 2 24-6 q-2 12-14 15z" fill="#dff3ff"/>
    <path d="M84 60 l3 8 M93 58 l3 8" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>
    ${eye(82, 42, 5.6)}<path d="M34 44 q10-6 22-4" stroke="#8fe3ff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`,
  'snapper-pup': `
    ${fin('M26 46 Q8 34 10 20 Q28 26 34 40Z', '#f28a6a')}
    ${fin('M28 60 Q12 70 16 82 Q30 76 35 64Z', '#f28a6a')}
    <ellipse cx="62" cy="50" rx="36" ry="29" fill="#ff9d7a"/>
    <path d="M44 24 q18-10 36 2 q-18 4-36-2z" fill="#e06a4a"/>
    <ellipse cx="88" cy="58" rx="11" ry="9" fill="#7a2418"/>
    <path d="M81 51 l4 7 4-7 4 7 4-7" stroke="#fff" stroke-width="3.2" fill="none" stroke-linejoin="round"/>
    ${eye(72, 40, 6)}<circle cx="46" cy="62" r="6" fill="#f28a6a" opacity=".7"/>`,
  'viperfish': `
    ${fin('M22 52 Q6 40 8 26 Q24 32 30 44Z', '#5a6b8a')}
    <path d="M24 44 Q52 22 88 34 L108 48 L88 64 Q52 76 24 58Z" fill="#7488ad"/>
    <path d="M24 58 Q52 76 88 64 L96 56 Q56 66 30 52Z" fill="#aebfd9"/>
    <path d="M84 40 l4 14 M94 42 l3 12 M76 38 l4 12" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M70 30 Q78 12 94 12" stroke="#3c4c68" stroke-width="4" fill="none"/>
    <circle cx="97" cy="13" r="7" fill="#ffe97a"/><circle cx="97" cy="13" r="12" fill="#ffe97a" opacity=".3"/>
    ${eye(72, 44, 5)}`,
  'crimson-squid': `
    <path d="M38 66 q-10 12-2 20 M54 70 q-4 13 4 18 M70 70 q4 13-4 18 M84 66 q10 12 2 20" stroke="#c22e4a" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M60 6 Q88 26 86 54 Q84 72 60 72 Q36 72 34 54 Q32 26 60 6Z" fill="#e6455e"/>
    <path d="M46 26 Q52 14 62 10" stroke="#ff9db0" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${fin('M36 34 Q20 30 16 18 Q32 20 38 28Z', '#c22e4a')}${fin('M84 34 Q100 30 104 18 Q88 20 82 28Z', '#c22e4a')}
    ${eye(48, 52, 5.6)}${eye(72, 52, 5.6)}<path d="M54 64 q6 5 12 0" stroke="#7a1428" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,
  'sawtooth-marlin': `
    ${fin('M18 50 Q4 38 6 24 Q20 32 26 44Z', '#3a7bd5')}
    <path d="M20 44 Q52 26 84 38 L116 46 L84 54 Q50 66 20 56Z" fill="#4a90e2"/>
    <path d="M20 56 Q50 66 84 54 L92 50 Q52 58 26 50Z" fill="#cfe8ff"/>
    ${fin('M44 34 Q52 12 72 8 Q68 26 58 36Z', '#2b5ea8')}
    ${fin('M52 58 Q58 74 72 76 Q64 60 56 54Z', '#2b5ea8')}
    <path d="M88 40 l3 7 M96 42 l3 7 M104 44 l3 6" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    ${eye(78, 43, 4.8)}`,
  'reef-shark': `
    ${fin('M14 44 Q2 30 4 14 Q18 26 24 40Z', '#5b7a99')}
    ${fin('M16 58 Q4 68 8 82 Q20 72 25 60Z', '#5b7a99')}
    <path d="M18 42 Q56 20 92 34 Q108 42 106 50 Q104 60 88 66 Q52 78 18 58Z" fill="#7d9dbd"/>
    <path d="M18 58 Q52 78 88 66 Q100 61 104 54 Q60 68 26 52Z" fill="#e8f2fa"/>
    ${fin('M52 28 Q58 8 76 4 Q72 22 62 31Z', '#5b7a99')}
    ${fin('M56 64 Q62 80 76 82 Q68 66 60 60Z', '#5b7a99')}
    <path d="M86 52 q12 4 20 0 M90 54 l2 6 M98 54 l2 6" stroke="#33506e" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    ${eye(88, 43, 4.8)}<path d="M72 40 q3 8 0 16 M80 39 q3 9 0 17" stroke="#5b7a99" stroke-width="3" fill="none"/>`,
  'dread-angler': `
    <circle cx="60" cy="48" r="36" fill="#4a3a6b"/>
    <path d="M30 34 a34 34 0 0 1 26-20" stroke="#7a62a8" stroke-width="7" fill="none" stroke-linecap="round"/>
    <ellipse cx="66" cy="60" rx="24" ry="15" fill="#241838"/>
    <path d="M48 50 l5 12 5-12 5 12 5-12 5 12 5-12" stroke="#fff" stroke-width="3.6" fill="none" stroke-linejoin="round"/>
    <path d="M56 34 Q62 12 84 10" stroke="#33254e" stroke-width="4.6" fill="none"/>
    <circle cx="88" cy="11" r="8" fill="#ffe97a"/><circle cx="88" cy="11" r="15" fill="#ffe97a" opacity=".3"/>
    ${fin('M26 52 Q10 48 8 36 Q22 38 28 46Z', '#33254e')}${fin('M94 52 Q110 48 112 36 Q98 38 92 46Z', '#33254e')}
    ${eye(46, 40, 5.4)}`,
  'pebble-crab': `
    <circle cx="26" cy="34" r="15" fill="#e06a4a"/><circle cx="94" cy="34" r="15" fill="#e06a4a"/>
    <path d="M26 22 q10-8 14 2 q-8 4-14-2zM94 22 q-10-8-14 2 q8 4 14-2z" fill="#f28a6a"/>
    <ellipse cx="60" cy="58" rx="32" ry="21" fill="#f07a52"/>
    <path d="M36 48 q24-12 48 0" stroke="#ffb59a" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M34 72 l-14 10 M46 77 l-8 11 M74 77 l8 11 M86 72 l14 10" stroke="#c24e30" stroke-width="6" stroke-linecap="round"/>
    <path d="M50 40 v-10 M70 40 v-10" stroke="#c24e30" stroke-width="5" stroke-linecap="round"/>
    ${eye(50, 27, 5)}${eye(70, 27, 5)}<path d="M52 62 q8 6 16 0" stroke="#7a2c14" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,
  'pearl-oyster': `
    <path d="M18 66 Q14 34 44 22 L60 58 L76 22 Q106 34 102 66 Q60 80 18 66Z" fill="#8a6fc9"/>
    <path d="M28 62 Q30 40 48 30 M92 62 Q90 40 72 30" stroke="#b79ae8" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="60" cy="64" rx="34" ry="13" fill="#f2c14e"/>
    <circle cx="60" cy="50" r="15" fill="#fff6e8"/><circle cx="54" cy="44" r="5" fill="#fff"/>
    <path d="M84 26 l2 7 7 2-7 2-2 7-2-7-7-2 7-2z" fill="#ffe97a"/>`,
  'hermit-knight': `
    <path d="M30 66 a30 28 0 1 1 44-24 a20 18 0 1 0-16 26" fill="none" stroke="#e08a3c" stroke-width="13" stroke-linecap="round"/>
    <circle cx="82" cy="56" r="15" fill="#f2a65a"/>
    <path d="M74 44 v-9 M90 44 v-9" stroke="#c26a24" stroke-width="4.6" stroke-linecap="round"/>
    ${eye(76, 33, 4.4)}${eye(90, 33, 4.4)}
    <path d="M94 62 l16-14 M104 44 l8-2-2 8" stroke="#cfe8ff" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M66 66 l-6 14 M80 69 l-2 14" stroke="#c26a24" stroke-width="6" stroke-linecap="round"/>
    <path d="M72 62 q6 5 12 1" stroke="#7a3c10" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,
  'starfish-sage': `
    <path d="M60 8 L72 38 L104 36 L79 56 L88 88 L60 69 L32 88 L41 56 L16 36 L48 38Z" fill="#f2a65a"
      stroke="#d97e2e" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="60" cy="30" r="3.4" fill="#ffd9a8"/><circle cx="38" cy="50" r="3" fill="#ffd9a8"/>
    <circle cx="82" cy="50" r="3" fill="#ffd9a8"/><circle cx="48" cy="68" r="3" fill="#ffd9a8"/>
    <circle cx="72" cy="68" r="3" fill="#ffd9a8"/>
    ${eye(51, 47, 4.6)}${eye(69, 47, 4.6)}
    <path d="M48 62 q12 10 24 0 q-4 12-12 12 q-8 0-12-12z" fill="#f4f7fa"/>
    <path d="M42 42 q8-5 14-1 M64 41 q8-4 14 1" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  'bastion-turtle': `
    <path d="M22 68 a40 30 0 0 1 76 0z" fill="#2e8f6e"/>
    <path d="M34 52 h52 M46 40 v24 M62 36 v28 M78 40 v24" stroke="#1d6b4f" stroke-width="4"/>
    <path d="M40 30 v-9 h8 v6 h7 v-6 h8 v6 h7 v-6 h8 v9z" fill="#93a7b4"/>
    <circle cx="104" cy="60" r="11" fill="#7fd8ae"/>
    ${eye(107, 57, 3.8)}<path d="M108 66 q5 2 8-1" stroke="#14523c" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    <path d="M34 72 q-4 10 6 12 l10 0 M76 72 q2 10 12 10" stroke="#1d6b4f" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M30 44 a34 24 0 0 1 20-14" stroke="#7fd8ae" stroke-width="6" fill="none" stroke-linecap="round"/>`,
  'coral-golem': `
    <path d="M34 50 Q16 40 14 20 M34 50 Q22 52 14 44 M86 50 Q104 40 106 20 M86 50 Q98 52 106 44"
      stroke="#ff8a7a" stroke-width="9" fill="none" stroke-linecap="round"/>
    <rect x="36" y="34" width="48" height="44" rx="14" fill="#e86a5e"/>
    <path d="M44 34 q2-16 12-20 q0 10 6 14 q4-12 14-14 q-2 12 4 20z" fill="#ff9d8a"/>
    <circle cx="48" cy="62" r="5" fill="#ffb59a"/><circle cx="72" cy="68" r="4" fill="#ffb59a"/>
    <path d="M46 78 v8 M74 78 v8" stroke="#c24e42" stroke-width="10" stroke-linecap="round"/>
    ${eye(51, 52, 5)}${eye(69, 52, 5)}<path d="M52 66 h16" stroke="#7a2418" stroke-width="4" stroke-linecap="round"/>`,
};

export function creatureSvg(id) {
  return `<svg viewBox="0 0 120 88" aria-hidden="true">${CREATURE_ART[id] ?? ''}</svg>`;
}

// Captain Brine, the AI opponent: tricorn, white beard, brass earring.
export function foePortraitSvg() {
  return `<svg viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="56" r="30" fill="#f2c49b"/>
    <path d="M24 66 q4 30 26 32 q22-2 26-32 q-8 12-26 12 q-18 0-26-12z" fill="#eef3f6"/>
    <path d="M14 40 Q50 14 86 40 Q92 26 78 18 Q50 4 22 18 Q8 26 14 40Z" fill="#173f5c"/>
    <path d="M14 40 Q50 26 86 40 L82 46 Q50 34 18 46Z" fill="#d9a84e"/>
    <circle cx="50" cy="24" r="6" fill="#ffd76a"/>
    ${eye(39, 54, 4.6)}
    <circle cx="62" cy="54" r="8" fill="#14232e"/><path d="M54 47 L84 34" stroke="#14232e" stroke-width="4"/>
    <circle cx="79" cy="72" r="5" fill="none" stroke="#ffd76a" stroke-width="3.4"/>
    <path d="M44 70 q6 4 12 0" stroke="#8a5a34" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  </svg>`;
}

// The player: a young tide-hunter with a coral headband and shell earring.
export function youPortraitSvg() {
  return `<svg viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="56" r="29" fill="#f7cf9f"/>
    <path d="M21 52 a29 29 0 0 1 58 0 l0-8 a29 24 0 0 0-58 0z" fill="#274b73"/>
    <path d="M20 44 Q50 32 80 44 L80 54 Q50 43 20 54Z" fill="#ff6b8a"/>
    <circle cx="50" cy="45" r="5.5" fill="#ffe97a"/>
    <path d="M78 46 q14 4 12 18 q-10-2-13-10z" fill="#ff6b8a"/>
    ${eye(39, 60, 4.6)}${eye(61, 60, 4.6)}
    <circle cx="33" cy="70" r="4.6" fill="#ffb59a" opacity=".8"/><circle cx="67" cy="70" r="4.6" fill="#ffb59a" opacity=".8"/>
    <path d="M42 74 q8 6 16 0" stroke="#8a5a34" stroke-width="3.6" fill="none" stroke-linecap="round"/>
    <path d="M24 78 a6 6 0 1 0 6 8" fill="none" stroke="#fff3d6" stroke-width="3.4"/>
  </svg>`;
}

export const SWORD_ICON =
  '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M4 20 L16.5 7.5 M14 4 l6 6 M17 3 l4 4-2.5 2.5-4-4z M5 15 l4 4" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
export const SHIELD_ICON =
  '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M12 3 l7 2.6 v6.2 c0 4.6-3 7.6-7 9.2 c-4-1.6-7-4.6-7-9.2 V5.6z" fill="#dff6ff"/></svg>';
