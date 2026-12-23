# Carton Supplier Desk

[![CI](https://github.com/jlcglobal/carton-supplier-peer/actions/workflows/ci.yml/badge.svg)](https://github.com/jlcglobal/carton-supplier-peer/actions/workflows/ci.yml)

A standalone Open Agentic Web site for a flat-pack carton supplier. It publishes one agent network (`carton_supplier_peer`) and shares two read-only actions with calling sites through its action bridge:

- `get_moq_rate_card`: the MOQ 50 / 200 / 500 demo price list
- `quote_flatpack_repack`: cost per unit for a lower carton, and net savings after the freight cut

It takes no orders, no payments, and no personal data. All rates are a demo price list.

It exists so [Ozon Profit Guard](https://ozon-profit-guard.pages.dev) ([repo](https://github.com/jlcglobal/ozon-profit-guard)) has a separate partner origin with its own repository, manifest, network, and bridge. The seller site contacts it only after the visitor agrees on the consent card.

## Live & Local

- Live HTTPS (Cloudflare Pages): https://carton-supplier-peer.pages.dev
- Network URL: `https://carton-supplier-peer.pages.dev/carton_supplier_peer`
- Local run: `node serve.mjs` (`http://localhost:8790/`)
- Tests: `node --test tests/*.test.mjs`

Every file is public and served with `Access-Control-Allow-Origin: *` via `_headers` (and `vercel.json` if deployed there), because calling sites read the manifest, network definition, bridge, and `quote.js` cross-origin.

## Files

- `index.html`, `page.js`: public demo rate card + quote agent chat (palette matched to Ozon Profit Guard)
- `quote.js`: pure rate-card and quote math functions
- `site-actions.js`, `bridge/bridge-actions.js`: actions for this page and calling sites
- `agent-manifest.json`, `carton_supplier_peer.network.json`, `links.json`: Open Agentic Web manifests
- `runtime/`, `bridge/action-bridge.html`: from `cognizant-ai-labs/agentic-web` (Apache-2.0, see `NOTICE`)

MIT licence for everything else.
