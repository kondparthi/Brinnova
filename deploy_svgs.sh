#!/bin/bash
cp /tmp/svgs/*.svg /var/www/brinnova/assets/img/
chown www-data:www-data /var/www/brinnova/assets/img/*.svg
rm -rf /tmp/svgs
echo "SVGs deployed:"
ls /var/www/brinnova/assets/img/*.svg | xargs -I{} basename {}
