// Use test: add -> (photo) -> reload -> edit -> remove -> reload, driven through the data-buildr hooks (references/function.md).
// usage: node use-test.mjs <page.html[?query]>   (Node 22+, Chrome or Chromium; CHROME overrides)
// Prints one line of JSON. Exit 0 pass or not tested, 1 fail, 3 no Chrome / Node too old.
// Starts on a fresh temp profile, so localStorage and IndexedDB are empty and the user's data is never touched.
// shortcut: local files only, extend to http URLs when a dev server needs testing.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const finish = (result, code) => { console.log(JSON.stringify(result)); process.exit(code); };
const skip = (reason, code) => finish({ tested: false, reason }, code);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const arg = process.argv[2] || '';
const q = existsSync(arg) ? -1 : arg.indexOf('?');
const file = q < 0 ? arg : arg.slice(0, q);
if (!file || !existsSync(file)) { console.error('usage: node use-test.mjs <page.html[?query]>'); process.exit(2); }
const url = pathToFileURL(resolve(file)).href + (q < 0 ? '' : arg.slice(q));

if (typeof WebSocket === 'undefined') skip('needs Node 22+', 3);
const chrome = [process.env.CHROME, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', 'google-chrome', 'chromium', 'chromium-browser']
  .filter(Boolean)
  .flatMap((c) => (c.includes('/') ? [c] : (process.env.PATH || '').split(delimiter).map((d) => join(d, c))))
  .find((c) => existsSync(c));
if (!chrome) skip('no Chrome found', 3);

const tmp = mkdtempSync(join(tmpdir(), 'buildr-use-'));
let proc;
process.on('exit', () => {
  proc?.kill('SIGKILL');
  try { rmSync(tmp, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 }); } catch { /* Chrome still flushing */ }
});
for (const s of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(s, () => process.exit(1));

const steps = [], errors = [];
let current = 'add', hasPhoto = false;
const report = (detail) => {
  const names = ['add', ...(hasPhoto ? ['photo'] : []), 'reload-after-add', 'edit', 'remove', 'reload-after-remove'];
  if (detail) {
    steps.push({ step: current, ok: false, detail });
    for (const n of names.slice(names.indexOf(current) + 1)) steps.push({ step: n, ok: false, skipped: true, detail: 'skipped' });
  }
  finish({ tested: true, pass: !detail, steps, errors }, detail ? 1 : 0);
};
setTimeout(() => report('timed out after 40s'), 40000);

try {
  proc = spawn(chrome, ['--headless=new', '--disable-gpu', '--remote-debugging-port=0', `--user-data-dir=${join(tmp, 'profile')}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
  proc.on('error', () => {});
  let target;
  for (let i = 0; i < 50 && !target; i++) {
    await sleep(200);
    try {
      const port = readFileSync(join(tmp, 'profile', 'DevToolsActivePort'), 'utf8').split('\n')[0];
      target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page');
    } catch { /* not up yet */ }
  }
  if (!target) skip('Chrome did not start', 3);

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error('websocket failed')); });
  let id = 0, onLoad = () => {};
  const pending = new Map();
  const send = (method, params = {}) => new Promise((res, rej) => { pending.set(++id, { res, rej }); ws.send(JSON.stringify({ id, method, params })); });
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p?.rej(new Error(m.error.message)) : p?.res(m.result); }
    else if (m.method === 'Page.loadEventFired') onLoad();
    else if (m.method === 'Page.javascriptDialogOpening') send('Page.handleJavaScriptDialog', { accept: true }).catch(() => {});
    else if (m.method === 'Runtime.exceptionThrown') {
      const d = m.params.exceptionDetails;
      errors.push((d.exception?.description || d.exception?.value || d.text).toString().split('\n')[0]);
    }
  };

  const evaluate = async (expression, returnByValue = true) => {
    const out = await send('Runtime.evaluate', { expression, returnByValue, awaitPromise: true });
    if (out.exceptionDetails) throw new Error(out.exceptionDetails.exception?.description || out.exceptionDetails.text);
    return returnByValue ? out.result.value : out.result;
  };
  const run = (fn, ...args) => evaluate(`(${fn})(...${JSON.stringify(args)})`);
  const until = async (check, ms = 2000) => {
    for (const end = Date.now() + ms; ;) {
      if (await check()) return true;
      if (Date.now() > end) return false;
      await sleep(100);
    }
  };
  // shortcut: fixed settle after load and before reload, not network idle; raise if a page renders or saves late.
  const load = async (method, params) => {
    const loaded = new Promise((res) => { onLoad = res; setTimeout(res, 8000); });
    await send(method, params);
    await loaded;
    await sleep(500);
  };
  const reload = async () => { await sleep(500); await load('Page.reload'); };
  const pass = (detail = '') => steps.push({ step: current, ok: true, detail });
  const must = (ok, detail) => { if (!ok) report(detail); };

  // page-side helpers, injected as source
  const visible = `(el) => !!el && el.checkVisibility({ visibilityProperty: true })`;
  const theForm = `(() => { const f = [...document.querySelectorAll('[data-buildr=form]')]; return f.find(${visible}) || f[0]; })()`;
  const theItem = (name) => `[...document.querySelectorAll('[data-buildr=item]')].find((i) => i.textContent.includes(${JSON.stringify(name)}))`;
  const hasItem = (name) => evaluate(`!!${theItem(name)}`);
  const hasImage = (name) => evaluate(`[...(${theItem(name)}?.querySelectorAll('img') || [])].some((i) => i.naturalWidth > 0)`);
  const clickIn = (name, hook) => evaluate(`(() => { const i = ${theItem(name)}, s = '[data-buildr=${hook}]'; const b = i && (i.matches(s) ? i : i.querySelector(s)); b?.click(); return !!b; })()`);

  const fillName = (value) => evaluate(`(() => {
    const form = ${theForm};
    const set = (el, v) => { // native setter so React and friends notice the change
      Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value').set.call(el, v);
      for (const t of ['input', 'change']) el.dispatchEvent(new Event(t, { bubbles: true }));
    };
    const name = form?.querySelector('[data-buildr=name]');
    if (!name) return false;
    set(name, ${JSON.stringify(value)});
    const today = new Date().toISOString().slice(0, 10);
    const samples = { number: '1', date: today, month: today.slice(0, 7), time: '12:00', 'datetime-local': today + 'T12:00', email: 'x@example.com', url: 'https://example.com', tel: '1' };
    // shortcut: pattern/minlength fields may stay invalid, add values when a real page needs them.
    for (const el of form.elements) {
      if (!el.required || el === name || el.type === 'file') continue;
      if (el.type === 'checkbox' || el.type === 'radio') { if (!el.validity.valid) el.click(); }
      else if (el.tagName === 'SELECT') { const o = [...el.options].find((o) => o.value && !o.disabled); if (!el.value && o) set(el, o.value); }
      else if (!el.value || !el.validity.valid) set(el, samples[el.type] || 'x');
    }
    return true;
  })()`);
  const save = () => evaluate(`(() => {
    const form = ${theForm};
    const b = form.querySelector('[data-buildr=save]') || document.querySelector('[data-buildr=save]');
    if (!b) return 'no [data-buildr=save]';
    const bad = [...form.elements].filter((e) => e.willValidate && !e.validity.valid).map((e) => e.name || e.id || e.type);
    b.click();
    return bad.length ? 'invalid fields: ' + bad.join(', ') : '';
  })()`);

  await send('Page.enable');
  await send('Runtime.enable');
  // never let the test reach a server: file:// still loads, http(s) does not
  await send('Network.enable');
  await send('Network.setBlockedURLs', { urls: ['http://*', 'https://*', 'ws://*', 'wss://*'] });
  await load('Page.navigate', { url });

  const stamp = Date.now().toString(36);
  const added = `Usetest ${stamp}`, edited = `Edited ${stamp}`;

  // add
  const opened = await evaluate(`(() => {
    const add = document.querySelector('[data-buildr=add]');
    if (add && !(${visible})(document.querySelector('[data-buildr=form]'))) add.click();
    return !!add;
  })()`);
  if (!await until(() => evaluate(`!!document.querySelector('[data-buildr=form]')`))) {
    if (!opened) skip('no [data-buildr=form] hook on the page', 0);
    report('[data-buildr=add] did not produce a [data-buildr=form]');
  }
  must(await fillName(added), 'no [data-buildr=name] in the form');
  const photo = await evaluate(`${theForm}.querySelector('[data-buildr=photo]')`, false);
  if (photo.objectId) {
    hasPhoto = true;
    const png = await evaluate(`(() => { const c = document.createElement('canvas'); c.width = c.height = 8; c.getContext('2d').fillRect(0, 0, 8, 8); return c.toDataURL().split(',')[1]; })()`);
    const path = join(tmp, 'photo.png');
    writeFileSync(path, Buffer.from(png, 'base64'));
    await send('DOM.setFileInputFiles', { files: [path], objectId: photo.objectId });
    await sleep(300);
  }
  let problem = await save();
  must(await until(() => hasItem(added)), problem || 'no [data-buildr=item] shows the new name after save');
  pass();

  // shortcut: any loaded <img> in the item counts, even an image placeholder; compare pixels if that hides lost photos.
  if (hasPhoto) {
    current = 'photo';
    must(await until(() => hasImage(added)), 'item has no loaded <img>');
    pass();
  }

  current = 'reload-after-add';
  await reload();
  must(await until(() => hasItem(added)), 'item gone after reload: not saved');
  if (hasPhoto) must(await until(() => hasImage(added)), 'photo gone after reload');
  pass();

  current = 'edit';
  must(await clickIn(added, 'edit'), 'no [data-buildr=edit] in the item');
  await sleep(200);
  must(await fillName(edited), 'no [data-buildr=form] with [data-buildr=name] after edit');
  problem = await save();
  must(await until(() => hasItem(edited)), problem || 'new name not shown after save');
  must(!await hasItem(added), 'old item still shown: edit added a copy');
  pass();

  current = 'remove';
  must(await clickIn(edited, 'remove'), 'no [data-buildr=remove] in the item');
  const confirmSel = `[...document.querySelectorAll('[data-buildr=confirm]')].find(${visible})`;
  await until(async () => !await hasItem(edited) || await evaluate(`!!${confirmSel}`));
  await evaluate(`${confirmSel}?.click()`);
  must(await until(async () => !await hasItem(edited)), 'item still shown after remove');
  pass();

  current = 'reload-after-remove';
  await reload();
  must(!await until(() => hasItem(edited), 1000), 'item came back after reload');
  pass();
  report();
} catch (e) {
  report(e.message.split('\n')[0]);
}
