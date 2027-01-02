'use strict';
// Plain text keywords only. A longer phrase wins, then the first enabled rule.
Lens.matcher = (rules) => {
  const words = new Map();
  rules.forEach((rule, index) => {
    if (!rule.on) return;
    for (let word of rule.words) {
      word = word.trim().toLowerCase();
      if (word && !words.has(word)) words.set(word, index);
    }
  });
  const source = [...words.keys()]
    .sort((a, b) => b.length - a.length)
    .map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|');
  const re = source
    ? new RegExp('(?<![\\p{L}\\p{N}])(?:' + source + ')(?![\\p{L}\\p{N}])', 'giu')
    : null;
  return function* (text) {
    if (re)
      for (const hit of text.matchAll(re)) {
        yield [hit.index, hit[0].length, words.get(hit[0].toLowerCase())];
      }
  };
};
Lens.catalog = globalThis[Symbol.for('pot.catalog.v2')];
Lens.currency = (name) => {
  const key = String(name || '')
    .trim()
    .toLowerCase()
    .replace(/’/g, "'")
    .replace(/\s+equivalent$/, '');
  const id = Object.keys(Lens.catalog.names).find(
    (id) => Lens.catalog.names[id].toLowerCase() === key
  );
  return (
    id ||
    {
      div: 'divine',
      ex: 'exalted',
      exa: 'exalted',
      c: 'chaos',
      alchemy: 'alch',
      alteration: 'alt',
    }[key] ||
    key
  );
};
Lens.settings = (s) => {
  const out = { ...structuredClone(Lens.defaults), ...s };
  if (!Lens.catalog.targets[0].includes(out.target)) out.target = 'chaos';
  if (!Lens.catalog.targets[1].includes(out.target2)) out.target2 = 'chaos';
  // The earlier release persisted both old defaults on every unrelated settings edit.
  if (!s?.version && s?.convert === false && s?.target2 === 'exalted') {
    out.convert = true;
    out.target2 = 'chaos';
  }
  for (const key of ['dim', 'trail', 'record', 'auto1', 'auto2', 'interval', 'compact', 'replaceSound', 'sound', 'gain']) delete out[key];
  out.version = 4;
  delete out.rules;
  return out;
};
Lens.assets = browser.runtime.sendMessage({ kind: 'assets' }).catch(() => ({}));
