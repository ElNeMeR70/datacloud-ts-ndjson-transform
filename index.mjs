export function splitNdjsonBuffer(carry, chunk) {
  const all = carry + chunk; const parts = all.split('\n');
  const rest = parts.pop() ?? '';
  return { objects: parts.filter(Boolean).map(l => JSON.parse(l)), carry: rest };
}
