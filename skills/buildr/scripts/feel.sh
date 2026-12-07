#!/bin/sh
# Measure a reference site's look and motion: JSON on stdout, screenshots in outdir.
# usage: feel.sh <url-or-file.html> [outdir]   (default outdir ./.buildr/reference/; needs Chrome, Node 22+ for the JSON; CHROME overrides)
# shortcut: one page load, no hover/scroll states; for login-walled pages inject feel.js with browser tools instead.
[ -n "$1" ] || { echo "usage: feel.sh <url-or-file.html> [outdir]" >&2; exit 2; }
for c in "$CHROME" "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" google-chrome chromium chromium-browser; do
  [ -n "$c" ] && command -v "$c" >/dev/null 2>&1 && break; c=
done
[ -n "$c" ] || { echo "no Chrome found: nothing measured" >&2; exit 3; }
here=$(cd "$(dirname "$0")" && pwd)
out=$(mkdir -p "${2:-./.buildr/reference}" && cd "${2:-./.buildr/reference}" && pwd)
case "$1" in
  http://*|https://*|file://*) url=$1 ;;
  *) [ -f "$1" ] || { echo "not a URL or file: $1" >&2; exit 2; }
     url="file://$(cd "$(dirname "$1")" && pwd)/$(basename "$1")" ;;
esac
prof=$(mktemp -d); pid=
trap '[ -n "$pid" ] && { kill "$pid"; wait "$pid"; } 2>/dev/null; rm -rf "$prof" 2>/dev/null || { sleep 1; rm -rf "$prof"; }' EXIT

nodev=$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null)
if [ -z "$nodev" ] || [ "$nodev" -lt 22 ]; then
  # fallback: plain flags. Headless Chrome won't go below ~500px wide, so the "mobile" shot is 500.
  for size in 1440x900 500x900; do
    w=${size%x*}; h=${size#*x}
    "$c" --headless --disable-gpu --hide-scrollbars --user-data-dir="$prof" --virtual-time-budget=5000 --window-size="$w,$h" --force-device-scale-factor=1 --screenshot="$out/$w.png" "$url" >/dev/null 2>&1
  done
  echo "feel.js not run: needs Node 22+; judge from screenshots" >&2
  echo "screenshots: $out/1440.png $out/500.png (mobile shot is 500px wide, the headless minimum)" >&2
  exit 4
fi

"$c" --headless=new --disable-gpu --hide-scrollbars --remote-debugging-port=0 --user-data-dir="$prof" --no-first-run about:blank >/dev/null 2>&1 &
pid=$!
n=0; while [ ! -s "$prof/DevToolsActivePort" ] && [ $n -lt 50 ]; do sleep 0.2; n=$((n+1)); done
port=$(head -1 "$prof/DevToolsActivePort" 2>/dev/null)
[ -n "$port" ] || { echo "Chrome did not open a debugging port" >&2; exit 1; }
node "$here/feel-cdp.mjs" "$port" "$url" "$out" || exit 1
echo "screenshots: $out/desktop.png (1440x900) $out/mobile.png (390x844)" >&2
