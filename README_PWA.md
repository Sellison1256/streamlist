# StreamList PWA files

This ZIP contains the files needed to make StreamList installable as a Progressive Web App (PWA) on desktop.

## What is included
- `public/manifest.json`
- `public/service-worker.js`
- `public/icons/*` (192 and 512 icons, plus maskable variants)
- `src/registerServiceWorker.js` (helper to register the service worker)

## How to apply to your repo (INT499-Week-4)
1) Copy the `public` folder contents into your project’s `public` folder:
   - `manifest.json`
   - `service-worker.js`
   - `icons/` directory

2) Copy `src/registerServiceWorker.js` into your project’s `src` folder.

3) Update `public/index.html` (if not already present):
   - Ensure there is a manifest link in the `<head>`:
     `<link rel="manifest" href="%PUBLIC_URL%/manifest.json" />`
   - Ensure theme color meta exists (optional but recommended):
     `<meta name="theme-color" content="#0a0e1a" />`

4) Update `src/index.js` to register the service worker.
   Add this import near the top:
     `import { registerServiceWorker } from "./registerServiceWorker";`
   Then call it once after your app renders:
     `registerServiceWorker();`

## Testing installability (desktop)
1) `npm run build`
2) Serve the build over HTTPS or localhost (example):
   `npx serve -s build`
3) In Chrome or Edge:
   - Open DevTools → Application → Manifest (verify fields)
   - DevTools → Application → Service Workers (verify registered)
   - Look for the install icon in the address bar, or use the browser menu → Install

## Notes
- This service worker focuses on an app-shell approach for offline navigation, plus runtime caching.
- During development (`npm start`) service workers can be confusing due to caching. If you do not see changes, remove the installed service worker from DevTools and hard refresh.
