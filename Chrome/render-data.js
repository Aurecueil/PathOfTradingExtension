// Path of Trading • Vue 2/3 form and render adapters. Runs in the page world.
// No transport hooks, service calls, form submissions or direct trade actions.
(() => {
  'use strict';
  const cat = globalThis[Symbol.for('pot.catalog.v2')];
  const flags = [...cat.flags, 'cisRaceReward', 'seaRaceReward', 'thRaceReward'];
  const get = (el, key) => el?.querySelector(key);
  const mark = (node, key, value) => {
    if (!node) return;
    if (value == null || value === '') delete node.dataset[key];
    else if (node.dataset[key] !== String(value)) node.dataset[key] = String(value);
  };
  const lookup = new WeakMap(),
    patched = new WeakSet(),
    extended = new WeakSet();
  let form = null;
  // Match ItemStats.svelte using only data already in the rendered item.
  function runeData(item) {
    const mods = item.runeMods || [];
    if (!mods.length) return '';
    const raw = m => typeof m === 'string' ? m : m?.description || m?.text || '';
    const plain = s => s.replace(/\[([^\]|]+)(?:\|([^\]]+))?\]/g, (_,k,label)=>label || k);
    const prefix = /^\s*\[ShamanOnlyMods\|([^\]]*)\]\s*:?\s*/i;
    const effect = m => plain(raw(m).replace(prefix, '')).replace(/^\s*Bonded\s*:/i,'')
      .replace(/\s+/g,' ').trim().toLowerCase();
    const sockets = item.socketedItems || [];
    const fox = s => /\/AzmeriSocketableFox\.png(?:$|\?)/i.test(s.icon || '') ||
      /^Fox Idol$/i.test(s.baseType || s.typeLine || '');
    const foxHash = h => String(h || '').endsWith('rune.stat_726496846');
    const active = mods.some(m=>foxHash(m?.hash)) ||
      (item.extended?.hashes?.rune || []).some(h=>foxHash(h?.[0])) || sockets.some(fox);
    const benefits = new Set();
    if (active) for (const socket of sockets) {
      if (fox(socket) || !socket.properties?.some(p=>
        /^\[?idol(?:\|[^\]]*)?\]?$/i.test(p.name?.trim()) || /^idol$/i.test(plain(p.name || '').trim()))) continue;
      for (const mod of socket.bondedMods || []) {
        const name = effect(mod);
        if (!name) continue;
        benefits.add(name);
        if (name.includes(':')) benefits.add(name.slice(name.indexOf(':')+1).trim());
      }
    }
    return JSON.stringify(mods.map(m=>{
      const label = raw(m).match(prefix)?.[1] || (/^\s*Bonded\s*:/i.test(raw(m)) ? 'Bonded' : '');
      return [plain(raw(m)), label, !!label && benefits.has(effect(m))];
    }));
  }
  function attach(row, item, listing) {
    if (!item || !row?.matches?.('.resultset:not(.exchange) > .row')) return;
    mark(row, 'tlFlags', flags.filter((k) => item[k] || item.influences?.[k]).join(' ') || '-');
    mark(row, 'potCurrency', listing?.price?.currency);
    mark(row, 'potLeague', item.league);
    mark(row, 'potRunes', runeData(item));
    mark(row, 'potAmount', listing?.price?.amount);
    mark(
      row,
      'potClass',
      [...(item.properties || []), ...(item.additionalProperties || [])].find((p) => p.type === 109)
        ?.name
    );
  }
  const clean = (s) =>
    String(s ?? '')
      .toLowerCase()
      .replace(/[^a-z0-9%#]+/g, ' ')
      .trim();
  const aliases = {
    hp: 'life',
    es: 'energy shield',
    ms: 'movement speed',
    as: 'attack speed',
    aps: 'attacks per second',
    crit: 'critical',
    res: 'resist',
    phys: 'physical',
    ele: 'elemental',
    light: 'lightning',
    str: 'strength',
    dex: 'dexterity',
    int: 'intelligence',
  };
  function smartFilter(options, query, label, customLabel) {
    const words = clean(query).split(/\s+/).filter(Boolean);
    const q = clean(query);
    const matches = [];
    for (const entry of options) {
      const name = clean(entry.text || entry[label] || entry);
      const full = clean(entry.type) + ' ' + name;
      let rank = name.includes(q) ? 0 : 1;
      let ok = true;
      for (const token of words) {
        if (
          full.includes(token) ||
          (Object.hasOwn(aliases, token) && full.includes(aliases[token]))
        )
          continue;
        if (token.length < 3) {
          ok = false;
          break;
        }
        let j = 0;
        const fuzzy = full.split(' ').some((word) => {
          j = 0;
          for (const ch of word) if (ch === token[j]) j++;
          return j === token.length;
        });
        if (!fuzzy) {
          ok = false;
          break;
        }
        rank = 2;
      }
      if (ok) matches.push([rank, entry]);
    }
    return matches.sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  }
  function patchSearch(vm, root) {
    if (patched.has(vm) || typeof vm.filterOptions !== 'function') return;
    const original = vm.filterOptions;
    vm.filterOptions = function (options, q, ...rest) {
      if (!q || (!root.matches('.filter-select-mutate') && !root.matches('[data-pot-stat]')))
        return original(options, q, ...rest);
      return smartFilter(options, q, ...rest);
    };
    patched.add(vm);
  }
  let sentArt, sentStats, sentLeagues;
  // Read only catalog records already in the page's store, never the transport.
  function catalogFrom(vm) {
    const src = vm.static_ || vm.$store?.state?.static_;
    if (!src) return;
    const payload = {};
    if (Array.isArray(src.leagues) && src.leagues.length && src.leagues !== sentLeagues) {
      sentLeagues = src.leagues;
      payload.leagues = src.leagues.map(({ realm, id }) => ({ realm, id }));
    }
    const art = src.exchangeData?.length ? src.exchangeData : src.exchangeDataFlat;
    if (art && sentArt !== art) {
      const groups = Array.isArray(art) ? art : [{ id: 'currency', entries: Object.values(art) }];
      const picked = groups.map((g) => ({
        id: g.id,
        entries: (g.entries || [])
          .filter(Boolean)
          .map(({ id, text, image }) => ({ id, text, image })),
      }));
      if (picked.some((g) => g.entries.length)) {
        payload.exchangeData = picked;
        sentArt = art;
      }
    }
    const stats = src.knownStats;
    if (stats?.length && stats !== sentStats) {
      payload.knownStats = stats.map(({ id, label, entries }) => ({
        id,
        label,
        entries: entries.map(({ id, text, type, option }) => ({ id, text, type, option })),
      }));
      sentStats = stats;
    }
    if (Object.keys(payload).length)
      document.dispatchEvent(new CustomEvent('pot-catalog', { detail: JSON.stringify(payload) }));
  }
  function expandPrice(vm, instance) {
    if (extended.has(vm)) return;
    const ctx = instance?.ctx || vm;
    let proto = ctx,
      d;
    while (proto && !(d = Object.getOwnPropertyDescriptor(proto, 'options')))
      proto = Object.getPrototypeOf(proto);
    if (!d?.get || (proto === ctx && !d.configurable)) return;
    const catalog = vm.static_?.exchangeDataFlat || {};
    const extra = cat.choices.map((id) => ({
      id,
      text: String(catalog[id]?.text || cat.names[id] || id),
    }));
    let before, after;
    Object.defineProperty(ctx, 'options', {
      configurable: true,
      enumerable: true,
      get() {
        const native = d.get.call(vm);
        if (!Array.isArray(native)) return native;
        if (native !== before) {
          before = native;
          const ids = new Set(native.filter(Boolean).map((x) => x.id));
          after = native.filter(Boolean).concat(extra.filter((x) => !ids.has(x.id)));
          if (!ids.has(null)) after.unshift({ id: null, text: vm.translate?.('Any') || 'Any' });
        }
        return after;
      },
    });
    // A cached selected-value computed may still point at Any on initial restore.
    let optProto = ctx,
      opt;
    while (optProto && !(opt = Object.getOwnPropertyDescriptor(optProto, 'option')))
      optProto = Object.getPrototypeOf(optProto);
    if (opt?.get && (optProto !== ctx || opt.configurable)) {
      Object.defineProperty(ctx, 'option', {
        enumerable: true,
        configurable: true,
        get() {
          const current = vm.value?.option ?? vm.state?.option;
          return current != null
            ? vm.options.find((x) => x.id === current) || opt.get.call(vm)
            : opt.get.call(vm);
        },
      });
    }
    extended.add(vm);
    vm.$forceUpdate?.();
  }
  function optionMeta(node, option, owner, kind) {
    if (!node) return;
    const id = option?.id;
    mark(node, 'potOption', id);
    mark(node, 'potKnown', option?.id != null ? kind : '');
    if (!owner) return;
    const image = owner.static_?.exchangeDataFlat?.[id]?.image;
    // The trade site supplies both relative /gen/image/... paths and absolute URLs.
    let url = '';
    if (typeof image === 'string') {
      try {
        const u = new URL(image, 'https://web.poecdn.com/');
        if (
          u.origin === 'https://web.poecdn.com' &&
          /^\/(image\/Art\/|gen\/image\/)/.test(u.pathname) &&
          !u.username &&
          !u.password
        )
          url = u.href;
      } catch {}
    }
    mark(node, 'potArt', url);
  }
  // Extend only the rendered multiselect list. Local choices must never enter
  // the history v-model (the site watches it and automatically loads a league).
  const localMenus = new WeakMap();
  let presets = [],
    presetRevision = 0;
  document.addEventListener('pot-presets', (e) => {
    if (typeof e.detail !== 'string') return;
    const list = JSON.parse(e.detail);
    if (!Array.isArray(list)) return;
    presets = list.map((p) => ({
      id: 'pot.preset.' + p.id,
      title: p.name,
      text: p.name,
      potPreset: p.id,
    }));
    presetRevision++;
    for (const el of document.querySelectorAll('.filter-group-select'))
      lookup.get(el)?.$forceUpdate?.();
  });
  document.addEventListener('pot-leagues', (e) => {
    if (typeof e.detail !== 'string') return;
    const menu = localMenus.get(e.target);
    if (!menu?.history || menu.json === e.detail) return;
    menu.json = e.detail;
    const data = JSON.parse(e.detail);
    menu.otherAccount = data.otherAccount;
    menu.leagues = data.leagues.map((name, i) => ({
      id: 'pot.archive.' + i,
      text: name,
      title: name,
      potArchive: name,
    }));
    menu.version++;
    lookup.get(e.target)?.$forceUpdate?.();
  });
  function localMenu(vm, instance, root) {
    const history = !!root.closest(
      '.history .filter-group-header,.merchant-history .filter-group-header'
    );
    if (!history && !root.matches('.filter-group-select')) return;
    if (localMenus.get(root)?.vm === vm || typeof vm.select !== 'function') return;
    const ctx = instance?.ctx || vm;
    let proto = ctx,
      descriptor;
    while (proto && !(descriptor = Object.getOwnPropertyDescriptor(proto, 'filteredOptions')))
      proto = Object.getPrototypeOf(proto);
    if (!descriptor?.get || (proto === ctx && !descriptor.configurable)) return;
    const menu = { vm, history, version: 0, leagues: [] };
    let lastInput, lastResult, version, search;
    Object.defineProperty(ctx, 'filteredOptions', {
      configurable: true,
      enumerable: true,
      get() {
        const original = descriptor.get.call(vm);
        if (!Array.isArray(original)) return original;
        const current = history ? menu.version : presetRevision;
        const query = (vm.search || '').trim().toLowerCase();
        if (lastInput === original && current === version && search === query) return lastResult;
        version = current;
        search = query;
        lastInput = original;
        const native = new Set();
        if (history && !menu.otherAccount) {
          const collect = list => {
            if (!Array.isArray(list)) return;
            for (const entry of list) {
              if (entry?.$isLabel) continue;
              const children = entry?.[vm.groupValues] || entry?.entries;
              if (Array.isArray(children)) collect(children);
              else for (const v of [entry?.text,entry?.id,entry?.label,entry?.name,entry])
                if (typeof v==='string') native.add(v.trim().toLowerCase());
            }
          };
          collect(vm.options);
          collect(original);
        }
        const rows = (history ? menu.leagues : presets).filter(p=>
          !native.has(p.text.trim().toLowerCase()) && (!query || p.text.toLowerCase().includes(query))
        );
        const head = {
          $isLabel: true,
          $groupLabel: history ? 'Saved leagues' : 'Custom stat groups',
          id: 'pot.local.label',
        };
        return (lastResult = rows.length ? [...original, head, ...rows] : original);
      },
    });
    // Never patch the site's selected label or model. Only append local options.
    const original = vm.select;
    vm.select = function (option, ...args) {
      if (option && (history ? menu.leagues : presets).includes(option)) {
        if (vm.disabled) return;
        if (history)
          root.dispatchEvent(
            new CustomEvent('pot-pick-league', { bubbles: true, detail: option.potArchive })
          );
        else
          root.dispatchEvent(
            new CustomEvent('pot-pick-preset', { bubbles: true, detail: option.potPreset })
          );
        vm.search = '';
        vm.deactivate();
        return;
      }
      if (history && option && !option.$isLabel && !option.$isDisabled && !vm.disabled) {
        root.dispatchEvent(new CustomEvent('pot-pick-league', { bubbles: true, detail: '' }));
      }
      return original.call(vm, option, ...args);
    };
    localMenus.set(root, menu);
    if (history) root.dispatchEvent(new Event('pot-league-ready', { bubbles: true }));
    vm.$forceUpdate?.();
  }
  function readSelect(vm, root, instance) {
    lookup.set(root, vm);
    localMenu(vm, instance, root);
    const owner = vm.$parent;
    if (owner && (!sentArt || !sentStats))
      try {
        catalogFrom(owner);
      } catch {}
    const field = owner?.filter;
    const id = field?.id;
    const known = field?.option?.knownItem;
    const kind = known?.uniques
      ? 'unique'
      : known?.cards
      ? 'cards'
      : known?.currency
      ? 'currency'
      : '';
    const isStat =
      root.matches('.filter-select-mutate') ||
      /stat filter/i.test(vm.placeholder || '') ||
      (!!vm.groupValues && !!owner?.availableOptionsFlat && !root.matches('.filter-group-select'));
    mark(root, 'potStat', isStat ? '1' : '');
    if (isStat) patchSearch(vm, root);
    const isPrice =
      id === 'price' || id === 'buyout_price' || /buyout price/i.test(field?.text || '');
    mark(root, 'potPrice', isPrice ? '1' : '');
    const chosen = vm.modelValue ?? vm.value ?? vm.singleValue;
    if (isPrice && owner && !extended.has(owner)) expandPrice(owner, owner.$);

    if (localMenus.get(root)?.history) mark(root, 'potLiveLeague', chosen?.text || chosen?.id);
    const selected = get(root, '.multiselect__single,.multiselect__placeholder');
    optionMeta(selected, chosen, owner, kind);
    if (root.matches('.search-select'))
      mark(selected, 'potUnique', chosen?.flags?.unique ? '1' : '');
    if (!vm.isOpen && !root.matches('.multiselect--active')) return;
    const list = vm.$refs?.list || get(root, '.multiselect__content-wrapper');
    if (!list) return;
    const options = vm.filteredOptions || [];
    mark(list, 'potGroups', root.matches('.filter-group-select') ? '1' : '');
    mark(list, 'potStat', isStat ? '1' : '');
    mark(list, 'potField', id);
    mark(list, 'potPrice', isPrice ? '1' : '');
    for (const [i, n] of [...list.querySelectorAll('li.multiselect__element')].entries()) {
      const option = options[i],
        target = get(n, '.multiselect__option');
      optionMeta(target, option, owner, kind);
      if (root.matches('.search-select'))
        mark(target, 'potUnique', option?.flags?.unique ? '1' : '');
    }
  }
  function component(vm, instance, el) {
    if (!vm || !el?.classList) return;
    if (!sentArt || !sentStats || el.classList.contains('search-advanced-items'))
      try {
        catalogFrom(vm);
      } catch {}
    const props = instance?.props || vm.$props || {};
    if (el.classList.contains('row')) attach(el, props.item, props.listing);
    if (el.classList.contains('search-advanced-items') && typeof vm.selectStatGroup === 'function')
      form = vm;
    if (el.classList.contains('filter-group')) mark(el, 'potGroup', props.group?.id);
    if (el.classList.contains('filter') && props.filter) {
      const f = props.filter;
      mark(el, 'potField', f.id);
      if (f.id === 'price' || f.id === 'buyout_price' || /buyout price/i.test(f.text || ''))
        expandPrice(vm, instance);
      mark(el, 'potStat', f.mutable ? '1' : '');
    }
    if (el.classList.contains('multiselect') && typeof vm.pointerSet === 'function')
      readSelect(vm, el, instance);
  }
  function inspect() {
    // Vue 2 mounts a component on its element. Production Vue 3 provides the
    // rendered vnode tree even when devtools support is stripped out.
    for (const n of document.querySelectorAll(
      '.search-advanced-items,.filter-group,.filter,.multiselect,.resultset > .row:not([data-tl-flags])'
    )) {
      try {
        if (n.__vue__) component(n.__vue__, null, n);
      } catch {}
    }
    const root = document.querySelector('#app')?._vnode || document.querySelector('#trade')?._vnode;
    if (!root) return;
    const pending = [root];
    while (pending.length) {
      const v = pending.pop();
      if (!v || typeof v !== 'object') continue;
      const el = v.el;
      if (el?.classList?.contains('row') && v.props?.item) {
        attach(el, v.props.item, v.props.listing);
        continue;
      }
      if (
        el?.classList?.contains('filter') &&
        v.key &&
        el.closest('.search-bar.history .filter-group-body')
      ) {
        const stamp =
          v.children?.find?.((n) => n?.props?.timestamp)?.props.timestamp ||
          v.children
            ?.find?.((n) => Array.isArray(n?.children))
            ?.children?.find?.((n) => n?.props?.timestamp)?.props.timestamp;
        if (typeof stamp === 'string') mark(el, 'tlTime', stamp.slice(0, 40));
        if (typeof v.key === 'string') mark(el, 'tlSale', v.key.slice(0, 100));
      }
      if (v.component) {
        try {
          component(v.component.proxy, v.component, el);
        } catch {}
        if (el?.classList?.contains('multiselect')) continue;
        if (v.component.subTree) pending.push(v.component.subTree);
      } else if (v.suspense?.activeBranch) pending.push(v.suspense.activeBranch);
      else if (Array.isArray(v.children)) for (const child of v.children) pending.push(child);
    }
  }
  document.addEventListener('tl-read-rendered', inspect);
  document.addEventListener(
    'focusin',
    (e) => {
      if (e.target.closest?.('.multiselect') && !lookup.has(e.target.closest('.multiselect')))
        inspect();
    },
    true
  );
  document.addEventListener(
    'keydown',
    (e) => {
      if (e.key !== 'ArrowUp' || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.isComposing)
        return;
      const root = e.target.closest?.('.multiselect');
      if (!root) return;
      if (!lookup.has(root)) inspect();
      const vm = lookup.get(root);
      if (!vm || vm.disabled) return;
      const choices = vm.filteredOptions || [],
        valid = (x) => x && !x.$isLabel && !x.$isDisabled;
      const end = choices.findLastIndex(valid);
      if (end < 0 || (vm.isOpen && vm.pointer > choices.findIndex(valid))) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!vm.isOpen) vm.activate?.();
      const jump = () => {
        const index = vm.filteredOptions.findLastIndex(valid);
        if (index < 0) return;
        vm.pointerSet(index);
        const list = vm.$refs?.list;
        if (list) list.scrollTop = list.scrollHeight;
      };
      jump();
      requestAnimationFrame(jump);
    },
    true
  );
  // Only modify the local form, just as adding groups by hand would do.
  // Never run Search or use root.save(), which may navigate the trade SPA.
  document.addEventListener('pot-add-preset', (e) => {
    const target = e.target;
    if (!target.matches?.('.filter-group-select')) return;
    inspect();
    let preset;
    try {
      preset = JSON.parse(e.detail);
    } catch {
      return;
    }
    if (!preset || !Array.isArray(preset.groups)) return;
    const values = (raw) =>
      Object.fromEntries(
        Object.entries(raw || {})
          .filter(
            ([k, v]) =>
              ['min', 'max', 'weight', 'option'].includes(k) &&
              v !== null &&
              v !== '' &&
              v !== 'any' &&
              (Number.isFinite(+v) || (k === 'option' && typeof v === 'string'))
          )
          .map(([k, v]) => [k, Number.isFinite(+v) ? +v : v])
      );
    const store = form?.$store;
    const state = store?.state?.persistent;
    let result = 'Open the advanced item filters first.';
    try {
      if (preset && Array.isArray(state?.stats) && form.$el?.isConnected) {
        const groups = form.static_?.statGroups,
          entries = form.static_?.knownStatsFlat;
        if (!preset.groups.length) result = 'Add stats to the preset first.';
        else if (store.state.transient?.search?.active?.live)
          result = 'Stop live search to change filters.';
        else if (
          preset.groups.some(
            (g) =>
              !['and', 'not', 'if', 'count', 'weight', 'weight2', 'crucible', 'mercenary'].includes(
                g.type
              ) ||
              (groups?.length && !groups.some((t) => (t.type || t.id) === g.type))
          )
        )
          result = 'A required group type is unavailable on this site.';
        else {
          const actions = preset.groups.map((g) => ({
            type: g.type,
            value: values(g.value),
            filters: g.filters
              .filter(
                (f) =>
                  typeof f.id === 'string' &&
                  /^[a-z0-9_]+\.[a-z0-9_.-]+$/i.test(f.id) &&
                  (!entries ||
                    Object.hasOwn(entries, f.id) ||
                    form.static_?.knownCrucibleStatsFlat?.[f.id] ||
                    form.static_?.knownMercenaryStatsFlat?.[f.id])
              )
              .map((f) => {
                const value = values(f.value);
                return { id: f.id, value, disabled: false };
              }),
          }));
          const missing = preset.groups.reduce(
            (n, g, i) => n + g.filters.length - actions[i].filters.length,
            0
          );
          if (actions.some((a) => !a.filters.length))
            result = 'Required stats are unavailable in this game.';
          else {
            const before = state.stats.length;
            for (const g of actions) {
              const group = state.stats.length;
              store.commit('pushStatGroup', { type: g.type, filters: g.filters });
              if (state.stats.length > group && Object.keys(g.value).length)
                store.commit('setStatGroupValue', { group, value: g.value });
            }
            if (state.stats.length === before + actions.length) {
              store.commit('setSearchDirty');
              result =
                'Added ' +
                preset.name +
                (missing ? ' • ' + missing + ' unavailable stats omitted' : '');
            } else result = 'This version of the form does not support presets.';
          }
        }
      }
    } catch {
      result = 'Could not apply this preset. Check the visible groups.';
    }
    target.dataset.potResult = result;
  });
})();
