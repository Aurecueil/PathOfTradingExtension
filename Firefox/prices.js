// Path of Trading • pricing.ts (AGPL-3.0). TypeScript stripped, local stores replaced.
(() => {
  function makePairKey(currA, currB) {
    const a = currA.toLowerCase();
    const b = currB.toLowerCase();
    return a < b
      ? {
          key: `${a}/${b}`,
          flipped: false,
        }
      : {
          key: `${b}/${a}`,
          flipped: true,
        };
  }
  function selectPairEntry(leagueMaps, currA, currB, preferDirect) {
    const { key, flipped } = makePairKey(currA, currB);
    const directEntry = leagueMaps.direct[key];
    const proxyEntry = leagueMaps.proxy[key];
    if (directEntry && proxyEntry) {
      return {
        entry: preferDirect ? directEntry : proxyEntry,
        flipped,
      };
    }
    const chosen = directEntry ?? proxyEntry;
    return chosen
      ? {
          entry: chosen,
          flipped,
        }
      : null;
  }
  function getPairMultiplier(entry, flipped, useTradedVol) {
    if (useTradedVol) {
      const { h, w } = entry.vol;
      if (!h || !w || h <= 0 || w <= 0) return null;
      return flipped ? h / w : w / h;
    }
    if (!flipped) {
      const { h, w } = entry.buy;
      if (!h || !w || h <= 0 || w <= 0) return null;
      return w / h;
    } else {
      const { h, w } = entry.sell;
      if (!h || !w || h <= 0 || w <= 0) return null;
      return h / w;
    }
  }
  const DEFAULT_PROXY_CANDIDATES = ['chaos', 'divine', 'exalted'];
  const RUTHLESS_PROXY_CANDIDATES = ['chaos', 'divine', 'exalted', 'alch'];
  const MAX_DIRECT_AGE = 86400;
  const flipHW = (p) => ({
    h: p.w,
    w: p.h,
  });
  const mulHW = (a, b) => ({
    h: a.h * b.h,
    w: a.w * b.w,
  });
  const quoteScore = (q) => q.vol.h + q.vol.w;
  function isStaleQuote(q, nowTs) {
    return q.timestamp !== undefined && nowTs - q.timestamp > MAX_DIRECT_AGE;
  }
  function orientQuote(direct, have, want) {
    const flipped = have > want;
    const e = direct[flipped ? `${want}/${have}` : `${have}/${want}`];
    if (!e) return undefined;
    if (!flipped) return e;
    return {
      buy: flipHW(e.sell),
      sell: flipHW(e.buy),
      vol: flipHW(e.vol),
      timestamp: e.timestamp,
    };
  }
  function hasBigDiff(a, b) {
    const smaller = Math.min(a, b);
    const larger = Math.max(a, b);
    return (larger - smaller) * 10 >= smaller * 3 && larger - smaller > 1;
  }
  function needsProxy(direct, nowTs) {
    if (!direct || quoteScore(direct) <= 0) return true;
    if (isStaleQuote(direct, nowTs)) return true;
    const useHW = direct.vol.h > direct.vol.w;
    const ratio = (r) => (useHW ? r.h / r.w : r.w / r.h);
    const buyR = ratio(direct.buy);
    const sellR = ratio(direct.sell);
    const volR = ratio(direct.vol);
    if (hasBigDiff(buyR, sellR)) return true;
    return hasBigDiff((buyR + sellR) / 2, volR);
  }
  function computeProxies(direct, currencies, leagueId, nowTs) {
    const proxy = {};
    const candidates = leagueId.toLowerCase().includes('ruthless')
      ? RUTHLESS_PROXY_CANDIDATES
      : DEFAULT_PROXY_CANDIDATES;
    const sorted = [...currencies].sort();
    for (let i = 0; i < sorted.length; i++) {
      for (let j = i + 1; j < sorted.length; j++) {
        const have = sorted[i];
        const want = sorted[j];
        const key = `${have}/${want}`;
        const d = direct[key];
        if (!needsProxy(d, nowTs)) continue;
        let best;
        for (const via of candidates) {
          if (via === have || via === want || !currencies.includes(via)) continue;
          const l1 = orientQuote(direct, have, via);
          const l2 = orientQuote(direct, via, want);
          if (!l1 || !l2) continue;
          if (quoteScore(l1) <= 0 || quoteScore(l2) <= 0) continue;
          if (isStaleQuote(l1, nowTs) || isStaleQuote(l2, nowTs)) continue;
          const score = quoteScore(l1) + quoteScore(l2);
          if (!best || score > best.score)
            best = {
              via,
              l1,
              l2,
              score,
            };
        }
        if (!best) continue;
        if (d && !isStaleQuote(d, nowTs) && best.score <= quoteScore(d)) continue;
        proxy[key] = {
          have,
          want,
          type: 'proxy',
          via: best.via,
          buy: mulHW(best.l1.buy, best.l2.buy),
          sell: mulHW(best.l1.sell, best.l2.sell),
          vol: mulHW(best.l1.vol, best.l2.vol),
          timestamp: Math.min(best.l1.timestamp ?? nowTs, best.l2.timestamp ?? nowTs),
        };
      }
    }
    return proxy;
  }
  function parseR2League(raw, leagueId) {
    if (!raw || !Array.isArray(raw.c) || !Array.isArray(raw.r)) return null;
    const direct = {};
    const currencies = raw.c.map((c) => c.toLowerCase());
    for (const row of raw.r) {
      if (!Array.isArray(row) || row.length < 10) continue;
      const [hi, wi, viaIdx, ts, buyH, buyW, sellH, sellW, volH, volW] = row;
      if (viaIdx >= 0) continue;
      const haveRaw = currencies[hi];
      const wantRaw = currencies[wi];
      if (!haveRaw || !wantRaw) continue;
      const flipped = haveRaw > wantRaw;
      const have = flipped ? wantRaw : haveRaw;
      const want = flipped ? haveRaw : wantRaw;
      direct[`${have}/${want}`] = {
        have,
        want,
        type: 'direct',
        buy: flipped
          ? {
              h: sellW,
              w: sellH,
            }
          : {
              h: buyH,
              w: buyW,
            },
        sell: flipped
          ? {
              h: buyW,
              w: buyH,
            }
          : {
              h: sellH,
              w: sellW,
            },
        vol: flipped
          ? {
              h: volW,
              w: volH,
            }
          : {
              h: volH,
              w: volW,
            },
        timestamp: ts,
      };
    }
    const timestamp = typeof raw.t === 'number' ? raw.t : Math.floor(Date.now() / 1000);
    const sortedCurrencies = Array.from(new Set(currencies)).sort();
    return {
      timestamp,
      currencies: sortedCurrencies,
      direct,
      proxy: computeProxies(direct, sortedCurrencies, leagueId, timestamp),
    };
  }

  Lens.parseLeague = parseR2League;
  Lens.multiplier = (league, a, b, cfg) => {
    const pair = selectPairEntry(league, a, b, cfg.direct);
    return pair && getPairMultiplier(pair.entry, pair.flipped, cfg.traded);
  };
})();
