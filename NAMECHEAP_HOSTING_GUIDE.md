# ITHAYA Fintech LLC - Namecheap Deployment & Hosting Guide
**Domain:** `ithyafintech.com`  
**Brand:** ITHAYA Fintech LLC  
**Package:** `ithyafintech_deploy.zip`

---

## 🚀 Quick Summary
Your website has been built to match the Claude design artifact (`Home page-2.pdf`). It is a high-performance, mobile-responsive, production-grade web application with interactive modals, hashrate calculator, working contact handling, and zero npm/node runtime dependencies.

---

## 📁 Files Included in the Package
- **`index.html`** - Complete landing page with all 10 sections matching the Claude artifact.
- **`assets/css/style.css`** - Custom styles matching the exact navy/light theme, cards, buttons, badges, typography, and responsive grid layouts.
- **`assets/js/app.js`** - Full client-side functionality (mobile drawer, smooth scroll, Book a Demo modal, Digital Asset Framework modal, BitQube mining calculator, contact validation, toast notifications).
- **`assets/images/`** - Official brand assets:
  - `ithaya-logo.png`: High-resolution transparent logo with original colors.
  - `ithaya-logo-white.png`: Clean white-text version for dark headers, footers, and modals.
  - `ithaya-symbol.png`: Isolated blue bird emblem.
  - `favicon.png`, `favicon-32.png`, `favicon-64.png`, `favicon-192.png`: Multi-resolution browser favicons and Apple touch icons.
- **`contact.php`** - Backend mailer & inquiry logger for Namecheap cPanel PHP environments.
- **`.htaccess`** - Auto-redirects HTTP to HTTPS, enables GZIP compression, and sets security headers.
- **`robots.txt` & `sitemap.xml`** - Search engine indexing setup.
- **`ithyafintech_deploy.zip`** - Pre-packaged archive ready for 1-click upload to Namecheap.

---

## 🛠️ Option 1: Hosting on Namecheap Shared Hosting (cPanel) [Recommended]

If you have a Namecheap **Stellar**, **Stellar Plus**, or **cPanel** hosting plan:

### Step 1: Log in to Namecheap & Open cPanel
1. Go to [Namecheap.com](https://www.namecheap.com) and log into your account.
2. In your **Dashboard**, find your hosting plan next to `ithyafintech.com`.
3. Click the **cPanel** button (or access cPanel via `your-domain.com:2083`).

### Step 2: Upload via File Manager
1. In cPanel, under the **Files** section, click **File Manager**.
2. Double-click the **`public_html`** folder.
   *(Note: If `ithyafintech.com` is your primary domain, files belong directly in `public_html`. If it is an Addon Domain, open its specific directory).*
3. Click **Upload** in the top toolbar.
4. Select or drag-and-drop **`ithyafintech_deploy.zip`**.
5. Once the upload shows 100% green, return to File Manager.
6. Right-click **`ithyafintech_deploy.zip`** and choose **Extract**.
7. Ensure all files (`index.html`, `assets/`, `contact.php`, `.htaccess`) reside directly inside `public_html`.
8. You may delete the `.zip` file after extraction.

### Step 3: Enable Free SSL Certificate (HTTPS)
1. In cPanel, search for **Namecheap SSL** or **SSL/TLS Status**.
2. Click **Run AutoSSL** (or activate your included PositiveSSL).
3. The `.htaccess` file will automatically ensure all visitors are redirected to secure `https://ithyafintech.com`.

---

## 🌐 Option 2: If You ONLY Have the Domain on Namecheap (Free Cloud Hosting)

If you registered the domain `ithyafintech.com` on Namecheap but have not purchased monthly web hosting yet, you can host this site **100% free** on **Cloudflare Pages**, **Vercel**, or **GitHub Pages**, and connect your Namecheap domain in 2 minutes:

### Using Vercel / Cloudflare Pages:
1. Drag and drop the workspace folder into Vercel or Cloudflare Pages.
2. Under **Custom Domains**, add `ithyafintech.com` and `www.ithyafintech.com`.
3. In your Namecheap Domain Dashboard:
   - Go to **Domain List** -> Click **Manage** next to `ithyafintech.com`.
   - Go to **Advanced DNS**.
   - Add the **A Record** or **CNAME** provided by the hosting platform.

---

## 🧪 Testing Locally Before Upload
To preview the website right now on your machine:
- Simply double-click `index.html` in Windows Explorer to open it in your browser, or
- Run a lightweight local server:
  ```powershell
  python -m http.server 8000
  ```
  Then visit `http://localhost:8000` in your browser.

---

## ✉️ Contact Form Email Setup
In `contact.php`, the destination email is currently set to:
```php
$recipient_email = 'contact@ithyafintech.com';
```
If you wish to route form inquiries to a different address (e.g. your personal Gmail or company inbox), open `contact.php` in a text editor or cPanel Code Editor and change this line to your preferred email address.
