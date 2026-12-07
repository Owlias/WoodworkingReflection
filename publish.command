#!/bin/bash
# Double-click to publish everything in this folder to GitHub (owlias/WoodworkingReflection).
# GitHub then rebuilds the website in about a minute.
cd "$(dirname "$0")" || exit 1
REPO="https://github.com/owlias/WoodworkingReflection.git"
echo "== Woodworking Reflection: publishing =="
if ! command -v git >/dev/null; then echo "git isn't installed. macOS will offer to install the developer tools; accept, then double-click this again."; xcode-select --install 2>/dev/null; read -n1 -p "Press any key to close."; exit 1; fi
if [ ! -d .git ]; then
  git init -q -b main && git remote add origin "$REPO" && git fetch -q origin main && git reset -q origin/main || { echo "Couldn't reach GitHub."; read -n1 -p "Press any key to close."; exit 1; }
fi
git fetch -q origin main && git reset -q --soft origin/main 2>/dev/null
git add -A
if git diff --cached --quiet; then echo "Nothing new to publish."; read -n1 -p "Press any key to close."; exit 0; fi
MSG="$(cat .commit-message 2>/dev/null)"; [ -z "$MSG" ] && MSG="Update the game"
git -c user.name="${GIT_AUTHOR_NAME:-$(git config user.name || echo owlias)}" -c user.email="$(git config user.email || echo 130315154+Owlias@users.noreply.github.com)" commit -q -m "$MSG"
git --no-pager log --oneline -1
if [ -f .token ]; then
  ASK="$(mktemp)"; printf '#!/bin/sh\ncase "$1" in *Username*) echo x-access-token;; *) cat "%s/.token";; esac\n' "$PWD" > "$ASK"; chmod 700 "$ASK"
  GIT_ASKPASS="$ASK" GIT_TERMINAL_PROMPT=0 git push origin main; OK=$?; rm -f "$ASK"
else
  echo "GitHub may ask you to sign in: username = owlias, password = your token (github_pat_...)."
  git push origin main; OK=$?
fi
if [ $OK -eq 0 ]; then rm -f .commit-message; echo; echo "Published! The site updates in about a minute:"; echo "https://owlias.github.io/WoodworkingReflection/"; else echo; echo "Push failed (see above)."; fi
read -n1 -p "Press any key to close."
