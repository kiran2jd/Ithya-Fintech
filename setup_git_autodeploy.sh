#!/bin/bash
# ==============================================================================
# ITHAYA FINTECH - GIT AUTO-DEPLOY SETUP SCRIPT
# Server IP: 104.207.85.139
# This script sets up a Git hook so that whenever you run:
#   git push live main
# from your Windows computer, the website on the VPS updates INSTANTLY!
# ==============================================================================

set -e

echo "🔧 Setting up Git Auto-Deployment on Ubuntu 24.04..."

# 1. Ensure git & nginx are installed
apt update -y && apt install -y git nginx

# 2. Create Bare Git Repository
REPO_DIR="/var/repo/ithayafintech.git"
TARGET_DIR="/var/www/html"

mkdir -p $REPO_DIR
mkdir -p $TARGET_DIR

cd $REPO_DIR
git init --bare

# 3. Create post-receive hook
cat << 'EOF' > $REPO_DIR/hooks/post-receive
#!/bin/bash
TARGET_DIR="/var/www/html"
GIT_DIR="/var/repo/ithayafintech.git"

echo "⚡ [Git Auto-Deploy] Deploying latest commit to $TARGET_DIR..."

# Check out latest files
git --work-tree=$TARGET_DIR --git-dir=$GIT_DIR checkout -f

# Ensure correct permissions
chown -R www-data:www-data $TARGET_DIR
chmod -R 755 $TARGET_DIR

echo "✅ [Git Auto-Deploy] Deployment complete! Live website updated."
EOF

# Make hook executable
chmod +x $REPO_DIR/hooks/post-receive

echo "======================================================================"
echo "🎉 Git Auto-Deploy setup complete!"
echo ""
echo "Now, on your Windows computer in your project folder, run:"
echo "  git remote add live root@104.207.85.139:/var/repo/ithayafintech.git"
echo "  git push live main"
echo ""
echo "Whenever you make changes in future, simply run:"
echo "  git add ."
echo "  git commit -m 'update message'"
echo "  git push live main"
echo "and your website will automatically update in 2 seconds!"
echo "======================================================================"
