# SnapSave 3D PWA

A responsive, installable Progressive Web App starter for saving direct video-file URLs.

## Run locally
Use a local static server (service workers require localhost or HTTPS):
- `python -m http.server 8000`
- Open `http://localhost:8000`

## Deploy
Upload the project folder to any static HTTPS host (for example GitHub Pages, Netlify, or Cloudflare Pages). The hosted URL can be opened on phones and desktops.

## Install
- Android/desktop Chromium browsers: use the browser's Install app option (the in-page button appears when the browser offers the install prompt).
- iPhone/iPad: use Share → Add to Home Screen in Safari.

## Important limitation
This starter supports direct video-file URLs (for example `.mp4` or `.webm`). It does not extract media from Snapchat share pages, bypass privacy settings, authentication, DRM, or platform restrictions. A Snapchat integration would require a separately authorized and maintained backend/API, and availability cannot be guaranteed. Download only content you own or have permission to save.

Some video hosts block cross-origin requests; in that case the app opens the source URL in a new tab instead of forcing a download.
