/* AquaFocus Key Exporter — read-only inventory for the Claude design skill. */

figma.showUI(__html__, { width: 680, height: 520 });

function pickPage(node) {
  let p = node.parent;
  while (p && p.type !== "PAGE") p = p.parent;
  return p ? { id: p.id, name: p.name } : null;
}

function serializeProps(node) {
  const defs = node.componentPropertyDefinitions || {};
  return Object.keys(defs).map((name) => {
    const d = defs[name];
    return {
      name,
      type: d.type,
      variantOptions: d.variantOptions || undefined,
      defaultValue: d.defaultValue
    };
  });
}

async function exportData() {
  const pages = figma.root.children.map((p) => ({ id: p.id, name: p.name }));

  const componentNodes = figma.root.findAll(
    (n) => n.type === "COMPONENT" || n.type === "COMPONENT_SET"
  );
  const components = componentNodes.map((n) => ({
    id: n.id,
    name: n.name,
    key: n.key,
    type: n.type,
    description: n.description || "",
    page: pickPage(n),
    props: serializeProps(n)
  }));

  const usedMainComponents = {};
  for (const inst of figma.root.findAll((n) => n.type === "INSTANCE")) {
    try {
      const mc = inst.mainComponent;
      if (mc && mc.key && !usedMainComponents[mc.key]) {
        usedMainComponents[mc.key] = {
          id: mc.id,
          name: mc.name,
          key: mc.key,
          page: pickPage(mc)
        };
      }
    } catch (e) {}
  }

  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  const variables = [];
  for (const c of collections) {
    for (const id of c.variableIds) {
      const v = await figma.variables.getVariableByIdAsync(id);
      if (!v) continue;
      variables.push({
        id: v.id,
        key: v.key,
        name: v.name,
        type: v.resolvedType,
        description: v.description || "",
        values: v.valuesByMode,
        collection: {
          id: c.id,
          name: c.name,
          modes: c.modes.map((m) => ({ id: m.modeId, name: m.name }))
        }
      });
    }
  }

  const textStyles = figma.getLocalTextStyles().map((s) => ({
    id: s.id,
    name: s.name,
    key: s.key,
    description: s.description || "",
    fontSize: s.fontSize,
    fontName: s.fontName,
    lineHeight: s.lineHeight,
    letterSpacing: s.letterSpacing
  }));

  const effectStyles = figma.getLocalEffectStyles().map((s) => ({
    id: s.id,
    name: s.name,
    key: s.key,
    description: s.description || ""
  }));

  const paintStyles = figma.getLocalPaintStyles().map((s) => ({
    id: s.id,
    name: s.name,
    key: s.key,
    description: s.description || ""
  }));

  const iconCandidates = figma.root
    .findAll((n) => /icon|arrow|chevron|play|pause|fish|timer|drop|star|crown|leaf|lock|check/i.test(n.name))
    .slice(0, 400)
    .map((n) => ({ id: n.id, name: n.name, type: n.type, key: n.key || undefined }));

  const data = {
    fileKey: figma.fileKey || null,
    fileName: figma.root.name,
    exportedAt: new Date().toISOString(),
    pages,
    components,
    usedMainComponents: Object.values(usedMainComponents),
    variables,
    textStyles,
    effectStyles,
    paintStyles,
    iconCandidates
  };

  figma.ui.postMessage({ type: "data", json: JSON.stringify(data, null, 2) });
}

exportData().catch((err) => {
  figma.ui.postMessage({ type: "error", message: String(err && err.message ? err.message : err) });
});

figma.ui.onmessage = (msg) => {
  if (msg && msg.type === "copied") figma.notify("JSON скопирован в буфер обмена");
};
