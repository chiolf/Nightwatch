# NIGHTWATCH — OTC data connector starter

## Included
- `index.html`: updated NIGHTWATCH dashboard with the five requested markets.
- `netlify/functions/otc-data.mjs`: secure server-side OTCharts proxy for symbols and 5-second candle history.
- `netlify.toml`: Netlify configuration.

## Limits
- Read-only: no broker orders are placed.
- No continuous live streaming or automatic chart-pattern detection yet.
- The OTCharts free key has a limited REST allowance and no live streaming or payout data. Avoid repeated candle polling.
- OTCharts is third-party and not Pocket Option's official API.

## Deploy
1. Upload this ZIP to Netlify (or deploy its extracted contents).
2. In Netlify, open Site configuration → Environment variables.
3. Add `OTCHARTS_API_KEY` with your OTCharts key, available to Functions. Never put the key in `index.html`, a public repository, or chat.
4. Redeploy.
5. Open the site and press **Check connection & symbols**.
6. Choose a market and press **Load latest 5-second candles**.

The API key is stored server-side as a Netlify environment variable. The browser calls only the Netlify Function.
