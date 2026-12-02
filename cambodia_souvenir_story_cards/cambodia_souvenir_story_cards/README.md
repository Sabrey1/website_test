# Cambodia Souvenir Story Cards

A mobile-first Vue 3 demo for sharing short, bilingual stories about handmade souvenirs. Maker profiles and their notes are fictional demo data.

## Run locally

```sh
npm install
npm run dev
```

Open the Vite URL on a phone connected to the same network to try the story pages. The language choice is saved in local storage.

## Demo routes

- `/` — Home and three sample products
- `/story/handwoven-krama`
- `/story/palm-leaf-basket`
- `/story/ceramic-cup`
- `/print` — Printable story cards with locally generated QR codes

QR codes use the current site's origin. For a phone to open a printed code, deploy the site to a public HTTPS address (or use a network-accessible development URL); `localhost` QR codes only open on the device running the server.

## Story data and AI

Seller-provided demo details and prepared English and Khmer stories are in `src/data/products.js`. The demo does not need an AI key or a live AI service.

The generation instruction stored with the data is:

> Write a warm, plain-language story in the selected language using only the seller’s notes. Explain how the item was made and include one personal detail if it was supplied. Leave out missing details. Never invent a quote, certification, cultural claim, or maker background.

If a live AI service is added, call it from a server-side endpoint and return the prepared story when generation fails. Do not expose a provider key in the browser.
