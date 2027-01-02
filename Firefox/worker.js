// Path of Trading • Public prices and other-game stat definitions only.
'use strict';
const db = browser.storage.local,
  session = browser.storage.session;
const inflight = new Map();
async function market(realm) {
  if (!['pc', 'poe2', 'sony', 'xbox'].includes(realm)) throw Error('Unsupported realm');
  const key = 'feed-' + realm;
  const cached = (await session.get(key))[key];
  if (cached?.expires > Date.now()) return cached;
  if (inflight.has(key)) return inflight.get(key);
  const task = (async () => {
    const now = new Date(),
      expiry = new Date(now);
    expiry.setUTCMinutes(4, 0, 0);
    if (expiry <= now) expiry.setUTCHours(expiry.getUTCHours() + 1);
    try {
      const response = await fetch('https://data.aurecueil.uk/' + realm + '/current.json', {
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        redirect: 'error',
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw Error('Pricing HTTP ' + response.status);
      const file = await response.json();
      if (file.v !== 1 || !file.leagues) throw Error('Unknown price file format');
      const value = { file, expires: +expiry };
      await session.set({ [key]: value });
      return value;
    } catch (err) {
      const value = { error: err.message, expires: Date.now() + 300000 };
      await session.set({ [key]: value });
      return value;
    } finally {
      inflight.delete(key);
    }
  })();
  inflight.set(key, task);
  return task;
}
// Optional binary assets supplied by the user. Nothing is downloaded to fill gaps.
async function local(path) {
  try {
    const r = await fetch(browser.runtime.getURL('static/' + path));
    if (r.ok) return await r.blob();
  } catch {}
}
async function encode(blob, mime) {
  if (!blob) return '';
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let s = '';
  for (let i = 0; i < bytes.length; i += 8192)
    s += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return 'data:' + mime + ';base64,' + btoa(s);
}
async function packagedIcons() {
  const files = symbolFiles;
  const icons = {};
  await Promise.all(
    files.map(async (file) => {
      const blob = await local('assets/icons/' + file);
      if (blob) icons[file.slice(0, -5).toLowerCase()] = await encode(blob, 'image/webp');
    })
  );
  return icons;
}
let assets;
function loadAssets() {
  return (assets ||= (async () => {
    const [image, font, pc, poe2] = await Promise.all(
      ['favicon.png', 'fontin-regular-webfont.woff', 'pc.png', 'poe2.png'].map(local)
    );
    let logo = '';
    try {
      if (image) {
        const bmp = await createImageBitmap(image),
          canvas = new OffscreenCanvas(48, 48),
          ctx = canvas.getContext('2d');
        ctx.drawImage(bmp, 0, 0, 48, 48);
        bmp.close();
        logo = await encode(await canvas.convertToBlob(), 'image/png');
        await browser.action.setIcon({ imageData: ctx.getImageData(0, 0, 48, 48) });
      }
    } catch {}
    if (!logo) logo = await encode(image, "image/png");
    return {
      logo,
      games: { pc: await encode(pc, 'image/png'), poe2: await encode(poe2, 'image/png') },
      icons: await packagedIcons(),
      font: await encode(font, 'font/woff'),
    };
  })());
}
// Only remove the retired search archive. Leave merchant sales and other preferences intact.
async function removeLegacySearches() {
  const keys = (db.getKeys ? await db.getKeys() : Object.keys(await db.get(null))).filter(key => key.startsWith('search|'));
  if (keys.length) await db.remove(keys);
  const { settings } = await db.get('settings');
  if (settings && Object.hasOwn(settings, 'trail')) {
    delete settings.trail;
    await db.set({ settings });
  }
}
browser.runtime.onInstalled.addListener(() => {
  removeLegacySearches().catch(error => console.warn('Search archive cleanup failed', error));
  loadAssets();
});
browser.runtime.onStartup.addListener(() => { loadAssets(); });
browser.tabs.onRemoved.addListener((id) => session.remove('compact-' + id));
browser.runtime.onMessage.addListener((msg, sender) => {
  if (sender.id !== browser.runtime.id || !sender.tab || sender.frameId !== 0) return;
  let task;
  // Firefox assigns a unique tab id, even when a user duplicates a tab.
  if (msg.kind === 'compact') {
    const key = 'compact-' + sender.tab.id;
    task =
      typeof msg.enabled === 'boolean'
        ? session.set({ [key]: msg.enabled }).then(() => msg.enabled)
        : session.get(key).then((x) => x[key] === true);
  }
  if (msg.kind === 'publicStats' && [0, 1].includes(msg.game)) {
    const source = new URL(sender.url);
    const current = Number(
      source.hostname.endsWith('pathofexile2.com') || source.pathname.startsWith('/trade2')
    );
    if (msg.game === current) return;
    task = publicStats(msg.game);
  }
  if (msg.kind === 'market') task = market(msg.realm);
  if (msg.kind === 'assets') task = loadAssets();
  if (!task) return;
  return task.then(x => x ?? true, err => ({ error: err.message }));
});

// Never accept arbitrary URLs or account headers from a message.
async function publicStats(game) {
  const url = [
    'https://www.pathofexile.com/api/trade/data/stats',
    'https://www.pathofexile.com/api/trade2/data/stats',
  ][game];
  if (!url) throw Error('Invalid game');
  const key = 'public-stats-' + game;
  if (inflight.has(key)) return inflight.get(key);
  const job = (async () => {
    const saved = (await db.get(key))[key];
    if (saved?.expires > Date.now()) return saved;
    try {
      const r = await fetch(url, {
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        redirect: 'error',
        signal: AbortSignal.timeout(15000),
      });
      if (!r.ok) throw Error('Public stats HTTP ' + r.status);
      const { result } = await r.json();
      if (
        !Array.isArray(result) ||
        !result.length ||
        !result.every((g) => Array.isArray(g.entries))
      )
        throw Error('Unexpected public stats');
      const data = { result, expires: Date.now() + 86400000 };
      await db.set({ [key]: data });
      return data;
    } catch (e) {
      if (saved?.result) return saved;
      throw e;
    }
  })();
  inflight.set(key, job);
  try {
    return await job;
  } finally {
    inflight.delete(key);
  }
}
