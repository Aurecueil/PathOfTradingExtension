// MAIN world, document_start. Only observe the site's own completed history
// responses. Do not fetch, replay, change request options, or consume its body.
(() => {
  'use strict';
  const page = () => /^\/trade2?\/history(?:\/|$)/.test(location.pathname);
  const scope = url => {
    if (!page() || !url) return;
    try {
      const u = new URL(url, location.href);
      if (u.origin !== location.origin && u.origin !== 'https://www.pathofexile.com') return;
      const m = u.pathname.match(/^\/api\/(trade2?)\/history\/(?:(poe2|pc|xbox|sony)\/)?([^/]+)\/?$/);
      if (!m) return;
      return {league:decodeURIComponent(m[3]), realm:m[2] || (m[1]==='trade2'?'poe2':'pc')};
    } catch {}
  };
  let queued = [], ready = false;
  function deliver(detail) {
    document.dispatchEvent(new CustomEvent('pot-history-response',{detail}));
  }
  document.addEventListener('pot-history-ready',()=>{
    ready = true;
    if (page()) queued.forEach(deliver);
    queued = [];
  });
  function capture(info, data) {
    if (!page() || !Array.isArray(data?.result)) return;
    const detail = JSON.stringify({...info, result:data.result});
    if (ready) deliver(detail);
    else queued.push(detail);
  }
  const original = window.fetch;
  window.fetch = function(...args) {
    const promise = Reflect.apply(original,this,args);
    if (page()) promise.then(response=>{
      const info = scope(response.url);
      if (info && response.ok) return response.clone().json().then(data=>capture(info,data));
    }).catch(()=>{});
    return promise;
  };
  const open = XMLHttpRequest.prototype.open;
  const watched = new WeakSet();
  XMLHttpRequest.prototype.open = function(...args) {
    const value = Reflect.apply(open,this,args);
    if (!watched.has(this) && page()) {
      watched.add(this);
      this.addEventListener('load',function() {
        const info = scope(this.responseURL);
        if (!info || this.status!==200) return;
        try {
          const data = this.responseType==='json' ? this.response : JSON.parse(this.responseText);
          capture(info,data);
        } catch {}
      });
    }
    return value;
  };
})();
