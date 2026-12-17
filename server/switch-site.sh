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
# Old-site URLs still served by the old PHP/WordPress site (internal vhost on 127.0.0.1:8081)
OLD_SITE_URLS="physiotherapy-rehabilitation-hospital-in-hyderabad transitional-care neuro-care orthopedics"
OLD_VHOST=$VH/brinnova-oldsite-vhost.conf

# Keep the currently running config so a failed test can put it back exactly
PREV=/tmp/vhosts_prev_$$
mkdir -p $PREV && cp $VH/wordpress-vhost.conf $VH/wordpress-https-vhost.conf $PREV/
[ -f $OLD_VHOST ] && cp $OLD_VHOST $PREV/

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

  # Internal vhost that serves the old site exactly as before (only reachable from this server)
  sudo tee $OLD_VHOST >/dev/null <<'EOV'
Listen 127.0.0.1:8081
<VirtualHost 127.0.0.1:8081>
  ServerName oldsite.internal
  DocumentRoot /opt/bitnami/wordpress
  SetEnvIf X-Forwarded-Proto https HTTPS=on
  <Directory "/opt/bitnami/wordpress">
    Options -Indexes +FollowSymLinks -MultiViews
    AllowOverride None
    Require all granted
    RewriteEngine On
    RewriteRule .* - [E=HTTP_AUTHORIZATION:%{HTTP:Authorization}]
    RewriteBase /
    RewriteRule ^index\.php$ - [L]
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule . /index.php [L]
    <FilesMatch "\.(bak|bak2|bak-gtm|sql|log|txt|zip|csv)$">
      Require all denied
    </FilesMatch>
    <Files xmlrpc.php>
      Require all denied
    </Files>
  </Directory>
  Include "/opt/bitnami/apache/conf/vhosts/htaccess/wordpress-htaccess.conf"
</VirtualHost>
EOV

  OLD_RE=$(echo $OLD_SITE_URLS | tr ' ' '|')
  OLD_BLOCK="  # Old landing pages -> old site
  RequestHeader set X-Forwarded-Proto \"https\"
  ProxyPassMatch \"^/(($OLD_RE)(/.*)?)\$\" \"http://127.0.0.1:8081/\$1\"
  ProxyPassReverse / http://127.0.0.1:8081/
  # Old site's CSS/JS/images/fonts and form handlers, only when the React build has no such file
  RewriteEngine On
  RewriteCond %{DOCUMENT_ROOT}%{REQUEST_URI} !-f
  RewriteCond /opt/bitnami/wordpress%{REQUEST_URI} -f
  RewriteRule \"^/(.+\\.(css|js|map|png|jpe?g|gif|webp|svg|ico|woff2?|ttf|eot|otf|pdf|mp4|webm))\$\" \"http://127.0.0.1:8081/\$1\" [P,L]
  RewriteCond /opt/bitnami/wordpress%{REQUEST_URI} -f
  RewriteRule \"^/((save|ip-save|services-save|hubspot-submit|thank-you|thankyou|consultation|apply-now)\\.php)\$\" \"http://127.0.0.1:8081/\$1\" [P,L]
"
  export LP_BLOCK OLD_BLOCK
  for f in wordpress-vhost.conf wordpress-https-vhost.conf; do
    awk '
      /<Directory "\/opt\/bitnami\/wordpress">/ {
        printf "%s", ENVIRON["LP_BLOCK"]
        printf "%s", ENVIRON["OLD_BLOCK"]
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
  sudo rm -f $OLD_VHOST
  ;;
*) echo "Usage: $0 react|rollback"; exit 1 ;;
esac

if sudo /opt/bitnami/apache/bin/apachectl -t; then
  sudo /opt/bitnami/ctlscript.sh restart apache
  echo "Switched to: $1"
else
  echo "Config test FAILED - previous config put back, live site not changed"
  sudo cp $PREV/wordpress-vhost.conf $PREV/wordpress-https-vhost.conf $VH/
  if [ -f $PREV/brinnova-oldsite-vhost.conf ]; then sudo cp $PREV/brinnova-oldsite-vhost.conf $OLD_VHOST; else sudo rm -f $OLD_VHOST; fi
  exit 1
fi
