# Tourist Khmer Phrase Coach

A mobile-first Vue 3 and Vite phrase coach with 36 local phrases, device-local favorites, and five-card practice sessions. No account, translation API, or API key is required.

## Run locally

Use Node.js 22.12 or newer and run the following in the directory containing package.json.

```sh
npm install
npm run dev -- --host 0.0.0.0
```

Open the printed Local URL on the computer, or the Wi-Fi Network URL on a phone connected to the same network. Allow the development server through your private-network firewall if needed.

## Build and host

```sh
npm run build
npm run preview -- --host 0.0.0.0
```

Publish the contents of dist at the root of a static website. Serve existing assets normally and rewrite other paths to /index.html with status 200. This lets direct visits and refreshes work on /phrases, /saved, and /practice. The included public/_redirects sets this fallback on Netlify and compatible hosts. For nginx, use `try_files $uri $uri/ /index.html;` in the root location.

## Demo

Tap the hotel suggestion, choose **Show to someone**, then close the display and save the phrase. Refresh, open Saved, and choose Practice from the navigation. Saved phrases appear first. Reveal each card and mark it to see the score and retry missed phrases.

Try “Take me to my hotel please” for an exact variation, “how much” for choices, and “My submarine plays the cello” for the no-match state. Edit src/data.js to extend the phrasebook. Favorites belong to the current browser and site address. Tap Listen on any phrase result or revealed practice card to hear the Khmer. The site ships with generated Khmer MP3s for all 36 phrases. If a clip fails to load, the site tries the browser?s Khmer speech voice when available.
