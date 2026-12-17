#!/bin/bash
# Switch Apache between the new React site and the old site.
#   bash ~/brinnova-src/server/switch-site.sh react      -> go live with React
#   bash ~/brinnova-src/server/switch-site.sh rollback   -> restore old site
set -e
VH=/opt/bitnami/apache/conf/vhosts
ORIG=/home/bitnami/apache_vhosts_original
OLDROOT=/opt/bitnami/wordpress
# Old PHP landing pages kept live at their old URLs (add more folder names here, space-separated)
LANDING_PAGES="brinnova-care"

case "$1" in
react)
  [ -f $ORIG/wordpress-vhost.conf ] || { mkdir -p $ORIG; cp $VH/wordpress-vhost.conf $VH/wordpress-https-vhost.conf $ORIG/; }
  LP_BLOCK=""
  for lp in $LANDING_PAGES; do
    [ -d "$OLDROOT/$lp" ] || { echo "Skipping $lp (folder not found)"; continue; }
    LP_BLOCK="$LP_BLOCK  Alias /$lp $OLDROOT/$lp
  <Directory \"$OLDROOT/$lp\">
    Options -Indexes +FollowSymLinks
    AllowOverride None
    Require all granted
    DirectoryIndex index.php index.html
    <FilesMatch \"\\.(bak|bak2|sql|log|txt|zip)\$\">
      Require all denied
    </FilesMatch>
  </Directory>
"
  done
  export LP_BLOCK
  for f in wordpress-vhost.conf wordpress-https-vhost.conf; do
    awk '
      /<Directory "\/opt\/bitnami\/wordpress">/ {
        printf "%s", ENVIRON["LP_BLOCK"]
        print "  <Directory \"/opt/bitnami/brinnova\">"
        print "    Options -Indexes +FollowSymLinks -MultiViews"
        print "    AllowOverride None"
        print "    Require all granted"
        print "    RewriteEngine On"
        print "    RewriteCond %{REQUEST_FILENAME} !-f"
        print "    RewriteCond %{REQUEST_FILENAME} !-d"
        print "    RewriteRule . /index.html [L]"
        print "  </Directory>"
        print "  ProxyPreserveHost On"
        print "  ProxyPass /api/ http://127.0.0.1:3001/"
        print "  ProxyPassReverse /api/ http://127.0.0.1:3001/"
        skip=1; next
      }
      skip && /<\/Directory>/ { skip=0; next }
      skip { next }
      /wordpress-htaccess.conf/ { next }
      { if ($0 ~ /DocumentRoot/) sub(/\/opt\/bitnami\/wordpress/, "/opt/bitnami/brinnova"); print }
    ' $ORIG/$f | sudo tee $VH/$f >/dev/null
  done
  ;;
rollback)
  [ -f $ORIG/wordpress-vhost.conf ] || { echo "No saved original config found"; exit 1; }
  sudo cp $ORIG/wordpress-vhost.conf $ORIG/wordpress-https-vhost.conf $VH/
  ;;
*) echo "Usage: $0 react|rollback"; exit 1 ;;
esac

if sudo /opt/bitnami/apache/bin/apachectl -t; then
  sudo /opt/bitnami/ctlscript.sh restart apache
  echo "Switched to: $1"
else
  echo "Config test FAILED - restoring original"
  sudo cp $ORIG/wordpress-vhost.conf $ORIG/wordpress-https-vhost.conf $VH/
  exit 1
fi
