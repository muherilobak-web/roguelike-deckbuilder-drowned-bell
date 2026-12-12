// The Drowned Bell — rendering, input, screens, deterministic screenshot modes.
(function () {
  const params = new URLSearchParams(location.search);
  const seed = params.has("seed") ? parseInt(params.get("seed"), 10) || 7
    : Math.floor(Math.random() * 1e9);
  let run = DB.newRun(seed);
  let overlay = null;           // null | "map" | "deck" | "remove" | "upgrade"
  let pendingFx = [], hitSet = new Set(), toastMsg = "", toastTimer = null;
  let staticFx = [];
  const app = document.getElementById("app");

  document.getElementById("bg").innerHTML = DB.backdrop();
  const bub = document.getElementById("bubbles");
  for (let i = 0; i < 26; i++) {
    const b = document.createElement("div"); b.className = "bubble";
    const s = 4 + Math.random() * 13;
    b.style.cssText = `left:${Math.random() * 100}%;width:${s}px;height:${s}px;` +
      `animation-duration:${7 + Math.random() * 9}s;animation-delay:-${Math.random() * 12}s;opacity:${.35 + Math.random() * .5}`;
    bub.appendChild(b);
  }
  function fit() {
    const k = Math.min(innerWidth / 1280, innerHeight / 800);
    document.getElementById("stage").style.transform = `scale(${k})`;
  }
  addEventListener("resize", fit); fit();

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function toast(msg) {
    toastMsg = msg; render();
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { toastMsg = ""; render(); }, 2600);
  }

  // ---------- shared pieces ----------
  function topBar() {
    const relics = run.relics.map(id =>
      `<div class="relic" title="${esc(DB.RELICS[id].name)} — ${esc(DB.RELICS[id].text)}">${DB.icon(DB.RELICS[id].icon, 24)}</div>`).join("");
    const potions = run.potions.map((id, i) => id
      ? `<div class="potion" data-potion="${i}" title="${esc(DB.POTIONS[id].name)} — ${esc(DB.POTIONS[id].text)} (click to use)">${DB.icon(DB.POTIONS[id].icon, 26)}</div>`
      : `<div class="potion empty" title="Empty potion slot"></div>`).join("");
    return `<div class="topbar">
      <div class="stat" style="color:#ff9d8a">${DB.icon("heart", 24)} ${run.hp}/${run.maxHp}</div>
      <div class="stat" style="color:#ffd43b">${DB.icon("coin", 24)} ${run.gold}</div>
      <div class="stat" style="color:#7ee8d8">${DB.icon("bell", 24)} Floor ${run.floor + 1}</div>
      <div class="relicbar">${relics}</div>
      <div class="spacer"></div>
      <div class="potionbar">${potions}</div>
      <button class="iconbtn" data-act="deck" title="View deck">▦</button>
      <button class="iconbtn" data-act="mapview" title="View map (M)">⌖</button>
      <button class="iconbtn" data-act="mute" title="Sound on/off">${DB.audio.muted ? "✕" : "♪"}</button>
    </div>`;
  }

  function cardHTML(card, opts) {
    opts = opts || {};
    const def = DB.cardDef(card);
    const afford = opts.energy === undefined || def.cost <= opts.energy;
    const rot = opts.rot || 0, lift = opts.lift || 0;
    return `<div class="card rarity-${def.rarity}${opts.big ? " big" : ""}${afford ? "" : " unaffordable"}${opts.selected ? " selected" : ""}${opts.sold ? " sold" : ""}"
      ${opts.attrs || ""} style="transform:rotate(${rot}deg) translateY(${lift}px)">
      <div class="cost">${def.cost}</div>
      <div class="cname">${esc(def.name)}</div>
      <div class="cart">${DB.cardArt(def.art)}</div>
      <div class="ctype">${def.type} · ${def.rarity}</div>
      <div class="ctext">${esc(def.text)}</div>
      ${opts.price !== undefined ? `<div class="price">${DB.icon("coin", 17)} ${opts.price}</div>` : ""}
    </div>`;
  }

  function statusChips(list) {
    return `<div class="statusrow">${list.filter(s => s[1] > 0).map(s =>
      `<div class="status" title="${s[2]}">${DB.icon(s[0], 19)} ${s[1]}</div>`).join("")}</div>`;
  }

  function intentHTML(e) {
    const m = e.intent; if (!m) return "";
    let icon = "sword", label = "", cls = "";
    if (m.kind === "attack") { let per = m.dmg + e.strength; if (e.weak > 0) per = Math.floor(per * .75);
      label = per + (m.hits ? "×" + m.hits : ""); }
    else if (m.kind === "bigattack") { icon = "bell"; label = m.dmg + "  THE FINAL TOLL"; cls = "big"; }
    else if (m.kind === "defend") { icon = "shield"; label = m.block; cls = "calm"; }
    else if (m.kind === "buff") { icon = "up"; label = "+" + m.strength + " Str"; cls = "calm"; }
    else if (m.kind === "debuff") { icon = "down"; label = m.label; }
    else if (m.kind === "summon") { icon = "bell"; label = "Summoning"; cls = "calm"; }
    else if (m.kind === "charge") { icon = "bell"; label = "Winding…"; cls = "big"; }
    return `<div class="intent ${cls}" title="${esc(m.label)}">${DB.icon(icon, cls === "big" ? 28 : 23)} ${esc(label)}</div>`;
  }

  // ---------- screens ----------
  function titleScreen() {
    return `<div class="screen title-screen">
      <div class="title-bell">${DB.cardArt("bell")}</div>
      <div><div class="game-title">THE DROWNED<br>BELL</div></div>
      <div class="game-sub">A Roguelike Deckbuilder</div>
      <p class="howto">The harbour city sank a hundred years ago, and its great bell has not rung since.
      You are the bell-diver: descend through the flooded districts, build your deck from salvage and storm,
      and face the Bell-Keeper who guards the silence. <b>Click a card to play it</b> — targeted cards then ask
      you to click an enemy. Watch enemy <b>intent</b> above their heads, spend your <b>Energy</b> wisely,
      and ring the bell.</p>
      <button class="btn" data-act="start" style="font-size:26px;padding:16px 52px">⚓ &nbsp;Begin the Descent</button>
      <div class="hint">Keyboard: 1–5 play cards · E end turn · M map · Esc close &nbsp;|&nbsp; Seed ${run.seed}</div>
    </div>`;
  }

  const NODE_META = {
    battle: ["sword", "Battle"], elite: ["skull", "Elite"], rest: ["campfire", "Rest"],
    shop: ["chest", "Shop"], event: ["question", "Mystery"], boss: ["bell", "THE BELL-KEEPER"],
  };
  function mapHTML(interactive) {
    const reach = interactive ? DB.reachable(run) : [];
    const nodeById = id => run.map.nodes.find(n => n.id === id);
    const lines = run.map.edges.map(([a, b]) => {
      const A = nodeById(a), B = nodeById(b);
      const travelled = A.done && (B.done || run.currentNode === b);
      const open = run.currentNode === a || (!run.currentNode && A.col === 0);
      return `<line x1="${A.x}" y1="${A.y + 40}" x2="${B.x}" y2="${B.y + 40}"
        stroke="${travelled ? "#e8b34b" : open ? "#ffd98acc" : "#2dd4bf44"}"
        stroke-width="${travelled || open ? 4 : 3}" stroke-dasharray="${travelled ? "" : "7 8"}" stroke-linecap="round"/>`;
    }).join("");
    const nodes = run.map.nodes.map(n => {
      const [icon, label] = NODE_META[n.kind];
      const open = reach.includes(n.id);
      return `<div class="map-node${n.done ? " done" : ""}${open ? " open" : ""}${n.kind === "boss" ? " bossnode" : ""}"
        style="left:${n.x}px;top:${n.y + 40}px" ${open ? `data-node="${n.id}"` : ""} title="${label}">
        ${DB.icon(icon, n.kind === "boss" ? 56 : 40)}<div class="nlabel">${label}</div></div>`;
    }).join("");
    const cur = run.currentNode ? nodeById(run.currentNode) : null;
    const hero = cur ? `<div class="map-hero" style="left:${cur.x}px;top:${cur.y + 8}px">${DB.heroArt()}</div>` : "";
    return `<svg style="position:absolute;inset:0" width="1280" height="800">${lines}</svg>${nodes}${hero}`;
  }
  function mapScreen() {
    return `<div class="screen">${topBar()}
      <div class="map-title">The Flooded Districts</div>
      <div class="map-sub hint">Choose your route — glowing rooms are within reach. The Bell-Keeper waits at the end.</div>
      ${mapHTML(true)}</div>`;
  }

  function fighterPos(c) {
    const alive = c.enemies;
    const centers = alive.length === 1 ? [880] : alive.length === 2 ? [745, 1015] : [640, 880, 1115];
    return alive.map((e, i) => {
      const w = Math.round(185 * e.scale);
      return { x: centers[Math.min(i, 2)], y: e.boss ? 104 : 205, w: e.boss ? 300 : w };
    });
  }

  function combatScreen() {
    const c = run.combat, pos = fighterPos(c);
    const selCard = c.selected >= 0 ? DB.cardDef(c.hand[c.selected]) : null;
    const targeting = selCard && selCard.target === "enemy";
    const enemies = c.enemies.map((e, i) => {
      const p = pos[i];
      return `<div class="fighter${e.dead ? " dead" : ""}${hitSet.has("e" + e.uid) ? " hit" : ""}${targeting && !e.dead ? " targetable" : ""}"
        data-enemy="${e.uid}" style="left:${p.x - p.w / 2}px;top:${p.y}px;width:${p.w}px">
        ${e.dead ? "" : intentHTML(e)}
        <div class="art">${DB.enemyArt(e.art)}</div>
        <div class="fname" style="color:${e.boss ? "#ffb3ab" : "#ffe9a8"}">${esc(e.name)}${e.elite ? " ★" : ""}</div>
        <div class="hpbar" style="width:${Math.min(p.w, 230)}px">
          <div class="hpfill" style="width:${Math.max(0, e.hp / e.maxHp * 100)}%"></div>
          <div class="hptext">${Math.max(0, e.hp)} / ${e.maxHp}</div>
          ${e.block > 0 ? `<div class="blockchip">${DB.icon("shield", 44)}<span>${e.block}</span></div>` : ""}
        </div>
        ${statusChips([["flame", e.burn, "Burn: takes damage each turn"], ["drop", e.venom, "Venom: takes damage each turn"],
          ["weak", e.weak, "Weak: deals 25% less damage"], ["vuln", e.vuln, "Vulnerable: takes 50% more damage"],
          ["up", e.strength, "Strength: bonus attack damage"]])}
      </div>`;
    }).join("");
    const hand = c.hand.map((card, i) => {
      const mid = (c.hand.length - 1) / 2;
      return cardHTML(card, { energy: c.energy, rot: (i - mid) * 3.4, lift: Math.abs(i - mid) * 9,
        selected: c.selected === i, attrs: `data-hand="${i}" title="Press ${i + 1} or click to play"` });
    }).join("");
    const fx = pendingFx.concat(staticFx).map(f => {
      let x = 215, y = 300;
      if (f.target.startsWith("e")) {
        const idx = c.enemies.findIndex(e => "e" + e.uid === f.target);
        if (idx >= 0) { x = pos[idx].x; y = pos[idx].y + 90; }
      }
      return `<div class="floatfx fx-${f.cls}" style="left:${x + (f.dx || 0)}px;top:${y + (f.dy || 0)}px${f.static ? ";animation:none;opacity:1" : ""}">${esc(f.text)}</div>`;
    }).join("");
    const hint = targeting ? `Choose a target for <b>${esc(selCard.name)}</b> — click an enemy (Esc to cancel)`
      : "Click a card to play it · 1–5 keys · E ends your turn · M views the map";
    return `<div class="screen">${topBar()}
      <div class="fighter${hitSet.has("hero") ? " hit" : ""}" style="left:118px;top:212px;width:196px">
        <div class="art">${DB.heroArt()}</div>
        <div class="fname" style="color:#a5f3fc">The Bell-Diver</div>
        <div class="hpbar hero" style="width:196px">
          <div class="hpfill" style="width:${Math.max(0, run.hp / run.maxHp * 100)}%"></div>
          <div class="hptext">${Math.max(0, run.hp)} / ${run.maxHp}</div>
          ${c.block > 0 ? `<div class="blockchip">${DB.icon("shield", 44)}<span>${c.block}</span></div>` : ""}
        </div>
        ${statusChips([["up", c.strength, "Strength"], ["regen", c.regen, "Regen: heal each turn"],
          ["weak", c.weak, "Weak"], ["vuln", c.vuln, "Vulnerable"], ["shield", c.plating, "Plating: Block each turn"]])}
      </div>
      ${enemies}${fx}
      <div class="energy-orb" title="Energy: spend it to play cards"><div><div class="enum">${c.energy}/${c.maxEnergy}</div><div class="elab">ENERGY</div></div></div>
      <div class="pile" style="left:30px" title="Draw pile"><div><div class="pnum">${c.draw.length}</div><div class="plab">Draw</div></div></div>
      <div class="pile" style="right:30px" title="Discard pile"><div><div class="pnum">${c.discard.length}</div><div class="plab">Discard</div></div></div>
      <button class="btn endturn" data-act="endturn" style="font-size:23px;padding:16px 36px">End Turn ▸</button>
      <div class="hand">${hand}</div>
      <div class="combat-hint hint">${hint}</div>
    </div>`;
  }

  function rewardScreen() {
    const r = run.reward;
    const cards = r.cards.map((id, i) => cardHTML({ id, up: false }, { big: true, attrs: `data-reward="${i}"` })).join("");
    const lines = [`<span style="color:#ffd43b">${DB.icon("coin", 24)} +${r.gold} gold</span>`];
    if (r.potion) lines.push(`<span style="color:#8ce8a0">${DB.icon(DB.POTIONS[r.potion].icon, 24)} ${esc(DB.POTIONS[r.potion].name)}</span>`);
    if (r.relic) lines.push(`<span style="color:#ffe9a8">${DB.icon(DB.RELICS[r.relic].icon, 24)} Relic: ${esc(DB.RELICS[r.relic].name)}</span>`);
    return `<div class="screen">${topBar()}<div class="overlay">
      <h2>${r.kind === "elite" ? "Elite Sunk!" : "Victory!"}</h2>
      <div class="sub">The water stills. Salvage drifts up from the wreck — <b>choose a card</b> to add to your deck.</div>
      <div class="rewardline">${lines.join("")}</div>
      <div class="cardrow">${cards}</div>
      <button class="btn ghost" data-act="skipreward">Skip — take only the salvage</button>
    </div></div>`;
  }

  function shopScreen() {
    const s = run.shop;
    const cards = s.cards.map((it, i) => cardHTML({ id: it.id, up: false },
      { big: true, price: it.price, sold: it.sold, attrs: `data-shopcard="${i}"` })).join("");
    const extras = [];
    if (s.relic) extras.push(`<button class="choice" data-shoprelic="1" ${s.relic.sold || run.gold < s.relic.price ? "disabled" : ""}>
      <div class="cl">${DB.icon(DB.RELICS[s.relic.id].icon, 22)} ${esc(DB.RELICS[s.relic.id].name)} — ${s.relic.price} gold</div>
      <div class="cs">${esc(DB.RELICS[s.relic.id].text)}${s.relic.sold ? " (sold)" : ""}</div></button>`);
    s.potions.forEach((it, i) => extras.push(`<button class="choice" data-shoppotion="${i}" ${it.sold || run.gold < it.price ? "disabled" : ""}>
      <div class="cl">${DB.icon(DB.POTIONS[it.id].icon, 22)} ${esc(DB.POTIONS[it.id].name)} — ${it.price} gold</div>
      <div class="cs">${esc(DB.POTIONS[it.id].text)}${it.sold ? " (sold)" : ""}</div></button>`));
    extras.push(`<button class="choice" data-act="removecard" ${s.removed || run.gold < s.removePrice ? "disabled" : ""}>
      <div class="cl">✂ Card Removal — ${s.removePrice} gold</div>
      <div class="cs">Remove a card from your deck for good.${s.removed ? " (done)" : ""}</div></button>`);
    return `<div class="screen">${topBar()}<div class="overlay" style="justify-content:flex-start;padding-top:64px;gap:12px">
      <h2 style="font-size:38px">The Drowned Merchant</h2>
      <div class="sub">"The tide provides, friend." &nbsp;·&nbsp; You carry <b style="color:#ffd43b">${run.gold} gold</b></div>
      <div class="cardrow" style="padding-bottom:26px">${cards}</div>
      <div style="display:flex;gap:14px;flex-wrap:wrap;justify-content:center;max-width:1120px">
        ${extras.map(e => `<div style="width:262px">${e.replace('class="choice"', 'class="choice" style="width:100%;height:100%"')}</div>`).join("")}
      </div>
      <button class="btn" data-act="leaveshop">Leave the stall ▸</button>
    </div></div>`;
  }

  function restScreen() {
    const heal = Math.round(run.maxHp * 0.3);
    return `<div class="screen">${topBar()}<div class="overlay">
      <div style="width:120px">${DB.icon("campfire", 120)}</div>
      <h2>A Dry Alcove</h2>
      <div class="sub">Above the waterline, a pocket of air and a small fire. Rest, or hone your gear while the tide waits.</div>
      <div class="choicecol">
        <button class="choice" data-act="restheal"><div class="cl">Rest by the fire</div>
          <div class="cs">Heal ${heal} HP (${run.hp} → ${Math.min(run.maxHp, run.hp + heal)}).</div></button>
        <button class="choice" data-act="restupgrade"><div class="cl">Hone a card</div>
          <div class="cs">Upgrade a card in your deck — stronger numbers, same cost.</div></button>
      </div>
    </div></div>`;
  }

  function eventScreen() {
    const ev = run.event;
    return `<div class="screen">${topBar()}<div class="overlay">
      <h2>${esc(ev.title)}</h2>
      <div class="sub">${esc(ev.text)}</div>
      <div class="choicecol">${ev.choices.map((ch, i) =>
        `<button class="choice" data-event="${i}"><div class="cl">${esc(ch.label)}</div><div class="cs">${esc(ch.sub)}</div></button>`).join("")}
      </div>
    </div></div>`;
  }

  function endScreen(won) {
    const mins = Math.max(1, Math.round((Date.now() - run.startedAt) / 60000));
    return `<div class="screen"><div class="overlay" style="background:#02121a66">
      <div style="width:130px" class="title-bell">${DB.cardArt("bell")}</div>
      <h2 style="font-size:60px">${won ? "THE BELL RINGS AGAIN" : "THE DEEP KEEPS YOU"}</h2>
      <div class="sub">${won
        ? "The great bell tolls over the drowned city for the first time in a hundred years. Somewhere above, gulls scatter — and the harbour remembers its name."
        : "Your lamp dims. The flooded streets keep another secret, and the bell stays silent… this time."}</div>
      <div class="stats">
        <div><b>${run.floor + 1}</b>floors descended</div>
        <div><b>${run.kills}</b>foes sunk</div>
        <div><b>${run.deck.length}</b>cards in deck</div>
        <div><b>${run.relics.length}</b>relics held</div>
        <div><b>${mins} min</b>run time</div>
      </div>
      <button class="btn" data-act="restart" style="font-size:24px;padding:15px 44px">Dive Again</button>
    </div></div>`;
  }

  function overlayHTML() {
    if (!overlay) return "";
    if (overlay === "map") return `<div class="overlay" style="background:#02121acc;justify-content:flex-start;padding-top:70px">
      <h2 style="font-size:36px">The Flooded Districts</h2>${mapHTML(false)}
      <button class="btn ghost" data-act="closeoverlay" style="position:absolute;bottom:34px;z-index:9">Close (Esc)</button></div>`;
    const title = overlay === "deck" ? `Your Deck (${run.deck.length} cards)`
      : overlay === "remove" ? "Choose a card to remove" : "Choose a card to upgrade";
    const cards = run.deck.map((card, i) => {
      if (overlay === "upgrade" && card.up) return "";
      return cardHTML(card, { attrs: `data-deckcard="${i}"` });
    }).join("");
    return `<div class="overlay" style="background:#02121ad9;justify-content:flex-start;padding-top:64px;gap:14px">
      <h2 style="font-size:36px">${title}</h2>
      <div class="deckgrid">${cards}</div>
      <button class="btn ghost" data-act="closeoverlay">Close (Esc)</button></div>`;
  }

  function render() {
    const s = run.screen;
    app.innerHTML =
      (s === "title" ? titleScreen() : s === "map" ? mapScreen() : s === "combat" ? combatScreen()
        : s === "reward" ? rewardScreen() : s === "shop" ? shopScreen() : s === "rest" ? restScreen()
        : s === "event" ? eventScreen() : s === "win" ? endScreen(true) : endScreen(false))
      + overlayHTML() + (toastMsg ? `<div class="toast">${esc(toastMsg)}</div>` : "");
  }

  // ---------- flow ----------
  function showFx(fx) {
    pendingFx = fx;
    hitSet = new Set(fx.filter(f => f.cls === "dmg" || f.cls === "kill").map(f => f.target));
    render();
    setTimeout(() => { pendingFx = []; hitSet = new Set(); if (run.screen === "combat") render(); }, 1300);
  }
  function afterCombatAction() {
    if (run.hp <= 0) { run.screen = "lose"; DB.audio.lose(); render(); return true; }
    if (DB.combatWon(run)) {
      const kind = run.combat.kind;
      if (run.relics.includes("tide_pearl")) run.hp = Math.min(run.maxHp, run.hp + 6);
      setTimeout(() => {
        if (kind === "boss") { run.screen = "win"; DB.audio.bell(); setTimeout(() => DB.audio.win(), 500); }
        else { run.reward = DB.makeReward(run, kind); run.screen = "reward"; DB.audio.coin(); }
        render();
      }, 950);
      return true;
    }
    return false;
  }
  function tryPlay(handIdx, targetUid) {
    const c = run.combat, card = c.hand[handIdx];
    if (!card) return;
    const def = DB.cardDef(card);
    if (def.cost > c.energy) { toast("Not enough Energy!"); return; }
    const alive = c.enemies.filter(e => !e.dead);
    if (def.target === "enemy" && targetUid === undefined && alive.length > 1 && c.selected !== handIdx) {
      c.selected = handIdx; DB.audio.click(); render(); return;
    }
    const res = DB.playCard(run, handIdx, targetUid);
    if (!res.ok) return;
    if (def.type === "attack") DB.audio.hit(); else if (def.block) DB.audio.block(); else DB.audio.card();
    showFx(res.fx);
    afterCombatAction();
  }
  function enterNode(node) {
    run.currentNode = node.id; run.floor = node.col; node.done = true;
    DB.audio.click();
    if (node.kind === "battle" || node.kind === "elite" || node.kind === "boss") {
      DB.startCombat(run, node.kind); run.screen = "combat";
      if (node.kind === "boss") DB.audio.bell();
    } else if (node.kind === "shop") { run.shop = DB.makeShop(run); run.screen = "shop"; }
    else if (node.kind === "rest") run.screen = "rest";
    else if (node.kind === "event") {
      run.event = DB.EVENTS[Math.floor(run.rng() * DB.EVENTS.length)]; run.screen = "event";
    }
    render();
  }
  function backToMap() { run.screen = "map"; overlay = null; render(); }

  app.addEventListener("click", ev => {
    const el = ev.target.closest("[data-act],[data-node],[data-hand],[data-enemy],[data-reward],[data-shopcard],[data-shoprelic],[data-shoppotion],[data-event],[data-deckcard],[data-potion]");
    if (!el) return;
    const d = el.dataset;
    if (d.node) { enterNode(run.map.nodes.find(n => n.id === d.node)); return; }
    if (d.hand !== undefined) { tryPlay(parseInt(d.hand, 10)); return; }
    if (d.enemy !== undefined && run.screen === "combat" && run.combat.selected >= 0) {
      tryPlay(run.combat.selected, parseInt(d.enemy, 10)); return;
    }
    if (d.potion !== undefined) {
      if (run.screen !== "combat") { toast("Potions are used in combat."); return; }
      const res = DB.usePotion(run, parseInt(d.potion, 10));
      if (res.ok) { DB.audio.heal(); showFx(res.fx); afterCombatAction(); }
      return;
    }
    if (d.reward !== undefined) {
      const id = run.reward.cards[parseInt(d.reward, 10)];
      run.deck.push({ id, up: false }); claimReward(); toast(DB.CARDS[id].name + " added to your deck");
      backToMap(); return;
    }
    if (d.shopcard !== undefined) {
      const it = run.shop.cards[parseInt(d.shopcard, 10)];
      if (it.sold) return;
      if (run.gold < it.price) { toast("Not enough gold."); return; }
      run.gold -= it.price; it.sold = true; run.deck.push({ id: it.id, up: false });
      DB.audio.coin(); toast(DB.CARDS[it.id].name + " bought"); return;
    }
    if (d.shoprelic !== undefined) {
      const it = run.shop.relic;
      if (!it || it.sold || run.gold < it.price) return;
      run.gold -= it.price; it.sold = true; DB.gainRelic(run, it.id);
      DB.audio.coin(); toast("Relic gained: " + DB.RELICS[it.id].name); return;
    }
    if (d.shoppotion !== undefined) {
      const it = run.shop.potions[parseInt(d.shoppotion, 10)];
      const slot = run.potions.indexOf(null);
      if (it.sold || run.gold < it.price) return;
      if (slot < 0) { toast("Potion slots full!"); return; }
      run.gold -= it.price; it.sold = true; run.potions[slot] = it.id;
      DB.audio.coin(); toast(DB.POTIONS[it.id].name + " bought"); return;
    }
    if (d.event !== undefined) {
      const fx = run.event.choices[parseInt(d.event, 10)].fx, notes = [];
      if (fx.heal) { run.hp = Math.min(run.maxHp, run.hp + fx.heal); notes.push("+" + fx.heal + " HP"); }
      if (fx.hurt) { run.hp -= fx.hurt; notes.push("-" + fx.hurt + " HP"); }
      if (fx.gold) { run.gold = Math.max(0, run.gold + fx.gold); notes.push((fx.gold > 0 ? "+" : "") + fx.gold + " gold"); }
      if (fx.card) { const id = DB.REWARD_POOL[Math.floor(run.rng() * DB.REWARD_POOL.length)];
        run.deck.push({ id, up: false }); notes.push("gained " + DB.CARDS[id].name); }
      if (fx.potion) { const slot = run.potions.indexOf(null);
        if (slot >= 0) { const id = Object.keys(DB.POTIONS)[Math.floor(run.rng() * 5)];
          run.potions[slot] = id; notes.push("gained " + DB.POTIONS[id].name); } }
      if (fx.upgrade) { const opts = run.deck.filter(c => !c.up);
        if (opts.length) { const c = opts[Math.floor(run.rng() * opts.length)]; c.up = true;
          notes.push("upgraded " + DB.CARDS[c.id].name); } }
      if (run.hp <= 0) { run.screen = "lose"; DB.audio.lose(); render(); return; }
      DB.audio.heal(); backToMap();
      if (notes.length) toast(notes.join(" · "));
      return;
    }
    if (d.deckcard !== undefined) {
      const i = parseInt(d.deckcard, 10);
      if (overlay === "remove") {
        const removed = run.deck.splice(i, 1)[0];
        run.gold -= run.shop.removePrice; run.shop.removed = true; overlay = null;
        DB.audio.coin(); toast(DB.CARDS[removed.id].name + " removed from your deck");
      } else if (overlay === "upgrade") {
        run.deck[i].up = true; overlay = null; DB.audio.heal();
        toast(DB.CARDS[run.deck[i].id].name + " upgraded!"); backToMap();
      }
      return;
    }
    switch (d.act) {
      case "start": DB.audio.bell(); backToMap(); break;
      case "restart": run = DB.newRun(Math.floor(Math.random() * 1e9)); overlay = null; staticFx = []; backToMap(); break;
      case "endturn": {
        if (run.screen !== "combat") break;
        const fx = DB.endTurn(run);
        DB.audio.card(); showFx(fx); afterCombatAction(); break;
      }
      case "skipreward": claimReward(); backToMap(); break;
      case "leaveshop": DB.audio.click(); backToMap(); break;
      case "removecard": overlay = "remove"; render(); break;
      case "restheal": run.hp = Math.min(run.maxHp, run.hp + Math.round(run.maxHp * .3));
        DB.audio.heal(); backToMap(); toast("Rested and healed"); break;
      case "restupgrade": overlay = "upgrade"; render(); break;
      case "deck": overlay = "deck"; DB.audio.click(); render(); break;
      case "mapview": overlay = "map"; DB.audio.click(); render(); break;
      case "closeoverlay": overlay = null; render(); break;
      case "mute": DB.audio.toggle(); render(); break;
    }
  });

  function claimReward() {
    const r = run.reward;
    run.gold += r.gold;
    if (r.potion) { const slot = run.potions.indexOf(null); if (slot >= 0) run.potions[slot] = r.potion; }
    if (r.relic) DB.gainRelic(run, r.relic);
    run.reward = null;
  }

  addEventListener("keydown", ev => {
    const k = ev.key.toLowerCase();
    if (k === "escape") {
      if (overlay) { overlay = null; render(); }
      else if (run.screen === "combat" && run.combat.selected >= 0) { run.combat.selected = -1; render(); }
      return;
    }
    if (overlay) return;
    if (k === "m" && run.screen !== "title") { overlay = "map"; render(); return; }
    if (run.screen !== "combat") return;
    if (k >= "1" && k <= "9") {
      const i = parseInt(k, 10) - 1, c = run.combat;
      if (c.selected === i) tryPlay(i, c.enemies.find(e => !e.dead)?.uid);
      else tryPlay(i);
    }
    if (k === "e" || k === "enter") {
      const fx = DB.endTurn(run); DB.audio.card(); showFx(fx); afterCombatAction();
    }
  });

  // ---------- deterministic screenshot scenes ----------
  function shotSetup(kind) {
    run.relics = ["brass_key", "tide_pearl", "pressure_gauge"];
    run.potions = ["vitality", "firebomb", "surge"];
    run.gold = 137;
    if (kind === "map") {
      const first = run.map.nodes.find(n => n.col === 0 && n.row === 1);
      first.done = true; run.currentNode = first.id; run.floor = 0; run.hp = 63;
      run.screen = "map";
    } else if (kind === "combat") {
      run.floor = 1; run.hp = 58;
      const c = DB.startCombat(run, "battle", ["coral_crab", "lantern_jelly", "eel"]);
      c.hand = [{ id: "anchor", up: false }, { id: "lantern", up: true }, { id: "abyssal", up: false },
        { id: "harpoon", up: false }, { id: "bellchime", up: false }];
      c.energy = 2; c.block = 9; c.strength = 2; c.regen = 2;
      c.enemies[0].hp = 24; c.enemies[0].intent = { kind: "attack", dmg: 10, label: "Crushing Pincer" };
      c.enemies[0].burn = 3;
      c.enemies[1].hp = 19; c.enemies[1].intent = { kind: "debuff", weak: 1, label: "Dimming Pulse" };
      c.enemies[1].venom = 4;
      c.enemies[2].hp = 27; c.enemies[2].block = 6;
      c.enemies[2].intent = { kind: "attack", dmg: 5, hits: 2, label: "Twin Shock" };
      c.enemies[2].vuln = 2;
      staticFx = [
        { target: "e0", text: "-14", cls: "dmg", static: true, dy: -58, dx: 52 },
        { target: "e1", text: "Venom 4", cls: "venom", static: true, dy: -30 },
        { target: "hero", text: "+9 Block", cls: "blk", static: true, dy: -78, dx: 66 },
      ];
      run.screen = "combat";
    } else if (kind === "reward") {
      run.floor = 2; run.hp = 51;
      run.reward = { cards: ["leviathan", "venomdart", "ghostlight"], gold: 34, potion: "firebomb",
        relic: "storm_bottle", kind: "elite" };
      run.screen = "reward";
    } else if (kind === "boss") {
      run.floor = 4; run.hp = 64; run.maxHp = 82;
      run.relics = ["brass_key", "tide_pearl", "pressure_gauge", "storm_bottle", "divers_heart"];
      const c = DB.startCombat(run, "boss", ["bell_keeper"]);
      c.hand = [{ id: "finaltoll", up: false }, { id: "abyssal", up: true }, { id: "maelstrom", up: false },
        { id: "secondwind", up: false }, { id: "twinhooks", up: true }];
      c.energy = 3; c.block = 12; c.strength = 3; c.regen = 3;
      const boss = c.enemies[0];
      boss.hp = 104; boss.block = 10; boss.strength = 2; boss.burn = 4; boss.venom = 3;
      boss.intent = { kind: "bigattack", dmg: 24, label: "THE FINAL TOLL" };
      staticFx = [{ target: "e0", text: "-18", cls: "dmg", static: true, dy: -60, dx: 90 }];
      run.screen = "combat";
    }
  }

  const shot = params.get("shot");
  if (shot) { document.body.classList.add("shot"); shotSetup(shot); }
  render();
})();
