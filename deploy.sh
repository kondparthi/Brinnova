#!/bin/bash
set -e

WEBROOT=/var/www/brinnova
STAGE=/tmp/brinnova_stage

# Copy root files
cp $STAGE/index.html $WEBROOT/index.html
cp $STAGE/robots.txt $WEBROOT/robots.txt
cp $STAGE/sitemap.xml $WEBROOT/sitemap.xml

# Remove old JS/CSS chunks
find $WEBROOT/assets -maxdepth 1 \( -name "*.js" -o -name "*.css" \) -delete

# Copy new assets
cp $STAGE/assets/*.js $WEBROOT/assets/
cp $STAGE/assets/*.css $WEBROOT/assets/

# Fix ownership
chown -R www-data:www-data $WEBROOT

# Reload nginx
systemctl reload nginx

# Cleanup
rm -rf $STAGE

echo "Deploy complete."
