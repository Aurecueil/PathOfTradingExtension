// MAIN world. Leave creation, selection, formatting and inspection to the site's
// own Vue components. Only extend the mounted history list, never a response.
(() => {
  'use strict';
  const lists = new WeakMap(), extended = new WeakSet();
  function findList(panel, ids) {
    const root = document.querySelector('#app')?._vnode || document.querySelector('#trade')?._vnode;
    const stack = [root], owners = new Set();
    while (stack.length) {
      const v = stack.pop();
      if (!v || typeof v !== 'object') continue;
      if (v.component) {
        const el = v.component.subTree?.el;
        if (el === panel || el?.contains?.(panel) || panel.contains(el) ||
            el?.contains?.(panel.querySelector('.filter-group-body'))) owners.add(v.component);
        stack.push(v.component.subTree);
      } else if (v.suspense) stack.push(v.suspense.activeBranch);
      else if (Array.isArray(v.children)) for (const child of v.children) stack.push(child);
    }
    for (let vm = panel.querySelector('.filter-group-body')?.__vue__ || panel.__vue__; vm; vm=vm.$parent)
      owners.add({data:vm.$data,proxy:vm});
    let empty;
    const visited = new WeakSet();
    function scan(obj, path, depth, vm) {
      if (!obj || typeof obj !== 'object' || visited.has(obj) || obj instanceof Node) return;
      if (Array.isArray(obj)) {
        if (Object.isFrozen(obj)) return;
        if (lists.has(obj)) return {list:obj,vm};
        if (obj.length && obj.some(x=>ids.has(x?.item_id)) &&
            obj.every(x=>typeof x?.item_id === 'string')) return {list:obj,vm};
        if (!ids.size && !obj.length &&
            (/^(?:merchantHistory|history|sales|transactions)$/i.test(path) ||
             (vm?.$el===panel && /^(?:entries|records|results?|items)$/i.test(path))))
          empty ||= {list:obj,vm};
        return;
      }
      if (!depth) return;
      visited.add(obj);
      for (const key of Object.keys(obj)) {
        if (/^[$_]/.test(key)) continue;
        try {
          const found = scan(obj[key],key,depth-1,vm);
          if (found) return found;
        } catch {}
      }
    }
    for (const c of [...owners].reverse()) {
      const vm = c.proxy;
      for (const obj of [c.data,c.setupState,c.props,vm?.$store?.state]) {
        const hit = scan(obj,'',3,vm);
        if (hit) return hit;
      }
      for (const key of Object.keys(c.type?.computed || {})) {
        if (!/history|merchant|sales|entries|results/i.test(key)) continue;
        try {
          const hit = scan(vm[key],key,2,vm);
          if (hit) return hit;
        } catch {}
      }
    }
    return empty;
  }
  document.addEventListener('pot-history-list',event=>{
    const panel = event.target;
    if (!panel.matches?.('.search-bar.history,.merchant-history') ||
        !/^\/trade2?\/history(?:\/|$)/.test(location.pathname)) return;
    const {rows,replace,ids,scope} = JSON.parse(event.detail);
    if (!replace && !rows.length && !extended.has(panel)) return;
    const target = findList(panel,new Set(ids));
    if (!target) return;
    const {list,vm} = target;
    const prior = lists.get(list);
    const original = list.filter(x=>!prior?.added.has(x));
    const live = prior?.replace && !original.length ? prior.live : original;
    const seen = new Set(replace ? [] : live.map(x=>x.item_id));
    const add = rows.filter(x=>!seen.has(x.item_id) && seen.add(x.item_id));
    const same = prior?.scope===scope && prior.replace===replace &&
      prior.added.size===add.length && add.every((x,i)=>{
        const cur = list[list.length-add.length+i];
        return prior.added.has(cur) && cur.item_id===x.item_id && cur.time===x.time;
      });
    if (same || (!prior && !replace && !add.length)) return;
    // Do not keep a selection from another league when switching lists.
    if (replace || prior?.replace || prior?.added.size) {
      const current = new Set([...seen]);
      for (const key of Object.keys(vm?.$data || {})) {
        if (!/select|active|current/i.test(key)) continue;
        const value = vm.$data[key];
        if (value && list.some(s=>s===value || s.item===value || s.item_id===value) &&
            (replace || prior?.replace || !current.has(value.item_id || value.id || value)))
          vm.$data[key]=null;
      }
    }
    const start = replace ? 0 : live.length;
    if (replace || prior?.replace || original.some((x,i)=>list[i]!==x)) {
      list.splice(0,list.length);
      if (!replace) for (const sale of live) list.push(sale);
    } else list.splice(start);
    for (const sale of add) list.push(sale);
    const added = new Set(list.slice(start));
    extended.add(panel);
    lists.set(list,{live,added,replace,scope});
    vm?.$forceUpdate?.();
    const local = new Set(add.map(x=>x.item_id));
    const mark = ()=>{
      if (!panel.isConnected || lists.get(list)?.added!==added) return;
      document.dispatchEvent(new Event('tl-read-rendered'));
      const filters = panel.querySelectorAll('.filter-group-body > .filter');
      filters.forEach((el,i)=>el.toggleAttribute('data-pot-saved-row',
        el.dataset.tlSale ? local.has(el.dataset.tlSale) : filters.length===list.length && i>=start));
    };
    if (vm?.$nextTick) vm.$nextTick(mark);
    else queueMicrotask(mark);
  });
})();
