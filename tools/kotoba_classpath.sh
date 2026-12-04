#!/usr/bin/env bash
set -euo pipefail

# Pinned KotobaSpec dependency locator & classpath helper (ZERO file conversion
# and ZERO extension renaming).
#
# Upstream pinned sources:
#   - kotoba-lang/kotoba           @ d42d092203eac885f4fccce8ce4b0fb97e49b400
#   - kotoba-lang/org-babashka-nbb @ 1675e6aab65d5a99e37840cc5012bc2eca6f4a07
#
# Usage:
#   ./tools/kotoba_classpath.sh <kotoba-dir>
#       Verify pinned SHA (if git repo) and print the colon-separated classpath
#       for org.oasisOpen.xmile, org.omg.sysmlv2, kotoba.dslCore, and their
#       complete transitive runtime :local/root deps from deps.edn (no Amu).
#
#   ./tools/kotoba_classpath.sh --fetch [out-dir]
#       Sparse-fetch the pinned kotoba monorepo + org-babashka-nbb engine into
#       <out-dir> (default: .kotoba-deps) with zero file conversion, then print
#       the classpath.

KOTOBA_REPO="${KOTOBA_REPO:-https://github.com/kotoba-lang/kotoba.git}"
KOTOBA_SHA="${KOTOBA_SHA:-d42d092203eac885f4fccce8ce4b0fb97e49b400}"
ENGINE_REPO="${ENGINE_REPO:-https://github.com/kotoba-lang/org-babashka-nbb.git}"
ENGINE_SHA="${ENGINE_SHA:-1675e6aab65d5a99e37840cc5012bc2eca6f4a07}"

# Direct 3 libraries + complete transitive runtime :local/root closure from
# each library's deps.edn at KOTOBA_SHA (no test-only external Amu alias).
KOTOBA_LIBS=(
  "lib/org.oasisOpen.xmile"
  "lib/org.omg.sysmlv2"
  "lib/kotoba.dslCore"
  "lib/kotoba.coll"
  "lib/kotoba.text"
  "lib/kotoba.test"
  "lib/kotoba.spec"
  "lib/kotoba.error"
  "lib/kotoba.bytes"
  "lib/kotoba.process"
  "lib/kotoba.io"
  "lib/kotoba.set"
  "lib/kotoba.walk"
)

fetch_pinned() {
  local out_dir="$1"
  local kotoba_dir="$out_dir/kotoba"
  local engine_dir="$out_dir/org-babashka-nbb"
  mkdir -p "$out_dir"

  if [[ ! -d "$kotoba_dir/.git" ]]; then
    git init -q "$kotoba_dir"
    git -C "$kotoba_dir" remote add origin "$KOTOBA_REPO"
    git -C "$kotoba_dir" config core.sparseCheckout true
    git -C "$kotoba_dir" sparse-checkout init --cone
    git -C "$kotoba_dir" sparse-checkout set bin "${KOTOBA_LIBS[@]}"
  fi
  if [[ "$(git -C "$kotoba_dir" rev-parse HEAD 2>/dev/null || true)" != "$KOTOBA_SHA" ]]; then
    git -C "$kotoba_dir" fetch -q --depth 1 --filter=blob:none origin "$KOTOBA_SHA"
    git -C "$kotoba_dir" checkout -q --detach "$KOTOBA_SHA"
  fi

  if [[ ! -d "$engine_dir/.git" ]]; then
    git init -q "$engine_dir"
    git -C "$engine_dir" remote add origin "$ENGINE_REPO"
  fi
  if [[ "$(git -C "$engine_dir" rev-parse HEAD 2>/dev/null || true)" != "$ENGINE_SHA" ]]; then
    git -C "$engine_dir" fetch -q --depth 1 origin "$ENGINE_SHA"
    git -C "$engine_dir" checkout -q --detach "$ENGINE_SHA"
  fi
  if [[ ! -d "$engine_dir/node_modules/import-meta-resolve" ]]; then
    if command -v pnpm >/dev/null 2>&1; then
      (cd "$engine_dir" && pnpm install --ignore-scripts --prod --no-lockfile >/dev/null)
    else
      (cd "$engine_dir" && npm install --ignore-scripts --no-save --no-package-lock import-meta-resolve@4.2.0 >/dev/null)
    fi
  fi
}

print_classpath() {
  local kotoba_dir="$1"
  if [[ -d "$kotoba_dir/.git" || -f "$kotoba_dir/.git" ]]; then
    local actual_head
    actual_head="$(git -C "$kotoba_dir" rev-parse HEAD)"
    if [[ "$actual_head" != "$KOTOBA_SHA" ]]; then
      echo "ERROR: $kotoba_dir is at $actual_head, expected pinned $KOTOBA_SHA" >&2
      exit 1
    fi
  fi

  local cp=""
  local lib src_dir
  for lib in "${KOTOBA_LIBS[@]}"; do
    src_dir="$kotoba_dir/$lib/src"
    if [[ ! -d "$src_dir" ]]; then
      echo "ERROR: missing expected source directory: $src_dir" >&2
      exit 1
    fi
    if [[ -n "$cp" ]]; then
      cp="${cp}:${src_dir}"
    else
      cp="${src_dir}"
    fi
  done
  printf '%s\n' "$cp"
}

case "${1:-}" in
  --fetch)
    OUT_DIR="${2:-.kotoba-deps}"
    fetch_pinned "$OUT_DIR"
    print_classpath "$OUT_DIR/kotoba"
    ;;
  -h|--help|"")
    echo "Usage: $0 <kotoba-dir> | --fetch [out-dir]" >&2
    exit 2
    ;;
  *)
    print_classpath "$1"
    ;;
esac
