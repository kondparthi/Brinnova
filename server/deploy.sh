#!/bin/bash
# Brinnova deploy on Bitnami Lightsail: pull from GitHub, build, publish, restart API.
# Run on the server:  bash ~/brinnova-src/server/deploy.sh
set -e
SRC=/home/bitnami/brinnova-src
WEB=/opt/bitnami/brinnova
API=/home/bitnami/brinnova-api
OLDSITE=/home/bitnami/backup_15_12_2026/wordpress_site

cd $SRC
git pull --ff-only

echo ">> Building React site"
npm ci
npm run build

echo ">> Publishing to $WEB"
sudo mkdir -p $WEB
sudo rsync -a dist/ $WEB/
# Fill any images missing from the repo using the old site's copies (repo files win)
if [ -d "$OLDSITE/assets/img" ]; then
  sudo rsync -a --ignore-existing "$OLDSITE/assets/img/" $WEB/assets/img/
fi
sudo chown -R bitnami:daemon $WEB
sudo find $WEB -type d -exec chmod 755 {} \; 
sudo find $WEB -type f -exec chmod 644 {} \;

echo ">> Updating API"
mkdir -p $API/data
cp api/server.js api/package.json $API/
cd $API && npm install --omit=dev
if pm2 describe brinnova-api >/dev/null 2>&1; then
  pm2 reload ecosystem.config.js --update-env
else
  pm2 start ecosystem.config.js
fi
pm2 save

echo ">> Deploy complete: $(date)"
