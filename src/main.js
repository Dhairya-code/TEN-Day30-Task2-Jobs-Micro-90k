import { generateRecords, filterRecords } from './logic.js';
const ALL = generateRecords(90000);
const grid = document.getElementById('grid');
const statusEl = document.getElementById('status');
const searchEl = document.getElementById('search');
function render() {
  const s = performance.now();
  const { visible, totalMatched, error } = filterRecords(ALL, { query: searchEl?.value || '', pageSize: 24 });
  if (error) { if (statusEl) statusEl.textContent = error; if (grid) grid.innerHTML = ''; return; }
  if (grid) grid.innerHTML = visible.map(r => `<article class="card"><h3>${r.label}</h3><p>${r.id} &bull; ${r.status}</p></article>`).join('');
  if (statusEl) statusEl.textContent = `Showing ${visible.length} of ${totalMatched} matched (${ALL.length.toLocaleString()} records) in ${(performance.now() - s).toFixed(2)} ms`;
}
searchEl?.addEventListener('input', render);
render();
