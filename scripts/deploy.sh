#!/usr/bin/env bash
#
# Publish the static site to the gh-pages branch that GitHub Pages serves.
# There is no build step: the repository itself is the site, so this script
# only copies the publishable files into a temporary worktree of gh-pages.
#
set -euo pipefail

ROOT="$(git rev-parse --show-toplevel)"
cd "$ROOT"

if [[ -n "$(git status --porcelain)" ]]; then
  echo "error: the working tree has uncommitted changes; commit them first." >&2
  exit 1
fi

git fetch --quiet origin gh-pages

TMP_DIR="$(mktemp -d)"
WORKTREE="$TMP_DIR/gh-pages"
cleanup() {
  git worktree remove --force "$WORKTREE" >/dev/null 2>&1 || true
  rm -rf "$TMP_DIR"
}
trap cleanup EXIT

git worktree add --detach --quiet "$WORKTREE" origin/gh-pages

# Replace the deployed tree with the current site, keeping the worktree's .git.
find "$WORKTREE" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -R index.html assets content CNAME .nojekyll \
  favicon.ico favicon-16x16.png favicon-32x32.png apple-touch-icon.png \
  android-chrome-192x192.png android-chrome-512x512.png site.webmanifest \
  "$WORKTREE/"

cd "$WORKTREE"
git add -A
if git diff --cached --quiet; then
  echo "Nothing to deploy: the site is already up to date."
  exit 0
fi

git commit --quiet -m "Deploy: $(date -u '+%Y-%m-%d %H:%M:%S') UTC"
git push origin HEAD:gh-pages
echo "Deployed to gh-pages."
