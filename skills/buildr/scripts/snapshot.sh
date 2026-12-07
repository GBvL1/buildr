#!/bin/sh
# Undo for buildr's own edits, without touching the user's git. Run from the project root.
# usage: snapshot.sh save <file>... | undo | list
set -eu

H=.buildr/history
NL='
'
die() { printf 'snapshot: %s\n' "$*" >&2; exit 1; }

# Refuse anything that could read or write outside the project or into our own store.
check() {
  case $1 in
    '') die "empty path" ;;
    /*) die "absolute path refused: $1" ;;
    *"$NL"*) die "newline in path refused" ;;
  esac
  rest=$1 seen=
  while :; do
    part=${rest%%/*}
    case $part in
      ..) die "'..' refused: $1" ;;
      '') die "empty path segment refused: $1" ;;
      # any case: macOS filesystems ignore it
      .[bB][uU][iI][lL][dD][rR]) die "path inside .buildr refused: $1" ;;
    esac
    seen=$seen$part
    [ ! -L "$seen" ] || die "symlink refused: $seen"
    [ "$part" != "$rest" ] || break
    rest=${rest#*/} seen=$seen/
  done
  [ ! -d "$1" ] || die "directory refused: $1"
  [ ! -e "$1" ] || [ -f "$1" ] || die "not a regular file: $1"
}

# copy <source> <destination>, creating parent directories
copy() {
  mkdir -p -- "$(dirname -- "$2")"
  cp -p -- "$1" "$2"
}

latest() {
  last=
  # shortcut: 4-digit numbers, widen if a project ever passes 9999 snapshots
  for d in "$H"/[0-9][0-9][0-9][0-9]; do
    [ ! -d "$d" ] || last=$d
  done
}

for d in .buildr "$H" "$H/undone"; do
  [ ! -L "$d" ] || die "$d is a symlink, refusing"
done

cmd=${1-}
[ $# -eq 0 ] || shift

case $cmd in
save)
  [ $# -gt 0 ] || die "save needs at least one file"
  for f; do check "${f#./}"; done
  mkdir -p "$H"
  [ -e .buildr/.gitignore ] || echo '*' > .buildr/.gitignore
  latest
  n=${last##*/}
  n=${n#"${n%%[!0]*}"}
  [ "${n:-0}" -lt 9999 ] || die "snapshot limit reached"
  n=$(printf '%04d' $((${n:-0} + 1)))
  # built aside and renamed, so a failed save never looks like a snapshot
  tmp=$H/.tmp.$$
  mkdir "$tmp"
  trap 'rm -rf "$tmp"' EXIT
  date '+%Y-%m-%d %H:%M:%S' > "$tmp/time"
  for f; do
    f=${f#./}
    if [ -e "$f" ]; then
      copy "$f" "$tmp/files/$f"
      printf 'S %s\n' "$f"
    else
      printf 'N %s\n' "$f"
    fi >> "$tmp/manifest"
  done
  mv "$tmp" "$H/$n"
  echo "$n"
  ;;
undo)
  latest
  [ -n "$last" ] || die "nothing to undo"
  # validate everything before changing anything
  while IFS= read -r line; do
    f=${line#? }
    check "$f"
    case $line in
      'S '*) [ -f "$last/files/$f" ] || die "snapshot is missing its copy of $f" ;;
    esac
  done < "$last/manifest"
  # a retry after a failed undo must not wipe the first backup
  [ -e "$last/started" ] || rm -rf "$H/undone"
  mkdir -p "$H/undone"
  : > "$last/started"
  while IFS= read -r line; do
    f=${line#? }
    [ -f "$f" ] || continue
    case $line in
      'S '*) ! cmp -s -- "$f" "$last/files/$f" || continue ;;
    esac
    copy "$f" "$H/undone/$f"
  done < "$last/manifest"
  while IFS= read -r line; do
    f=${line#? }
    case $line in
      'S '*)
        copy "$last/files/$f" "$f"
        printf 'restored %s\n' "$f"
        ;;
      'N '*)
        [ -e "$f" ] || continue
        rm -- "$f"
        printf 'deleted %s (was new)\n' "$f"
        ;;
    esac
  done < "$last/manifest"
  rm -rf "$last"
  printf 'undid snapshot %s; replaced versions are in %s/undone/\n' "${last##*/}" "$H"
  ;;
list)
  for d in "$H"/[0-9][0-9][0-9][0-9]; do
    [ -d "$d" ] || continue
    files=
    while IFS= read -r line; do
      f=${line#? }
      case $line in 'N '*) f="$f (new)" ;; esac
      files=${files:+$files, }$f
    done < "$d/manifest"
    printf '%s  %s  %s\n' "${d##*/}" "$(cat "$d/time")" "$files"
  done
  ;;
*)
  die "usage: snapshot.sh save <file>... | undo | list"
  ;;
esac
