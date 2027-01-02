// Path of Trading • local profile archive. Merge the site's own history responses by item_id.
(() => {
  const cat = globalThis[Symbol.for('pot.catalog.v2')];
  const game = cat.game ? 'PoE 2' : 'PoE 1',
    db = browser.storage.local;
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
  const clean = s => typeof s === 'string'
    ? s.replace(/\[([^\]|]+)(?:\|([^\]]+))?\]/g, (_,k,label)=>label || k).trim() : '';
  const groups = ['properties','requirements','enchant','implicit','rune','bonded','fractured',
    'explicit','crafted','utility','desecrated','scourge','mutated','veiled','sockets','description','status'];
  function normalizeItem(value) {
    if (!value || typeof value !== 'object') return;
    const out = {};
    for (const k of ['name','type','rarity']) out[k] = clean(value[k]).slice(0,250);
    if (!out.name && !out.type) return;
    for (const key of groups) {
      if (!Array.isArray(value[key])) continue;
      const lines = value[key].slice(0,150).map(s=>clean(s).slice(0,2000)).filter(Boolean);
      if (lines.length) out[key] = lines;
    }
    return out;
  }
  Lens.saleExtras = row => {
    const data = {};
    if (validSale(row)) {
      return { item_id:row.item_id, saleId:row.item_id, item:row.item, price:row.price ?? null,
        time:row.time, stamp:row.time, realm:realmOf(row), currencyColor:'rgb(170, 158, 130)' };
    }
    const item = normalizeItem(row.item);
    if (item) data.item = item;
    if (typeof row.currencyColor==='string' && /^(?:#[a-f0-9]{6}|rgb\([\d, ]+\))$/i.test(row.currencyColor))
      data.currencyColor = row.currencyColor;
    if (typeof row.saleId === 'string' && /^[\w.-]{1,120}$/.test(row.saleId)) data.saleId = row.saleId;
    return data;
  };
  function saleTime(row) {
    const parsed = Date.parse((row.stamp || '').replace(/ at /i,' '));
    return Number.isFinite(parsed) ? parsed : row.seen;
  }
  // New records keep the four original history fields. Never derive identity
  // from a translated title, localized time, row position or preview text.
  const saleId = row => row.item_id;
  const realmOf = row => row.realm || (row.game==='PoE 2'?'poe2':'pc');
  const scopeKey = row => JSON.stringify([row.account,row.game,realmOf(row),row.league]);
  const keyOf = row => 'potSale|'+JSON.stringify([row.account,row.game,realmOf(row),row.league,saleId(row)]);
  const normalize = s => (s || '').toLowerCase().replace(/\s+/g,'');
  const legacyFingerprint = row => {
    const time = Date.parse((row.stamp || '').replace(/ at /i,' '));
    return normalize(row.name)+'|'+(Number.isFinite(time)?time:row.stamp || '');
  };
  function unique(rows) {
    // v13 and older summaries are left on disk, but never treated as full sales.
    const indexed = new Map();
    for (const row of rows) {
      if (!validSale(row) || !matchesGame(row.game,realmOf(row))) continue;
      const key = keyOf(row);
      if (!indexed.has(key)) indexed.set(key,{...row,key,saleId:row.item_id});
    }
    return [...indexed.values()].sort((a,b)=>saleTime(b)-saleTime(a));
  }
  async function archive() {
    const keys = (db.getKeys ? await db.getKeys() : Object.keys(await db.get(null))).filter(k=>/^(potSale|sale)\|/.test(k));
    const data = await db.get(keys);
    return unique(Object.entries(data).map(([key,v])=>({...v,key,account:v.account || 'Legacy archive'})));
  }
  Lens.archive = archive;
  Lens.historyGame = game;
  Lens.completeSale = row => validSale(row) && matchesGame(row.game,realmOf(row));
  Lens.saleKey = row => saleId(row) ? keyOf(row) : row.key;
  const batches = new Map(), pending = new Set();
  let revision = 0;
  function nativeRows(pane) {
    const rows = [];
    for (const el of pane.querySelectorAll('.filter-group-body > .filter:not([data-pot-local]),.history-entry:not([data-pot-local])')) {
      if (el.closest('[data-pot-local],[data-pot-saved-row]')) continue;
      const title = get(el,'.filter-title,.sale-summary');
      if (!title) continue;
      const copy = title.cloneNode(true);
      for (const n of copy.querySelectorAll('time,[style*="float"],.relative-time,.timeago')) n.remove();
      rows.push({saleId:el.dataset.tlSale || el.dataset.id || '',name:text(copy),
        stamp:el.dataset.tlTime || get(title,'time')?.dateTime || get(title,'[style*="float"][title]')?.title || '',
        currencyColor:get(title,'span[style*="color"]')?.style.color});
    }
    return rows;
  }
  function saleName(s) {
    const item = s.item;
    const title = [item.name,item.typeLine || item.baseType].filter(Boolean).map(clean).join(' ');
    const currency = s.price?.currency;
    const label = Lens.names?.[currency] || cat.names?.[currency] || currency;
    return 'Sold: '+title+(label?' For: '+s.price.amount+'x '+label:'');
  }
  function saleRows(pane) {
    const native = nativeRows(pane);
    const account = username() || 'Unassigned';
    const shownLeague = get(pane,'.filter-group-header .multiselect')?.dataset.potLiveLeague ||
      text(get(pane,'.filter-group-header .multiselect__single,.league-name,.multiselect__single'));
    const keys = new Set(native.map(row=>row.saleId).filter(Boolean));
    const candidates = [...batches.values()].filter(b=>!b.account || b.account===account);
    const matching = candidates.find(b=>b.result.some(s=>keys.has(s.item_id)));
    const batch = candidates.find(b=>b.league===shownLeague) || matching ||
      (!shownLeague ? candidates.at(-1) : null);
    const league = batch?.league || shownLeague || 'Unknown league';
    const realm = batch?.realm || (cat.game?'poe2':'pc');
    const data = {account,game,league,realm,native,batch};
    return data;
  }
  function matchesGame(title,realm) {
    return title==='PoE 2' ? realm==='poe2' : title==='PoE 1' && ['pc','xbox','sony'].includes(realm);
  }
  function validSale(s, realm = s?.realm || (s?.game==='PoE 2'?'poe2':'pc')) {
    return typeof s?.item_id==='string' && /^[\w.-]{1,120}$/.test(s.item_id) &&
      typeof s.time==='string' && Number.isFinite(Date.parse(s.time)) &&
      !!s.item && typeof s.item==='object' && !Array.isArray(s.item) &&
      [s.item.typeLine,s.item.baseType].some(t=>typeof t==='string' && t.trim()) &&
      (!s.item.realm || !['pc','poe2','xbox','sony'].includes(s.item.realm) ||
       (s.item.realm==='poe2') === (realm==='poe2'));
  }
  async function persist(data) {
    const {batch,account,realm,league,native} = data;
    if (!batch || batch.account!==account || batch.saved) return;
    const labels = new Map(native.map(r=>[r.saleId,r]));
    const delta = Object.create(null);
    for (const s of batch.result) {
      const label = labels.get(s.item_id);
      const row = {game,account,realm,league,item_id:s.item_id,time:s.time,item:s.item,
        price:s.price ?? null,stamp:s.time,saleId:s.item_id,seen:batch.seen,
        name:label?.name || saleName(s),currencyColor:label?.currencyColor || 'rgb(170, 158, 130)'};
      delta[keyOf(row)] = row;
    }
    const keys = Object.keys(delta);
    if (keys.length) {
      const existing = await db.get(keys);
      for (const key of keys) {
        const prev = existing[key];
        if (Lens.completeSale(prev)) delete delta[key];
      }
      if (Object.keys(delta).length) await db.set(delta);
    }
    batch.saved = true;
  }
  document.addEventListener('pot-history-response',e=>{
    if (!/^\/trade2?\/history(?:\/|$)/.test(location.pathname)) return;
    try {
      const {league,realm,result} = JSON.parse(e.detail);
      if (!matchesGame(game,realm) || typeof league!=='string' || !league || !Array.isArray(result)) return;
      const entries = new Map();
      for (const sale of result) {
        if (validSale(sale,realm) && !entries.has(sale.item_id)) entries.set(sale.item_id,sale);
      }
      const batch = {realm,league,seen:Date.now(),result:[...entries.values()],
        revision:++revision,account:username()};
      batches.set(league,batch);
      pending.add(batch);
      Lens.history(Lens.cfg || Lens.defaults,true);
    } catch (err) { console.warn('Path of Trading history response',err.message); }
  });
  let preferred,
    panel,
    body,
    picker,
    shown,
    lastSignature = '',
    busy = Promise.resolve(),
    nextRender = 0,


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
    const archived = leagues.filter((l) => !same || l !== shown.league);
    picker.dispatchEvent(
      new CustomEvent('pot-leagues', {
        bubbles: true,
        detail: JSON.stringify({
          leagues: archived,
          otherAccount: !same,
        }),
      })
    );
  }
  function show() {
    if (!panel?.isConnected || !body?.isConnected || !shown) return;
    options();
    const owner = profile();
    const live = !selected;
    const choice = live ? shown : {...owner,league:selected};
    panel.toggleAttribute('data-pot-archive', !live);
    // API IDs are authoritative even if Vue hasn't attached row keys yet.
    const liveSales = new Set(shown.native.map(r=>r.saleId).filter(Boolean));
    for (const sale of shown.batch?.result || []) liveSales.add(sale.item_id);
    const names = new Set(shown.native.map(r=>normalize(r.name)));
    const stamps = new Set(shown.native.map(legacyFingerprint));
    const old = localList.filter(r=>{
      if (r.account!==choice.account || r.game!==choice.game || r.league!==choice.league) return false;
      if (!live) return true;
      if (realmOf(r)!==shown.realm || liveSales.has(saleId(r))) return false;
      if (!shown.batch && (stamps.has(legacyFingerprint(r)) ||
          (!liveSales.size && names.has(normalize(r.name))))) return false;
      return true;
    });
    const count = (live ? Math.max(shown.native.length,liveSales.size) : 0) + old.length;
    const title = get(panel, '.filter-group-header .filter-title,.merchant-title');
    if (title) {
      let number = get(title, '[data-pot-local="count"]');
      if (!number) {
        number = dom('span');
        number.dataset.potLocal = 'count';
        title.append(number);
      }
      number.textContent = ' (' + count + ')';
      get(title,'[data-pot-local="return-live"]')?.remove();
      if (!live) {
        const back = dom('button', selected + ' · Saved ×');
        back.dataset.potLocal = 'return-live';
        back.type = 'button';
        back.title = 'Return to the website’s selected league';
        back.onclick = e=>{e.stopPropagation();selected='';show();};
        title.append(back);
      }
    }
    panel.dispatchEvent(new CustomEvent('pot-history-list',{bubbles:true,detail:JSON.stringify({
      scope:scopeKey(choice),replace:!live,ids:[...liveSales],
      rows:old.map(({item_id,time,price,item})=>({item_id,time,price,item}))
    })}));
  }
  function mount(pane, data, rows) {
    const list = get(pane, '.filter-group-body');
    if (!list) return;
    if (panel!==pane || body!==list) {
      panel = pane;
      body = list;
      selected = '';
    }
    picker = get(panel, '.filter-group-header .multiselect');
    localList = rows.filter(r=>r.game===game && matchesGame(game,realmOf(r)));
    shown = data;
    const next = JSON.stringify([id(data), data.league, activeProfile]);
    if (lastLive !== next) {
      selected = '';
  
      lastLive = next;
    }
    show();
  }
  document.addEventListener('pot-league-ready', (e) => {
    if (e.target === picker) options();
  });
  document.addEventListener('pot-pick-league', (e) => {
    if (e.target !== picker || typeof e.detail !== 'string') return;
    if (e.detail && !localList.some(r=>id(r)===id(profile()) && r.league===e.detail)) return;
    selected = e.detail;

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
      lastSignature = '';
      preferred = cfg.profile;
      activeProfile = preferred || 'auto';
    }
    const data = saleRows(pane);
    if (selected && shown && shown.league===data.league && panel===pane) data.native=shown.native;
    const signature = JSON.stringify([
      data.account,
      data.league,
      data.batch?.revision, data.native.map(r=>[r.saleId,r.name,r.stamp]),
    ]);
    if (
      !force && !pending.size &&
      signature === lastSignature &&
      body === get(pane, '.filter-group-body') &&
      body?.isConnected &&

      picker === get(pane, '.filter-group-header .multiselect') &&
      (!get(pane, '.filter-group-header .filter-title') || get(pane, '[data-pot-local=count]'))
    )
      return;
    lastSignature = signature;
    // A rapid league switch can deliver several responses before Vue paints.
    // Save each one in its original league, independently of the visible picker.
    for (const batch of [...pending]) {
      if (!batch.account) batch.account = data.account;
      await persist({batch,account:batch.account,league:batch.league,realm:batch.realm,native:data.native});
      pending.delete(batch);
    }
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
  browser.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local') return;
    if (changes.clearMarker) { batches.clear(); pending.clear(); }
    if (
      panel?.isConnected &&
      Object.keys(changes).some((k) => k.startsWith('potSale|') || k.startsWith('sale|'))
    )
      Lens.history(Lens.cfg || Lens.defaults,true);
  });
  document.dispatchEvent(new Event('pot-history-ready'));
})();

// Keep the actual item and its inventory icon together. Preserve the site's
// columns when they fit. In stacked layouts reserve space for a bottom pane.
(() => {
  let view, column, list, frame, offset=0;
  const schedule = () => { if (!frame) frame=requestAnimationFrame(position); };
  const observer = new ResizeObserver(schedule);
  const positioning = new MutationObserver(schedule);
  function reset() {
    positioning.disconnect();
    observer.disconnect();
    view?.removeAttribute('data-pot-inspect');
    view?.style.removeProperty('--pot-offset');
    column?.removeAttribute('data-pot-column');
    list?.style.removeProperty('--pot-reserve');
    list?.removeAttribute('data-pot-reserve');
    view=column=list=null;
    offset=0;
  }
  function position() {
    frame=0;
    const history=/^\/trade2?\/history(?:\/|$)/.test(location.pathname) &&
      document.querySelector('.search-bar.history,.merchant-history');
    const next=history && document.querySelector('.search-advanced-pane > .results:has(.item-popup)');
    const body=history && history.querySelector('.filter-group-body');
    if (!next || !body) return reset();
    if (view!==next || list!==body || column!==next.parentElement) {
      reset();
      view=next;
      column=view.parentElement;
      list=body;
      column.dataset.potColumn='';
      for (const n of [view,column,list,document.body]) observer.observe(n);
      for (let n=column; n; n=n.parentElement)
        positioning.observe(n,{attributes:true,attributeFilter:['style','class']});
    }
    const a=column.getBoundingClientRect(), b=list.getBoundingClientRect();
    const stacked=a.width<240 || (a.left<b.right-1 && a.right>b.left+1);
    const mode=stacked?'bottom':'side';
    if (view.dataset.potInspect!==mode) {
      view.dataset.potInspect=mode;
      view.style.removeProperty('--pot-offset');
      offset=0;
    }
    const rect=view.getBoundingClientRect();
    if (stacked) {
      list.dataset.potReserve='';
      list.style.setProperty('--pot-reserve',Math.ceil(rect.height+12)+'px');
    } else {
      list.removeAttribute('data-pot-reserve');
      list.style.removeProperty('--pot-reserve');
      const top=rect.top-offset;
      const y=Math.round(Math.max(8,Math.min(top,innerHeight-rect.height-8))-top);
      if (y!==offset) view.style.setProperty('--pot-offset',(offset=y)+'px');
    }
  }
  window.addEventListener('scroll',schedule,{capture:true,passive:true});
  window.addEventListener('resize',schedule);
  window.addEventListener('popstate',schedule);
  document.addEventListener('tl-read-rendered',schedule);
  if (/^\/trade2?\/history(?:\/|$)/.test(location.pathname)) {
    new MutationObserver(schedule).observe(document.querySelector('#app,#trade') || document.body,
      {childList:true,subtree:true});
    schedule();
  }
})();
