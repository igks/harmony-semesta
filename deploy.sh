#!/usr/bin/env bash
set -euo pipefail

DOMAIN="kala-ayu.igks-lab.my.id"
TARGET="/var/www/harmony"

npm run build

sudo mkdir -p "$TARGET"
sudo rm -rf "$TARGET"/*
sudo cp -r dist/* "$TARGET"/

sudo tee /etc/nginx/sites-available/$DOMAIN >/dev/null <<EOF
server {
    listen 80;
    server_name $DOMAIN;
    root $TARGET;
    index index.html;
    location / {
        try_files \$uri \$uri/ /index.html;
    }
}
EOF

sudo ln -sf /etc/nginx/sites-available/$DOMAIN /etc/nginx/sites-enabled/$DOMAIN
sudo nginx -t
sudo systemctl reload nginx

echo "Deployed to http://$DOMAIN"