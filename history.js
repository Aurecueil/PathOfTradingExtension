// Path of Trading • local profile archive. Only rendered merchant entries are recorded.
(() => {
  const cat = globalThis[Symbol.for('pot.catalog.v2')];
  const game = cat.game ? 'PoE 2' : 'PoE 1',
    db = chrome.storage.local;
  const text = (n) => n?.textContent?.replace(/\s+/g, ' ').trim() || '';
  const dom = (tag, s = '') => {
    const n = document.createElement(tag);
    n.textContent = s;
    return n;
  };
  const get = (n, s) => n?.querySelector(s);
  function username() {
    const n = get(
      document,
      'button[class*="__account-name"] [data-text], .poe2-nav__account-name, #account-box .profile-link a, #account-box a[href*="/account/view-profile/"], .account-bar .profile-link a, header a[href*="/account/view-profile/"], #account-box .profile-link, #account-box .name'
    );
    if (!n) return '';
    const slug = n.getAttribute('href')?.split('/view-profile/')[1]?.split(/[/?]/)[0];
    try {
      return (slug ? decodeURIComponent(slug) : n.dataset.text || text(n)).trim().slice(0, 90);
    } catch {
      return '';
    }
  }
  function saleRows(pane) {
    const league =
      get(pane, '.filter-group-header .multiselect')?.dataset.potLiveLeague ||
      text(
        get(pane, '.filter-group-header .multiselect__single,.league-name,.multiselect__single')
      ) ||
      'Unknown league';
    const account = username() || 'Unassigned';
    const ids = new Map(),
      sales = [];
    for (const n of pane.querySelectorAll('.filter-group-body > .filter,.history-entry')) {
      if (n.closest('[data-pot-local]')) continue;
      const label = get(n, '.filter-title,.sale-summary');
      if (!label) continue;
      const stamp =
        n.dataset.tlTime ||
        get(label, 'time')?.dateTime ||
        get(label, '[style*="float"][title]')?.title ||
        '';
      const walker = document.createTreeWalker(label, NodeFilter.SHOW_TEXT);
      let t,
        name = '';
      while ((t = walker.nextNode()))
        if (!t.parentElement.closest('time,[style*="float"],.relative-time,.timeago'))
          name += t.data;
      name = name.replace(/\s+/g, ' ').trim().slice(0, 360);
      if (!name) continue;
      const base = JSON.stringify([
        account,
        game,
        league,
        n.dataset.tlSale || n.dataset.id || name,
        stamp,
      ]);
      const index = ids.get(base) || 0;
      ids.set(base, index + 1);
      const key = 'potSale|' + base + '|' + index;
      sales.push([key, { game, account, name, league, stamp, seen: Date.now() }]);
    }
    return { account, league, game, sales };
  }
  async function archive() {
    const keys = (await db.getKeys()).filter((k) =>
      k.startsWith('potSale|') || k.startsWith('sale|')
    );
    const data = await db.get(keys);
    return Object.entries(data)
      .map(([key, v]) => ({ key, ...v, account: v.account || 'Legacy archive' }))
      .sort((a, b) => (Date.parse(b.stamp) || b.seen) - (Date.parse(a.stamp) || a.seen));
  }
  Lens.archive = archive;
  const remembered = new Set();
  async function persist(entries) {
    const fresh = entries.filter(([key]) => !remembered.has(key));
    if (!fresh.length) return;
    const existing = await db.get(fresh.map(([k]) => k));
    const delta = Object.fromEntries(fresh.filter(([k]) => !existing[k]));
    if (Object.keys(delta).length) {
      await db.set(delta);
    }
    for (const [key] of fresh) remembered.add(key);
  }
  let preferred,
    panel,
    tail,
    picker,
    shown,
    lastSignature = '',
    busy = Promise.resolve(),
    nextRender = 0,
    expanded = 50,
    localList = [],
    selected = '',
    activeProfile = 'auto',
    lastLive = '';
  const id = (p) => JSON.stringify([p.account, p.game]);
  function profile() {
    if (activeProfile !== 'auto') return localList.find((r) => id(r) === activeProfile) || shown;
    return shown;
  }
  function options() {
    if (!shown || !picker?.isConnected) return;
    const chosen = profile();
    const leagues = [
      ...new Set(localList.filter((r) => id(r) === id(chosen)).map((r) => r.league)),
    ];
    const same = id(chosen) === id(shown);
    if (!leagues.includes(selected)) selected = '';
    if (!same && !selected) selected = leagues[0] || '';
    const archived = leagues.filter((l) => !same || l !== shown.league);
    picker.dispatchEvent(
      new CustomEvent('pot-leagues', {
        bubbles: true,
        detail: JSON.stringify({
          leagues: archived,
          caption: selected ? selected + ' · ' + chosen.game + ' (saved)' : '',
        }),
      })
    );
  }
  function show() {
    if (!panel?.isConnected || !tail?.isConnected || !shown) return;
    options();
    const owner = profile();
    const live = !selected && id(owner) === id(shown);
    const choice = { ...owner, league: selected || shown.league };
    panel.toggleAttribute('data-pot-archive', !live);
    const currentIds = new Set(shown.sales.map(([key]) => key));
    const old = localList.filter(
      (r) =>
        r.account === choice.account &&
        r.game === choice.game &&
        r.league === choice.league &&
        (!live || !currentIds.has(r.key))
    );
    const count = (live ? shown.sales.length : 0) + old.length;
    const title = get(panel, '.filter-group-header .filter-title,.merchant-title');
    if (title) {
      let number = get(title, '[data-pot-local="count"]');
      if (!number) {
        number = dom('span');
        number.dataset.potLocal = 'count';
        title.append(number);
      }
      number.textContent = ' (' + count + ')';
    }
    tail.replaceChildren();
    if (old.length) {
      tail.append(
        dom(
          'small',
          live ? 'Earlier sales' : choice.account + ' · ' + choice.game + ' · ' + choice.league
        )
      );
      for (const row of old.slice(0, expanded)) {
        const line = dom('div');
        line.className = 'pot-sale';
        const date = new Date(row.stamp || row.seen);
        const stamp = dom(
          'time',
          (row.stamp ? '' : 'Seen ') + (Number.isFinite(+date) ? date.toLocaleString() : row.stamp)
        );
        line.append(dom('span', row.name), stamp);
        tail.append(line);
      }
      if (old.length > expanded) {
        const more = dom('button', 'Show 50 more');
        more.type = 'button';
        more.onclick = () => {
          expanded += 50;
          show();
        };
        tail.append(more);
      }
    } else if (!live) tail.append(dom('small', 'No saved sales'));
  }
  function mount(pane, data, rows) {
    const body = get(pane, '.filter-group-body') || pane;
    if (panel !== pane || !tail?.isConnected) {
      panel = pane;
      tail = dom('div');
      tail.dataset.potLocal = 'sales';
      body.after(tail);
      selected = '';
      expanded = 50;
    }
    picker = get(panel, '.filter-group-header .multiselect');
    localList = rows;
    shown = data;
    const next = JSON.stringify([id(data), data.league, activeProfile]);
    if (lastLive !== next) {
      selected = '';
      expanded = 50;
      lastLive = next;
    }
    show();
  }
  document.addEventListener('pot-league-ready', (e) => {
    if (e.target === picker) options();
  });
  document.addEventListener('pot-pick-league', (e) => {
    if (e.target !== picker || typeof e.detail !== 'string') return;
    if (!e.detail) {
      // A native selection returns to the current signed-in account in this view.
      activeProfile = 'auto';
      lastLive = '';
    }
    selected = e.detail;
    expanded = 50;
    show();
  });
  async function read(cfg, force) {
    const pane = get(document, '.search-bar.history,.merchant-history');
    if (!pane || !/^\/trade2?\/history(?:\/|$)/.test(location.pathname)) {
      lastSignature = '';
      return;
    }
    const refresh = get(pane, '.refresh-btn');
    if (refresh?.disabled) {
      lastSignature = '';
      return;
    }
    if (preferred !== cfg.profile || panel !== pane) {
      preferred = cfg.profile;
      activeProfile = preferred || 'auto';
    }
    const data = saleRows(pane);
    const signature = JSON.stringify([
      data.account,
      data.league,
      data.sales.map(([id]) => id),
    ]);
    if (
      !force &&
      signature === lastSignature &&
      tail?.isConnected &&
      picker === get(pane, '.filter-group-header .multiselect') &&
      (!get(pane, '.filter-group-header .filter-title') || get(pane, '[data-pot-local=count]'))
    )
      return;
    lastSignature = signature;
    await persist(data.sales);
    const rows = await archive();
    if (!pane.isConnected) return;
    mount(pane, data, rows);
  }
  Lens.history = (cfg, force = false) => {
    clearTimeout(nextRender);
    nextRender = setTimeout(() => {
      busy = busy
        .then(() => read(cfg, force))
        .catch((e) => {
          lastSignature = '';
          console.warn('Path of Trading history', e.message);
        });
    }, 100);
  };
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local') return;
    if (changes.clearMarker) remembered.clear();
    if (
      panel?.isConnected &&
      Object.keys(changes).some((k) => k.startsWith('potSale|') || k.startsWith('sale|'))
    )
      archive().then((rows) => {
        if (panel?.isConnected && shown) mount(panel, shown, rows);
      });
  });
})();
