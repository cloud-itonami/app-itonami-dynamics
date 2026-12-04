#!/usr/bin/env bash
set -euo pipefail

# Deterministic, zero-ad-hoc-mirror dependency fetcher & .cljc classpath stager
# for cloud-itonami/app-itonami-dynamics.
#
# Fetches only the 5 required libraries from the public, pinned kotoba-lang/kotoba
# monorepo commit via sparse checkout (or uses an already checked-out --kotoba-dir,
# e.g. from GitHub Actions actions/checkout), and stages their portable sources
# into <out>/cljc-src so stock `nbb` and `bb` can load them directly via
# `--classpath`.

KOTOBA_REPO="${KOTOBA_REPO:-https://github.com/kotoba-lang/kotoba.git}"
KOTOBA_SHA="${KOTOBA_SHA:-d42d092203eac885f4fccce8ce4b0fb97e49b400}"

KOTOBA_LIBS=(
  "lib/org.oasisOpen.xmile"
  "lib/org.omg.sysmlv2"
  "lib/kotoba.dslCore"
  "lib/kotoba.coll"
  "lib/kotoba.text"
)

KOTOBA_DIR=""
OUT_DIR=".kotoba-deps"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --kotoba-dir)
      KOTOBA_DIR="$2"
      shift 2
      ;;
    --out)
      OUT_DIR="$2"
      shift 2
      ;;
    -h|--help)
      echo "Usage: $0 [--kotoba-dir <existing-pinned-checkout>] [--out <dir>]"
      exit 0
      ;;
    *)
      echo "Unknown argument: $1" >&2
      exit 2
      ;;
  esac
done

mkdir -p "$OUT_DIR"

if [[ -z "$KOTOBA_DIR" ]]; then
  KOTOBA_DIR="$OUT_DIR/kotoba"
  if [[ ! -d "$KOTOBA_DIR/.git" ]]; then
    git init -q "$KOTOBA_DIR"
    git -C "$KOTOBA_DIR" remote add origin "$KOTOBA_REPO"
    git -C "$KOTOBA_DIR" config core.sparseCheckout true
    git -C "$KOTOBA_DIR" sparse-checkout init --cone
    git -C "$KOTOBA_DIR" sparse-checkout set "${KOTOBA_LIBS[@]}"
  fi
  CURRENT_HEAD="$(git -C "$KOTOBA_DIR" rev-parse HEAD 2>/dev/null || true)"
  if [[ "$CURRENT_HEAD" != "$KOTOBA_SHA" ]]; then
    git -C "$KOTOBA_DIR" fetch -q --depth 1 --filter=blob:none origin "$KOTOBA_SHA"
    git -C "$KOTOBA_DIR" checkout -q --detach "$KOTOBA_SHA"
  fi
else
  if [[ -d "$KOTOBA_DIR/.git" || -f "$KOTOBA_DIR/.git" ]]; then
    ACTUAL_HEAD="$(git -C "$KOTOBA_DIR" rev-parse HEAD)"
    if [[ "$ACTUAL_HEAD" != "$KOTOBA_SHA" ]]; then
      echo "ERROR: $KOTOBA_DIR is at $ACTUAL_HEAD, expected pinned $KOTOBA_SHA" >&2
      exit 1
    fi
  fi
fi

STAGE_DIR="$OUT_DIR/cljc-src"
rm -rf "$STAGE_DIR"
mkdir -p "$STAGE_DIR"

for lib in "${KOTOBA_LIBS[@]}"; do
  src_dir="$KOTOBA_DIR/$lib/src"
  if [[ ! -d "$src_dir" ]]; then
    echo "ERROR: missing expected source directory: $src_dir" >&2
    exit 1
  fi
  # 1. Copy native .cljc files first (e.g. lib/kotoba.text/src/kotoba/lang/text.cljc).
  while IFS= read -r -d '' file; do
    rel="${file#"$src_dir"/}"
    dest="$STAGE_DIR/$rel"
    mkdir -p "$(dirname "$dest")"
    cp "$file" "$dest"
  done < <(find "$src_dir" -type f -name '*.cljc' -print0)

  # 2. Stage .cljk files as .cljc when no .cljc twin exists so stock bb/nbb
  #    can require them directly without custom loaders.
  while IFS= read -r -d '' file; do
    rel="${file#"$src_dir"/}"
    dest="$STAGE_DIR/${rel%.cljk}.cljc"
    if [[ ! -e "$dest" ]]; then
      mkdir -p "$(dirname "$dest")"
      cp "$file" "$dest"
    fi
  done < <(find "$src_dir" -type f -name '*.cljk' -print0)
done

printf '%s\n' "$STAGE_DIR"
