# Modern ITI Institute — Complete Full Bundle (v2)

**Tagline:** Learn • Skill • Grow

## Folder Structure
```text
Modern-ITI-Institute/
├── index.html                  # Main Web + Mobile App (PWA + Executive ERP)
├── standalone-single-file.html # 100% Single-File Offline Version (embedded logo, CSS & JS)
├── manifest.json               # PWA Installable App Manifest
├── sw.js                       # Offline Caching Service Worker
├── css/
│   └── style.css               # Pure CSS Design System (Zero External CDN)
├── js/
│   └── app.js                  # Principal/Teacher/Student ERP, CBT Tests & Purple Chat
├── assets/
│   ├── logo.png                # 256x256 Official Logo
│   ├── icon-192.png            # 192x192 PWA Icon
│   ├── icon-512.png            # 512x512 Play Store / APK Icon
│   ├── apple-touch-icon.png    # 180x180 iOS Icon
│   └── favicon.png             # 64x64 Browser Favicon
├── .nojekyll                   # GitHub Pages optimization
├── vercel.json                 # Vercel deployment config
├── netlify.toml                # Netlify deployment config
├── capacitor.config.json       # Android Capacitor APK config
├── package.json                # Project metadata
└── deploy-termux.sh            # Termux 1-command GitHub deploy script
```

## Demo Portal Accounts
- **Principal (Executive ERP):** ID `principal` | Password `admin123`
- **Teacher (Instructor):** ID `teacher1` | Password `teach123`
- **Student:** ID `ITI202601` | Password `stud123`

## Quick Deploy Options
1. **GitHub Pages (via Termux):**
   Unzip this folder, open Termux inside `Modern-ITI-Institute/`, and run:
   ```bash
   bash deploy-termux.sh
   ```
2. **GitHub Pages (Browser Upload):**
   Upload all files inside `Modern-ITI-Institute/` to `github.com/jeevan772/Modern-ITI-Institute`.
3. **1-File Instant Test (No Server Needed):**
   Open `standalone-single-file.html` directly in Chrome on your phone — it works completely offline!
4. **Convert to Android `.apk`:**
   Paste your live URL (`https://jeevan772.github.io/Modern-ITI-Institute/`) into `webintoapp.com` or `pwabuilder.com` and upload `assets/icon-512.png`.
