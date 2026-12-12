// The Drowned Bell — game data: cards, enemies, relics, potions, events.
// All names, effects and numbers are original to this game.
window.DB = window.DB || {};

DB.CARDS = {
  // ---- starter deck ----
  harpoon:   { name:"Harpoon Jab",   cost:1, type:"attack", rarity:"starter", target:"enemy",
               text:"Deal 6 damage.", dmg:6, up:{ dmg:9, text:"Deal 9 damage." }, art:"harpoon" },
  brace:     { name:"Brace the Hull",cost:1, type:"skill",  rarity:"starter", target:"self",
               text:"Gain 5 Block.", block:5, up:{ block:8, text:"Gain 8 Block." }, art:"shield" },
  // ---- common ----
  tidecut:   { name:"Tide Cut",      cost:1, type:"attack", rarity:"common", target:"enemy",
               text:"Deal 7 damage. Draw 1 card.", dmg:7, draw:1, up:{ dmg:10, text:"Deal 10 damage. Draw 1 card." }, art:"wave" },
  netthrow:  { name:"Weighted Net",  cost:1, type:"skill",  rarity:"common", target:"enemy",
               text:"Apply 2 Weak.", weak:2, up:{ weak:3, text:"Apply 3 Weak." }, art:"net" },
  lantern:   { name:"Lantern Oil",   cost:1, type:"attack", rarity:"common", target:"enemy",
               text:"Deal 4 damage. Apply 3 Burn.", dmg:4, burn:3, up:{ dmg:6, burn:4, text:"Deal 6 damage. Apply 4 Burn." }, art:"flame" },
  barnacle:  { name:"Barnacle Coat", cost:1, type:"skill",  rarity:"common", target:"self",
               text:"Gain 7 Block.", block:7, up:{ block:10, text:"Gain 10 Block." }, art:"shell" },
  riptide:   { name:"Riptide Slash", cost:2, type:"attack", rarity:"common", target:"all",
               text:"Deal 6 damage to ALL enemies.", dmg:6, up:{ dmg:9, text:"Deal 9 damage to ALL enemies." }, art:"wave" },
  deepbreath:{ name:"Deep Breath",   cost:0, type:"skill",  rarity:"common", target:"self",
               text:"Draw 2 cards. Exhaust.", draw:2, exhaust:true, up:{ draw:3, text:"Draw 3 cards. Exhaust." }, art:"bubbles" },
  eelprod:   { name:"Eel Prod",      cost:0, type:"attack", rarity:"common", target:"enemy",
               text:"Deal 4 damage.", dmg:4, up:{ dmg:7, text:"Deal 7 damage." }, art:"bolt" },
  kelpwrap:  { name:"Kelp Wrap",     cost:1, type:"skill",  rarity:"common", target:"self",
               text:"Gain 4 Block. Gain 2 Regen.", block:4, regen:2, up:{ block:7, regen:3, text:"Gain 7 Block. Gain 3 Regen." }, art:"kelp" },
  // ---- uncommon ----
  anchor:    { name:"Drop Anchor",   cost:2, type:"attack", rarity:"uncommon", target:"enemy",
               text:"Deal 14 damage. Apply 1 Vulnerable.", dmg:14, vuln:1, up:{ dmg:18, vuln:2, text:"Deal 18 damage. Apply 2 Vulnerable." }, art:"anchor" },
  venomdart: { name:"Venom Dart",    cost:1, type:"attack", rarity:"uncommon", target:"enemy",
               text:"Deal 3 damage. Apply 4 Venom.", dmg:3, venom:4, up:{ dmg:5, venom:6, text:"Deal 5 damage. Apply 6 Venom." }, art:"drop" },
  pressure:  { name:"Pressure Suit", cost:2, type:"power",  rarity:"uncommon", target:"self",
               text:"Gain 2 Strength.", strength:2, up:{ strength:3, text:"Gain 3 Strength." }, art:"helm" },
  currents:  { name:"Favouring Current", cost:1, type:"skill", rarity:"uncommon", target:"self",
               text:"Gain 1 Energy. Draw 1 card. Exhaust.", energy:1, draw:1, exhaust:true,
               up:{ energy:1, draw:2, text:"Gain 1 Energy. Draw 2 cards. Exhaust." }, art:"wave" },
  bellchime: { name:"Bell Chime",    cost:1, type:"skill",  rarity:"uncommon", target:"all",
               text:"Apply 1 Weak and 1 Vulnerable to ALL enemies.", weak:1, vuln:1,
               up:{ weak:2, vuln:2, text:"Apply 2 Weak and 2 Vulnerable to ALL enemies." }, art:"bell" },
  twinhooks: { name:"Twin Hooks",    cost:1, type:"attack", rarity:"uncommon", target:"enemy",
               text:"Deal 4 damage twice.", dmg:4, hits:2, up:{ dmg:6, text:"Deal 6 damage twice." }, art:"hooks" },
  ironlung:  { name:"Iron Lung",     cost:2, type:"power",  rarity:"uncommon", target:"self",
               text:"At the start of your turn, gain 3 Block.", plating:3, up:{ plating:5, text:"At the start of your turn, gain 5 Block." }, art:"helm" },
  salvage:   { name:"Salvage Dive",  cost:1, type:"skill",  rarity:"uncommon", target:"self",
               text:"Gain 8 Block. Gain 12 gold.", block:8, gold:12, up:{ block:11, gold:18, text:"Gain 11 Block. Gain 18 gold." }, art:"coin" },
  // ---- rare ----
  leviathan: { name:"Leviathan's Toll", cost:3, type:"attack", rarity:"rare", target:"all",
               text:"Deal 16 damage to ALL enemies. Apply 2 Burn.", dmg:16, burn:2,
               up:{ dmg:22, burn:3, text:"Deal 22 damage to ALL enemies. Apply 3 Burn." }, art:"bell" },
  ghostlight:{ name:"Ghost Light",   cost:2, type:"power",  rarity:"rare", target:"self",
               text:"Gain 3 Strength and 3 Regen.", strength:3, regen:3,
               up:{ strength:4, regen:4, text:"Gain 4 Strength and 4 Regen." }, art:"flame" },
  maelstrom: { name:"Maelstrom",     cost:2, type:"attack", rarity:"rare", target:"enemy",
               text:"Deal 5 damage 3 times.", dmg:5, hits:3, up:{ dmg:7, text:"Deal 7 damage 3 times." }, art:"wave" },
  abyssal:   { name:"Abyssal Plating", cost:2, type:"skill", rarity:"rare", target:"self",
               text:"Gain 16 Block. Draw 1 card.", block:16, draw:1, up:{ block:22, draw:2, text:"Gain 22 Block. Draw 2 cards." }, art:"shell" },
  finaltoll: { name:"The Final Toll",cost:3, type:"attack", rarity:"rare", target:"enemy",
               text:"Deal 28 damage. Exhaust.", dmg:28, exhaust:true, up:{ dmg:38, text:"Deal 38 damage. Exhaust." }, art:"bell" },
  secondwind:{ name:"Second Wind",   cost:1, type:"skill",  rarity:"rare", target:"self",
               text:"Heal 8 HP. Exhaust.", heal:8, exhaust:true, up:{ heal:13, text:"Heal 13 HP. Exhaust." }, art:"bubbles" },
  stormglass:{ name:"Stormglass Elixir", cost:0, type:"skill", rarity:"rare", target:"self",
               text:"Gain 2 Energy. Exhaust.", energy:2, exhaust:true, up:{ energy:3, text:"Gain 3 Energy. Exhaust." }, art:"bolt" },
};

DB.REWARD_POOL = Object.keys(DB.CARDS).filter(id => DB.CARDS[id].rarity !== "starter");

DB.ENEMIES = {
  lantern_jelly: { name:"Lantern Jelly", hp:[26,32], art:"jelly", scale:1,
    moves:[ {kind:"attack", dmg:6, label:"Sting"}, {kind:"debuff", weak:1, label:"Dimming Pulse"}, {kind:"attack", dmg:8, label:"Tentacle Lash"} ] },
  coral_crab: { name:"Coral Crab", hp:[34,42], art:"crab", scale:1,
    moves:[ {kind:"attack", dmg:7, label:"Claw Snap"}, {kind:"defend", block:9, label:"Shell Up"}, {kind:"attack", dmg:10, label:"Crushing Pincer"} ] },
  eel: { name:"Galvanic Eel", hp:[24,30], art:"eel", scale:1,
    moves:[ {kind:"attack", dmg:5, hits:2, label:"Twin Shock"}, {kind:"buff", strength:2, label:"Charge Up"}, {kind:"attack", dmg:9, label:"Arc Bite"} ] },
  drowned_sailor: { name:"Drowned Sailor", hp:[38,46], art:"sailor", scale:1.05,
    moves:[ {kind:"attack", dmg:9, label:"Rusty Cutlass"}, {kind:"attack", dmg:6, vuln:1, label:"Dragging Grip"}, {kind:"defend", block:8, label:"Waterlogged Guard"} ] },
  urchin: { name:"Spine Urchin", hp:[22,28], art:"urchin", scale:0.9,
    moves:[ {kind:"attack", dmg:4, hits:3, label:"Spine Volley"}, {kind:"defend", block:7, label:"Curl Tight"}, {kind:"debuff", venom:2, label:"Toxic Spines"} ] },
  angler: { name:"Angler Lurker", hp:[44,54], art:"angler", scale:1.1,
    moves:[ {kind:"debuff", weak:2, label:"Hypnotic Lure"}, {kind:"attack", dmg:13, label:"Snap Jaws"}, {kind:"attack", dmg:8, label:"Tail Sweep"} ] },
  barnacle_golem: { name:"Barnacle Golem", hp:[52,62], art:"golem", scale:1.15,
    moves:[ {kind:"defend", block:12, label:"Reef Armour"}, {kind:"attack", dmg:12, label:"Stone Fist"}, {kind:"buff", strength:3, label:"Gather Mass"} ] },
  siren: { name:"Reef Siren", hp:[36,44], art:"siren", scale:1,
    moves:[ {kind:"debuff", vuln:2, label:"Siren Song"}, {kind:"attack", dmg:8, label:"Rending Note"}, {kind:"buff", strength:2, label:"Crescendo"} ] },
  // elite
  bell_wraith: { name:"Bell Wraith", hp:[78,86], art:"wraith", scale:1.3, elite:true,
    moves:[ {kind:"attack", dmg:11, label:"Tolling Strike"}, {kind:"debuff", weak:2, vuln:1, label:"Drowning Dirge"},
            {kind:"attack", dmg:7, hits:2, label:"Echoing Blows"}, {kind:"defend", block:14, label:"Veil of Mist"} ] },
  // boss
  bell_keeper: { name:"The Bell-Keeper", hp:[132,132], art:"keeper", scale:1.75, boss:true,
    moves:[ {kind:"attack", dmg:12, label:"Great Clapper Swing"}, {kind:"summon", label:"Ring for the Drowned"},
            {kind:"charge", label:"Winding the Great Bell"}, {kind:"bigattack", dmg:24, label:"THE FINAL TOLL"},
            {kind:"attack", dmg:9, vuln:1, label:"Shattering Peal"}, {kind:"defend", block:20, label:"Bronze Aegis"} ] },
};

DB.RELICS = {
  brass_key:    { name:"Brass Key",      icon:"key",    text:"Start each combat with 1 extra Energy on turn 1." },
  tide_pearl:   { name:"Tide Pearl",     icon:"pearl",  text:"Heal 6 HP after every battle." },
  pressure_gauge:{ name:"Pressure Gauge",icon:"gauge",  text:"Start each combat with 8 Block." },
  captains_log: { name:"Captain's Log",  icon:"book",   text:"Draw 1 extra card on turn 1 of each combat." },
  coral_charm:  { name:"Coral Charm",    icon:"coral",  text:"+10 Max HP." },
  storm_bottle: { name:"Storm Bottle",   icon:"bottle", text:"Your first Attack each combat deals +4 damage." },
  gilded_compass:{ name:"Gilded Compass",icon:"compass",text:"Gain 25% more gold from battles." },
  divers_heart: { name:"Diver's Heart",  icon:"heart",  text:"Heal 2 HP at the start of each of your turns." },
  echo_shell:   { name:"Echo Shell",     icon:"shell",  text:"Every 3rd card you play each turn draws 1 card." },
};

DB.POTIONS = {
  vitality: { name:"Vitality Draught", icon:"flask-red",   text:"Heal 14 HP." },
  ironhide: { name:"Ironhide Tonic",   icon:"flask-blue",  text:"Gain 12 Block." },
  surge:    { name:"Surge Phial",      icon:"flask-gold",  text:"Gain 2 Energy." },
  venom:    { name:"Venom Vial",       icon:"flask-green", text:"Apply 6 Venom to a random enemy." },
  firebomb: { name:"Firebomb",         icon:"flask-orange",text:"Deal 12 damage to ALL enemies." },
};

DB.EVENTS = [
  { title:"The Sunken Chapel", art:"chapel",
    text:"A chapel bell hangs silent above the flooded pews. Something glints in the offering bowl — and something else moves in the dark water behind the altar.",
    choices:[
      { label:"Ring the chapel bell", sub:"Heal 10 HP. The sound draws attention…", fx:{ heal:10 } },
      { label:"Take the offering", sub:"Gain 45 gold. Lose 5 HP to the thing in the water.", fx:{ gold:45, hurt:5 } },
      { label:"Dive past quietly", sub:"Nothing happens.", fx:{} },
    ] },
  { title:"A Drowned Merchant", art:"merchant",
    text:"A merchant in a brass diving suit waves from a half-sunk stall. 'Cards, relics, potions — the tide provides, friend.'",
    choices:[
      { label:"Buy a mystery card", sub:"Pay 40 gold. Gain a random card.", fx:{ gold:-40, card:true } },
      { label:"Trade a story", sub:"Heal 6 HP and gain a potion.", fx:{ heal:6, potion:true } },
      { label:"Swim on", sub:"Nothing happens.", fx:{} },
    ] },
  { title:"The Whispering Vent", art:"vent",
    text:"Warm water rises from a crack in the street, whispering in a voice almost like your own. Power sleeps below, for a price.",
    choices:[
      { label:"Breathe the vent's gift", sub:"Lose 7 HP. Upgrade a random card.", fx:{ hurt:7, upgrade:true } },
      { label:"Bottle the warm water", sub:"Gain a random potion.", fx:{ potion:true } },
      { label:"Leave it whispering", sub:"Nothing happens.", fx:{} },
    ] },
];
