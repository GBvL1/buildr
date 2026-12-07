#!/bin/sh
# Self-check for snapshot.sh. usage: sh snapshot.test.sh
set -eu

S=$(cd "$(dirname "$0")" && pwd)/snapshot.sh
T=$(mktemp -d)
trap 'rm -rf "$T"' EXIT
mkdir "$T/p" "$T/ref"
cd "$T/p"

fail() { echo "FAIL: $*" >&2; exit 1; }
snap() { sh "$S" "$@"; }
refused() { if snap "$@" >/dev/null 2>&1; then fail "accepted: $*"; fi; }

refused undo

mkdir "my dir"
printf 'one\n' > "my dir/a file.txt"
printf 'bin\000\001' > b.bin
cp "my dir/a file.txt" "$T/ref/a1"
cp b.bin "$T/ref/b1"

[ "$(snap save "my dir/a file.txt" ./b.bin)" = 0001 ] || fail "first number"
printf 'two\n' > "my dir/a file.txt"
printf 'changed' > b.bin
cp "my dir/a file.txt" "$T/ref/a2"

[ "$(snap save "my dir/a file.txt" "new dir/new file")" = 0002 ] || fail "second number"
printf 'three\n' > "my dir/a file.txt"
mkdir "new dir"
printf 'fresh\n' > "new dir/new file"
echo keep > bystander
[ "$(snap list | wc -l)" -eq 2 ] || fail "list"

snap undo >/dev/null
cmp "my dir/a file.txt" "$T/ref/a2" || fail "undo 1 contents"
[ ! -e "new dir/new file" ] || fail "new file not deleted"
[ "$(cat .buildr/history/undone/"my dir/a file.txt")" = three ] || fail "undone copy"
[ "$(cat .buildr/history/undone/"new dir/new file")" = fresh ] || fail "undone new file"
[ "$(cat b.bin)" = changed ] || fail "unlisted file touched"

snap undo >/dev/null
cmp "my dir/a file.txt" "$T/ref/a1" || fail "undo 2 contents"
cmp b.bin "$T/ref/b1" || fail "undo 2 binary"
[ "$(cat bystander)" = keep ] || fail "bystander touched"
refused undo

echo secret > "$T/outside"
ln -s "$T/outside" link
ln -s "$T" linkdir
refused save
refused save "$T/outside"
refused save ../outside
refused save "my dir/../b.bin"
refused save link
refused save linkdir/outside
refused save "my dir"
refused save .buildr/.gitignore
refused save ./.BUILDR/x
refused save b.bin link
[ -z "$(snap list)" ] || fail "refused save left a snapshot"

# a file swapped for a symlink after save must not be written through
snap save b.bin >/dev/null
rm b.bin
ln -s "$T/outside" b.bin
refused undo
[ "$(cat "$T/outside")" = secret ] || fail "wrote through symlink"

echo PASS
