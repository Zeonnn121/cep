// Utilities to aggregate chart data

export const defaultAgeBins = [
  { label: '<18', min: -Infinity, max: 17 },
  { label: '18-24', min: 18, max: 24 },
  { label: '25-34', min: 25, max: 34 },
  { label: '35-44', min: 35, max: 44 },
  { label: '45-54', min: 45, max: 54 },
  { label: '55+', min: 55, max: Infinity },
];

export function normalizeString(v) {
  return String(v ?? '')
    .trim()
    .replace(/\s+/g, ' ');
}

export function parseNumber(v) {
  if (v === null || v === undefined) return NaN;
  if (typeof v === 'number') return v;
  const str = String(v).trim().replace(/[^0-9.-]/g, '');
  const num = parseFloat(str);
  return Number.isFinite(num) ? num : NaN;
}

export function countByField(rows, column) {
  const map = new Map();
  if (!column) return { labels: [], counts: [] };
  for (const r of rows) {
    const key = normalizeString(r[column] ?? '').toLowerCase() || 'unknown';
    map.set(key, (map.get(key) || 0) + 1);
  }
  const labels = Array.from(map.keys());
  const counts = labels.map((l) => map.get(l));
  return { labels, counts };
}

export function countByAgeGroups(rows, column, bins = defaultAgeBins) {
  if (!column) return { labels: [], counts: [] };
  const counts = Array(bins.length).fill(0);
  for (const r of rows) {
    let ageVal = r[column];
    let age = parseNumber(ageVal);

    // If age is not a number, try to match to bins using label
    if (!Number.isFinite(age)) {
      const s = normalizeString(ageVal).toLowerCase();
      const idx = bins.findIndex((b) => s.includes(b.label.toLowerCase()));
      if (idx >= 0) counts[idx]++;
      else counts[counts.length - 1]++; // bucket to last by default
      continue;
    }
    const idx = bins.findIndex((b) => age >= b.min && age <= b.max);
    if (idx >= 0) counts[idx]++;
  }
  const labels = bins.map((b) => b.label);
  return { labels, counts };
}
