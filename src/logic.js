const STATUSES = ["Open","Remote","Urgent","Closed"];
const LABELS = ["Frontend Dev","Backend Eng","UI Designer","Data Analyst","DevOps"];

export function generateRecords(count = 90000) {
  const n = typeof count === 'number' && Number.isFinite(count) && count > 0 ? Math.min(Math.floor(count), 200000) : 0;
  const list = new Array(n);
  for (let i = 0; i < n; i++) {
    list[i] = { id: 'JOB-' + (90000 + i), label: LABELS[i % LABELS.length] + ' #' + (i + 1), status: STATUSES[i % STATUSES.length], value: Number((10 + (i % 100) * 1.5).toFixed(2)) };
  }
  return list;
}

export function filterRecords(records, { query = '', status = 'All', pageSize = 24, maxQueryLength = 100 } = {}) {
  if (!Array.isArray(records)) return { visible: [], totalMatched: 0, error: 'Dataset must be an array.' };
  const rawQuery = typeof query === 'string' ? query.trim() : '';
  if (rawQuery.length > maxQueryLength) return { visible: [], totalMatched: 0, error: 'Query exceeds ' + maxQueryLength + ' characters.' };
  if (/[<>]/.test(rawQuery)) return { visible: [], totalMatched: 0, error: 'Unsafe characters (< or >) are not allowed.' };
  const q = rawQuery.toLowerCase();
  const visible = [];
  let totalMatched = 0;
  for (let i = 0; i < records.length; i++) {
    const r = records[i];
    if (!r || typeof r !== 'object') continue;
    if (status !== 'All' && r.status !== status) continue;
    if (q && !((r.id || '') + ' ' + (r.label || '') + ' ' + (r.status || '')).toLowerCase().includes(q)) continue;
    totalMatched++;
    if (visible.length < pageSize) visible.push(r);
  }
  return { visible, totalMatched };
}
