# Bavaria Cocktail Lounge

Multilingual static website with a Netlify Function that delivers reservation requests to a private Telegram chat. A request is not confirmed until the Bavaria team confirms it personally.

## How it works

The existing form keeps its design, German/English/Ukrainian text, and fields: name, contact, date, time, guests, occasion, wishes, language, and a hidden honeypot. The browser sends JSON to:

```text
/.netlify/functions/reservation
```

The function reports success only after Telegram Bot API returns `ok: true`. Form values are cleared only on success and remain available after an error. The bot token and chat ID never enter frontend code.

## Netlify configuration

In **Netlify → Site configuration → Environment variables**, add:

```dotenv
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
```

Use the token created by BotFather and the numeric private-chat ID. Do not commit either value. The tracked `.env.example` contains empty placeholders only; `.env`, `backend/.env`, and other `.env.*` secret files are ignored by Git.

`netlify.toml` publishes the current static root and loads functions from `netlify/functions`. Production needs no running computer, terminal, open port, or separate Node server—Netlify supplies the HTTPS endpoint.

## Instagram feed and stories

The public feed is loaded through `/.netlify/functions/instagram-feed` only after the visitor accepts the **Externe Medien** consent category. Posts are shown three at a time; active stories open in a first-party full-screen viewer and videos play with audio. An empty stories list is valid because the Meta API returns stories only while they are active.

Instagram credentials stay in Netlify Function environment variables and never enter frontend code. The function retries posts without engagement fields when Meta does not grant those metrics, while the avatar endpoint falls back to the local Bavaria crest if the remote profile image is unavailable. See [`docs/instagram-feed-setup.uk.md`](docs/instagram-feed-setup.uk.md) for environment variables, local testing, production diagnostics and checks.

## Local verification

The current drinks, shisha and snacks menu is maintained in `assets/menu.js`,
transcribed from the venue's October 2026 menu. It contains 129 entries in 15
categories, with no prices. Category photos and the price-free PDF download
live in `assets/menu/`. Match artwork explicitly to a product or use its
category illustration; do not assign pictures by the product's list position.

Both `pages/index.html` (source template) and the generated root `index.html`
load the catalog before `assets/app.js`. Running the build keeps both versions
consistent and retains the events section.

Edit `pages/index.html`, not the generated root `index.html`. From the repository root, run `python build-preview.py` to regenerate the root page. The script also writes an offline HTML preview and a source ZIP to `../deliverables/`. Review the source ZIP before sharing it; the export does not apply Git ignore rules.

Unit tests do not contact Telegram:

```powershell
node --test checks/reservation-function.test.mjs
node checks/booking.test.cjs
node checks/motion.test.cjs
```

To exercise the complete form locally, install the Netlify CLI or run `npx netlify-cli dev`, then open the local URL printed by Netlify. Put secrets only in an ignored local `.env` or use `netlify env:set`; never place them in `.env.example`.

After deployment, open the deployed site, submit a test reservation, confirm that the UI reports success, and verify the Telegram message. A GET request to the endpoint should return HTTP 405:

```text
https://YOUR-SITE.netlify.app/.netlify/functions/reservation
```

## Security behavior

The function limits requests to 16 KiB, caps field lengths, validates required values, rejects the honeypot, escapes Telegram HTML, applies an eight-second Telegram timeout, and handles malformed JSON, missing configuration, and Telegram failures with non-success HTTP responses. It logs neither tokens nor reservation details.

No separate backend service is required. Do not deploy the site until its owner explicitly requests it.

