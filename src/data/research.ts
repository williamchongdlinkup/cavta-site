import type { Source, Person, Attestation, Title, Place } from '../lib/types';
import records from './_research/records.json';

// Curated web-research seed: real, cited bhikṣuṇī-relevant records
// (Kharoṣṭhī donative & reliquary inscriptions, manuscripts, an object, a document).
// Anchored by CKI 226, the reliquary of the nun Utaraya (utaraya bhikhuṇi pradiṭhavati).

const d = records as {
  places?: Place[];
  titles?: Title[];
  sources?: Source[];
  persons?: Array<Partial<Person> & { id: string; headword: string; gender: 'female' | 'male' }>;
  attestations?: Attestation[];
};

export const researchPlaces: Place[] = d.places ?? [];
export const researchTitles: Title[] = d.titles ?? [];
export const researchSources: Source[] = (d.sources ?? []).map((s) => ({
  licence: 'Cited · linked under holder terms',
  attribution: s.citations && s.citations[0] ? s.citations[0] : undefined,
  ...s,
}));
export const researchAttestations: Attestation[] = d.attestations ?? [];

// Persons from research default to pstate 'live' (register entries) with safe defaults.
export const researchPersons: Person[] = (d.persons ?? []).map((p) => ({
  pstate: 'live',
  is_named: true,
  title_ids: [],
  data_status: 'sourced',
  gender: 'female',
  ...p,
})) as Person[];
