#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
git clone --quiet https://github.com/Stivank/codex-game-agents.git "$tmp/upstream"
git -C "$tmp/upstream" checkout --quiet --detach eff8dbfc43bb8167a15512db8347cc7b21aba1c0
mkdir -p "$root/.codex/agents" "$root/third-party/codex-game-agents"
for file in "$tmp/upstream/.codex/agents/"*.toml; do
  target="$root/.codex/agents/$(basename "$file")"
  if [[ -e "$target" ]]; then
    printf 'Conservado: %s\n' "$target"
  else
    cp "$file" "$target"
  fi
done
cp "$tmp/upstream/LICENSE" "$root/third-party/codex-game-agents/LICENSE"
cp "$tmp/upstream/README.md" "$root/third-party/codex-game-agents/README.md"
printf 'Perfiles disponibles: '
find "$root/.codex/agents" -maxdepth 1 -name '*.toml' | wc -l
