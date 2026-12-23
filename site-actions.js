// Page actions for visitors who open the supplier desk directly.
import { SUPPLIER_RATE_CARD, quoteFlatpackRepack } from "./quote.js";

export const QUOTE_INPUT = {
  type: "object",
  properties: {
    current_height_cm: { type: "number", description: "Original carton height (cm)" },
    target_height_cm: { type: "number", description: "Compressed carton height (cm)" },
    length_cm: { type: "number", description: "Carton length (cm)" },
    width_cm: { type: "number", description: "Carton width (cm)" },
    freight_saved_cny: { type: "number", description: "Expected shipping saved per unit (CNY)" },
  },
  required: ["target_height_cm"],
  additionalProperties: false,
};

export function registerActions(actions) {
  actions.register({
    name: "get_moq_rate_card",
    description: "Read the carton desk's flat-pack MOQ rate card (50 / 200 / 500 units). Changes nothing.",
    effect: "read",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    execute: () => SUPPLIER_RATE_CARD,
  });
  actions.register({
    name: "quote_flatpack_repack",
    description: "Quote a compressed carton at MOQ 50/200/500 and net gain per unit after the box cost. Changes nothing.",
    effect: "read",
    inputSchema: QUOTE_INPUT,
    execute: (args) => quoteFlatpackRepack(args || {}),
  });
}
