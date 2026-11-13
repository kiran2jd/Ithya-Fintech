# ITHAYA Fintech LLC - Namecheap VPS Spark Deployment Guide
**Server IP:** `104.207.85.139`  
**Operating System:** Ubuntu 24.04 64-bit  
**Domain:** `ithayafintech.com` (and `ithyafintech.com`)  
**Server Hostname:** `server1.ithayafintech.com`  

---

## 💡 Why You Don't See cPanel
Your screenshot shows that you purchased **Namecheap VPS Spark** with **Ubuntu 24.04 Blank 64-Bit**.
- A **Blank VPS** is a private cloud server. It does not come with cPanel pre-installed (cPanel requires an expensive paid monthly license).
- **The Good News:** An Ubuntu 24.04 VPS is **much faster, more secure, and gives you complete control**. Hosting your website on it takes less than 3 minutes.

---

## 🚀 Step 1: Connect your Domain to your VPS IP in Namecheap DNS
Before or while setting up the server, point your domain to your dedicated server IP: `104.207.85.139`.

1. Go to your [Namecheap Dashboard](https://www.namecheap.com).
2. In the **Domain List**, click **Manage** next to `ithayafintech.com` (or `ithyafintech.com`).
3. Click the **Advanced DNS** tab at the top.
4. Under **Host Records**, click **Add New Record**:
   - **Type**: `A Record` | **Host**: `@` | **Value**: `104.207.85.139` | **TTL**: `Automatic`
   - **Type**: `A Record` | **Host**: `www` | **Value**: `104.207.85.139` | **TTL**: `Automatic`
5. Click the green checkmark to save both records.

---

## 🔑 Step 2: Connect to your VPS Server via SSH

You have two easy ways to access your VPS:

### Method A: Via Windows PowerShell (Fastest)
1. Open **PowerShell** or **Terminal** on your computer.
2. Run this command:
   ```powershell
   ssh root@104.207.85.139
   ```
3. Type `yes` when prompted to verify the host key.
4. Enter the **root password** (Namecheap emailed this to you when your VPS was created, with the subject *"Your VPS Hosting Details"*).

### Method B: Via Namecheap VPS Web Console
In the screenshot you shared, click the red button **"GO TO VPS PANEL"** in your Namecheap dashboard. This opens your server's direct web-based console in your browser.

---

## ⚡ Step 3: Install Nginx Web Server (1 Copy-Paste Command)

Once connected to your server terminal as `root`, paste this single block of commands:

```bash
apt update -y && apt install -y nginx unzip certbot python3-certbot-nginx
systemctl enable nginx
systemctl start nginx
```

Now, if you open `http://104.207.85.139` in your web browser, you will see the default **Welcome to nginx!** page.

---

## 📤 Step 4: Upload Your Website Files

You can upload the website files from your Windows computer to the VPS using either **SCP** (command line) or **FileZilla / WinSCP** (graphical interface).

### Option A: Using Windows PowerShell (One Command)
Open PowerShell in your project folder (`c:\Users\PathipatiKirankumar\personal\Projects\Ithya Fintech`) and run:

```powershell
scp ithyafintech_deploy.zip root@104.207.85.139:/var/www/html/
```
*(Enter your root password when asked).*

Then, in your VPS terminal (where you are SSH'd in), run:
```bash
cd /var/www/html
unzip -o ithyafintech_deploy.zip
chown -R www-data:www-data /var/www/html
chmod -R 755 /var/www/html
```

### Option B: Using FileZilla / WinSCP (Visual Drag & Drop)
1. Download and open **FileZilla** or **WinSCP**.
2. Connect with:
   - **Protocol**: `SFTP` (SSH File Transfer Protocol)
   - **Host**: `104.207.85.139`
   - **Port**: `22`
   - **Username**: `root`
   - **Password**: *(Your VPS root password)*
3. In the remote side (right pane), navigate to `/var/www/html/`.
4. Delete `index.nginx-debian.html`.
5. Drag and drop all files from your project folder (`index.html`, `assets/`, `contact.php`, `robots.txt`, `sitemap.xml`) into `/var/www/html/`.

Your website is now **LIVE** at `http://104.207.85.139` and `http://ithayafintech.com`!

---

## 🔒 Step 5: Enable Free SSL Certificate (HTTPS)

To get the green security padlock (`https://`), run this command on your VPS terminal:

```bash
certbot --nginx -d ithayafintech.com -d www.ithayafintech.com -d ithyafintech.com -d www.ithyafintech.com
```
- Enter your email address when prompted.
- Agree to terms (`y`).
- Certbot will automatically issue and configure the free Let's Encrypt SSL certificate!
- It will also auto-renew forever in the background.

---

## 🖥️ Optional: If You Want a Free Visual Web Panel (Like cPanel)
If you prefer having a web-based panel with a graphical File Manager, database manager, and visual buttons, you can install **CloudPanel** (free, modern, lightning-fast) with one command on Ubuntu 24.04:

```bash
curl -sS https://installer.cloudpanel.io/ce/v2/install.sh -o install.sh; echo "2a818c5e6d6d7b87c71d6f1a8c0cf1419403d168516d23485ec99cd50e68bb5a install.sh" | sha256sum -c && sudo bash install.sh
```
Once installed, you can access your own private control panel by opening `https://104.207.85.139:8443` in your browser.
