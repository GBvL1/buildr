#!/bin/sh
# Screenshot a local HTML file and run checks.js at desktop (1440) and phone (390) width.
# usage: check-page.sh page.html [outdir]   (needs Chrome or Chromium; set CHROME to override)
# shortcut: local files only; for a dev server inject checks.js with browser tools.
[ -f "$1" ] || { echo "usage: check-page.sh page.html [outdir]" >&2; exit 2; }
for c in "$CHROME" "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" google-chrome chromium chromium-browser; do
  [ -n "$c" ] && command -v "$c" >/dev/null 2>&1 && break; c=
done
[ -n "$c" ] || { echo "no Chrome found: checks not run" >&2; exit 3; }
skill=$(cd "$(dirname "$0")" && pwd)
dir=$(cd "$(dirname "$1")" && pwd)
out=$(mkdir -p "${2:-$dir/.buildr}" && cd "${2:-$dir/.buildr}" && pwd)
page="$dir/.buildr-page.html"; wrap="$dir/.buildr-wrap.html"
trap 'rm -f "$page" "$wrap"' EXIT
{ cat "$1"; printf '<script src="file://%s/checks.js"></script><script>addEventListener("load",()=>setTimeout(async()=>{const r=buildrChecks();if(location.search&&innerWidth>800)r.smoke=await buildrSmoke();parent.postMessage(JSON.stringify(r),"*")},500))</script>' "$skill"; } > "$page"
status=0
for size in 1440x900 390x844; do
  w=${size%x*}; h=${size#*x}; win=$w; [ "$win" -lt 500 ] && win=500
  printf '<!doctype html><body style="margin:0"><script>addEventListener("message",e=>{const p=document.createElement("pre");p.id="r";p.hidden=true;p.textContent=e.data;document.body.append(p)})</script><iframe src=".buildr-page.html%s" style="border:0;width:%spx;height:%spx"></iframe>' "" "$w" "$h" > "$wrap"
  report=$("$c" --headless --disable-gpu --virtual-time-budget=6000 --window-size="$win,$h" --screenshot="$out/$w.png" "file://$wrap" >/dev/null 2>&1
    sed 's/page.html"/page.html?smoke"/' "$wrap" > "$wrap.2" && mv "$wrap.2" "$wrap" # smoke clicks mutate the page: only after the screenshot
    "$c" --headless --disable-gpu --virtual-time-budget=6000 --window-size="$win,$h" --dump-dom "file://$wrap" 2>/dev/null |
    sed -n 's/.*<pre id="r"[^>]*>\(.*\)<\/pre>.*/\1/p' | sed 's/&lt;/</g;s/&gt;/>/g;s/&amp;/\&/g')
  if [ -n "$report" ]; then echo "$w: $report"; else echo "$w: no report (page error?)" >&2; status=1; fi
done
echo "screenshots: $out/1440.png $out/390.png"
nodev=$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null)
if [ -n "$nodev" ] && [ "$nodev" -ge 22 ]; then
  use=$(CHROME="$c" node "$skill/use-test.mjs" "$1") || { [ $? -eq 3 ] || status=1; }
  echo "use: $use"
else
  echo 'use: {"tested":false,"reason":"needs Node 22+"}'
fi
exit $status
