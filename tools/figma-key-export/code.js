/* AquaFocus Key Exporter — read-only inventory for the Claude design skill. */

figma.showUI(__html__, { width: 680, height: 520 });

function pickPage(node) {
  let p = node.parent;
  while (p && p.type !== "PAGE") p = p.parent;
  return p ? { id: p.id, name: p.name } : null;
}

function safeGetDefs(node) {
  try {
    return node.componentPropertyDefinitions || {};
  } catch (e) {
    return {};
  }
}

function serializeProps(sourceNode) {
  const defs = safeGetDefs(sourceNode);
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

function safeVariantProperties(node) {
  try {
    return node.variantProperties || {};
  } catch (e) {
    return {};
  }
}

function safePage(node) {
  try {
    return pickPage(node);
  } catch (e) {
    return null;
  }
}

async function exportData() {
  const pages = figma.root.children.map((p) => ({ id: p.id, name: p.name }));

  const componentNodes = figma.root.findAll(
    (n) => n.type === "COMPONENT" || n.type === "COMPONENT_SET"
  );
  const components = [];
  for (const n of componentNodes) {
    try {
      const isVariant =
        n.type === "COMPONENT" && n.parent && n.parent.type === "COMPONENT_SET";
      const propSource = isVariant ? n.parent : n;
      const entry = {
        id: n.id,
        name: n.name,
        key: n.key,
        type: n.type,
        description: n.description || "",
        page: safePage(n),
        props: serializeProps(propSource)
      };
      if (isVariant) {
        entry.variantProperties = safeVariantProperties(n);
        entry.parentSet = {
          id: n.parent.id,
          name: n.parent.name,
          key: n.parent.key
        };
      }
      components.push(entry);
    } catch (e) {
      components.push({
        id: n.id,
        name: n.name,
        type: n.type,
        page: safePage(n),
        error: String(e && e.message ? e.message : e)
      });
    }
  }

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

  let collections = [];
  try {
    collections = await figma.variables.getLocalVariableCollectionsAsync();
  } catch (e) {
    collections = [];
  }
  const variables = [];
  for (const c of collections) {
    for (const id of c.variableIds) {
      try {
        const v = await figma.variables.getVariableByIdAsync(id);
        if (!v) continue;
        let modes = [];
        try {
          modes = c.modes.map((m) => ({ id: m.modeId, name: m.name }));
        } catch (e) {
          modes = [];
        }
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
            modes
          }
        });
      } catch (e) {
        variables.push({
          id,
          collectionId: c.id,
          collectionName: c.name,
          error: String(e && e.message ? e.message : e)
        });
      }
    }
  }

  const textStyles = figma.getLocalTextStyles().map((s) => {
    try {
      return {
        id: s.id,
        name: s.name,
        key: s.key,
        description: s.description || "",
        fontSize: s.fontSize,
        fontName: s.fontName,
        lineHeight: s.lineHeight,
        letterSpacing: s.letterSpacing
      };
    } catch (e) {
      return { id: s.id, name: s.name, error: String(e && e.message ? e.message : e) };
    }
  });

  const effectStyles = figma.getLocalEffectStyles().map((s) => {
    try {
      return {
        id: s.id,
        name: s.name,
        key: s.key,
        description: s.description || ""
      };
    } catch (e) {
      return { id: s.id, name: s.name, error: String(e && e.message ? e.message : e) };
    }
  });

  const paintStyles = figma.getLocalPaintStyles().map((s) => {
    try {
      return {
        id: s.id,
        name: s.name,
        key: s.key,
        description: s.description || ""
      };
    } catch (e) {
      return { id: s.id, name: s.name, error: String(e && e.message ? e.message : e) };
    }
  });

  let iconCandidates = [];
  try {
    iconCandidates = figma.root
      .findAll((n) => /icon|arrow|chevron|play|pause|fish|timer|drop|star|crown|leaf|lock|check/i.test(n.name))
      .slice(0, 400)
      .map((n) => {
        try {
          return { id: n.id, name: n.name, type: n.type, key: n.key || undefined };
        } catch (e) {
          return { id: n.id, name: n.name, error: String(e && e.message ? e.message : e) };
        }
      });
  } catch (e) {
    iconCandidates = [];
  }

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
