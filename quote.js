// Carton supplier rate card and quote math. Pure functions: no page, no network.
export const SUPPLIER_RATE_CARD = {
  supplier: "Yiwu Flat-Pack Carton Peer (Demo)",
  currency: "CNY",
  base_spec: "3-ply corrugated kraft, E-flute compression insert",
  tiers: [
    { moq: 50, die_fee_cny: 120, unit_delta_cny: 1.8, lead_days: 5, rating: "Pilot Test" },
    { moq: 200, die_fee_cny: 120, unit_delta_cny: 0.9, lead_days: 6, rating: "Best Balanced" },
    { moq: 500, die_fee_cny: 0, unit_delta_cny: 0.45, lead_days: 7, rating: "Scale (Die Waived)" },
  ],
};

function finiteNum(value, fallback) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

export function quoteFlatpackRepack({
  current_height_cm = 25,
  target_height_cm = 16.7,
  length_cm = 45,
  width_cm = 35,
  freight_saved_cny = 17.73,
} = {}) {
  const curH = finiteNum(current_height_cm, NaN);
  const tgtH = finiteNum(target_height_cm, NaN);
  const l = finiteNum(length_cm, NaN);
  const w = finiteNum(width_cm, NaN);
  const saved = finiteNum(freight_saved_cny, NaN);

  const inputsValid =
    Number.isFinite(curH) && Number.isFinite(tgtH) && Number.isFinite(l) && Number.isFinite(w) && Number.isFinite(saved) &&
    curH > 0 && curH <= 200 && tgtH > 0 && tgtH <= 200 &&
    l > 0 && l <= 200 && w > 0 && w <= 200 &&
    saved >= 0 && saved <= 5000;

  if (!inputsValid) {
    return {
      supplier: SUPPLIER_RATE_CARD.supplier,
      feasible: false,
      invalid_input: true,
      dimension_spec: "Invalid dimensions or freight saving",
      note: "All dimensions must be 0-200 cm and freight saving must be 0-5000 CNY.",
      quotes: SUPPLIER_RATE_CARD.tiers.map((t) => ({
        moq: t.moq,
        lead_days: t.lead_days,
        unit_delta_cny: t.unit_delta_cny,
        amortized_die_cny: Math.round((t.die_fee_cny / t.moq) * 100) / 100,
        effective_repack_cost_cny: Math.round((t.unit_delta_cny + t.die_fee_cny / t.moq) * 100) / 100,
        net_gain_per_unit_cny: 0,
        total_batch_gain_cny: 0,
        recommended: false,
      })),
    };
  }

  const reductionPct = curH > 0 ? Math.round(((curH - tgtH) / curH) * 1000) / 10 : 0;
  const feasible = tgtH >= 6 && tgtH < curH && l <= 80 && w <= 60;

  const quotes = SUPPLIER_RATE_CARD.tiers.map((t) => {
    const amortizedDie = Math.round((t.die_fee_cny / t.moq) * 100) / 100;
    const effectiveCost = Math.round((t.unit_delta_cny + amortizedDie) * 100) / 100;
    const netGainPerUnit = Math.round((saved - effectiveCost) * 100) / 100;
    const totalBatchGain = Math.round(netGainPerUnit * t.moq);
    return {
      moq: t.moq,
      lead_days: t.lead_days,
      unit_delta_cny: t.unit_delta_cny,
      amortized_die_cny: amortizedDie,
      effective_repack_cost_cny: effectiveCost,
      net_gain_per_unit_cny: netGainPerUnit,
      total_batch_gain_cny: totalBatchGain,
      recommended: feasible && t.moq === 200 && netGainPerUnit > 0,
    };
  });

  return {
    supplier: SUPPLIER_RATE_CARD.supplier,
    feasible,
    dimension_spec: `${l}x${w}x${tgtH}cm (height trimmed ${reductionPct}%)`,
    note: feasible
      ? "Simulated B2B supplier peer quote: flat-fold inner tray removes dead air while preserving corner drop rating."
      : "Target height must be 6 cm up to less than current height, within 80x60 cm corrugated flat-pack envelope.",
    quotes,
  };
}
