// buildr feel — measures how a page looks and moves. No dependencies.
// Browser: evaluate this file, then call buildrFeel() → plain object (JSON.stringify it).
// Output is numbers, colours, font names and counts only. The only text it returns is the page title.
// shortcut: reads computed styles on the first load state (no hover/scroll/click states, no ::before/::after),
// upgrade by scrolling and re-running if a site hides its design below lazy-loaded sections.
(function (root) {
  'use strict';

  // ---------- helpers ----------
  const SKIP = /^(script|style|noscript|template|head|meta|link|title|br|source|track)$/i;
  const round = (n, d) => { const k = Math.pow(10, d || 0); return Math.round(n * k) / k; };
  const px = (v) => { const n = parseFloat(v); return isFinite(n) ? n : 0; };
  const add = (map, key, w) => { map.set(key, (map.get(key) || 0) + (w === undefined ? 1 : w)); };
  const top = (map, n) => [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);
  const sum = (map) => { let s = 0; map.forEach((v) => { s += v; }); return s; };
  function median(a) {
    if (!a.length) return null;
    const s = a.slice().sort((x, y) => x - y), m = s.length >> 1;
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }

  // ---------- colour ----------
  let ctx;
  function parseColor(str) {
    let m = String(str).match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?\s*\)$/);
    if (m) return { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : m[4].endsWith('%') ? parseFloat(m[4]) / 100 : +m[4] };
    if (str === 'transparent') return { r: 0, g: 0, b: 0, a: 0 };
    if (!ctx) { // oklch(), color(), lab()… → let the canvas convert to sRGB
      const c = document.createElement('canvas');
      c.width = c.height = 1;
      ctx = c.getContext('2d', { willReadFrequently: true });
    }
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = '#000';
    ctx.fillStyle = str;
    ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data;
    return { r: d[0], g: d[1], b: d[2], a: d[3] / 255 };
  }
  const over = (c, bg) => ({ r: c.r * c.a + bg.r * (1 - c.a), g: c.g * c.a + bg.g * (1 - c.a), b: c.b * c.a + bg.b * (1 - c.a), a: 1 });
  const hex = (c) => '#' + [c.r, c.g, c.b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
  function hsl(c) {
    const r = c.r / 255, g = c.g / 255, b = c.b / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    return { l, s: d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1)) };
  }
  // saturated enough to be an accent rather than a grey or near-black/white tint
  const saturated = (c, minS) => { const h = hsl(c); return h.s >= minS && h.l > 0.12 && h.l < 0.92; };

  // ---------- visibility ----------
  function visible(el, cs, r) {
    if (r.width < 1 || r.height < 1) return false;
    if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false;
    // off-canvas carousel slides, skip-links
    return !(r.right < 0 || r.left > innerWidth * 1.5 || r.bottom < 0);
  }

  // ---------- main ----------
  root.buildrFeel = function buildrFeel() {
    const vw = innerWidth, vh = innerHeight;
    const doc = document.documentElement;
    const docH = Math.max(doc.scrollHeight, document.body ? document.body.scrollHeight : 0);
    const yCap = Math.min(docH, 6000); // areas are measured over the first 6000px only
    const el0 = document.body || doc;

    // page background: html, else body, else white
    let page = { r: 255, g: 255, b: 255, a: 1 };
    for (const e of [doc, el0]) {
      const c = parseColor(getComputedStyle(e).backgroundColor);
      if (c.a > 0.5) { page = over(c, page); break; }
    }

    const bgW = new Map(), textW = new Map(), borderW = new Map(), accentW = new Map(); // key = hex
    const fams = new Map(), famStack = new Map(), styles = new Map(), sizes = new Map();
    const spacing = new Map(), radii = { button: new Map(), card: new Map(), input: new Map(), other: new Map() };
    const borders = new Map(), shadows = new Map(), durations = new Map(), timings = new Map(), props = new Map();
    const lineChars = [], widths = new Map();
    const shape = { gradients: 0, bgImages: 0, blur: 0 };
    const motion = { transitioned: 0, animated: 0 };
    const img = { img: 0, svg: 0, icons: 0, video: 0, canvas: 0, bgImages: 0, sizes: [], firstScreenArea: 0 };

    add(bgW, hex(page), vw * yCap);

    const all = el0.querySelectorAll('*');
    for (const el of all) {
      if (SKIP.test(el.tagName) || el.closest('svg') && el.tagName.toLowerCase() !== 'svg') continue;
      const cs = getComputedStyle(el), r = el.getBoundingClientRect();
      if (!visible(el, cs, r)) continue;
      const tag = el.tagName.toLowerCase();
      const interactive = tag === 'a' || tag === 'button' || el.getAttribute('role') === 'button';

      // painted background area, clipped to the first yCap px and the viewport width
      const w = Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0));
      const h = Math.max(0, Math.min(r.bottom + scrollY, yCap) - Math.max(r.top + scrollY, 0));
      const area = w * h;
      const bg = parseColor(cs.backgroundColor);
      if (bg.a > 0.02 && area > 0 && el !== doc && el !== el0) {
        const c = over(bg, page);
        add(bgW, hex(c), area);
        if (interactive && saturated(c, 0.35)) add(accentW, hex(c), area);
      }

      // text: weight = characters × font-size²
      let len = 0;
      for (const n of el.childNodes) if (n.nodeType === 3) len += n.nodeValue.trim().length;
      const fs = px(cs.fontSize);
      if (len > 0) {
        const tc = over(parseColor(cs.color), page);
        add(textW, hex(tc), len * fs * fs);
        if (interactive && saturated(tc, 0.35)) add(accentW, hex(tc), len * fs * fs);
        const first = cs.fontFamily.split(',')[0].trim().replace(/^["']|["']$/g, '');
        add(fams, first, len); add(famStack, cs.fontFamily, len);
        const lhR = cs.lineHeight === 'normal' ? 1.2 : px(cs.lineHeight) / fs;
        const ls = cs.letterSpacing === 'normal' ? 0 : px(cs.letterSpacing) / fs;
        const head = el.closest('h1,h2,h3'); // hero text often sits in spans inside the heading
        const key = [first, round(fs, 1), cs.fontWeight, round(lhR, 2), round(ls, 3), cs.textTransform, head ? head.tagName.toLowerCase() : 'body'].join('|');
        add(styles, key, len);
        add(sizes, round(fs, 1), len);
        if (len >= 80 && (tag === 'p' || tag === 'li') && lhR > 0) {
          const lines = Math.max(1, Math.round(r.height / (lhR * fs)));
          lineChars.push(len / lines);
        }
      }

      // borders
      const bs = ['Top', 'Right', 'Bottom', 'Left'];
      let hasBorder = false;
      for (const side of bs) {
        const bw = px(cs['border' + side + 'Width']), st = cs['border' + side + 'Style'];
        if (bw > 0 && st !== 'none') {
          hasBorder = true;
          add(borders, round(bw, 1) + 'px ' + st);
          const bc = parseColor(cs['border' + side + 'Color']);
          if (bc.a > 0.02) add(borderW, hex(over(bc, page)), bw * (side === 'Top' || side === 'Bottom' ? r.width : r.height));
        }
      }

      // spacing
      for (const p of ['marginTop', 'marginRight', 'marginBottom', 'marginLeft', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'rowGap', 'columnGap']) {
        const v = px(cs[p]);
        if (v >= 1 && v <= 400) add(spacing, round(v, 0));
      }
      // centred boxes narrower than the window are the content column
      if (r.width >= 600 && r.width < vw - 20 && Math.abs(r.left - (doc.clientWidth - r.right)) < 4 && /^(div|main|section|header|footer|nav|article|ul)$/.test(tag)) add(widths, Math.round(r.width));

      // shape
      const radius = px(cs.borderTopLeftRadius);
      const hasFill = bg.a > 0.02 || hasBorder || cs.boxShadow !== 'none';
      if (radius > 0) {
        const label = radius >= Math.min(r.width, r.height) / 2 - 0.5 ? 'pill' : round(radius, 0) + 'px';
        const group = /^(input|select|textarea)$/.test(tag) ? 'input'
          : interactive && hasFill ? 'button'
          : hasFill && r.width > 150 && r.height > 80 ? 'card' : 'other';
        add(radii[group], label);
      }
      if (cs.boxShadow !== 'none') add(shadows, cs.boxShadow.replace(/rgba?\([^)]*\)/g, (m) => hex(parseColor(m)) + (parseColor(m).a < 1 ? '@' + round(parseColor(m).a, 2) : '')));
      if (/gradient/.test(cs.backgroundImage)) shape.gradients++;
      else if (/url\(/.test(cs.backgroundImage)) { shape.bgImages++; img.bgImages++; }
      if ((cs.backdropFilter && cs.backdropFilter !== 'none') || /blur/.test(cs.filter)) shape.blur++;

      // motion
      const durs = cs.transitionDuration.split(',').map((s) => px(s) * (/ms\s*$/.test(s) ? 1 : 1000));
      if (durs.some((d) => d > 0)) {
        motion.transitioned++;
        const tf = cs.transitionTimingFunction.split(/,(?![^(]*\))/).map((s) => s.trim());
        const pr = cs.transitionProperty.split(',').map((s) => s.trim());
        durs.forEach((d, i) => { if (d > 0) { add(durations, round(d) + 'ms'); add(timings, tf[i % tf.length]); add(props, pr[i % pr.length]); } });
      }
      if (cs.animationName !== 'none') {
        motion.animated++;
        cs.animationDuration.split(',').forEach((s, i) => {
          const d = px(s) * (/ms\s*$/.test(s) ? 1 : 1000);
          if (d > 0) { add(durations, round(d) + 'ms (animation)'); add(timings, cs.animationTimingFunction.split(/,(?![^(]*\))/)[0].trim() + ' (animation)'); }
        });
      }

      // imagery
      if (tag === 'img' || tag === 'picture' || tag === 'svg' || tag === 'video' || tag === 'canvas') {
        if (tag === 'picture') continue;
        const small = r.width <= 48 && r.height <= 48;
        if (tag === 'svg' && small) img.icons++;
        else {
          img[tag]++;
          img.sizes.push(Math.round(r.width) + 'x' + Math.round(r.height));
          const iw = Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0)), ih = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
          img.firstScreenArea += iw * ih;
        }
      }
    }

    // ----- colours: cluster, then give each a role -----
    function cluster(map, limit) { // greedy: heaviest first, absorb anything within RGB distance 14
      const out = [];
      for (const [k, w] of top(map, 400)) {
        const c = parseColor(k);
        const near = out.find((o) => Math.hypot(o.c.r - c.r, o.c.g - c.g, o.c.b - c.b) < (limit || 14));
        if (near) near.w += w; else out.push({ c, w, key: k });
      }
      return out;
    }
    const pool = {};
    const merged = [];
    for (const [name, map] of [['bg', bgW], ['text', textW], ['border', borderW], ['accent', accentW]]) {
      pool[name] = sum(map) || 1;
      for (const o of cluster(map)) {
        let m = merged.find((x) => Math.hypot(x.c.r - o.c.r, x.c.g - o.c.g, x.c.b - o.c.b) < 14);
        if (!m) { m = { c: o.c, bg: 0, text: 0, border: 0, accent: 0 }; merged.push(m); }
        m[name] += o.w / pool[name]; // each pool becomes a 0-1 share
      }
    }
    const topBg = merged.slice().sort((a, b) => b.bg - a.bg)[0];
    const topText = merged.slice().sort((a, b) => b.text - a.text)[0];
    const ranked = merged.map((m) => {
      let role, share;
      const sat = saturated(m.c, 0.35);
      if (m === topBg && m.bg > 0.1) { role = 'background'; share = m.bg; }
      else if (m === topText) { role = 'text'; share = m.text; }
      else if (sat && (m.accent >= 0.02 || (m.bg + m.text + m.border) / 3 >= 0.01)) { role = 'accent'; share = (m.bg + m.text + m.border) / 3; } // stray tints in artwork don't count
      else if (m.text >= m.bg && m.text >= m.border && m.text > 0) { role = 'text'; share = m.text; }
      else if (m.bg >= m.border) { role = 'surface'; share = m.bg; }
      else { role = 'border'; share = m.border; }
      // accents are ranked by use on links and buttons first, so a small brand colour beats large artwork
      return { hex: hex(m.c), role, share: round(share, 3), rank: role === 'accent' ? m.accent + share * 0.2 : share };
    }).sort((a, b) => b.rank - a.rank);
    // quota per role, so pools (area, text, borders) don't crowd each other out of the 8 slots
    const colors = [['background', 1], ['accent', 3], ['text', 3], ['surface', 2], ['border', 2]]
      .flatMap(([role, n]) => ranked.filter((c) => c.role === role && (c.share >= 0.001 || role === 'accent')).slice(0, n))
      .slice(0, 8).map(({ rank, ...rest }) => rest);

    // ----- type -----
    const tot = sum(styles) || 1;
    const parse = (key) => { const p = key.split('|'); return { family: p[0], sizePx: +p[1], weight: p[2], lineHeight: +p[3], letterSpacingEm: +p[4], textTransform: p[5], tag: p[6] }; };
    const styleList = top(styles, 200).map(([k, w]) => ({ ...parse(k), w }));
    const body = styleList.find((s) => s.tag === 'body');
    // the first h1 on the page (the hero); without one, the largest h2/h3
    const firstH1 = [...styles.keys()].find((k) => k.endsWith('|h1'));
    let heading = firstH1 ? parse(firstH1) : styleList.filter((s) => s.tag !== 'body').sort((a, b) => b.sizePx - a.sizePx)[0];
    if (!heading && body) heading = styleList.filter((s) => s.sizePx >= body.sizePx * 1.5).sort((a, b) => b.w - a.w)[0];
    const strip = ({ tag, w, ...rest }) => rest;
    const sizeList = [...sizes.entries()].filter(([s, w]) => w / tot >= 0.01 || (heading && s === heading.sizePx)).map(([s]) => s).sort((a, b) => a - b);
    const ratios = sizeList.slice(1).map((s, i) => s / sizeList[i]);
    const famTotal = sum(fams) || 1;
    const type = {
      families: top(fams, 5).map(([f, w]) => ({ family: f, share: round(w / famTotal, 2) })),
      stacks: top(famStack, 3).map(([s]) => s),
      heading: heading ? strip(heading) : null,
      body: body ? strip(body) : null,
      sizeScalePx: sizeList,
      medianStepRatio: ratios.length ? round(median(ratios), 2) : null,
    };

    // ----- spacing / density -----
    const sp = [...spacing.entries()];
    const spTotal = sp.reduce((s, [, n]) => s + n, 0) || 1;
    const dividedBy = (u) => sp.filter(([v]) => v % u === 0).reduce((s, [, n]) => s + n, 0) / spTotal;
    const baseUnit = dividedBy(8) >= 0.6 ? 8 : dividedBy(4) >= 0.6 ? 4 : null; // shortcut: only 4/8 grids detected, add 5/6/10 if a site needs it
    // sections: the first level under main/body that has two or more tall children
    const tall = (e) => [...e.children].filter((c) => !SKIP.test(c.tagName) && c.getBoundingClientRect().height >= 80);
    let secs = tall(document.querySelector('main') || el0);
    for (let i = 0; i < 5 && secs.length === 1; i++) secs = tall(secs[0]);
    const gaps = [], pads = [];
    secs.forEach((s, i) => {
      // padding often sits one wrapper down
      pads.push(Math.max(...[s, s.firstElementChild].filter(Boolean).map((e) => { const cs = getComputedStyle(e); return px(cs.paddingTop) + px(cs.paddingBottom); })));
      if (i) gaps.push(s.getBoundingClientRect().top - secs[i - 1].getBoundingClientRect().bottom);
    });
    const avg = (a) => (a.length ? round(a.reduce((x, y) => x + y, 0) / a.length, 0) : null);
    const contentMaxWidth = widths.size ? top(widths, 1)[0][0] : null;
    const lineLen = median(lineChars);
    const spacingOut = {
      common: top(spacing, 8).map(([v, n]) => ({ px: v, count: n })),
      baseUnitPx: baseUnit,
      contentMaxWidthPx: contentMaxWidth,
      sections: secs.length,
      avgSectionPaddingYPx: avg(pads),
      avgSectionGapPx: avg(gaps),
      lineLengthChars: lineLen ? round(lineLen, 0) : null,
      density: guessDensity(avg(pads), lineLen, body && body.sizePx),
    };

    // ----- shape / motion / imagery -----
    const radiiOut = {};
    for (const g in radii) if (radii[g].size) radiiOut[g] = top(radii[g], 4).map(([v, n]) => ({ value: v, count: n }));
    const shapeOut = {
      radii: radiiOut,
      borders: top(borders, 4).map(([v, n]) => ({ value: v, count: n })),
      shadows: { count: sum(shadows), top: top(shadows, 2).map(([v, n]) => ({ value: v.slice(0, 120), count: n })) },
      gradients: shape.gradients, backgroundImages: shape.bgImages, blurs: shape.blur,
    };

    let keyframes = new Set(), reduced = false, unreadable = 0;
    (function scan(rules) {
      for (const r of rules) {
        if (r.type === CSSRule.KEYFRAMES_RULE) keyframes.add(r.name);
        else if (r.media && /prefers-reduced-motion/.test(r.media.mediaText)) reduced = true;
        if (r.cssRules) { try { scan(r.cssRules); } catch (e) { /* nested rules not readable */ } }
      }
    })([].concat(...[...document.styleSheets].map((s) => { try { return [...s.cssRules]; } catch (e) { unreadable++; return []; } }))); // cross-origin sheets throw
    const motionOut = {
      transitionedElements: motion.transitioned, animatedElements: motion.animated,
      durations: top(durations, 5).map(([v, n]) => ({ value: v, count: n })),
      timingFunctions: top(timings, 4).map(([v, n]) => ({ value: v, count: n })),
      transitionedProperties: top(props, 4).map(([v, n]) => ({ value: v, count: n })),
      keyframes: keyframes.size,
      prefersReducedMotionRules: reduced,
      unreadableStylesheets: unreadable, // shortcut: cross-origin sheets can't be read, so keyframes may be undercounted
    };

    const imagery = {
      img: img.img, svg: img.svg, svgIcons: img.icons, video: img.video, canvas: img.canvas, cssBackgroundImages: img.bgImages,
      largest: img.sizes.slice().sort((a, b) => b.split('x')[0] * b.split('x')[1] - a.split('x')[0] * a.split('x')[1]).slice(0, 3),
      firstScreenShare: round(Math.min(1, img.firstScreenArea / (vw * vh)), 2), // overlaps counted twice, capped at 1
    };

    return {
      meta: { url: location.href, title: document.title, viewport: { width: vw, height: vh, docHeight: docH } },
      colors, type, spacing: spacingOut, shape: shapeOut, motion: motionOut, imagery,
    };
  };

  // a rough label only; the numbers above are the real signal
  function guessDensity(sectionPad, lineLen, bodySize) {
    if (sectionPad === null) return 'unknown';
    if (sectionPad >= 160) return 'airy';
    if (sectionPad >= 80) return 'comfortable';
    return bodySize && bodySize <= 14 ? 'dense' : 'compact';
  }
})(globalThis);
