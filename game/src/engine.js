// The Drowned Bell — run state, seeded RNG, map generation, combat rules.
window.DB = window.DB || {};

DB.makeRng = function (seed) {
  let s = (seed >>> 0) || 1;
  return function () {
    s |= 0; s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

DB.newRun = function (seed) {
  const rng = DB.makeRng(seed);
  const run = {
    seed, rng, screen: "title",
    hp: 72, maxHp: 72, gold: 99,
    deck: ["harpoon","harpoon","harpoon","harpoon","harpoon","brace","brace","brace","tidecut","tidecut"]
      .map(id => ({ id, up: false })),
    relics: ["brass_key"], potions: ["vitality", null, null],
    map: null, currentNode: null, floor: 0, turns: 0, kills: 0, startedAt: Date.now(),
    combat: null, reward: null, shop: null, event: null, message: "",
  };
  run.map = DB.genMap(rng);
  return run;
};

// Branching map: 4 columns of rooms flowing left→right into the boss.
DB.genMap = function (rng) {
  const cols = [3, 4, 4, 3];
  const kindsByCol = [
    ["battle","battle","battle"],
    ["battle","event","battle","shop"],
    ["battle","elite","rest","battle"],
    ["rest","elite","shop"],
  ];
  const nodes = [], edges = [];
  cols.forEach((count, c) => {
    const kinds = kindsByCol[c].slice();
    for (let i = kinds.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [kinds[i], kinds[j]] = [kinds[j], kinds[i]]; }
    for (let r = 0; r < count; r++) {
      nodes.push({ id: `n${c}-${r}`, col: c, row: r, kind: kinds[r],
        x: 120 + c * 235, y: count === 1 ? 330 : 120 + r * (420 / (count - 1)), done: false });
    }
  });
  nodes.push({ id: "boss", col: 4, row: 0, kind: "boss", x: 1065, y: 330, done: false });
  for (let c = 0; c < 4; c++) {
    const from = nodes.filter(n => n.col === c), to = nodes.filter(n => n.col === c + 1);
    from.forEach(n => {
      const sorted = to.slice().sort((a, b) => Math.abs(a.y - n.y) - Math.abs(b.y - n.y));
      edges.push([n.id, sorted[0].id]);
      if (sorted[1] && rng() < 0.65) edges.push([n.id, sorted[1].id]);
    });
    to.forEach(n => { if (!edges.some(e => e[1] === n.id)) {
      const near = from.slice().sort((a, b) => Math.abs(a.y - n.y) - Math.abs(b.y - n.y))[0];
      edges.push([near.id, n.id]);
    }});
  }
  return { nodes, edges };
};

DB.reachable = function (run) {
  if (!run.currentNode) return run.map.nodes.filter(n => n.col === 0).map(n => n.id);
  return run.map.edges.filter(e => e[0] === run.currentNode).map(e => e[1]);
};

DB.cardDef = function (card) {
  const base = DB.CARDS[card.id];
  return card.up ? Object.assign({}, base, base.up, { name: base.name + "+" }) : base;
};

DB.shuffle = function (rng, arr) {
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
  return arr;
};

DB.pickEnemies = function (run, kind) {
  const rng = run.rng, col = run.floor;
  if (kind === "boss") return ["bell_keeper"];
  if (kind === "elite") return rng() < 0.5 ? ["bell_wraith"] : ["bell_wraith", "lantern_jelly"];
  const easy = ["lantern_jelly","coral_crab","eel","urchin"];
  const hard = ["drowned_sailor","angler","barnacle_golem","siren","coral_crab","eel"];
  const pool = col <= 0 ? easy : hard;
  const n = col === 0 ? (rng() < 0.5 ? 1 : 2) : (rng() < 0.55 ? 2 : 3);
  const out = [];
  for (let i = 0; i < n; i++) out.push(pool[Math.floor(rng() * pool.length)]);
  return out;
};

DB.startCombat = function (run, kind, forced) {
  const rng = run.rng;
  const ids = forced || DB.pickEnemies(run, kind);
  const scale = 1 + run.floor * 0.04;
  const enemies = ids.map((id, i) => {
    const d = DB.ENEMIES[id];
    const hp = Math.round((d.hp[0] + rng() * (d.hp[1] - d.hp[0])) * (d.boss ? 1 : scale));
    return { uid: i, defId: id, name: d.name, art: d.art, scale: d.scale, boss: !!d.boss, elite: !!d.elite,
      hp, maxHp: hp, block: 0, strength: 0, weak: 0, vuln: 0, burn: 0, venom: 0,
      moveIdx: Math.floor(rng() * d.moves.length), intent: null, flash: 0, dead: false };
  });
  enemies.forEach(e => DB.rollIntent(run, e));
  const draw = DB.shuffle(rng, run.deck.map(c => ({ id: c.id, up: c.up })));
  const c = { kind, enemies, draw, hand: [], discard: [], exhaust: [],
    energy: 3, maxEnergy: 3, block: 0, strength: 0, weak: 0, vuln: 0, regen: 0, plating: 0,
    turn: 1, cardsPlayed: 0, firstAttackDone: false, selected: -1, over: false, log: [] };
  if (run.relics.includes("brass_key")) c.energy += 1;
  if (run.relics.includes("pressure_gauge")) c.block += 8;
  run.combat = c;
  DB.drawCards(run, run.relics.includes("captains_log") ? 6 : 5);
  return c;
};

DB.rollIntent = function (run, e) {
  const moves = DB.ENEMIES[e.defId].moves;
  e.intent = moves[e.moveIdx % moves.length];
  e.moveIdx++;
};

DB.drawCards = function (run, n) {
  const c = run.combat;
  for (let i = 0; i < n; i++) {
    if (!c.draw.length) { if (!c.discard.length) break; c.draw = DB.shuffle(run.rng, c.discard); c.discard = []; }
    if (c.hand.length < 10) c.hand.push(c.draw.pop());
  }
};

DB.damageEnemy = function (run, e, raw, fx) {
  let dmg = raw;
  if (e.vuln > 0) dmg = Math.floor(dmg * 1.5);
  const blocked = Math.min(e.block, dmg); e.block -= blocked; dmg -= blocked;
  e.hp -= dmg; e.flash = Date.now();
  fx.push({ target: "e" + e.uid, text: blocked && !dmg ? "Blocked" : "-" + dmg, cls: dmg ? "dmg" : "blk" });
  if (e.hp <= 0 && !e.dead) { e.dead = true; run.kills++; fx.push({ target: "e" + e.uid, text: "SUNK!", cls: "kill" }); }
};

DB.damageHero = function (run, raw, fx) {
  const c = run.combat;
  let dmg = raw;
  if (c.vuln > 0) dmg = Math.floor(dmg * 1.5);
  const blocked = Math.min(c.block, dmg); c.block -= blocked; dmg -= blocked;
  run.hp -= dmg;
  fx.push({ target: "hero", text: blocked && !dmg ? "Blocked" : "-" + dmg, cls: dmg ? "dmg" : "blk" });
};

// Returns {ok, fx:[floating texts]} — fx targets: "hero" or "e<uid>".
DB.playCard = function (run, handIdx, targetUid) {
  const c = run.combat, card = c.hand[handIdx];
  if (!card) return { ok: false, fx: [] };
  const def = DB.cardDef(card);
  if (def.cost > c.energy) return { ok: false, fx: [], reason: "energy" };
  const alive = c.enemies.filter(e => !e.dead);
  let targets = [];
  if (def.target === "enemy") {
    const t = alive.find(e => e.uid === targetUid) || alive[0];
    if (!t) return { ok: false, fx: [] };
    targets = [t];
  } else if (def.target === "all") targets = alive;
  c.energy -= def.cost;
  c.hand.splice(handIdx, 1);
  c.selected = -1; c.cardsPlayed++; run.turns++;
  const fx = [];
  if (def.dmg) {
    let per = def.dmg + c.strength;
    if (c.weak > 0) per = Math.floor(per * 0.75);
    if (def.type === "attack" && !c.firstAttackDone && run.relics.includes("storm_bottle")) per += 4;
    if (def.type === "attack") c.firstAttackDone = true;
    const hits = def.hits || 1;
    for (let h = 0; h < hits; h++) targets.forEach(e => { if (!e.dead) DB.damageEnemy(run, e, per, fx); });
  }
  targets.forEach(e => {
    if (def.burn) { e.burn += def.burn; fx.push({ target: "e" + e.uid, text: "Burn " + def.burn, cls: "burn" }); }
    if (def.venom) { e.venom += def.venom; fx.push({ target: "e" + e.uid, text: "Venom " + def.venom, cls: "venom" }); }
    if (def.weak) { e.weak += def.weak; fx.push({ target: "e" + e.uid, text: "Weak " + def.weak, cls: "debuff" }); }
    if (def.vuln) { e.vuln += def.vuln; fx.push({ target: "e" + e.uid, text: "Vulnerable " + def.vuln, cls: "debuff" }); }
  });
  if (def.block) { c.block += def.block; fx.push({ target: "hero", text: "+" + def.block + " Block", cls: "blk" }); }
  if (def.strength) { c.strength += def.strength; fx.push({ target: "hero", text: "+" + def.strength + " Strength", cls: "buff" }); }
  if (def.regen) { c.regen += def.regen; fx.push({ target: "hero", text: "+" + def.regen + " Regen", cls: "buff" }); }
  if (def.plating) { c.plating += def.plating; fx.push({ target: "hero", text: "Plating " + def.plating, cls: "buff" }); }
  if (def.energy) { c.energy += def.energy; fx.push({ target: "hero", text: "+" + def.energy + " Energy", cls: "buff" }); }
  if (def.heal) { run.hp = Math.min(run.maxHp, run.hp + def.heal); fx.push({ target: "hero", text: "+" + def.heal + " HP", cls: "heal" }); }
  if (def.gold) { run.gold += def.gold; fx.push({ target: "hero", text: "+" + def.gold + " gold", cls: "gold" }); }
  if (def.draw) DB.drawCards(run, def.draw);
  if (run.relics.includes("echo_shell") && c.cardsPlayed % 3 === 0) DB.drawCards(run, 1);
  (def.exhaust || def.type === "power" ? c.exhaust : c.discard).push(card);
  return { ok: true, fx, def };
};

DB.usePotion = function (run, slot) {
  const id = run.potions[slot];
  if (!id || !run.combat) return { ok: false, fx: [] };
  const c = run.combat, fx = [];
  if (id === "vitality") { run.hp = Math.min(run.maxHp, run.hp + 14); fx.push({ target: "hero", text: "+14 HP", cls: "heal" }); }
  if (id === "ironhide") { c.block += 12; fx.push({ target: "hero", text: "+12 Block", cls: "blk" }); }
  if (id === "surge") { c.energy += 2; fx.push({ target: "hero", text: "+2 Energy", cls: "buff" }); }
  if (id === "venom") { const a = c.enemies.filter(e => !e.dead); const e = a[Math.floor(run.rng() * a.length)];
    if (e) { e.venom += 6; fx.push({ target: "e" + e.uid, text: "Venom 6", cls: "venom" }); } }
  if (id === "firebomb") c.enemies.filter(e => !e.dead).forEach(e => DB.damageEnemy(run, e, 12, fx));
  run.potions[slot] = null;
  return { ok: true, fx };
};

// Enemy phase + start-of-turn upkeep. Returns fx list.
DB.endTurn = function (run) {
  const c = run.combat, fx = [];
  c.discard.push(...c.hand); c.hand = []; c.selected = -1;
  c.enemies.filter(e => !e.dead).forEach(e => {
    if (e.burn > 0) { e.hp -= e.burn; fx.push({ target: "e" + e.uid, text: "-" + e.burn + " Burn", cls: "burn" }); e.burn = Math.max(0, e.burn - 1); }
    if (e.venom > 0) { e.hp -= e.venom; fx.push({ target: "e" + e.uid, text: "-" + e.venom + " Venom", cls: "venom" }); e.venom = Math.max(0, e.venom - 1); }
    if (e.hp <= 0 && !e.dead) { e.dead = true; run.kills++; fx.push({ target: "e" + e.uid, text: "SUNK!", cls: "kill" }); }
  });
  c.enemies.filter(e => !e.dead).forEach(e => {
    const m = e.intent;
    if (m.kind === "attack" || m.kind === "bigattack") {
      let per = m.dmg + e.strength;
      if (e.weak > 0) per = Math.floor(per * 0.75);
      for (let h = 0; h < (m.hits || 1); h++) DB.damageHero(run, per, fx);
      if (m.vuln) c.vuln += m.vuln;
    } else if (m.kind === "defend") { e.block += m.block; fx.push({ target: "e" + e.uid, text: "+" + m.block + " Block", cls: "blk" }); }
    else if (m.kind === "buff") { e.strength += m.strength; fx.push({ target: "e" + e.uid, text: "+" + m.strength + " Strength", cls: "buff" }); }
    else if (m.kind === "debuff") {
      if (m.weak) c.weak += m.weak;
      if (m.vuln) c.vuln += m.vuln;
      if (m.venom) { run.hp -= m.venom; }
      fx.push({ target: "hero", text: m.label + "!", cls: "debuff" });
    } else if (m.kind === "summon") {
      const alive = c.enemies.filter(x => !x.dead).length;
      if (alive < 3) {
        const id = run.rng() < 0.5 ? "lantern_jelly" : "urchin", d = DB.ENEMIES[id];
        const hp = Math.round(d.hp[0] + run.rng() * (d.hp[1] - d.hp[0]));
        const ne = { uid: Math.max(...c.enemies.map(x => x.uid)) + 1, defId: id, name: d.name, art: d.art,
          scale: d.scale, hp, maxHp: hp, block: 0, strength: 0, weak: 0, vuln: 0, burn: 0, venom: 0,
          moveIdx: 0, intent: null, flash: 0, dead: false };
        DB.rollIntent(run, ne); c.enemies.push(ne);
        fx.push({ target: "e" + ne.uid, text: "Summoned!", cls: "debuff" });
      }
    } else if (m.kind === "charge") fx.push({ target: "e" + e.uid, text: "The bell winds…", cls: "debuff" });
    if (e.weak > 0) e.weak--;
    if (e.vuln > 0) e.vuln--;
    DB.rollIntent(run, e);
  });
  if (run.hp > 0) {
    c.turn++; c.energy = c.maxEnergy; c.block = c.plating;
    if (c.regen > 0) run.hp = Math.min(run.maxHp, run.hp + c.regen);
    if (run.relics.includes("divers_heart")) run.hp = Math.min(run.maxHp, run.hp + 2);
    if (c.weak > 0) c.weak--;
    if (c.vuln > 0) c.vuln--;
    DB.drawCards(run, 5);
  }
  return fx;
};

DB.combatWon = function (run) { return run.combat && run.combat.enemies.every(e => e.dead); };

DB.makeReward = function (run, kind) {
  const rng = run.rng;
  const roll = () => { const r = rng(); return r < 0.55 ? "common" : r < 0.88 ? "uncommon" : "rare"; };
  const cards = [];
  let guard = 0;
  while (cards.length < 3 && guard++ < 60) {
    const rarity = kind === "elite" || kind === "boss" ? (rng() < 0.5 ? "uncommon" : "rare") : roll();
    const pool = DB.REWARD_POOL.filter(id => DB.CARDS[id].rarity === rarity && !cards.includes(id));
    if (pool.length) cards.push(pool[Math.floor(rng() * pool.length)]);
  }
  let gold = kind === "boss" ? 120 : kind === "elite" ? 55 + Math.floor(rng() * 30) : 18 + Math.floor(rng() * 22);
  if (run.relics.includes("gilded_compass")) gold = Math.round(gold * 1.25);
  const potion = rng() < 0.4 ? Object.keys(DB.POTIONS)[Math.floor(rng() * 5)] : null;
  const relicPool = Object.keys(DB.RELICS).filter(id => !run.relics.includes(id));
  const relic = (kind === "elite" || kind === "boss") && relicPool.length
    ? relicPool[Math.floor(rng() * relicPool.length)] : null;
  return { cards, gold, potion, relic, kind };
};

DB.gainRelic = function (run, id) {
  if (run.relics.includes(id)) return;
  run.relics.push(id);
  if (id === "coral_charm") { run.maxHp += 10; run.hp += 10; }
};

DB.makeShop = function (run) {
  const rng = run.rng;
  const pool = DB.shuffle(rng, DB.REWARD_POOL.slice());
  const price = id => ({ common: 45, uncommon: 75, rare: 130 }[DB.CARDS[id].rarity] + Math.floor(rng() * 15));
  const relicPool = DB.shuffle(rng, Object.keys(DB.RELICS).filter(id => !run.relics.includes(id)));
  const potionPool = DB.shuffle(rng, Object.keys(DB.POTIONS).slice());
  return {
    cards: pool.slice(0, 4).map(id => ({ id, price: price(id), sold: false })),
    relic: relicPool.length ? { id: relicPool[0], price: 160, sold: false } : null,
    potions: potionPool.slice(0, 2).map(id => ({ id, price: 40, sold: false })),
    removePrice: 60, removed: false,
  };
};
