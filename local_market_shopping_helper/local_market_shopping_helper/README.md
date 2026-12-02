# Local Market Shopping Helper

A mobile-first Vue 3 + Vite app that turns an English shopping list into a Khmer card to show at a Cambodian market.

## Local setup

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. The app works without an account or database. `npm run build` creates the production assets; `npm run preview` serves them with the same server-side translation endpoint.

## Demo mode

Demo mode is on by default and needs no API key. Use **Try sample list** for Mangoes, Fresh coconut, and Jasmine rice. A small built-in dictionary translates those items (plus a few other common foods); unlisted items are clearly marked as unavailable in demo mode.

## AI translation

Turn off Demo mode to use the server-side `POST /api/translate` endpoint. Set the key in the environment where Vite runs; it is never sent to the browser:

```sh
# PowerShell
$env:OPENAI_API_KEY = "your-key"
npm run dev
```

The endpoint uses the OpenAI Chat Completions API and defaults to `gpt-4o-mini`. Optionally set `OPENAI_MODEL` or `OPENAI_API_URL` on the server to choose a compatible model or endpoint. The server validates request size and item count, and returns one result per item. If the AI identifies an ambiguity, its English clarification note appears beside the card; edit the list and generate again.

## Checks

```sh
npm test
npm run build
```
