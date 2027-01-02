// Path of Trading • AGPL-3.0
(() => {
  'use strict';
  const $ = (root, selector) => root.querySelector(selector);
  const all = (root, selector) => [...root.querySelectorAll(selector)];
  const text = (node) => node?.textContent?.replace(/\s+/g, ' ').trim() || '';
  const norm = (s) => s.toLowerCase().replace(/’/g, "'").trim();
  const poe2 =
    location.hostname.includes('pathofexile2.') || location.pathname.startsWith('/trade2');

  const rowSel = '.resultset:not(.exchange) > .row';
  const filterSel =
    '.filter-title,.filter-title-clickable,.multiselect__option,.multiselect__single,.multiselect__tag,.multiselect__placeholder,.filter-group-title';
  const modSel =
    '.item-mod,.explicitMod,.implicitMod,.craftedMod,.fracturedMod,.enchantMod,.runeMod,.desecratedMod,.veiledMod,.scourgeMod,.utilityMod,.mutatedMod';
  const propertySel = [
    '.displayProperty', '.item-property', '.itemProperty', '.item-popup__property',
    '.properties > .property', '.additionalProperties > .property', '.property-line',
    '.propertyLine', '.item-popup__properties > .property', '.property:has(> .lc.s)',
    '.requirements', '.item-requirements', '.item-popup__requirements'
  ].join(',');
  const valueSel = [
    '.val', '.value', '.property-value', '.propertyValue', '.item-property__value',
    '.item-popup__property-value', '[data-property-value]', '[class*="colour"]',
    '.progress-bar', '.suffix', '.item-popup__suffix'
  ].join(',');
  const headerSel =
    '.item-popup__header,.itemHeader,.item-header,.itemBoxHeader,.gem-popup__header';
  const imageOK = (s) => /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s);
  let cfg,
    pictures = {},
    wallpaper = '',
    matcher,
    revision = 0;
  const cat = Lens.catalog;
  const { getModSymbolByName, getModSymbolByFilterID, getCategorySymbols } = Lens.symbols;
  const filterCache = new Map();
  function filterSymbol(id) {
    if (!filterCache.has(id)) filterCache.set(id, getModSymbolByFilterID(id, poe2));
    return filterCache.get(id);
  }

  const scheme = new CSSStyleSheet();
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, scheme];

  // CSS Highlights leave the site's text nodes, event handlers and filter values intact.
  let highlights = [];
  const colored = new Map();
  function release(node) {
    for (const [index, range] of colored.get(node) || []) highlights[index]?.delete(range);
    colored.delete(node);
  }
  // Vue renders the selected stat's label as HTML next to the type badge.
  // Only wrap matching text in that label. Keep the clickable element and badge intact.
  const selectedColors = new WeakMap();
  function paint(node, selected = false, property = false) {
    release(node);
    if (selected) {
      const previous = selectedColors.get(node);
      const marks = all(node, '[data-pot-stat-word]');
      if (previous?.matcher === matcher && previous.text === node.textContent &&
          previous.marks.length === marks.length && marks.every((m,i) => m === previous.marks[i]))
        return;
      const parents = new Set();
      for (const mark of marks) {
        parents.add(mark.parentNode);
        mark.replaceWith(...mark.childNodes);
      }
      for (const parent of parents) parent.normalize();
      selectedColors.delete(node);
    }
    if (!cfg.rules.length || !cfg.stats) return;
    const it = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    let joined = '',
      part;
    const runs = [],
      hits = [];
    while ((part = it.nextNode())) {
      if (
        part.parentElement.closest(
          '[data-tl-ui],.lc.r,.lc.l,.mutate-type,button,script,style,input,textarea'
        )
      )
        continue;
      // PropertyLine.svelte applies keyword rules to label/template text only.
      // Keep a boundary across value spans, including values within a template.
      if (property && part.parentElement.closest(valueSel)) {
        joined += '\u0000';
        continue;
      }
      runs.push([part, joined.length]);
      // A plain name:value line may use an unmarked text node for its value.
      const colon = property && !node.matches('.requirements,.item-requirements,.item-popup__requirements')
        ? part.data.indexOf(':') : -1;
      if (colon >= 0) {
        joined += part.data.slice(0, colon);
        break;
      }
      joined += part.data;
    }
    for (const [pos, len, index] of matcher(joined)) {
      for (const [t, offset] of runs) {
        if (offset >= pos + len) break;
        if (offset + t.length <= pos) continue;
        const range = new Range();
        range.setStart(t, Math.max(0, pos - offset));
        range.setEnd(t, Math.min(t.length, pos + len - offset));
        if (!selected) highlights[index].add(range);
        hits.push([index, range]);
      }
    }
    if (!selected) {
      if (hits.length) colored.set(node, hits);
      return;
    }
    // Work backwards so splitting a text node leaves earlier offsets valid.
    const marks = [];
    for (const [index, range] of hits.reverse()) {
      const mark = document.createElement('span');
      mark.dataset.potStatWord = '';
      mark.style.setProperty('color', cfg.rules[index].color, 'important');
      mark.style.setProperty('-webkit-text-fill-color', 'currentColor', 'important');
      mark.style.pointerEvents = 'none';
      range.surroundContents(mark);
      marks.push(mark);
    }
    selectedColors.set(node, { matcher, text: node.textContent, marks: marks.reverse() });
  }
  Lens.shade = (value) =>
    document.documentElement.style.setProperty(
      '--pot-shade',
      Math.max(0, Math.min(100, value)) / 100
    );
  function applyTheme() {
    for (const [i] of highlights.entries()) CSS.highlights.delete('tl-stat-' + i);
    colored.clear();
    highlights = cfg.rules.map((rule, i) => {
      const h = new Highlight();
      CSS.highlights.set('tl-stat-' + i, h);
      return h;
    });
    let css = cfg.rules
      .map((r, i) => '::highlight(tl-stat-' + i + '){color:' + r.color + '}')
      .join('\n');
    if (cfg.background === 'native') document.documentElement.style.removeProperty('--pot-shade');
    if (cfg.background !== 'native') {
      Lens.shade(cfg.shade);
      const shade = 'rgba(0,0,0,var(--pot-shade))';
      const pattern =
        cfg.background === 'image' && imageOK(wallpaper)
          ? 'linear-gradient(' + shade + ',' + shade + '),url("' + wallpaper + '")'
          : 'none';
      css +=
        'html body,html body:has(main.trade__main){background:' +
        cfg.tint +
        '!important;background-image:' +
        pattern +
        '!important;background-attachment:fixed!important;background-position:center!important;background-size:cover!important}' +
        'html body #background,html body .background-image,html body #trade,html body .trade__main,html body #app{background:transparent!important}';
    }
    scheme.replaceSync(css);
    const root = document.documentElement;
    root.toggleAttribute('data-tl-filters', cfg.filters);
    root.toggleAttribute('data-tl-crafted', true);
    root.toggleAttribute('data-tl-line', cfg.oneLine);
    root.toggleAttribute('data-tl-compact', compactEnabled);
  }
  function ui(kind, tag = 'span') {
    const n = document.createElement(tag);
    n.dataset.tlUi = kind;
    return n;
  }
  function artwork(symbol) {
    if (!symbol) return '';
    if (symbol.url.startsWith('/assets/icons/'))
      return (
        pictures[
          symbol.url
            .split('/')
            .pop()
            .replace(/\.webp$/, '')
            .toLowerCase()
        ] || ''
      );
    return Lens.imageURL(symbol.url);
  }
  function icon(symbol) {
    const i = ui('icon');
    i.setAttribute('aria-hidden', 'true');
    i.title = symbol.label;
    const src = artwork(symbol);
    if (src) i.style.backgroundImage = 'url("' + src + '")';

    return i;
  }
  // Styles are keyed to the app's two ID tables. Label aliases only cover these IDs.
  const aliases = {
    strength: 'str',
    dexterity: 'dex',
    intelligence: 'int',
    armour: 'ar',
    'evasion rating': 'ev',
    evasion: 'ev',
    'energy shield': 'es',
    'unique (foil)': 'uniquefoil',
    'searing exarch item': 'searing_item',
    'eater of worlds item': 'tangled_item',
    fractured: 'fractured_item',
    'double currency': 'DoubleCurrency',
    'double divination cards': 'DoubleDivCards',
    'exchange a unique item': 'ExchangeUnique',
    'exchange a unique': 'ExchangeUnique',
    'exchange unique': 'ExchangeUnique',
    'double a stack of currency': 'DoubleCurrency',
    'double a stack of divination cards': 'DoubleDivCards',
    'gem level': 'gem_level',
    'twice corrupted': 'twice_corrupted',
    'weapon filters': 'weapon_filters',
    'armour filters': 'armour_filters',
    'map filters': 'map_filters',
    'socket filters': 'socket_filters',
    'heist filters': 'heist_filters',
    'sanctum filters': 'sanctum_filters',
    'ultimatum filters': 'ultimatum_filters',
  };
  const filterColors = cat.colors[cat.game];
  const colorsById = new Map(Object.entries(filterColors).map(([id, c]) => [id.toLowerCase(), c]));
  function cdnIcon(key, url) {
    const img = ui('coin', 'img');
    img.alt = '';
    img.referrerPolicy = 'no-referrer';
    const fallback = Object.hasOwn(cat.cdn, key) ? cat.cdn[key] : null;
    img.onerror = () => {
      if (fallback && img.src !== fallback) img.src = fallback;
      else img.remove();
    };
    img.src = Lens.imageURL(url) || fallback;
    return img;
  }
  // Keep the Vue-owned option and label DOM intact. Images have no intrinsic layout.
  function paintIcon(n, urls) {
    const imgs = urls.filter(Boolean);
    if (!imgs.length) return;
    n.dataset.potIcon = String(imgs.length);
    n.style.setProperty('--pot-images', imgs.map((u) => 'url("' + u + '")').join(','));
  }
  const decorated = new WeakMap();
  const groupColors = poe2 ? {} : { ultimatum_filters: '#d20000', trade_filters: '#b0904e' };
  function filter(n) {
    if (
      n.closest('.history,.merchant-history,.resultset,[data-pot-local]') ||
      n.querySelector(filterSel)
    )
      return;
    const cacheKey = [
      revision,
      n.dataset.potOption,
      n.dataset.potArt,
      n.dataset.potKnown,
      n.dataset.potUnique,
      n.closest('.filter')?.dataset.potField,
      n.closest('.filter-group')?.dataset.potGroup,
      n.closest('[data-pot-price]') ? 'p' : '',
      text(n),
    ].join('|');
    const saved = decorated.get(n);
    if (saved?.key === cacheKey && n.hasAttribute('data-pot-icon') && !n.closest('[data-pot-stat]'))
      return;
    decorated.delete(n);
    n.removeAttribute('data-pot-icon');
    n.style.removeProperty('--pot-images');
    n.removeAttribute('data-tl-filter');
    n.style.removeProperty('--tl-color');
    release(n);
    const stat =
      n.closest(
        '[data-pot-stat],.filter-select-mutate,.stat-filters,.stat-filter-group,.search-advanced-items:not(.exchange) .search-advanced-pane.brown .filter-group:has(.mutate-type)'
      ) ||
      n.querySelector('.mutate-type') ||
      n.closest('.filter-group')?.querySelector('input[placeholder*="Stat Filter"]');
    if (stat) {
      if (n.closest('.filter-group-select')) return;
      if (n.matches('.filter-title,.filter-title-clickable') &&
          !n.closest('.multiselect') && n.closest('.filter') &&
          (!n.closest('.filter-group-header') || n.querySelector('.mutate-type'))) {
        paint(n.querySelector(':scope > .mutate-type + span') || n, true);
      } else if (!n.closest('.filter-group-header')) paint(n);
      return;
    }
    const label = norm(text(n))
      .replace(/[?:]+$/, '')
      .trim();
    if (!label) return;
    const field = n.closest('.filter');
    const select = n.matches(
      '.multiselect__option,.multiselect__single,.multiselect__placeholder,.multiselect__tag'
    );
    const itemSearch = n.closest('.search-select');
    const unique = n.matches('[data-pot-unique],.unique') || n.querySelector('.unique');
    let key = select
      ? n.dataset.potOption
      : field?.dataset.potField ||
        n.closest('.filter-group-header')?.closest('.filter-group')?.dataset.potGroup;
    const price =
      n.closest('[data-pot-price]') ||
      (select && /buyout price/i.test(text(field?.querySelector('.filter-title'))));
    if (itemSearch && !unique) return;
    if (
      select &&
      !itemSearch &&
      !price &&
      !field &&
      !n.closest(
        '.search-advanced-items,.filter-group,.multiselect__content-wrapper[data-pot-field]'
      )
    )
      return;
    if (!select && !field && !n.closest('.filter-group-header,.filter-body')) return;
    key = key || aliases[label] || label.replace(/\s+/g, '_');
    const known = n.dataset.potKnown;
    const groupTitle = !select && n.closest('.filter-group-header');
    if (groupTitle && !poe2 && ['trade filters', 'ultimatum filters'].includes(label))
      key = label.replace(' ', '_');
    const color = groupTitle
      ? groupColors[key]
      : unique
      ? '#af6025'
      : known === 'cards'
      ? '#0eb3ff'
      : known === 'unique'
      ? '#af6025'
      : known === 'currency'
      ? '#aa9e82'
      : colorsById.get(String(key).toLowerCase());
    if (cfg.filters && color && !price) {
      n.dataset.tlFilter = key;
      n.style.setProperty('--tl-color', color);
    }
    if (!cfg.filterIcons || known || itemSearch) return;
    if (price) {
      // A composite or equivalent price has no single currency.
      if (
        !select ||
        /\bequivalent\b|\bor\b/i.test(label) ||
        /(?:chaos|exalted)[_-]divine/i.test(key)
      )
        return;
      const id = n.dataset.potOption || Lens.currency(label);
      if (!cat.choices.includes(id) && !Lens.cdn[id]) return;
      paintIcon(n, [Lens.imageURL(n.dataset.potArt) || Lens.cdn[id] || cat.cdn[id]]);
    } else if (!select || n.dataset.potOption != null) {
      const symbol = filterSymbol(String(key));
      paintIcon(n, [artwork(symbol)]);
    }
    if (n.hasAttribute('data-pot-icon')) decorated.set(n, { key: cacheKey });
  }
  Lens.regroup = () => {
    document.dispatchEvent(
      new CustomEvent('pot-presets', {
        detail: JSON.stringify(cat.groups.map(({ id, name }) => ({ id, name }))),
      })
    );
  };
  document.addEventListener('pot-pick-preset', (e) => {
    const preset = cat.groups.find((p) => p.id === e.detail);
    if (!preset || !e.target.matches?.('.filter-group-select')) return;
    const field = e.target;
    field.dispatchEvent(
      new CustomEvent('pot-add-preset', { bubbles: true, detail: JSON.stringify(preset) })
    );
    const result = field.dataset.potResult || 'Could not apply this preset.';
    let output = field.parentElement.querySelector('[data-pot-local="preset-status"]');
    if (!output) {
      output = document.createElement('small');
      output.dataset.potLocal = 'preset-status';
      output.setAttribute('role', 'status');
      field.after(output);
    }
    output.textContent = result;
    clearTimeout(output.dismiss);
    output.dismiss = setTimeout(() => output.remove(), 5000);
  });
  let compactEnabled = false,
    compactChanged = false;
  const restored = browser.runtime
    .sendMessage({ kind: 'compact' })
    .then((value) => {
      if (!compactChanged) compactEnabled = value === true;
    })
    .catch(() => {});
  // Keep the link separate from Vue's button so a launch cannot submit a search.
  let appLogo=''
  const appLinks=new Map()
  function updateAppLink(link){
    link.setAttribute('href',location.href.replace(/^https:/,'pot:'))
  }
  function appButtons(){
    for(const [button,entry] of appLinks){
      if(cfg.openInApp && button.isConnected && entry.link.parentElement===button.parentElement)continue
      entry.observer.disconnect()
      entry.link.parentElement?.removeAttribute('data-pot-app-host')
      entry.link.remove()
      appLinks.delete(button)
    }
    if(!cfg.openInApp)return
    for(const button of all(document,'.controls-center > button.search-btn')){
      const parent=button.parentElement
      const old=appLinks.get(button)
      if(old){old.align();updateAppLink(old.link);continue}
      const link=document.createElement('a')
      link.dataset.potLocal='open-app'
      link.title='Open Search in Path of Trading App'
      link.setAttribute('aria-label',link.title)
      if(appLogo)link.style.backgroundImage='url("'+appLogo+'")'
      else link.textContent='PoT'
      updateAppLink(link)
      for(const type of ['pointerdown','contextmenu','click','auxclick'])link.addEventListener(type,e=>{
        updateAppLink(link)
        e.stopPropagation()
      })
      if(getComputedStyle(parent).position==='static')parent.dataset.potAppHost=''
      button.after(link)
      const align=()=>{
        const size=Math.min(28,button.offsetHeight,button.offsetWidth)
        link.style.width=link.style.height=size+'px'
        link.style.left=(button.offsetLeft+button.offsetWidth-size)+'px'
        link.style.top=(button.offsetTop+(button.offsetHeight-size)/2)+'px'
      }
      const observer=new ResizeObserver(align)
      observer.observe(button);observer.observe(parent)
      appLinks.set(button,{link,observer,align})
      align()
    }
  }
  function compactButton() {
    for (const clear of all(document, '.controls-right .clear-btn,button.clear-btn')) {
      if (clear.closest('.history,.merchant-history,.resultset,.filter-group')) continue;
      let button = clear.previousElementSibling;
      if (!button?.matches('[data-pot-local="compact"]')) {
        button = document.createElement('button');
        button.className = 'btn pot-compact-btn';
        button.dataset.potLocal = 'compact';
        button.type = 'button';
        button.textContent = 'Compact';
        button.title = 'Compact listings in this tab';
        button.onclick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          compactChanged = true;
          compactEnabled = !compactEnabled;
          browser.runtime.sendMessage({ kind: 'compact', enabled: compactEnabled }).catch(() => {});
          document.documentElement.toggleAttribute('data-tl-compact', compactEnabled);
          full = true;
          schedule();
        };
        clear.before(button);
      }
      button.setAttribute('aria-pressed', String(compactEnabled));
    }
  }
  function affix(mod, kind) {
    const meta = $(mod, '.lc.r,.mod-name,.modName,[data-mod-name]');
    const names = [mod.dataset.modName, meta?.dataset.modName, text(meta), meta?.title].filter(
      Boolean
    );
    const hash = $(mod, '[data-field]')?.dataset.field || mod.dataset.field || '';

    for (const raw of names)
      for (let name of norm(raw).split(/\s+\+\s+|\n/)) {
        name = name
          .replace(/\s*\(.*$/, '')
          .replace(/^(?:prefix|suffix)[: ]+/, '')
          .replace(/^["“]|["”]$/g, '')
          .trim();
        if (
          !name ||
          /^(crafted|fractured|explicit|implicit|enchant|rune|prefix|suffix|p\d+|s\d+)$/i.test(name)
        )
          continue;
        const symbol = getModSymbolByName(name, poe2, kind, hash);
        if (symbol) return symbol;
      }
    return null;
  }
  function titleSymbols(row, header) {
    const flags = new Set((row.dataset.tlFlags || '').split(' '));
    // Only fall back to native title markers when the item props were unavailable.
    if (!row.dataset.tlFlags) {
      for (const n of [
        header,
        ...all(header, '.item-popup__symbol,[class*="symbol"],[class*="Influence"],.l,.r'),
      ]) {
        for (const x of norm(n.className + ' ' + n.title).split(/[^a-z]+/)) {
          flags.add(
            { synthetic: 'synthesised', memory: 'memoryItem', vaal: poe2 ? 'mutated' : 'vaal' }[
              x
            ] || x
          );
        }
      }
    }
    const symbols = getCategorySymbols(
      Object.fromEntries([...flags].map((k) => [k, true])),
      poe2
    ).filter(artwork);
    header.toggleAttribute('data-tl-symbols', !!symbols.length);
    if (symbols.length)
      for (const side of ['left', 'right']) {
        const box = ui('symbols');
        box.dataset.side = side;
        for (const symbol of side === 'left' ? symbols : [...symbols].reverse())
          box.append(icon(symbol));
        if (side === 'left') header.prepend(box);
        else header.append(box);
      }
    return flags;
  }
  function race(row, flags) {
    const body =
      $(row, '.item-popup__content,.itemBoxContent,.itemContent,.item-popup,.itemPopupContainer') ||
      $(row, '.middle');
    if (!body) return;
    const entries = [
      ['cisRaceReward', 'CIS'],
      ['seaRaceReward', 'SEA'],
      ['thRaceReward', 'TH'],
    ];
    const original = all(body, 'div,span,p').find(
      (n) => !n.children.length && /^(?:(?:CIS|SG|SEA|TH) )?Race (?:Season )?Reward$/i.test(text(n))
    );
    const fromText = text(body).match(/\b(CIS|SG|SEA|TH) Race (?:Season )?Reward\b/i);
    const region = entries.find(([key]) => flags.has(key))?.[1] || fromText?.[1].toUpperCase();
    if (!region && !original) return;
    if (original) original.setAttribute('data-tl-hidden', '');
    const tag = ui('reward');
    tag.textContent = (region ? (region === 'SG' ? 'SEA' : region) + ' ' : '') + 'Race Reward';
    body.append(tag);
  }
  let lastPath = '',
    feed = null,
    fetching = '',
    refreshMarket;
  const marketPath = Lens.marketPath;
  async function ensureFeed() {
    if (!cfg.convert || !/^\/trade2?\/search(?:\/|$)/.test(location.pathname)) return;
    const { realm } = marketPath();
    if (fetching === realm || (feed?.realm === realm && feed.expires > Date.now())) return;
    fetching = realm;
    try {
      const data = await Lens.openRealm(realm);
      if (marketPath().realm !== realm) return;
      feed = { ...data, realm };
      clearTimeout(refreshMarket);
      refreshMarket = setTimeout(ensureFeed, Math.max(30000, feed.expires - Date.now() + 500));
      full = true;
      schedule();
    } finally {
      if (fetching === realm) fetching = '';
    }
  }
  function price(row, box) {
    if (!cfg.convert || !box) return;
    const market = marketPath();
    const league = row.dataset.potLeague || market.league;
    if (!league) return;
    const field = $(box, '[data-field="price"]') || box;
    const amountNode = $(field, 'br + span,.amount,.price-amount');
    const currency = $(field, '.currency-text,.currency'),
      img = $(field, 'img');
    const raw =
      row.dataset.potCurrency || field.dataset.currency || text(currency) || img?.title || img?.alt;
    const value = Number(
      row.dataset.potAmount ||
        field.dataset.amount ||
        text(amountNode) ||
        text(field).match(/(\d+(?:\.\d+)?)\s*[x×]/i)?.[1]
    );
    const from = Lens.currency(raw),
      to = poe2 ? cfg.target2 : cfg.target;
    if (!(value > 0) || from === to) return;
    const mult = Lens.convertRate(market.realm, league, from, to, cfg);
    if (!(mult > 0) || !Number.isFinite(mult)) return;
    const badge = ui('price'),
      x = Math.round(value * mult * 10) / 10;
    badge.textContent = '≈ ' + (x === 0 ? '<0.1' : x.toLocaleString('en-US')) + ' ';
    if (Lens.cdn[to] || cat.cdn[to]) badge.append(cdnIcon(to, Lens.cdn[to]));
    badge.append(document.createTextNode(' ' + (Lens.names?.[to] || cat.names[to] || to)));
    box.append(badge);
  }
  // Flatten ancestors using CSS. Never move, duplicate, activate or re-enable trade controls.
  function compact(row, header, box) {
    if (!compactEnabled) {
      row.removeAttribute('data-tl-open');
      return;
    }
    const picture = $(
      row,
      '.left .icon > img,.left .iconContainer img,.left img:not([alt="socket"])'
    );
    if (
      !picture ||
      !header ||
      !box ||
      header.matches('.middle,.itemPopupContainer,.item-popup') ||
      row.matches('.gone,.error,.refreshing')
    )
      return;
    const actions = all(row, '.right button,.right a.btn');
    const action =
      actions.find((a) =>
        /\b(?:travel|teleport(?:ing)?|hideout)\b/i.test(text(a) + ' ' + a.title)
      ) || actions.find((a) => a.matches('.direct-btn,.whisper-btn'));
    function keep(n, role) {
      if (!n) return;
      n.dataset.tlPart = role;
      for (let p = n.parentElement; p && p !== row; p = p.parentElement) p.dataset.tlPart = 'wrap';
    }
    keep(header, 'title');
    keep(picture, 'picture');
    keep(box, 'cost');
    keep(action, 'action');
    row.dataset.tlSmall = '';
    const toggle = ui('toggle', 'button');
    toggle.type = 'button';
    function update() {
      const open = row.hasAttribute('data-tl-open');
      toggle.title = open ? 'Collapse listing' : 'Expand listing';
      toggle.setAttribute('aria-label', toggle.title);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? '−' : '+';
    }
    update();
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      row.toggleAttribute('data-tl-open');
      update();
    });
    row.append(toggle);
  }
  const runeSelector = '.runeMod,.item-mod--rune,.item-mod--runeMod,[data-field^="rune."]';
  const runeKey = s => norm(s).replace(/\[([^\]|]+)(?:\|([^\]]+))?\]/g,(_,k,v)=>v||k)
    .replace(/\s+/g,'').replace(/−/g,'-');
  const bondedRanges = new Set();
  const bondedPrefixes = new Highlight();
  CSS.highlights.set('pot-bonded-prefix', bondedPrefixes);
  function grayPrefix(body, label) {
    const it = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
    let joined = '', t;
    const runs = [];
    while ((t = it.nextNode())) {
      if (t.parentElement.closest('.lc.r,.lc.l,[data-tl-ui]')) continue;
      runs.push([t, joined.length]);
      joined += t.data;
    }
    const start = joined.search(/\S/);
    if (start < 0 || !norm(joined.slice(start)).startsWith(norm(label))) return;
    let end = start + label.length;
    end += joined.slice(end).match(/^\s*:?/)[0].length;
    for (const [node, pos] of runs) {
      if (pos >= end || pos + node.length <= start) continue;
      const range = new Range();
      range.setStart(node, Math.max(0, start - pos));
      range.setEnd(node, Math.min(end - pos, node.length));
      bondedRanges.add(range);
      bondedPrefixes.add(range);
    }
  }
  function runeDisplay(row, middle) {
    for (const n of all(middle, '[data-pot-rune],[data-pot-bonded],[data-pot-rune-hidden]')) {
      delete n.dataset.potRune;
      delete n.dataset.potBonded;
      delete n.dataset.potRuneHidden;
    }
    let entries;
    try { entries = JSON.parse(row.dataset.potRunes || '[]'); } catch { entries = []; }
    const byText = new Map(entries.map(([name,label,active]) => [runeKey(name), {label,active}]));
    const regular = [], active = [], inactive = [], slots = [];
    let label = 'Bonded';
    const lines = new Set(all(middle, modSel + ',' + runeSelector + ',.bondedMod,.item-mod--bonded')
      .map(n=>n.closest(modSel) || n));
    for (const line of lines) {
      if (line.matches('.bondedMod,.item-mod--bonded')) {
        line.dataset.potBonded = '';
        continue;
      }
      if (/(?:explicit|implicit|crafted|fractured|enchant|desecrated|veiled|scourge|utility|mutated)(?:Mod|\b)/i.test(line.className)) continue;
      const body = $(line, ':scope > .lc.s,:scope > .lc:not(.r,.l)') || line;
      const name = text(body);
      const info = byText.get(runeKey(name));
      if (!info && !line.matches(runeSelector) && !body.matches(runeSelector) &&
          !line.closest('.runeMods,.item-popup__runes,[data-field="runeMods"]')) continue;
      line.dataset.potRune = '';
      if (cfg.hideRunes) {
        line.dataset.potRuneHidden = '';
        continue;
      }
      slots.push(line);
      const prefix = info?.label || (/^Bonded\s*:/i.test(name) ? 'Bonded' : '');
      if (!prefix) { regular.push(line); continue; }
      label = prefix;
      (info?.active ? active : inactive).push(line);
      if (info?.active || !cfg.collapseBonded) grayPrefix(body, prefix);
      else line.dataset.potBonded = '';
    }
    // Sort only rune slots, without cloning native elements or their handlers.
    const ordered = [...regular, ...active, ...inactive];
    if (ordered.some((line,i)=>line!==slots[i])) {
      const holes = slots.map(line=>{
        const hole = document.createComment('rune');
        line.replaceWith(hole);
        return hole;
      });
      holes.forEach((hole,i)=>hole.replaceWith(ordered[i]));
    }
    if (!inactive.length || !cfg.collapseBonded) return;
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.dataset.tlUi = 'bonded';
    function update() {
      const expanded = row.hasAttribute('data-pot-bonded-open');
      toggle.setAttribute('aria-expanded', String(expanded));
      toggle.textContent = expanded ? '▾ - ' + label : '▸ +' + inactive.length + ' ' + label;
      for (const n of inactive) n.toggleAttribute('data-pot-rune-hidden', !expanded);
    }
    toggle.onclick = e => {
      e.stopPropagation();
      row.toggleAttribute('data-pot-bonded-open');
      update();
    };
    update();
    inactive[0].before(toggle);
  }
  // Size the actual Vue list before paint. Search, focus, selection and keyboard
  // navigation stay with the native multiselect.
  const groupSelector = '.filter-group-select .multiselect__content-wrapper,[data-pot-groups]';
  function groupLayout() {
    for (const list of all(document, groupSelector)) {
      const root = list.closest('.filter-group-select') ||
        document.querySelector('.filter-group-select.multiselect--active');
      if (!root || !list.getClientRects().length) {
        list.removeAttribute('data-pot-grid');
        continue;
      }
      const box = root.getBoundingClientRect();
      const items = all(list,'li.multiselect__element').filter(li=>li.getClientRects().length);
      const above = box.top - 10, below = innerHeight - box.bottom - 10;
      const count = Math.max(1,items.length);
      const step = 27;
      const up = below < count * step + 6 && above > below;
      const room = Math.max(1,Math.floor(((up ? above : below) - 6) / step));
      const maxWidth = Math.max(1,document.documentElement.clientWidth - 20);
      const cols = Math.ceil(count/room);
      let rows = Math.ceil(count/cols);
      const group = items.findIndex(li=>text(li)==='Custom stat groups');
      if (group >= 0 && (group+1)%rows === 0 && rows < room) rows++;
      const width = Math.min(maxWidth, Math.max(Math.round(box.width), 290, cols * 224));
      const x = Math.round(Math.max(10, Math.min(box.left, maxWidth + 10 - width)));
      const y = Math.round(up ? box.top - rows * step - 5 : box.bottom + 1);
      const values = {rows,cols,x:x+'px',y:Math.max(4,y)+'px',width:width+'px'};
      for (const [k,v] of Object.entries(values)) {
        const key = '--pot-group-'+k;
        if (list.style.getPropertyValue(key)!==String(v)) list.style.setProperty(key,v);
      }
      if (!list.hasAttribute('data-pot-grid')) list.dataset.potGrid = '';
      for (const li of items) {
        const option = $(li,'.multiselect__option');
        if (option && (!option.title || option.dataset.potCaption)) {
          const caption = text(option);
          if (option.title !== caption) option.title = caption;
          option.dataset.potCaption = '1';
        }
      }
    }
  }
  // The trade renderer is batched. The group menu must not wait for that timer.
  const groupWatch = new MutationObserver(records=>{
    for (const record of records) {
      const target = record.target.nodeType === 1 ? record.target : record.target.parentElement;
      if (target?.closest('.filter-group-select,[data-pot-groups]') ||
          [...record.addedNodes].some(n=>n.nodeType===1 &&
            (n.matches('.filter-group-select,[data-pot-groups]') || n.querySelector('.filter-group-select')))) {
        groupLayout();
        break;
      }
    }
  });
  groupWatch.observe(document.body,{subtree:true,childList:true,characterData:true,
    attributes:true,attributeFilter:['class','style','data-pot-groups']});
  groupLayout();
  let groupFrame;
  function moveGroups() {
    if (groupFrame || !document.querySelector('[data-pot-grid]')) return;
    groupFrame = requestAnimationFrame(()=>{groupFrame=0; groupLayout();});
  }
  window.addEventListener('resize',moveGroups);
  window.addEventListener('scroll',moveGroups,true);
  function styleMods(middle, kind) {
    // Older markup can nest craftedMod/fracturedMod spans inside the same
    // item-mod. Determine both flags once, then shade only the owning row.
    for (const n of all(middle, '[data-tl-bench],[data-pot-mixed],[data-pot-mod]')) {
      n.removeAttribute('data-tl-bench');
      n.removeAttribute('data-pot-mixed');
      n.removeAttribute('data-pot-mod');
    }
    for (const m of all(middle, modSel)) {
      if (m.parentElement.closest(modSel)) continue;
      const line = $(m, '.lc.s,.lc:not(.r,.l),.item-mod__text') || m;
      const flags = [m.className, m.dataset.field, line.dataset.field, text($(m,'.lc.r'))];
      for (const part of all(m, '[class*="crafted" i],[class*="fractured" i],[data-field]'))
        flags.push(part.className, part.dataset.field);
      const source = flags.join(' ');
      if (/crafted/i.test(source)) {
        m.dataset.tlBench = '';
        if (/fractured/i.test(source)) m.dataset.potMixed = '';
      }
      const matched = cfg.sources && affix(m, kind);
      if (!artwork(matched)) continue;
      line.dataset.potMod = '';
      const left = icon(matched), right = icon(matched);
      left.dataset.side = 'left';
      right.dataset.side = 'right';
      line.append(left, right);
    }
  }
  function decorate(row) {
    for (const n of all(row, '[data-tl-ui]')) n.remove();
    for (const n of all(row, '[data-tl-part],[data-tl-hidden]')) {
      n.removeAttribute('data-tl-part');
      n.removeAttribute('data-tl-hidden');
    }
    row.removeAttribute('data-tl-small');
    const middle = $(row, '.middle');
    if (!middle) return;
    const legacy = $(middle, '.itemName')?.parentElement;
    const header =
      $(middle, headerSel) ||
      (legacy && !legacy.matches('.middle,.itemPopupContainer,.item-popup') ? legacy : null);
    const box = $(row, '.right .price') || $(row, '.right [data-field="price"]');
    if (header) {
      header.dataset.tlHeader = '';
      const flags = titleSymbols(row, header);
      race(row, flags);
    }
    const kind = row.dataset.potClass || text($(middle, '[data-field="item_class"]'));
    styleMods(middle, kind);
    for (const prop of all(middle, propertySel)) {
      if (prop.closest(modSel) || prop.parentElement.closest(propertySel)) continue;
      paint(prop, false, true);
    }
    runeDisplay(row, middle);
    price(row, box);
    compact(row, header, box);
  }

  let full = false,
    timer = 0,
    dirtyForm = false,
    dirtyHistory = false;
  const rows = new Set();
  const observer = new MutationObserver((records) => {
    for (const r of records) {
      const n = r.target.nodeType === 1 ? r.target : r.target.parentElement;
      if (!n || n.closest('[data-tl-ui],[data-pot-local]')) continue;
      if (
        r.type === 'childList' &&
        [...r.addedNodes, ...r.removedNodes].every(
          (c) => c.nodeType === 1 && c.matches('[data-pot-local]')
        )
      )
        continue;
      if (/^\/trade2?\/history(?:\/|$)/.test(location.pathname) &&
          (n.closest('.itemPopupContainer,.item-popup,.results,.resultset') ||
           [...r.addedNodes].some(c=>c.nodeType===1 && (c.matches('.itemPopupContainer,.item-popup') || c.querySelector('.itemPopupContainer,.item-popup')))))
        dirtyHistory = true;
      const row = n.closest(rowSel);
      if (row) {
        if (r.attributeName === 'data-id') {
          row.removeAttribute('data-tl-flags');
          delete row.dataset.potRunes;
          delete row.dataset.potBondedOpen;
          row.removeAttribute('data-tl-open');
        }
        if (
          !n.closest('.right small,time,.relative-time,.sockets') &&
          (r.attributeName !== 'class' || n === row || n.matches('.direct-btn,' + modSel) || n.closest(propertySel))
        )
          rows.add(row);
        continue;
      }
      if (n.closest('.history,.merchant-history,[class*="__account-name"],#account-box'))
        dirtyHistory = true;
      if (
        n.closest(
          '.search-advanced-items,.filter-group,.multiselect,.multiselect__content-wrapper,.search-select,.filter-body'
        )
      )
        dirtyForm = true;
      for (const c of r.addedNodes) {
        if (c.nodeType !== 1) continue;
        if (c.matches(rowSel)) rows.add(c);
        else {
          for (const row of all(c, rowSel)) rows.add(row);
          const contains = (sel) => c.matches(sel) || c.querySelector(sel);
          if (
            contains('.search-bar.history,.merchant-history,[class*="__account-name"],#account-box')
          )
            dirtyHistory = true;
          if (
            contains(
              '.search-btn,.clear-btn,.multiselect,.filter-group,.multiselect__content-wrapper,.search-select,.filter-body'
            )
          )
            dirtyForm = true;
        }
      }
    }
    if (dirtyForm || dirtyHistory || rows.size || lastPath !== location.pathname) schedule();
  });
  function refresh() {
    timer = 0;
    observer.disconnect();
    try {
      const changed = lastPath !== location.pathname;
      lastPath = location.pathname;
      if (full || changed) for (const row of all(document, rowSel)) rows.add(row);
      if (full || changed || dirtyHistory || dirtyForm || rows.size)
        document.dispatchEvent(new Event('tl-read-rendered'));
      for (const n of colored.keys()) {
        if (!n.isConnected || (rows.size && rows.has(n.closest(rowSel)))) release(n);
      }
      if (full || changed || dirtyForm) {
        for (const n of all(document, filterSel)) filter(n);
        appButtons();
        compactButton();
      }
      for (const range of bondedRanges) {
        const node = range.startContainer;
        if (range.collapsed || !node.isConnected || rows.has(node.parentElement?.closest(rowSel)))
          { bondedRanges.delete(range); bondedPrefixes.delete(range); }
      }
      for (const row of rows) if (row.isConnected) decorate(row);
      if (full || changed || dirtyHistory) Lens.history(cfg, full);
      if (full || changed || rows.size) ensureFeed();
    } finally {
      rows.clear();
      full = dirtyHistory = dirtyForm = false;
      observer.observe(document.body, {
        subtree: true,
        attributes: true,
        childList: true,
        characterData: true,
        attributeFilter: ['class', 'data-id', 'data-field', 'disabled'],
      });
    }
  }
  function schedule() {
    if (!timer) timer = setTimeout(refresh, 32);
  }
  let configTurn = 0;
  async function configure() {
    const turn = ++configTurn;
    const [values, bundled] = await Promise.all([
      browser.storage.local.get(['settings', 'wallpaper']),
      Lens.assets,
      Lens.ready,
      restored,
    ]);
    if (turn !== configTurn) return;
    revision++;
    cfg = Lens.cfg = Lens.settings(values.settings);
    Lens.regroup();
    appLogo=bundled.logo||'';
    pictures = Object.fromEntries(
      Object.entries(bundled.icons || {}).filter(([, data]) => imageOK(data))
    );
    wallpaper = values.wallpaper || '';
    cfg.rules = Lens.rules || [];
    matcher = Lens.matcher(cfg.rules);
    applyTheme();
    full = true;
    schedule();
  }
  Lens.repaint = () => {
    filterCache.clear();
    if (cfg) {
      revision++;
      full = true;
      schedule();
    }
  };
  Lens.recolor = () => {
    if (!cfg) return;
    cfg.rules = Lens.rules;
    matcher = Lens.matcher(cfg.rules);
    applyTheme();
    full = true;
    schedule();
  };
  browser.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && ['settings', 'wallpaper'].some((k) => k in changes))
      configure();
  });
  window.addEventListener('popstate', () => {
    full = true;
    schedule();
  });
  window.navigation?.addEventListener('navigatesuccess',()=>{
    for(const {link} of appLinks.values())updateAppLink(link)
    schedule()
  });
  configure();
})();
