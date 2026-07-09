import type { Source, FacetValue } from './types';

/** Count sources by a key (string, string[], or undefined), sorted by count desc. */
export function facetCounts(
  sources: Source[],
  key: (s: Source) => string | string[] | undefined,
): FacetValue[] {
  const m = new Map<string, number>();
  for (const s of sources) {
    const v = key(s);
    const vals = Array.isArray(v) ? v : v ? [v] : [];
    for (const val of vals) m.set(val, (m.get(val) ?? 0) + 1);
  }
  return [...m.entries()]
    .map(([value, count]) => ({ value, count }))
    .sort((a, b) => b.count - a.count || a.value.localeCompare(b.value));
}

/** All facet dimensions for the search page, computed from the source records. */
export function buildFacets(sources: Source[]) {
  return {
    sourceType: facetCounts(sources, (s) => cap(s.source_type)),
    collection: facetCounts(sources, (s) => s.collection_name),
    script: facetCounts(sources, (s) => s.script),
    language: facetCounts(sources, (s) => s.language),
    school: facetCounts(sources, (s) => s.school),
    title: facetCounts(sources, (s) => s.title_terms),
  };
}

function cap(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
