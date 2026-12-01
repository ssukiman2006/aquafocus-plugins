/* AquaFocus DS Builder — additive design-system construction. Read nothing destructive; only create/update AquaFocus assets. */

figma.showUI(__html__, { width: 760, height: 560 });

const PAGE_DEFS = [
  ["AquaFocus · 00 Cover", "AquaFocus Design System", ["Pomodoro + aquarium", "Dark — основная тема", "v1.1.0 · готово к связке с кодом"]],
  ["AquaFocus · 01 Foundations", "Foundations", ["Palette, typography, geometry", "Abyss / Signal / Slate / Neon", "Base grid 4px, touch target 44"]],
  ["AquaFocus · 02 Tokens", "Tokens", ["Primitives → Semantic → Component", "Dark / Light modes", "Все значения только через переменные"]],
  ["AquaFocus · 03 Components", "Components", ["Atoms → molecules → organisms", "Button, Input, Toggle, TimerRing", "FishCard, AquariumTank, RewardModal"]],
  ["AquaFocus · 04 Patterns", "Patterns", ["Focus session", "Reward flow", "Empty states"]],
  ["AquaFocus · 05 Screens", "Screens", ["Timer, Session complete, Aquarium", "Collection, Stats, Settings", "Onboarding, Premium"]],
  ["AquaFocus · 06 Guidelines", "Guidelines", ["Dark by default", "Не детачить инстансы", "Редкость не только цветом"]],
  ["AquaFocus · 07 Changelog", "Changelog", ["1.1.0 — палитра и компоненты", "1.0.1 — keys выгружены плагином", "Следующий шаг — связь с кодом"]]
];

const PRIMS = {
  "Abyss/50": "#EAF6FC", "Abyss/100": "#C9E6F5", "Abyss/200": "#93CDEA", "Abyss/300": "#5AAED6",
  "Abyss/400": "#3A8EBA", "Abyss/500": "#2E7399", "Abyss/600": "#245B7B", "Abyss/700": "#1C4561",
  "Abyss/800": "#143348", "Abyss/900": "#0D2231", "Abyss/950": "#07131C",
  "Signal/300": "#2A55D9", "Signal/400": "#001A91", "Signal/500": "#001478", "Signal/600": "#00105C",
  "Slate/0": "#FFFFFF", "Slate/50": "#F5F6F7", "Slate/100": "#E6E8EA", "Slate/200": "#C4C9CD",
  "Slate/300": "#9AA3A9", "Slate/400": "#6E7C84", "Slate/450": "#74828A", "Slate/500": "#545759",
  "Slate/600": "#4A4A4A", "Slate/650": "#464446", "Slate/700": "#444444", "Slate/800": "#2A2B2D",
  "Slate/900": "#141517", "Slate/950": "#000000",
  "Mint/400": "#2FB8A6", "Violet/400": "#A77BFF", "Gold/400": "#FFC857", "Coral/400": "#F26E54",
  "Rarity/uncommon": "#5FD3C4", "Rarity/legendary": "#FFD97A",
  "Alpha/textPrimary": "#F2F6F8", "Alpha/textSecondary": "#A9B4BC", "Alpha/textMuted": "#74828A",
  "Alpha/link": "#C9E6F5", "Alpha/inverse": "#07131C", "Alpha/success": "#2FB8A6",
  "Alpha/warning": "#FFC857", "Alpha/error": "#F26E54", "Alpha/info": "#3A8EBA"
};

const SPACING = { "space/4": 4, "space/8": 8, "space/12": 12, "space/16": 16, "space/20": 20, "space/24": 24, "space/32": 32, "space/40": 40, "space/48": 48, "space/64": 64, "space/80": 80, "space/96": 96 };
const RADIUS = { "radius/8": 8, "radius/12": 12, "radius/16": 16, "radius/24": 24, "radius/32": 32, "radius/full": 999 };

const SEMANTIC_DEFS = [
  ["bg/base", "Slate/950", "Slate/50"],
  ["bg/surface", "Slate/900", "Slate/0"],
  ["bg/surface2", "Slate/700", "Slate/100"],
  ["bg/surface3", "Slate/650", "Slate/200"],
  ["bg/surface4", "Slate/500", "Slate/300"],
  ["text/primary", "Alpha/textPrimary", "Slate/950"],
  ["text/secondary", "Alpha/textSecondary", "Abyss/700"],
  ["text/muted", "Alpha/textMuted", "Slate/500"],
  ["text/linkOnSurface", "Alpha/link", "Abyss/600"],
  ["text/inverse", "Slate/0", "Slate/950"],
  ["border/subtle", "Slate/800", "Slate/200"],
  ["border/strong", "Slate/500", "Slate/300"],
  ["brand/primary", "Abyss/400", "Abyss/500"],
  ["brand/primaryHover", "Abyss/300", "Abyss/400"],
  ["brand/primaryPressed", "Abyss/500", "Abyss/600"],
  ["brand/signal", "Signal/400", "Signal/400"],
  ["brand/onPrimary", "Slate/0", "Slate/0"],
  ["success", "Mint/400", "Mint/400"],
  ["warning", "Gold/400", "Gold/400"],
  ["error", "Coral/400", "Coral/400"],
  ["info", "Abyss/400", "Abyss/500"]
];

const COMPONENT_DEFS = [
  ["button/fill", "brand/primary"],
  ["button/fillHover", "brand/primaryHover"],
  ["button/fillPressed", "brand/primaryPressed"],
  ["button/signal", "brand/signal"],
  ["button/text", "brand/onPrimary"],
  ["card/fill", "bg/surface"],
  ["card/fillAlt", "bg/surface2"],
  ["card/border", "border/subtle"],
  ["input/fill", "bg/surface2"],
  ["input/border", "border/strong"],
  ["text/primaryOnSurface", "text/primary"],
  ["focus/ring", "brand/primary"]
];

const TEXT_STYLES = [
  ["Display", 40, 48, 800, -1.2],
  ["H1", 32, 40, 700, -0.8],
  ["H2", 24, 32, 700, -0.48],
  ["H3", 20, 28, 600, 0],
  ["Body L", 16, 24, 400, 0],
  ["Body", 14, 22, 400, 0],
  ["Caption", 12, 18, 500, 0.12],
  ["Overline", 11, 16, 700, 0.88],
  ["Timer XL", 64, 72, 700, -1.92],
  ["Timer M", 28, 34, 700, -0.56],
  ["Number", 18, 24, 700, 0]
];

function rgb(hex) {
  const h = String(hex).replace("#", "");
  return { r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 };
}

function paintFor(variable, hex) {
  const p = { type: "SOLID", color: rgb(hex) };
  if (!variable) return p;
  try { return figma.variables.setBoundVariableForPaint(p, "color", variable); } catch (e) { return p; }
}

async function ensureFont(style) {
  const pair = { family: "Inter", style };
  try { await figma.loadFontAsync(pair); return pair; }
  catch (e) { await figma.loadFontAsync({ family: "Inter", style: "Regular" }); return { family: "Inter", style: "Regular" }; }
}

async function addText(parent, characters, x, y, w, h, size, style, color) {
  const font = await ensureFont(style || "Regular");
  const t = figma.createText();
  t.fontName = font;
  t.fontSize = size || 14;
  t.characters = String(characters);
  t.x = x; t.y = y;
  t.resize(w, h);
  t.fills = [{ type: "SOLID", color: rgb(color || "#F2F6F8") }];
  try { t.textAlignHorizontal = "CENTER"; } catch (e) {}
  try { t.textAlignVertical = "CENTER"; } catch (e) {}
  parent.appendChild(t);
  return t;
}

function findChild(parent, name, type) {
  return parent.children.find((n) => n.name === name && (!type || n.type === type));
}

function findPage(name) {
  return figma.root.children.find((pg) => pg.name.trim() === name.trim());
}

function getOrCreateFrame(parent, name, x, y, w, h, fill) {
  let f = findChild(parent, name, "FRAME");
  if (!f) {
    f = figma.createFrame();
    f.name = name;
    f.x = x; f.y = y;
    f.resize(w, h);
    f.fills = [{ type: "SOLID", color: rgb(fill || "#141517") }];
    parent.appendChild(f);
  }
  return f;
}

async function getOrCreateCollection(name, modeName) {
  const cols = await figma.variables.getLocalVariableCollectionsAsync();
  let c = cols.find((x) => x.name === name);
  if (!c) c = figma.variables.createVariableCollection(name);
  // Starter plan allows only one mode per collection — never call addMode().
  const m = c.modes[0];
  if (m && m.name !== modeName) c.renameMode(m.modeId, modeName);
  return c;
}

async function getOrCreateVar(name, collection, type) {
  for (const id of collection.variableIds) {
    const v = await figma.variables.getVariableByIdAsync(id);
    if (v && v.name === name) return v;
  }
  return figma.variables.createVariable(name, collection, type);
}

function modeId(collection, name) {
  const m = collection.modes.find((x) => x.name === name) || collection.modes[0];
  return m.modeId;
}

function setAlias(v, col, modeName, target) {
  try { v.setValueForMode(modeId(col, modeName), { type: "VARIABLE_ALIAS", id: target.id }); } catch (e) {}
}

function setColor(v, col, modeName, hex) {
  try { v.setValueForMode(modeId(col, modeName), rgb(hex)); } catch (e) {}
}

function setNumber(v, col, modeName, value) {
  try { v.setValueForMode(modeId(col, modeName), value); } catch (e) {}
}

async function makeComponent(name, w, h, bgVar, bgHex, label, labelColor) {
  const c = figma.createComponent();
  c.name = name;
  c.resize(w, h);
  c.cornerRadius = 12;
  c.fills = [paintFor(bgVar, bgHex)];
  if (label) await addText(c, label, 0, 0, w, h, Math.max(12, Math.min(16, h / 3)), "Bold", labelColor || "#FFFFFF");
  return c;
}

async function build() {
  const report = { file: figma.root.name, pages: [], counts: {}, componentSets: [], components: [], variables: {}, textStyles: 0, effects: 0 };
  const pages = {};

  // 1. Existing pages only — Starter plan forbids creating new pages.
  const designPage = findPage("Design System") || figma.currentPage;
  const uxPage = findPage("UI/UX design") || designPage;
  PAGE_DEFS.forEach(([name, title, lines], i) => {
    const page = (name.indexOf("04 ") === 0 || name.indexOf("05 ") === 0) ? uxPage : designPage;
    pages[name] = page;
    report.pages.push({ section: name, page: page.name, pageId: page.id });
  });

  let lastPage = null;
  for (let i = 0; i < PAGE_DEFS.length; i++) {
    const [name, title, lines] = PAGE_DEFS[i];
    const page = pages[name];
    if (page !== lastPage) { await figma.setCurrentPageAsync(page); lastPage = page; }
    const frame = getOrCreateFrame(page, "AquaFocus / " + title, 40 + i * 1300, 40, 1240, 860, "#141517");
    if (frame.children.length === 0) {
      await addText(frame, title, 40, 32, 1160, 56, 32, "Bold", "#F2F6F8");
      await addText(frame, lines.join("\n"), 40, 104, 1160, 180, 16, "Regular", "#A9B4BC");
      await addText(frame, "AquaFocus · Dark is default · v1.1.0", 40, 780, 1160, 32, 12, "Regular", "#74828A");
    }
  }

  // 2. Variables — Starter plan: one mode per collection, so Dark/Light are separate collections.
  const primCol = await getOrCreateCollection("AquaFocus Primitives", "Default");
  const semDarkCol = await getOrCreateCollection("AquaFocus Semantic Dark", "Dark");
  const semLightCol = await getOrCreateCollection("AquaFocus Semantic Light", "Light");
  const compDarkCol = await getOrCreateCollection("AquaFocus Component Dark", "Dark");
  const compLightCol = await getOrCreateCollection("AquaFocus Component Light", "Light");

  const primVars = {};
  for (const [name, hex] of Object.entries(PRIMS)) {
    const v = await getOrCreateVar(name, primCol, "COLOR");
    setColor(v, primCol, "Default", hex);
    primVars[name] = v;
  }
  for (const [name, value] of Object.entries(SPACING)) {
    const v = await getOrCreateVar(name, primCol, "FLOAT");
    setNumber(v, primCol, "Default", value);
    primVars[name] = v;
  }
  for (const [name, value] of Object.entries(RADIUS)) {
    const v = await getOrCreateVar(name, primCol, "FLOAT");
    setNumber(v, primCol, "Default", value);
    primVars[name] = v;
  }

  const semVars = {};
  const semLightVars = {};
  const semHex = {};
  for (const [name, darkPrim, lightPrim] of SEMANTIC_DEFS) {
    const vd = await getOrCreateVar(name, semDarkCol, "COLOR");
    setAlias(vd, semDarkCol, "Dark", primVars[darkPrim]);
    const vl = await getOrCreateVar(name, semLightCol, "COLOR");
    setAlias(vl, semLightCol, "Light", primVars[lightPrim]);
    semVars[name] = vd;
    semLightVars[name] = vl;
    semHex[name] = PRIMS[darkPrim] || "#FFFFFF";
  }

  const compVars = {};
  const varHex = Object.assign({}, PRIMS, semHex);
  for (const [name, semName] of COMPONENT_DEFS) {
    const vd = await getOrCreateVar(name, compDarkCol, "COLOR");
    setAlias(vd, compDarkCol, "Dark", semVars[semName]);
    const vl = await getOrCreateVar(name, compLightCol, "COLOR");
    setAlias(vl, compLightCol, "Light", semLightVars[semName]);
    compVars[name] = vd;
    varHex[name] = semHex[semName] || PRIMS[semName] || "#FFFFFF";
  }

  report.variables = {
    primitives: primCol.variableIds.length,
    semanticDark: semDarkCol.variableIds.length,
    semanticLight: semLightCol.variableIds.length,
    componentDark: compDarkCol.variableIds.length,
    componentLight: compLightCol.variableIds.length
  };
  report.counts.variables = primCol.variableIds.length + semDarkCol.variableIds.length + semLightCol.variableIds.length + compDarkCol.variableIds.length + compLightCol.variableIds.length;

  // 3. Styles
  for (const [name, size, lh, weight, ls] of TEXT_STYLES) {
    try {
      const style = figma.createTextStyle();
      style.name = "AquaFocus / " + name;
      const font = await ensureFont(weight >= 700 ? "Bold" : "Regular");
      style.fontName = font;
      style.fontSize = size;
      style.lineHeight = { unit: "PIXELS", value: lh };
      style.letterSpacing = { unit: "PIXELS", value: ls };
      report.textStyles++;
    } catch (e) {}
  }

  // 4. Token specimen swatches
  await figma.setCurrentPageAsync(pages["AquaFocus · 02 Tokens"]);
  const tokenFrame = getOrCreateFrame(designPage, "AquaFocus / Semantic swatches", 40, 960, 1240, 1000, "#141517");
  if (tokenFrame.children.length === 0) {
    let i = 0;
    for (const [name, darkPrim] of SEMANTIC_DEFS) {
      const x = 40 + (i % 4) * 300;
      const y = 40 + Math.floor(i / 4) * 96;
      const sw = figma.createRectangle();
      sw.name = "Swatch / " + name;
      sw.x = x; sw.y = y; sw.resize(240, 56);
      sw.cornerRadius = 8;
      sw.fills = [paintFor(semVars[name], PRIMS[darkPrim])];
      tokenFrame.appendChild(sw);
      await addText(tokenFrame, name, x, y + 60, 240, 20, 11, "Regular", "#A9B4BC");
      i++;
    }
  }

  await figma.setCurrentPageAsync(pages["AquaFocus · 01 Foundations"]);
  const foundFrame = getOrCreateFrame(designPage, "AquaFocus / Palette", 1300, 960, 1240, 1200, "#141517");
  if (foundFrame.children.length === 0) {
    const keys = Object.keys(PRIMS).slice(0, 48);
    let i = 0;
    for (const key of keys) {
      const x = 40 + (i % 6) * 195;
      const y = 40 + Math.floor(i / 6) * 92;
      const sw = figma.createRectangle();
      sw.name = "Primitive / " + key;
      sw.x = x; sw.y = y; sw.resize(160, 52);
      sw.cornerRadius = 8;
      sw.fills = [{ type: "SOLID", color: rgb(PRIMS[key]) }];
      foundFrame.appendChild(sw);
      await addText(foundFrame, key + " " + PRIMS[key], x, y + 56, 160, 20, 10, "Regular", "#A9B4BC");
      i++;
    }
  }

  // 5. Components
  await figma.setCurrentPageAsync(pages["AquaFocus · 03 Components"]);
  const pageComp = pages["AquaFocus · 03 Components"];
  const CY = 3200;

  const typeMap = { Primary: "button/fill", Signal: "button/signal", Secondary: "card/fillAlt", Ghost: "bg/base", Icon: "button/fill" };
  const sizeMap = { S: [64, 32, 12], M: [88, 40, 14], L: [104, 48, 16] };
  const buttonVariants = [];
  let bi = 0;
  for (const type of Object.keys(typeMap)) {
    for (const size of Object.keys(sizeMap)) {
      const [w, h, fs] = sizeMap[size];
      const c = await makeComponent("Type=" + type + ", Size=" + size, w, h, compVars[typeMap[type]], varHex[typeMap[type]], type === "Icon" ? "★" : "Continue", "#FFFFFF");
      c.x = 40 + (bi % 5) * 130;
      c.y = CY + Math.floor(bi / 5) * 70;
      buttonVariants.push(c);
      report.components.push({ name: c.name, id: c.id, key: c.key });
      bi++;
    }
  }
  try {
    const set = figma.combineAsVariants(buttonVariants);
    set.name = "Button";
    set.x = 40; set.y = CY + 380;
    report.componentSets.push({ name: set.name, id: set.id, key: set.key, variants: buttonVariants.length });
  } catch (e) {}

  const toggleVariants = [];
  const toggleDefs = [["Off", "bg/surface4", "text/primary"], ["On", "brand/primary", "brand/onPrimary"]];
  for (let i = 0; i < toggleDefs.length; i++) {
    const [state, bg] = toggleDefs[i];
    const c = await makeComponent("State=" + state, 72, 40, semVars[bg], varHex[bg], state, "#FFFFFF");
    c.x = 800 + i * 100; c.y = CY;
    toggleVariants.push(c);
    report.components.push({ name: c.name, id: c.id, key: c.key });
  }
  try {
    const set = figma.combineAsVariants(toggleVariants);
    set.name = "Toggle"; set.x = 800; set.y = CY + 100;
    report.componentSets.push({ name: set.name, id: set.id, key: set.key, variants: 2 });
  } catch (e) {}

  const rarity = [["Common", "Slate/300"], ["Uncommon", "Rarity/uncommon"], ["Rare", "Abyss/300"], ["Epic", "Violet/400"], ["Legendary", "Rarity/legendary"]];
  const fishVariants = [];
  for (let i = 0; i < rarity.length; i++) {
    const [name, prim] = rarity[i];
    const c = await makeComponent("Rarity=" + name, 180, 220, semVars["bg/surface2"], PRIMS["Slate/700"], name, "#F2F6F8");
    const dot = figma.createEllipse();
    dot.name = "Rarity dot"; dot.resize(24, 24); dot.x = 78; dot.y = 70;
    dot.fills = [{ type: "SOLID", color: rgb(PRIMS[prim]) }];
    c.appendChild(dot);
    c.x = 1120 + i * 200; c.y = CY;
    fishVariants.push(c);
    report.components.push({ name: c.name, id: c.id, key: c.key });
  }
  try {
    const set = figma.combineAsVariants(fishVariants);
    set.name = "FishCard"; set.x = 1120; set.y = CY + 260;
    report.componentSets.push({ name: set.name, id: set.id, key: set.key, variants: 5 });
  } catch (e) {}

  const tankVariants = [];
  for (let level = 1; level <= 5; level++) {
    const c = await makeComponent("Level=" + level, 240, 160, semVars["bg/surface"], PRIMS["Slate/900"], "Tank L" + level, "#C9E6F5");
    c.x = 40 + (level - 1) * 260; c.y = CY + 580;
    tankVariants.push(c);
    report.components.push({ name: c.name, id: c.id, key: c.key });
  }
  try {
    const set = figma.combineAsVariants(tankVariants);
    set.name = "AquariumTank"; set.x = 40; set.y = CY + 780;
    report.componentSets.push({ name: set.name, id: set.id, key: set.key, variants: 5 });
  } catch (e) {}

  const timer = figma.createComponent();
  timer.name = "TimerRing / Focus";
  timer.resize(200, 200);
  timer.x = 1360; timer.y = CY + 580;
  timer.fills = [];
  const ring = figma.createEllipse();
  ring.name = "Ring"; ring.resize(176, 176); ring.x = 12; ring.y = 12;
  ring.fills = [];
  ring.strokes = [{ type: "SOLID", color: rgb(PRIMS["Abyss/400"]) }];
  ring.strokeWeight = 8;
  timer.appendChild(ring);
  await addText(timer, "25:00", 12, 78, 176, 44, 28, "Bold", "#F2F6F8");
  report.components.push({ name: timer.name, id: timer.id, key: timer.key });

  const input = await makeComponent("Input / Text / M", 280, 48, semVars["bg/surface2"], PRIMS["Slate/700"], "Placeholder", "#A9B4BC");
  input.x = 1360; input.y = CY + 820;
  report.components.push({ name: input.name, id: input.id, key: input.key });

  const reward = await makeComponent("RewardModal / Reveal", 320, 220, semVars["bg/surface2"], PRIMS["Slate/700"], "Reward unlocked!", "#F2F6F8");
  reward.x = 1700; reward.y = CY + 580;
  await addText(reward, "Новая рыбка добавлена в аквариум", 20, 150, 280, 32, 12, "Regular", "#A9B4BC");
  report.components.push({ name: reward.name, id: reward.id, key: reward.key });

  const singles = [
    ["SessionCard", "Focus session", 240, 120],
    ["StreakBadge", "7 days", 120, 48],
    ["PointsPill", "+25 min", 120, 40],
    ["StatsChart", "Weekly stats", 320, 180],
    ["TaskRow", "Task", 320, 56],
    ["SegmentedControl", "Focus · Break", 240, 44],
    ["EmptyState", "Empty aquarium", 280, 180],
    ["Modal", "Dialog", 320, 180],
    ["BottomSheet", "Sheet", 320, 220]
  ];
  for (let i = 0; i < singles.length; i++) {
    const [name, label, w, h] = singles[i];
    const c = await makeComponent(name, w, h, semVars["bg/surface"], PRIMS["Slate/900"], label, "#F2F6F8");
    c.x = 1700 + (i % 2) * 360; c.y = CY + 840 + Math.floor(i / 2) * 160;
    report.components.push({ name: c.name, id: c.id, key: c.key });
  }

  // 6. Simple screen scaffolds using components where possible
  await figma.setCurrentPageAsync(pages["AquaFocus · 05 Screens"]);
  const screenNames = ["Timer", "Session complete", "Aquarium", "Collection", "Stats", "Settings", "Onboarding", "Premium"];
  const screenFrame = getOrCreateFrame(pages["AquaFocus · 05 Screens"], "AquaFocus / Screens scaffold", 40, 40, 2200, 1000, "#000000");
  if (screenFrame.children.length === 0) {
    for (let i = 0; i < screenNames.length; i++) {
      const x = 40 + (i % 4) * 300;
      const y = 40 + Math.floor(i / 4) * 440;
      const f = figma.createFrame();
      f.name = "Screen / " + screenNames[i];
      f.x = x; f.y = y; f.resize(260, 400);
      f.cornerRadius = 24;
      f.fills = [{ type: "SOLID", color: rgb("#141517") }];
      screenFrame.appendChild(f);
      await addText(f, screenNames[i], 20, 24, 220, 32, 18, "Bold", "#F2F6F8");
      await addText(f, "AquaFocus\nDark theme", 20, 330, 220, 44, 12, "Regular", "#74828A");
    }
  }

  report.counts.components = report.components.length;
  report.counts.componentSets = report.componentSets.length;
  figma.ui.postMessage({ type: "done", report });
  figma.notify("AquaFocus DS построен: разделы, токены и компоненты добавлены на существующие страницы");
}

build().catch((err) => {
  figma.ui.postMessage({ type: "error", message: String(err && err.message ? err.message : err) });
});
