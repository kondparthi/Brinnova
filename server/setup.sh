#!/bin/bash
# One-time setup. Run once on the server after cloning:  bash ~/brinnova-src/server/setup.sh
set -e
API=/home/bitnami/brinnova-api
mkdir -p $API/data

if [ ! -f $API/ecosystem.config.js ]; then
  SECRET=$(openssl rand -hex 24)
  cat > $API/ecosystem.config.js <<EOC
module.exports = {
  apps: [{
    name: 'brinnova-api',
    script: 'server.js',
    cwd: '$API',
    env: {
      PORT: 3001,
      ADMIN_SECRET: '$SECRET',
      ALLOWED_ORIGIN: 'https://brinnovacare.com',
      DB_PATH: '$API/data/brinnova.db'
    }
  }]
}
EOC
  chmod 600 $API/ecosystem.config.js
  echo "=============================================="
  echo " ADMIN password for /admin (save it now):"
  echo " $SECRET"
  echo "=============================================="
fi

bash /home/bitnami/brinnova-src/server/deploy.sh

# Start API automatically after server reboot
sudo env PATH=$PATH pm2 startup systemd -u bitnami --hp /home/bitnami >/dev/null
pm2 save
curl -s http://127.0.0.1:3001/health && echo "  <- API OK"
