// buildr checks — no dependencies.
// Browser: evaluate this file, then call buildrChecks() → JSON report.
// Node:    node checks.js contrast <fg> <bg>   (hex or rgb()/rgba())
(function (root) {
  'use strict';

  // ---------- colour ----------
  function parseColor(str) {
    if (!str) return null;
    str = String(str).trim().toLowerCase();
    if (str === 'transparent') return { r: 0, g: 0, b: 0, a: 0 };
    let m = str.match(/^#([0-9a-f]{3,8})$/);
    if (m) {
      let h = m[1];
      if (h.length === 3 || h.length === 4) h = h.split('').map((c) => c + c).join('');
      if (h.length !== 6 && h.length !== 8) return null;
      return {
        r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16),
        a: h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1,
      };
    }
    m = str.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?\s*\)$/);
    if (m) {
      let a = m[4] === undefined ? 1 : m[4].endsWith('%') ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
      return { r: +m[1], g: +m[2], b: +m[3], a };
    }
    return canvasColor(str); // oklch(), color(), hsl(), named… → let the browser convert
  }

  let ctx;
  function canvasColor(str) {
    if (typeof document === 'undefined') return null;
    if (!ctx) {
      const c = document.createElement('canvas');
      c.width = c.height = 1;
      ctx = c.getContext('2d', { willReadFrequently: true });
    }
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = '#000';
    ctx.fillStyle = str; // invalid strings leave it at #000
    ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data;
    return { r: d[0], g: d[1], b: d[2], a: d[3] / 255 };
  }

  function blend(top, bottom) { // top over opaque bottom
    const a = top.a;
    return { r: top.r * a + bottom.r * (1 - a), g: top.g * a + bottom.g * (1 - a), b: top.b * a + bottom.b * (1 - a), a: 1 };
  }

  function luminance(c) {
    const ch = [c.r, c.g, c.b].map((v) => {
      v /= 255;
      return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
  }

  function contrast(fg, bg) {
    let f = typeof fg === 'string' ? parseColor(fg) : fg;
    let b = typeof bg === 'string' ? parseColor(bg) : bg;
    if (!f || !b) throw new Error('unreadable colour: ' + (!f ? fg : bg));
    if (b.a < 1) b = blend(b, { r: 255, g: 255, b: 255, a: 1 }); // shortcut: assumes white underneath, pass an opaque bg when you know it
    if (f.a < 1) f = blend(f, b);
    const l1 = luminance(f), l2 = luminance(b);
    return Math.round(((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)) * 100) / 100;
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = { contrast, parseColor };

  // ---------- Node CLI ----------
  if (typeof require !== 'undefined' && typeof module !== 'undefined' && require.main === module) {
    const [cmd, fg, bg] = process.argv.slice(2);
    if (cmd !== 'contrast' || !fg || !bg) {
      console.error('usage: node checks.js contrast <fg> <bg>');
      process.exit(2);
    }
    const r = contrast(fg, bg);
    console.log(JSON.stringify({ fg, bg, ratio: r, AA_text: r >= 4.5, AA_large: r >= 3, AAA_text: r >= 7 }));
    return;
  }
  if (typeof document === 'undefined') return;

  // ---------- browser helpers ----------
  function visible(el) {
    if (el.checkVisibility && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return false;
    for (let e = el; e; e = e.parentElement) { // screen-reader-only pattern: a 1px clipped box
      const cs = getComputedStyle(e);
      if (e.offsetWidth <= 1 && e.offsetHeight <= 1 && /hidden|clip/.test(cs.overflow)) return false;
    }
    if (el.closest('[aria-hidden="true"], [hidden], [inert]')) return false;
    return true;
  }

  function where(el) {
    const parts = [];
    for (let e = el; e && e.nodeType === 1 && parts.length < 3; e = e.parentElement) {
      let s = e.tagName.toLowerCase();
      if (e.id) { parts.unshift(s + '#' + e.id); break; }
      const cls = [...e.classList].slice(0, 2).join('.');
      if (cls) s += '.' + cls;
      const sib = e.parentElement ? [...e.parentElement.children].filter((c) => c.tagName === e.tagName) : [];
      if (sib.length > 1) s += ':nth-of-type(' + (sib.indexOf(e) + 1) + ')';
      parts.unshift(s);
    }
    return parts.join(' > ');
  }

  function snippet(el) {
    return (el.innerText || el.textContent || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 40);
  }

  // Background behind el: composite ancestor backgrounds; null if an image/gradient is in the way.
  function backgroundOf(el) {
    const layers = [];
    for (let e = el; e; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.backgroundImage && cs.backgroundImage !== 'none') return null;
      const c = parseColor(cs.backgroundColor);
      if (c && c.a > 0) {
        layers.push(c);
        if (c.a >= 1) break;
      }
    }
    let bg = { r: 255, g: 255, b: 255, a: 1 }; // canvas default
    for (let i = layers.length - 1; i >= 0; i--) bg = blend(layers[i], bg);
    return bg;
  }

  function opacityChain(el) {
    let o = 1;
    for (let e = el; e; e = e.parentElement) o *= parseFloat(getComputedStyle(e).opacity);
    return o;
  }

  // ---------- checks ----------
  function checkContrast(limit) {
    const out = [], seen = new Set();
    let skipped = 0;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
    });
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const el = n.parentElement;
      if (!el || seen.has(el)) continue;
      seen.add(el);
      if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE'].includes(el.tagName)) continue;
      if (!visible(el)) continue;
      if (el.closest(':disabled, [aria-disabled="true"]')) continue; // WCAG exempts inactive UI
      const cs = getComputedStyle(el);
      const bg = backgroundOf(el);
      if (!bg) { skipped++; continue; }
      let fg = parseColor(cs.color);
      if (!fg) { skipped++; continue; }
      const op = opacityChain(el);
      if (op < 1) fg = { ...fg, a: fg.a * op };
      const ratio = contrast(fg, bg);
      const size = parseFloat(cs.fontSize), weight = parseInt(cs.fontWeight, 10) || 400;
      const large = size >= 24 || (size >= 18.66 && weight >= 700);
      const need = large ? 3 : 4.5;
      if (ratio < need && out.length < limit) {
        out.push({ where: where(el), text: snippet(el), ratio, need, fontSize: size, fg: cs.color });
      }
    }
    return { findings: out, skipped };
  }

  const INTERACTIVE = 'a[href], button, input:not([type="hidden"]), select, textarea, summary, [role="button"], [role="link"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"], [role="menuitem"], [tabindex]:not([tabindex="-1"])';

  function inlineInText(el) { // WCAG 2.5.8 exempts targets inside a sentence
    if (getComputedStyle(el).display !== 'inline') return false;
    const p = el.parentElement;
    return !!p && (p.textContent || '').trim().length > (el.textContent || '').trim().length;
  }

  function checkTargets(min, limit) {
    const out = [];
    for (const el of document.querySelectorAll(INTERACTIVE)) {
      if (!visible(el) || inlineInText(el)) continue;
      if (el.matches('input[type="checkbox"], input[type="radio"]') && el.labels && el.labels.length) {
        // the label is the target when it wraps or points at the control
        const lr = el.labels[0].getBoundingClientRect();
        if (lr.width >= min && lr.height >= min) continue;
      }
      const r = el.getBoundingClientRect();
      if ((r.width < min || r.height < min) && out.length < limit) {
        out.push({ where: where(el), text: snippet(el), width: Math.round(r.width), height: Math.round(r.height), min });
      }
    }
    return out;
  }

  function scrollsX(e) {
    const o = getComputedStyle(e).overflowX;
    return o === 'auto' || o === 'scroll' || o === 'hidden' || o === 'clip';
  }

  function checkOverflow(limit) {
    const out = [];
    const vw = document.documentElement.clientWidth;
    const pageScroll = document.documentElement.scrollWidth > vw + 1;
    if (pageScroll) out.push({ kind: 'page-scrolls-x', scrollWidth: document.documentElement.scrollWidth, viewport: vw });
    const reported = [];
    for (const el of document.body.querySelectorAll('*')) {
      if (out.length >= limit) break;
      if (!visible(el)) continue;
      const cs = getComputedStyle(el);
      // off-screen: past the viewport and not inside its own scroll/clip box
      const r = el.getBoundingClientRect();
      if (pageScroll && (r.right > vw + 1 || r.left < -1) && cs.position !== 'fixed') {
        let contained = false;
        for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) if (scrollsX(a)) { contained = true; break; }
        if (!contained && !reported.some((p) => p.contains(el))) {
          reported.push(el);
          out.push({ kind: 'past-viewport', where: where(el), right: Math.round(r.right), viewport: vw });
        }
      }
      // clipped text: overflow hidden/clip cutting content, unless deliberately truncated
      const clips = /hidden|clip/.test(cs.overflowX + ' ' + cs.overflowY);
      const truncated = cs.textOverflow === 'ellipsis' || (cs.webkitLineClamp && cs.webkitLineClamp !== 'none');
      if (clips && !truncated && (el.textContent || '').trim()) {
        const x = /hidden|clip/.test(cs.overflowX) && el.scrollWidth > el.clientWidth + 1;
        const y = /hidden|clip/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 1;
        if (x || y) out.push({ kind: 'clipped-text', where: where(el), text: snippet(el), axis: x && y ? 'xy' : x ? 'x' : 'y' });
      }
    }
    return out;
  }

  function accName(el) {
    const lb = el.getAttribute('aria-labelledby');
    if (lb) {
      const t = lb.split(/\s+/).map((id) => document.getElementById(id)).filter(Boolean).map((e) => e.textContent).join(' ').trim();
      if (t) return t;
    }
    const al = (el.getAttribute('aria-label') || '').trim();
    if (al) return al;
    if (el.labels && el.labels.length) {
      const t = [...el.labels].map((l) => l.textContent).join(' ').trim();
      if (t) return t;
    }
    if (el.matches('input[type="submit"], input[type="button"], input[type="reset"]') && el.value) return el.value;
    if (el.matches('input[type="image"]')) return el.getAttribute('alt') || '';
    if (!el.matches('input, select, textarea')) {
      const t = (el.textContent || '').trim();
      if (t) return t;
      const img = el.querySelector('img[alt]:not([alt=""]), svg title');
      if (img) return img.getAttribute ? img.getAttribute('alt') || img.textContent : '';
    }
    return (el.getAttribute('title') || '').trim();
  }

  function checkNames(limit) {
    const out = [];
    const add = (o) => { if (out.length < limit) out.push(o); };
    for (const img of document.querySelectorAll('img:not([alt])')) {
      if (visible(img) && img.getAttribute('role') !== 'presentation') add({ kind: 'img-no-alt', where: where(img), src: (img.getAttribute('src') || '').slice(0, 60) });
    }
    for (const el of document.querySelectorAll('input:not([type="hidden"]), select, textarea, button, a[href], [role="button"], [role="link"]')) {
      if (!visible(el)) continue;
      if (!accName(el)) add({ kind: el.matches('input, select, textarea') ? 'field-no-label' : 'control-no-name', where: where(el) });
    }
    return out;
  }

  // ---------- smoke: click every control once, report throws and no-ops ----------
  root.buildrSmoke = async function buildrSmoke(opts) {
    opts = opts || {};
    const limit = opts.limit || 40;
    const errors = [], dead = [];
    let cur = null;
    const fail = (m) => errors.push({ where: cur ? where(cur) : 'page', message: String(m).slice(0, 200) });
    const onErr = (e) => fail(e.message || (e.error && e.error.message) || 'error');
    const onRej = (e) => { const m = (e.reason && e.reason.message) || e.reason; if (!String(m).includes('buildr-test:')) fail(m); };
    // shortcut: bubbling listener on window runs after the page's own handlers; it only stops the real submit
    const onSubmit = (e) => { if (!e.defaultPrevented) e.preventDefault(); };
    // downloads, file pickers, popups, printing, copying and scrolling change no DOM: count them as an effect
    let effects = 0;
    const undo = [];
    const spy = (obj, name, run) => { if (!obj || typeof obj[name] !== 'function') return; const own = Object.prototype.hasOwnProperty.call(obj, name), orig = obj[name]; obj[name] = function () { effects++; return run ? run.call(this, orig, arguments) : undefined; }; undo.push(() => { if (own) obj[name] = orig; else delete obj[name]; }); };
    spy(HTMLAnchorElement.prototype, 'click', function (orig, a) { return this.hasAttribute('download') || !this.isConnected ? undefined : orig.apply(this, a); });
    spy(HTMLInputElement.prototype, 'click', function (orig, a) { if (this.type !== 'file') { effects--; return orig.apply(this, a); } });
    spy(Element.prototype, 'scrollIntoView'); spy(window, 'scrollTo'); spy(window, 'open'); spy(window, 'print');
    spy(navigator.clipboard, 'writeText', () => Promise.resolve());
    // never let a test click reach a server (a connected form, a real delete)
    spy(window, 'fetch', () => Promise.reject(new Error('buildr-test: network blocked')));
    spy(XMLHttpRequest.prototype, 'send'); spy(navigator, 'sendBeacon', () => true); spy(HTMLFormElement.prototype, 'submit');
    const ce = console.error;
    console.error = function () { const m = [].join.call(arguments, ' '); if (!m.includes('buildr-test:')) fail(m); return ce.apply(console, arguments); };
    const stubs = { confirm: window.confirm, alert: window.alert, prompt: window.prompt };
    window.confirm = () => true; window.alert = () => {}; window.prompt = () => 'test';
    addEventListener('error', onErr); addEventListener('unhandledrejection', onRej); addEventListener('submit', onSubmit);
    const print = () => { // cheap fingerprint of everything a click could plausibly change
      const h = document.body.innerHTML;
      let hash = 5381;
      for (let i = 0; i < h.length; i++) hash = ((hash << 5) + hash + h.charCodeAt(i)) | 0;
      let ls = ''; try { ls = JSON.stringify(localStorage); } catch (e) { /* storage blocked */ }
      const a = document.activeElement;
      return [h.length, hash, ls, location.hash, a && a !== document.body ? where(a) : ''].join('|');
    };
    try {
      // re-query every round: apps that re-render replace the nodes, so a one-time list goes stale
      const sel = 'button, [role="button"], input[type="button"], input[type="submit"], a[href^="#"]';
      const done = new Set();
      const key = (e) => e.tagName + '|' + (snippet(e) || where(e)); // by label, not position/class: same-label buttons (Remove x7) count once, active-state class flips don't re-click
      for (let n = 0; n < limit; n++) {
        const el = [...document.querySelectorAll(sel)].find((e) => !e.disabled && e.getAttribute('aria-disabled') !== 'true' &&
          !e.matches('[aria-pressed="true"], [aria-selected="true"], [aria-current], .active, .selected') && // already on: clicking changes nothing by design
          !e.closest('dialog:not([open])') && visible(e) && !done.has(key(e)));
        if (!el) break;
        done.add(key(el));
        const frag = el.tagName === 'A' && el.getAttribute('href').slice(1);
        if (frag && document.getElementById(frag)) continue;
        cur = el;
        const before = print(), e0 = effects, y = scrollY;
        el.click();
        await new Promise((r) => setTimeout(r, 50)); // lets async handlers, rAF and microtasks settle
        if (print() === before && effects === e0 && scrollY === y) dead.push({ where: where(el), text: snippet(el) });
      }
    } finally {
      cur = null;
      removeEventListener('error', onErr); removeEventListener('unhandledrejection', onRej); removeEventListener('submit', onSubmit);
      console.error = ce;
      undo.forEach((f) => f());
      Object.assign(window, stubs);
    }
    return { errors, dead };
  };

  root.buildrChecks = function buildrChecks(opts) {
    opts = opts || {};
    const limit = opts.limit || 50;
    const vw = document.documentElement.clientWidth;
    const minTarget = opts.minTarget || (vw <= 480 ? 44 : 24);
    const c = checkContrast(limit);
    const report = {
      url: location.href,
      viewport: { width: vw, height: window.innerHeight },
      minTarget,
      contrast: c.findings,
      contrastSkipped: c.skipped, // text over images/gradients: check those by eye
      targets: checkTargets(minTarget, limit),
      overflow: checkOverflow(limit),
      names: checkNames(limit),
    };
    report.total = report.contrast.length + report.targets.length + report.overflow.length + report.names.length;
    return report;
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
