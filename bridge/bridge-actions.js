// Reads this carton desk shares with other agent sites through its action bridge.
// The rate card is public price-list data (the same numbers the page shows), so every
// site may read it. There are no writes: an order needs a human on this desk.
import { SUPPLIER_RATE_CARD, quoteFlatpackRepack } from "../quote.js";
import { QUOTE_INPUT } from "../site-actions.js";

const EVERY_SITE = ["*"];

export function registerActions(actions) {
  actions.register({
    name: "get_moq_rate_card",
    description: "Read the carton desk's public flat-pack MOQ rate card (50 / 200 / 500 units). Changes nothing.",
    effect: "read",
    availability: "bridge",
    callerOrigins: EVERY_SITE,
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    execute: () => ({ ...SUPPLIER_RATE_CARD, page: new URL("../index.html", import.meta.url).href }),
  });
  actions.register({
    name: "quote_flatpack_repack",
    description: "Quote a compressed carton at MOQ 50/200/500 and net gain per unit after the box cost. Changes nothing.",
    effect: "read",
    availability: "bridge",
    callerOrigins: EVERY_SITE,
    inputSchema: QUOTE_INPUT,
    execute: (args) => ({ ...quoteFlatpackRepack(args || {}), page: new URL("../index.html", import.meta.url).href }),
  });
}
