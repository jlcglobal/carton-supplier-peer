# Carton Supplier Desk

A small Open Agentic Web site for a flat-pack carton supplier. It publishes one agent network, `carton_supplier_peer`, and shares two read actions with any calling site through its action bridge:

- `get_moq_rate_card`: the MOQ 50 / 200 / 500 price list
- `quote_flatpack_repack`: cost per unit for a lower carton, and what the seller nets after the freight it saves

It takes no orders and no payments, and asks for no personal data. The rates are a demo price list.

It exists so that [Ozon Profit Guard](https://github.com/jlcglobal/ozon-profit-guard) has a real, separate partner to ask: a different repository, a different origin, its own manifest, network and bridge. The seller site calls it only after the visitor agrees on the runtime's consent card.

## Run

```bash
node serve.mjs          # http://localhost:8790/
```

Live site: https://carton-supplier-peer.pages.dev · Network URL: `https://carton-supplier-peer.pages.dev/carton_supplier_peer`. Every file is public and served with `Access-Control-Allow-Origin: *` (`vercel.json` does the same when hosted), because calling sites read the manifest, the network file, the bridge and `quote.js` from their own pages.

## Files

- `index.html`, `page.js`: the rate card for people, plus the quote agent chat
- `quote.js`: rate card and quote math, pure functions
- `site-actions.js`, `bridge/bridge-actions.js`: the actions for this page and for calling sites
- `agent-manifest.json`, `carton_supplier_peer.network.json`, `links.json`: the published agent files
- `runtime/`, `bridge/action-bridge.html`: from cognizant-ai-labs/agentic-web (Apache-2.0, see `NOTICE`)

MIT licence for everything else.
