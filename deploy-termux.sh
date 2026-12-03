#!/bin/bash
# Modern ITI Institute — One-Command Termux / GitHub Push Script
set -e

REPO_URL="https://github.com/jeevan772/Modern-ITI-Institute.git"

echo ">>> Preparing Git repository..."
git init
git add .
git commit -m "Deploy Modern ITI Institute Full App Bundle v2" || echo "Nothing new to commit"
git branch -M main

if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "$REPO_URL"
else
  git remote add origin "$REPO_URL"
fi

echo ">>> Pushing to GitHub (Enter GitHub username & Personal Access Token if prompted)..."
git push -u origin main --force
echo ">>> Done! Open: https://jeevan772.github.io/Modern-ITI-Institute/"
