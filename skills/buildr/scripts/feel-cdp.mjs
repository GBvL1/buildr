// Drives an already-running headless Chrome over the DevTools protocol (Node 22+, global WebSocket).
// usage: node feel-cdp.mjs <debug-port> <url> <outdir>
// Prints buildrFeel() JSON to stdout; writes desktop.png (1440x900) and mobile.png (390x844) to outdir.
// shortcut: waits for load + 2s, not real network idle; upgrade if a site renders late.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const [port, url, outdir] = process.argv.slice(2);
const feelJs = readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'feel.js'), 'utf8');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// find the page target (Chrome needs a moment to start)
let target;
for (let i = 0; i < 50 && !target; i++) {
  try {
    const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    target = list.find((t) => t.type === 'page');
  } catch { /* not up yet */ }
  if (!target) await sleep(200);
}
if (!target) { console.error('feel: Chrome page target not found'); process.exit(1); }

const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error('websocket failed')); });

let id = 0;
const pending = new Map(), waiters = [];
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { const { res, rej } = pending.get(m.id); pending.delete(m.id); m.error ? rej(new Error(m.error.message)) : res(m.result); }
  else if (m.method) waiters.filter((w) => w.method === m.method).forEach((w) => w.res());
};
const send = (method, params = {}) => new Promise((res, rej) => { pending.set(++id, { res, rej }); ws.send(JSON.stringify({ id, method, params })); });
const event = (method, ms) => new Promise((res) => { waiters.push({ method, res }); setTimeout(res, ms); });
const shot = async (file) => writeFileSync(join(outdir, file), Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).data, 'base64'));
const viewport = (width, height, mobile) => send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });

await send('Page.enable');
await viewport(1440, 900, false);
const loaded = event('Page.loadEventFired', 25000);
await send('Page.navigate', { url });
await loaded;
await sleep(2000);

const out = await send('Runtime.evaluate', { expression: `${feelJs}\n;JSON.stringify(buildrFeel())`, returnByValue: true });
if (out.exceptionDetails) { console.error('feel.js failed:', out.exceptionDetails.exception?.description || out.exceptionDetails.text); process.exit(1); }
console.log(out.result.value);

await shot('desktop.png');
await viewport(390, 844, true);
await sleep(800);
await shot('mobile.png');
ws.close();
process.exit(0);
