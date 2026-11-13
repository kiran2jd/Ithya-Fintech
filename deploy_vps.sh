#!/bin/bash
# ==============================================================================
# ITHAYA FINTECH - AUTOMATED UBUNTU 24.04 VPS DEPLOYMENT SCRIPT
# Server IP: 104.207.85.139
# Domain: ithayafintech.com / ithyafintech.com
# ==============================================================================

set -e

echo "=========================================="
echo " Starting ITHAYA Fintech Web Server Setup "
echo "=========================================="

# 1. Update system packages
apt update -y && apt upgrade -y

# 2. Install Nginx web server, UFW firewall, Unzip & Certbot SSL
apt install -y nginx ufw unzip certbot python3-certbot-nginx

# 3. Configure Firewall
ufw allow 'Nginx Full'
ufw allow OpenSSH
echo "y" | ufw enable || true

# 4. Create website directory
WEB_DIR="/var/www/ithayafintech.com"
mkdir -p $WEB_DIR
chown -R www-data:www-data $WEB_DIR
chmod -R 755 $WEB_DIR

# 5. Create Nginx virtual host configuration
cat << 'EOF' > /etc/nginx/sites-available/ithayafintech.com
server {
    listen 80;
    listen [::]:80;

    server_name ithayafintech.com www.ithayafintech.com ithyafintech.com www.ithyafintech.com 104.207.85.139;

    root /var/www/ithayafintech.com;
    index index.html index.htm;

    # Gzip Compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_proxied expired no-cache no-store private auth;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml application/json image/svg+xml;
    gzip_disable "MSIE [1-6]\.";

    # Security Headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;

    location / {
        try_files $uri $uri/ =404;
    }

    # Cache static assets
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg)$ {
        expires 30d;
        add_header Cache-Control "public, no-transform";
    }

    # Deny access to hidden/sensitive files
    location ~ /\. {
        deny all;
    }
}
EOF

# 6. Enable the site and restart Nginx
ln -sf /etc/nginx/sites-available/ithayafintech.com /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl restart nginx
systemctl enable nginx

echo "============================================================"
echo " Nginx Web Server configured successfully!                 "
echo " Destination directory: /var/www/ithayafintech.com         "
echo " You can now upload your website files into this folder.   "
echo "============================================================"
