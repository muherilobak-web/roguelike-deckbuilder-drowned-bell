// The Drowned Bell — hand-drawn SVG art: icons, hero, enemies, scenery.
window.DB = window.DB || {};

const P = {
  brass:"#e8b34b", brassD:"#9a6b1e", amber:"#ffb347", teal:"#2dd4bf", deep:"#062a33",
  coral:"#ff6b5e", coralD:"#c23b31", bone:"#e8e3d3", ink:"#0b1c22", glow:"#ffe9a8",
};

DB.icon = function (name, size) {
  size = size || 22;
  const paths = {
    sword:`<path d="M4 20 L16 8 M14 4 l6 6 -3 1 -4-4z" stroke="${P.bone}" stroke-width="2.4" fill="${P.brass}" stroke-linejoin="round"/><path d="M3 17 l4 4" stroke="${P.brass}" stroke-width="3" stroke-linecap="round"/>`,
    shield:`<path d="M12 2 L20 5 V12 C20 18 16 21 12 22 C8 21 4 18 4 12 V5 Z" fill="#3a7ca5" stroke="${P.bone}" stroke-width="1.6"/><path d="M12 5 V19" stroke="${P.bone}" stroke-width="1.4" opacity=".6"/>`,
    flame:`<path d="M12 2 C14 7 19 9 19 15 a7 7 0 1 1 -14 0 C5 10 9 8 10 5 C11 7 12 8 13 8 C12 6 12 4 12 2Z" fill="#ff8a3d" stroke="#ffd166" stroke-width="1.2"/>`,
    drop:`<path d="M12 2 C12 2 5 11 5 15 a7 7 0 0 0 14 0 C19 11 12 2 12 2Z" fill="#7ee787" stroke="#2f9e44" stroke-width="1.4"/>`,
    bolt:`<path d="M13 2 L4 14 H11 L9 22 L20 9 H13 Z" fill="#ffe066" stroke="#e8b34b" stroke-width="1.2" stroke-linejoin="round"/>`,
    heart:`<path d="M12 21 C5 15 3 11 3 8 a5 5 0 0 1 9-3 a5 5 0 0 1 9 3 c0 3-2 7-9 13Z" fill="${P.coral}" stroke="#ffd6d1" stroke-width="1.2"/>`,
    coin:`<circle cx="12" cy="12" r="9" fill="${P.brass}" stroke="#ffe9a8" stroke-width="2"/><circle cx="12" cy="12" r="5" fill="none" stroke="${P.brassD}" stroke-width="1.6"/>`,
    bell:`<path d="M12 3 a7 7 0 0 1 7 7 c0 5 2 6 2 6 H3 s2-1 2-6 a7 7 0 0 1 7-7Z" fill="${P.brass}" stroke="#ffe9a8" stroke-width="1.4"/><circle cx="12" cy="20" r="2.2" fill="${P.amber}"/>`,
    eye:`<path d="M2 12 C6 5 18 5 22 12 C18 19 6 19 2 12Z" fill="${P.bone}"/><circle cx="12" cy="12" r="4" fill="${P.coralD}"/>`,
    skull:`<path d="M12 3 a8 8 0 0 1 8 8 c0 3-2 4-2 7 H6 c0-3-2-4-2-7 a8 8 0 0 1 8-8Z" fill="${P.bone}"/><circle cx="8.5" cy="12" r="2" fill="${P.ink}"/><circle cx="15.5" cy="12" r="2" fill="${P.ink}"/>`,
    up:`<path d="M12 3 L20 13 H15 V21 H9 V13 H4 Z" fill="#7ee787" stroke="#d3f9d8" stroke-width="1.2" stroke-linejoin="round"/>`,
    down:`<path d="M12 21 L4 11 H9 V3 H15 V11 H20 Z" fill="#b197fc" stroke="#e5dbff" stroke-width="1.2" stroke-linejoin="round"/>`,
    weak:`<path d="M6 3 q6 6 0 9 q-6 3 0 9 M18 3 q-6 6 0 9 q6 3 0 9" stroke="#b197fc" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    vuln:`<path d="M12 2 L14 9 L21 9 L15.5 13.5 L17.5 21 L12 16.5 L6.5 21 L8.5 13.5 L3 9 L10 9Z" fill="#ffa8a8" stroke="${P.coralD}" stroke-width="1.2" stroke-linejoin="round"/>`,
    regen:`<path d="M12 3 V21 M5 10 H19" stroke="#69db7c" stroke-width="4" stroke-linecap="round"/>`,
    key:`<circle cx="8" cy="8" r="5" fill="none" stroke="${P.brass}" stroke-width="3"/><path d="M12 12 L21 21 M17 17 l3-3 M14 20 l3-3" stroke="${P.brass}" stroke-width="3" stroke-linecap="round"/>`,
    pearl:`<circle cx="12" cy="13" r="7" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5"/><circle cx="9.5" cy="10.5" r="2" fill="#fff"/>`,
    gauge:`<circle cx="12" cy="13" r="9" fill="${P.deep}" stroke="${P.brass}" stroke-width="2.4"/><path d="M12 13 L17 8" stroke="${P.coral}" stroke-width="2.4" stroke-linecap="round"/><path d="M9 4 h6" stroke="${P.brass}" stroke-width="3" stroke-linecap="round"/>`,
    book:`<path d="M5 3 h13 a1 1 0 0 1 1 1 v17 H6 a1 1 0 0 1 -1-1Z" fill="#8a5a2b" stroke="${P.brass}" stroke-width="1.4"/><path d="M5 18 h14" stroke="${P.brass}" stroke-width="1.4"/>`,
    coral:`<path d="M12 22 V12 M12 15 C8 13 6 10 6 6 M12 13 C16 11 18 8 18 4 M6 10 C4 9 3 7 3 5 M18 8 c2-1 3-3 3-5" stroke="${P.coral}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    bottle:`<path d="M10 2 h4 v5 l3 4 v9 a2 2 0 0 1 -2 2 H9 a2 2 0 0 1 -2-2 v-9 l3-4Z" fill="#74c0fc" stroke="#d0ebff" stroke-width="1.4"/>`,
    compass:`<circle cx="12" cy="12" r="9" fill="${P.deep}" stroke="${P.brass}" stroke-width="2.2"/><path d="M16 8 L13.5 13.5 L8 16 L10.5 10.5Z" fill="${P.coral}"/>`,
    shell:`<path d="M12 21 C5 18 3 12 6 7 C9 3 15 3 18 7 C21 12 19 18 12 21Z" fill="#f3c6a5" stroke="#e8a87c" stroke-width="1.4"/><path d="M12 21 V6 M7 18 C9 13 9 9 8 6 M17 18 C15 13 15 9 16 6" stroke="#e8a87c" stroke-width="1.3" fill="none"/>`,
    campfire:`<path d="M4 20 L20 14 M4 14 L20 20" stroke="#8a5a2b" stroke-width="3" stroke-linecap="round"/><path d="M12 3 C14 7 17 8 17 12 a5 5 0 1 1 -10 0 C7 9 10 7 12 3Z" fill="#ff8a3d"/>`,
    chest:`<path d="M3 10 a9 6 0 0 1 18 0Z" fill="#8a5a2b" stroke="${P.brass}" stroke-width="1.4"/><rect x="3" y="10" width="18" height="9" fill="#6d4520" stroke="${P.brass}" stroke-width="1.4"/><rect x="10" y="9" width="4" height="5" fill="${P.brass}"/>`,
    question:`<circle cx="12" cy="12" r="10" fill="#155e63" stroke="${P.teal}" stroke-width="1.6"/><text x="12" y="17" text-anchor="middle" font-size="14" font-weight="bold" fill="${P.bone}" font-family="Georgia,serif">?</text>`,
    crown:`<path d="M3 18 L5 7 L10 12 L12 5 L14 12 L19 7 L21 18Z" fill="${P.brass}" stroke="#ffe9a8" stroke-width="1.2" stroke-linejoin="round"/>`,
  };
  if (name.startsWith("flask-")) {
    const col = { "flask-red":"#ff6b5e","flask-blue":"#4dabf7","flask-gold":"#ffd43b","flask-green":"#69db7c","flask-orange":"#ff922b" }[name];
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="M10 2 h4 M11 2 v6 L6 18 a3 3 0 0 0 3 4 h6 a3 3 0 0 0 3-4 L13 8 V2" fill="${col}" stroke="#fff3" stroke-width="1.4" stroke-linejoin="round"/><circle cx="10" cy="16" r="1.6" fill="#ffffff88"/><circle cx="14" cy="13" r="1.1" fill="#ffffff88"/></svg>`;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24">${paths[name] || paths.question}</svg>`;
};

// Small painted scene used on card faces, per art key.
DB.cardArt = function (key) {
  const scenes = {
    harpoon:`<path d="M20 78 L96 18" stroke="#d8cfb8" stroke-width="5" stroke-linecap="round"/><path d="M96 18 l-16 2 8 8z" fill="${P.brass}"/><path d="M20 78 q30 -18 60 -34" stroke="${P.teal}" stroke-width="3" fill="none" opacity=".7"/>`,
    shield:`<path d="M60 10 L96 22 V52 C96 74 80 86 60 92 C40 86 24 74 24 52 V22Z" fill="#2f6d94" stroke="${P.brass}" stroke-width="4"/><path d="M60 20 V82 M34 32 q26 10 52 0" stroke="#9fd8ef" stroke-width="3" fill="none" opacity=".8"/>`,
    wave:`<path d="M6 66 C26 34 44 30 62 44 C80 58 92 40 114 30 L114 92 L6 92Z" fill="#147d8a"/><path d="M6 66 C26 34 44 30 62 44" stroke="#a5f3fc" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="96" cy="24" r="5" fill="#cffafe"/><circle cx="82" cy="16" r="3.5" fill="#cffafe"/>`,
    net:`<path d="M14 14 L106 14 L88 88 L32 88Z" fill="#ffffff14" stroke="#d8cfb8" stroke-width="2.5"/><path d="M32 14 L44 88 M60 14 L60 88 M88 14 L76 88 M20 38 H100 M26 62 H94" stroke="#d8cfb8" stroke-width="1.6" opacity=".8"/><circle cx="60" cy="52" r="9" fill="${P.coral}"/>`,
    flame:`<path d="M60 6 C70 26 92 34 92 58 a32 32 0 1 1 -64 0 C28 38 46 30 50 16 C54 24 58 27 62 27 C58 20 58 12 60 6Z" fill="#ff8a3d"/><path d="M60 40 C66 50 74 54 74 64 a14 14 0 1 1 -28 0 C46 54 56 50 60 40Z" fill="#ffd166"/>`,
    shell:`<path d="M60 90 C28 78 16 50 30 28 C42 10 78 10 90 28 C104 50 92 78 60 90Z" fill="#e8a87c"/><path d="M60 90 V22 M38 82 C46 60 46 38 42 24 M82 82 C74 60 74 38 78 24" stroke="#b96f45" stroke-width="4" fill="none"/>`,
    bubbles:`<circle cx="40" cy="62" r="17" fill="#a5f3fc33" stroke="#cffafe" stroke-width="3"/><circle cx="74" cy="42" r="13" fill="#a5f3fc33" stroke="#cffafe" stroke-width="3"/><circle cx="88" cy="72" r="9" fill="#a5f3fc33" stroke="#cffafe" stroke-width="2.5"/><circle cx="34" cy="56" r="4" fill="#fff"/>`,
    bolt:`<path d="M68 4 L30 56 H56 L46 96 L92 40 H64Z" fill="#ffe066" stroke="#e8b34b" stroke-width="3" stroke-linejoin="round"/>`,
    kelp:`<path d="M34 94 C24 66 44 52 34 24 M60 94 C50 60 72 48 60 12 M86 94 C76 66 96 54 86 28" stroke="#2f9e44" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M34 94 C24 66 44 52 34 24 M60 94 C50 60 72 48 60 12" stroke="#69db7c" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    anchor:`<circle cx="60" cy="16" r="9" fill="none" stroke="${P.brass}" stroke-width="5"/><path d="M60 25 V84 M34 44 H86 M24 62 C24 82 40 90 60 90 C80 90 96 82 96 62 M24 62 l-6 -12 M24 62 l13 -3 M96 62 l6 -12 M96 62 l-13 -3" stroke="${P.brass}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    drop:`<path d="M60 6 C60 6 28 48 28 66 a32 32 0 0 0 64 0 C92 48 60 6 60 6Z" fill="#51cf66"/><path d="M46 62 a14 14 0 0 0 12 16" stroke="#d3f9d8" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    helm:`<circle cx="60" cy="48" r="34" fill="${P.brass}"/><circle cx="60" cy="48" r="34" fill="none" stroke="${P.brassD}" stroke-width="4"/><circle cx="60" cy="48" r="17" fill="#0e3a47" stroke="${P.brassD}" stroke-width="4"/><path d="M30 78 h60 l6 14 H24Z" fill="${P.brassD}"/><circle cx="38" cy="30" r="4" fill="${P.brassD}"/><circle cx="82" cy="30" r="4" fill="${P.brassD}"/>`,
    bell:`<path d="M60 12 a34 34 0 0 1 34 34 c0 22 8 28 8 28 H18 s8-6 8-28 a34 34 0 0 1 34-34Z" fill="${P.brass}"/><path d="M34 34 a26 26 0 0 1 14-14" stroke="#ffe9a8" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="60" cy="86" r="8" fill="${P.amber}"/><path d="M14 30 q-8 22 2 40 M106 30 q8 22-2 40" stroke="${P.teal}" stroke-width="4" fill="none" opacity=".8"/>`,
    hooks:`<path d="M38 12 V58 a16 16 0 0 0 32 0 M82 12 V58 a16 16 0 0 1 -32 0" stroke="#d8cfb8" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M38 12 l-8 12 M82 12 l8 12" stroke="${P.brass}" stroke-width="5" stroke-linecap="round"/>`,
    coin:`<circle cx="48" cy="52" r="30" fill="${P.brass}" stroke="#ffe9a8" stroke-width="4"/><circle cx="80" cy="66" r="22" fill="#d99a2b" stroke="#ffe9a8" stroke-width="3"/><path d="M48 38 v28 M40 44 q8-6 16 0 M40 60 q8 6 16 0" stroke="${P.brassD}" stroke-width="4" fill="none"/>`,
  };
  return `<svg viewBox="0 0 120 100" preserveAspectRatio="xMidYMid slice">${scenes[key] || scenes.wave}</svg>`;
};

// Hero: brass-helmet bell-diver.
DB.heroArt = function () {
  return `<svg viewBox="0 0 200 240">
    <ellipse cx="100" cy="226" rx="62" ry="12" fill="#000" opacity=".35"/>
    <path d="M62 118 q-30 26 -34 66 l20 8 q8-36 26-52Z" fill="#14505e"/>
    <path d="M138 118 q34 20 44 54 l-18 10 q-12-32-34-46Z" fill="#14505e"/>
    <path d="M66 108 h68 l10 78 q-44 14 -88 0Z" fill="#1a6a7a"/>
    <path d="M66 108 h68 l3 26 H63Z" fill="#0f4552"/>
    <rect x="58" y="150" width="84" height="14" rx="4" fill="#6d4520"/>
    <rect x="92" y="150" width="16" height="14" fill="${P.brass}"/>
    <path d="M74 186 l-8 40 h24 l6-38Z" fill="#0f4552"/><path d="M126 186 l8 40 h-24 l-6-38Z" fill="#0f4552"/>
    <path d="M58 226 h34 v10 H52Z M108 226 h34 l6 10 h-40Z" fill="${P.brassD}"/>
    <path d="M150 96 L196 40" stroke="#d8cfb8" stroke-width="6" stroke-linecap="round"/>
    <path d="M196 40 l-20 1 9 12z" fill="${P.brass}"/>
    <circle cx="100" cy="62" r="46" fill="${P.brass}"/>
    <circle cx="100" cy="62" r="46" fill="none" stroke="${P.brassD}" stroke-width="5"/>
    <circle cx="100" cy="62" r="25" fill="#0a2e3a" stroke="${P.brassD}" stroke-width="5"/>
    <circle cx="91" cy="56" r="4.5" fill="${P.glow}"/><circle cx="109" cy="56" r="4.5" fill="${P.glow}"/>
    <path d="M88 76 q12 7 24 0" stroke="${P.teal}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M66 34 a40 40 0 0 1 22-16" stroke="#ffe9a8" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="62" cy="44" r="5" fill="${P.brassD}"/><circle cx="138" cy="44" r="5" fill="${P.brassD}"/>
    <circle cx="58" cy="84" r="5" fill="${P.brassD}"/><circle cx="142" cy="84" r="5" fill="${P.brassD}"/>
    <path d="M56 104 h88 l8 14 H48Z" fill="${P.brassD}"/>
    <path d="M100 16 q4-14 18-16" stroke="#8a5a2b" stroke-width="5" fill="none"/>
    <circle cx="40" cy="60" r="6" fill="#cffafe" opacity=".8"/><circle cx="160" cy="86" r="4" fill="#cffafe" opacity=".7"/><circle cx="30" cy="120" r="4" fill="#cffafe" opacity=".6"/>
  </svg>`;
};

// Enemy silhouettes with painted detail.
DB.enemyArt = function (key) {
  const A = {
    jelly:`<ellipse cx="100" cy="228" rx="52" ry="10" fill="#000" opacity=".3"/>
      <path d="M40 108 a60 58 0 0 1 120 0 q-14 12-28 2 q-14 12-32 2 q-18 10-32-2 q-14 10-28-2Z" fill="#f2a7c3"/>
      <path d="M52 96 a48 44 0 0 1 40-40" stroke="#ffd6e7" stroke-width="8" fill="none" stroke-linecap="round"/>
      <circle cx="100" cy="82" r="17" fill="${P.glow}"/><circle cx="100" cy="82" r="9" fill="#ffb347"/>
      <circle cx="76" cy="96" r="5" fill="#5b2333"/><circle cx="124" cy="96" r="5" fill="#5b2333"/>
      <path d="M58 116 q-8 44 4 78 M84 120 q-6 48 4 84 M112 120 q8 46-2 82 M140 114 q10 40-2 72" stroke="#e87aa5" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M70 118 q-4 34 4 60 M128 118 q6 32-2 58" stroke="#ffd6e7" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    crab:`<ellipse cx="100" cy="222" rx="78" ry="12" fill="#000" opacity=".3"/>
      <path d="M30 168 l-22 34 M52 182 l-14 34 M148 182 l14 34 M170 168 l22 34" stroke="${P.coralD}" stroke-width="9" stroke-linecap="round"/>
      <path d="M22 96 q-26-34 6-52 q30-16 40 14 q6 24-18 34 q-16 8-28 4Z" fill="${P.coral}"/>
      <path d="M178 96 q26-34-6-52 q-30-16-40 14 q-6 24 18 34 q16 8 28 4Z" fill="${P.coral}"/>
      <path d="M34 62 q14 8 24 26 M166 62 q-14 8-24 26" stroke="${P.coralD}" stroke-width="5" fill="none"/>
      <ellipse cx="100" cy="140" rx="66" ry="50" fill="#e4574c"/>
      <path d="M48 118 q52-26 104 0 M44 146 q56-24 112 0" stroke="#b93a30" stroke-width="5" fill="none"/>
      <path d="M84 96 v-22 M116 96 v-22" stroke="${P.coralD}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="84" cy="68" r="9" fill="${P.bone}"/><circle cx="116" cy="68" r="9" fill="${P.bone}"/>
      <circle cx="84" cy="68" r="4" fill="${P.ink}"/><circle cx="116" cy="68" r="4" fill="${P.ink}"/>
      <path d="M64 96 q-6-20 8-28 M136 96 q6-20-8-28 M100 92 q0-22 12-30" stroke="#ff9d8a" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    eel:`<ellipse cx="100" cy="224" rx="66" ry="10" fill="#000" opacity=".3"/>
      <path d="M28 196 C60 150 40 120 78 96 C112 74 150 84 158 52" stroke="#2f9e8f" stroke-width="34" fill="none" stroke-linecap="round"/>
      <path d="M28 196 C60 150 40 120 78 96 C112 74 150 84 158 52" stroke="#57c7b4" stroke-width="14" fill="none" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="162" cy="48" rx="26" ry="20" fill="#2f9e8f" transform="rotate(-24 162 48)"/>
      <circle cx="168" cy="40" r="5" fill="${P.glow}"/>
      <path d="M182 58 q-14 8-28 4" stroke="#0b3b36" stroke-width="4" fill="none"/>
      <path d="M70 120 l14-18 M104 92 l16-14 M44 162 l16-12" stroke="#ffe066" stroke-width="5" stroke-linecap="round"/>
      <path d="M120 30 l-8 16 h12 l-10 18" stroke="#ffe066" stroke-width="4" fill="none" stroke-linejoin="round"/>`,
    sailor:`<ellipse cx="100" cy="226" rx="56" ry="11" fill="#000" opacity=".35"/>
      <path d="M64 116 q-32 22-38 60 l20 8 q8-34 28-48Z" fill="#274b5c"/>
      <path d="M136 116 q30 16 46 44 l-16 12 q-14-28-38-40Z" fill="#274b5c"/>
      <path d="M66 106 h68 l8 80 q-42 12-84 0Z" fill="#35647a"/>
      <path d="M66 106 h68 l2 22 H64Z" fill="#1d3f4f"/>
      <path d="M76 186 l-6 40 h22 l6-38Z M124 186 l6 40 h-22 l-6-38Z" fill="#1d3f4f"/>
      <path d="M168 150 L196 96" stroke="#b8c4cc" stroke-width="7" stroke-linecap="round"/>
      <path d="M196 96 q4 18-8 30" stroke="#b8c4cc" stroke-width="6" fill="none"/>
      <circle cx="100" cy="66" r="34" fill="#9fc6b8"/>
      <path d="M64 56 a36 36 0 0 1 72 0 l6 8 H58Z" fill="#1d3f4f"/>
      <circle cx="88" cy="68" r="5" fill="${P.glow}"/><circle cx="112" cy="68" r="5" fill="${P.glow}"/>
      <path d="M86 88 q14 8 28 0 M92 88 v8 M104 90 v8" stroke="#0b2a33" stroke-width="3.5" fill="none"/>
      <path d="M72 100 q-4 26 6 40 M128 100 q4 26-6 40" stroke="#2f9e44" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    urchin:`<ellipse cx="100" cy="218" rx="62" ry="11" fill="#000" opacity=".3"/>
      ${Array.from({length:16},(_,i)=>{const a=i/16*Math.PI*2;const x1=100+Math.cos(a)*34,y1=140+Math.sin(a)*34,x2=100+Math.cos(a)*86,y2=140+Math.sin(a)*80;return `<path d="M${x1.toFixed(0)} ${y1.toFixed(0)} L${x2.toFixed(0)} ${y2.toFixed(0)}" stroke="#3b2d5c" stroke-width="7" stroke-linecap="round"/>`}).join("")}
      <circle cx="100" cy="140" r="46" fill="#574b8a"/>
      <circle cx="84" cy="132" r="7" fill="${P.glow}"/><circle cx="116" cy="132" r="7" fill="${P.glow}"/>
      <circle cx="84" cy="132" r="3" fill="${P.ink}"/><circle cx="116" cy="132" r="3" fill="${P.ink}"/>
      <path d="M84 158 q16 10 32 0" stroke="#241a40" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    angler:`<ellipse cx="100" cy="222" rx="72" ry="11" fill="#000" opacity=".35"/>
      <path d="M30 140 q-24-6-28-34 q22 2 34 20Z M34 168 q-22 10-40 2 q16-16 36-14Z" fill="#274b5c"/>
      <ellipse cx="108" cy="140" rx="72" ry="58" fill="#35647a"/>
      <path d="M120 92 q10-44 48-52" stroke="#1d3f4f" stroke-width="6" fill="none" stroke-linecap="round"/>
      <circle cx="172" cy="42" r="13" fill="${P.glow}"/><circle cx="172" cy="42" r="6" fill="#ffb347"/>
      <circle cx="132" cy="122" r="8" fill="${P.glow}"/><circle cx="134" cy="122" r="3.5" fill="${P.ink}"/>
      <path d="M96 162 q40 22 78 2 q-6 26-38 28 q-32 0-40-30Z" fill="#0b2a33"/>
      <path d="M108 170 l6 14 6-13 M132 176 l6 14 6-13 M156 172 l5 12 6-11" fill="${P.bone}"/>
      <path d="M60 110 q-8 30 4 58" stroke="#9fd8ef" stroke-width="4" fill="none" opacity=".6"/>`,
    golem:`<ellipse cx="100" cy="226" rx="70" ry="12" fill="#000" opacity=".35"/>
      <path d="M40 110 q-30 30-28 74 l26 6 q2-40 20-62Z" fill="#4a5d5a"/>
      <path d="M160 110 q30 30 28 74 l-26 6 q-2-40-20-62Z" fill="#4a5d5a"/>
      <path d="M56 96 h88 l12 92 q-56 16-112 0Z" fill="#5d7268"/>
      <path d="M56 96 h88 l4 30 H52Z" fill="#43554d"/>
      <circle cx="72" cy="150" r="13" fill="#e8a87c"/><circle cx="126" cy="164" r="10" fill="#e8a87c"/><circle cx="104" cy="132" r="8" fill="#f3c6a5"/>
      <path d="M70 188 l-6 38 h26 l4-36Z M130 188 l6 38 h-26 l-4-36Z" fill="#43554d"/>
      <path d="M64 92 a36 34 0 0 1 72 0 l4 14 H60Z" fill="#4a5d5a"/>
      <circle cx="86" cy="80" r="6" fill="${P.glow}"/><circle cx="114" cy="80" r="6" fill="${P.glow}"/>
      <path d="M84 98 h32" stroke="#22302b" stroke-width="5" stroke-linecap="round"/>
      <path d="M60 60 q-8-22 6-34 M140 60 q8-22-6-34" stroke="#ff9d8a" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    siren:`<ellipse cx="100" cy="226" rx="54" ry="10" fill="#000" opacity=".3"/>
      <path d="M78 150 q-6 44-30 66 q34 6 52-16 q18 22 52 16 q-24-22-30-66Z" fill="#1a7a8c"/>
      <path d="M72 104 q28-14 56 0 l6 52 q-34 12-68 0Z" fill="#2a9db5"/>
      <path d="M72 112 q-30 10-42 38 l18 8 q10-24 30-34Z M128 112 q30 10 42 38 l-18 8 q-10-24-30-34Z" fill="#2a9db5"/>
      <circle cx="100" cy="70" r="30" fill="#bfe3d9"/>
      <path d="M68 66 a32 34 0 0 1 64 0 q6 34-8 52 q2-30-8-44 q-16-12-32 0 q-10 14-8 44 q-14-18-8-52Z" fill="#14505e"/>
      <circle cx="89" cy="70" r="4.5" fill="#0b2a33"/><circle cx="111" cy="70" r="4.5" fill="#0b2a33"/>
      <ellipse cx="100" cy="86" rx="6" ry="8" fill="#7a2e3a"/>
      <path d="M46 60 q-14 6-16 22 M154 60 q14 6 16 22" stroke="${P.teal}" stroke-width="4" fill="none" opacity=".8"/>`,
    wraith:`<ellipse cx="100" cy="228" rx="56" ry="10" fill="#000" opacity=".35"/>
      <path d="M58 96 q42-22 84 0 l14 108 q-14-16-26-2 q-12-18-30-4 q-18-14-30 4 q-12-14-26 2Z" fill="#3d4a6b" opacity=".94"/>
      <path d="M58 96 q42-22 84 0 l4 34 q-46-18-92 0Z" fill="#2b3550"/>
      <circle cx="100" cy="66" r="32" fill="#dfe6f2"/>
      <circle cx="88" cy="64" r="6" fill="#16203a"/><circle cx="112" cy="64" r="6" fill="#16203a"/>
      <ellipse cx="100" cy="84" rx="7" ry="11" fill="#16203a"/>
      <path d="M60 110 q-34 14-44 44 l18 8 q10-26 34-38Z M140 110 q34 14 44 44 l-18 8 q-10-26-34-38Z" fill="#3d4a6b"/>
      <path d="M100 118 a26 26 0 0 1 26 26 c0 16 6 20 6 20 H68 s6-4 6-20 a26 26 0 0 1 26-26Z" fill="${P.brass}"/>
      <circle cx="100" cy="172" r="6" fill="${P.amber}"/>`,
    keeper:`<ellipse cx="100" cy="230" rx="76" ry="12" fill="#000" opacity=".4"/>
      <path d="M44 112 q-36 34-38 82 l30 6 q4-46 26-70Z" fill="#274b5c"/>
      <path d="M156 112 q36 34 38 82 l-30 6 q-4-46-26-70Z" fill="#274b5c"/>
      <path d="M52 100 h96 l14 96 q-62 18-124 0Z" fill="#35647a"/>
      <path d="M52 100 h96 l4 34 H48Z" fill="#1d3f4f"/>
      <rect x="44" y="158" width="112" height="16" rx="4" fill="#6d4520"/>
      <rect x="90" y="158" width="20" height="16" fill="${P.brass}"/>
      <path d="M100 108 a34 34 0 0 1 34 34 c0 20 8 26 8 26 H58 s8-6 8-26 a34 34 0 0 1 34-34Z" fill="${P.brass}"/>
      <circle cx="100" cy="176" r="8" fill="${P.amber}"/>
      <circle cx="100" cy="58" r="44" fill="${P.brass}"/>
      <circle cx="100" cy="58" r="44" fill="none" stroke="${P.brassD}" stroke-width="5"/>
      <circle cx="100" cy="58" r="24" fill="#160f08" stroke="${P.brassD}" stroke-width="5"/>
      <circle cx="90" cy="52" r="5" fill="${P.coral}"/><circle cx="110" cy="52" r="5" fill="${P.coral}"/>
      <path d="M86 74 q14 8 28 0" stroke="${P.coral}" stroke-width="3.5" fill="none"/>
      <path d="M64 30 a42 42 0 0 1 24-18" stroke="#ffe9a8" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M100 14 q2-12 16-14" stroke="#8a5a2b" stroke-width="5" fill="none"/>
      <circle cx="56" cy="44" r="5" fill="${P.brassD}"/><circle cx="144" cy="44" r="5" fill="${P.brassD}"/>`,
  };
  return `<svg viewBox="0 0 200 240">${A[key] || A.jelly}</svg>`;
};

// Sunken city backdrop silhouette.
DB.backdrop = function () {
  return `<svg class="backdrop" viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice">
    <defs><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0d4a5c"/><stop offset=".45" stop-color="#07303f"/><stop offset="1" stop-color="#03161f"/>
    </linearGradient></defs>
    <rect width="1280" height="800" fill="url(#sea)"/>
    <g opacity=".16" fill="#bff3ff">
      <polygon points="180,0 320,0 520,800 300,800"/><polygon points="520,0 600,0 820,800 700,800"/>
      <polygon points="900,0 1030,0 1240,800 1080,800"/>
    </g>
    <g fill="#04222e" opacity=".85">
      <path d="M0 800 V520 h70 v-90 h54 v90 h40 V800Z"/>
      <path d="M210 800 V470 h18 l26-70 26 70 h18 v330Z"/>
      <path d="M1010 800 V500 h64 v-70 h50 v70 h44 V800Z"/>
      <path d="M1180 800 V560 h100 V800Z"/>
      <path d="M330 800 V600 h120 v-40 h90 v240Z" opacity=".7"/>
      <path d="M760 800 V620 h150 v180Z" opacity=".7"/>
    </g>
    <g fill="#ffd166" opacity=".75">
      <rect x="238" y="500" width="10" height="14"/><rect x="262" y="540" width="10" height="14"/>
      <rect x="1040" y="530" width="10" height="14"/><rect x="1066" y="486" width="10" height="14"/>
      <rect x="60" y="560" width="9" height="12"/><rect x="1216" y="600" width="10" height="13"/>
    </g>
    <path d="M0 760 q320-36 640-10 q320 26 640-6 V800 H0Z" fill="#02121a"/>
    <g stroke="#0e5a4a" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8">
      <path d="M90 790 C80 740 104 720 92 680"/><path d="M1180 792 C1170 746 1196 724 1184 688"/>
      <path d="M420 796 C412 758 432 742 424 712"/>
    </g>
  </svg>`;
};
