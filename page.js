// Renders the rate card for human visitors. Agents use bridge/bridge-actions.js instead.
import { quoteFlatpackRepack } from "./quote.js";

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const form = document.getElementById("quote-form");
const body = document.getElementById("peer-quotes");
const spec = document.getElementById("spec");
const feasible = document.getElementById("feasible");
const netUrl = document.getElementById("net-url");
if (netUrl) netUrl.textContent = new URL("./carton_supplier_peer", location.href).href;

function render() {
  const args = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, Number(v)]));
  const q = quoteFlatpackRepack(args);
  spec.textContent = q.dimension_spec;
  feasible.textContent = q.feasible ? `Feasible · ${q.note}` : `Not feasible · ${q.note}`;
  body.innerHTML = q.quotes.map((t) => {
    const sign = t.net_gain_per_unit_cny >= 0 ? "+" : "";
    const cls = t.net_gain_per_unit_cny >= 0 ? "pos" : "neg";
    return `
    <tr class="${t.recommended ? "rec" : ""}">
      <td><strong>${esc(t.moq)}</strong>${t.recommended ? '<span class="tag">BEST</span>' : ""}</td>
      <td>${Number(t.unit_delta_cny).toFixed(2)}</td>
      <td>${Number(t.amortized_die_cny).toFixed(2)}</td>
      <td>${Number(t.effective_repack_cost_cny).toFixed(2)}</td>
      <td class="${cls}">${sign}${Number(t.net_gain_per_unit_cny).toFixed(2)}</td>
      <td class="${cls}">${t.total_batch_gain_cny >= 0 ? "+" : ""}¥${Number(t.total_batch_gain_cny).toLocaleString()}</td>
      <td>${esc(t.lead_days)}d</td>
    </tr>`;
  }).join("");
}
form.addEventListener("input", render);
render();
