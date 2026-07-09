// Data model for the CAVTA/CAFMTA archive (attestation / factoid model).
// Every claim about a person is tied to the source that attests it.
// Primary scholarly fields (transliterations, sigla, citations, readings, name-forms)
// are source-language and are never machine-translated.

export type DataStatus = 'sourced' | 'illustrative';
export type Pstate = 'live' | 'preview' | 'planned' | 'future';
export type Confidence = 'high' | 'probable' | 'uncertain';
export type SourceType = 'manuscript' | 'inscription' | 'document' | 'object';

export interface HarvestRef { name: string; url?: string; }

export interface Collection {
  id: string;
  name: string;
  acronym?: string;
  status: 'active' | 'future-round';
  genre?: string;
  school?: string;
  description?: string;
  order: number;
}

export interface Place {
  id: string;
  name: string;            // source-language / romanized — not translated
  region?: string;
  modern_location?: string;
}

export interface Title {
  id: string;
  term: string;            // source-language (e.g. bhikṣuṇī) — not translated
  gloss?: string;          // EN editorial gloss (i18n-eligible)
  is_lineage_role?: boolean;
}

export interface Source {
  id: string;
  label: string;
  source_type: SourceType;
  collection_name: string;         // facet: Bajaur, Schøyen, Niya/Loulan, …
  script?: string;                 // facet: Kharoṣṭhī, Brāhmī, …
  language?: string;               // facet: Gāndhārī, Sanskrit, …
  school?: string;                 // facet: Dharmaguptaka, Sarvāstivāda, …
  support?: string;
  palaeography_date?: string;      // display string, e.g. "1st–2nd c. CE"
  date_start?: number;             // numeric (negative = BCE) for the date facet
  date_end?: number;
  place_id?: string;
  find_context?: string;
  holding?: string;
  harvested_from?: HarvestRef;
  english_ref?: HarvestRef;        // open-access English edition/translation, if any (the primary link is often untranslated)
  iiif_manifest?: string;          // link only — never re-hosted
  citations: string[];             // source-language, mandatory
  licence?: string;                // how this source is used here (e.g. "CC0", "cited · linked under holder terms")
  attribution?: string;            // human-readable credit line
  data_status: DataStatus;
  fragment_variant?: string;
  snippet?: string;                // short description shown in search results
  title_terms?: string[];          // monastic titles/roles attested here (facet)
  witness_id?: string;             // link to a TextWitness record, if any
  person_ids?: string[];           // persons attested by this source
}

export interface TextWitness {
  id: string;
  source_id: string;
  title_romanized: string;         // not translated
  scholarly_siglum?: string;
  canonical_id?: string;
  summary_translation?: string;    // EN editorial (i18n-eligible)
  attested_person_ids: string[];
  parallel_ids: string[];
  data_status: DataStatus;
  pstate: Pstate;
}

export interface Person {
  id: string;
  headword: string;                // normalized Sanskrit — not translated
  name_forms?: Record<string, string>; // skt/pali/gandhari/chinese — not translated
  gender: 'female' | 'male';       // register lists women; men only as relation endpoints
  floruit?: string;
  is_named: boolean;               // false → "[name lost]" etc.
  is_collective?: boolean;         // true → an aggregate standing for many women (not one individual)
  epithets?: string;               // EN editorial (i18n-eligible)
  bio?: string;                    // EN lead paragraph for the person record (optional)
  title_ids: string[];
  data_status: DataStatus;
  pstate: Pstate;
}

export interface Attestation {
  id: string;
  person_id: string;
  source_id?: string;
  witness_id?: string;
  claim_type?: string;
  genre?: string;                  // textual genre of the attesting source: vinaya | sūtra | āgama | inscription | object … (editorial judgement, not derivable from material form). The collection is thematic, not genre-bound: a person's attestations are gathered across genres.
  claim: string;                   // EN editorial (i18n-eligible)
  title_id?: string;
  related_person_id?: string;
  source_label?: string;           // free-text source when there is no Source record (e.g. a canonical comparandum)
  source_link?: string;            // route/href for the source label — the WITNESS (internal /witness route or external digital facsimile, e.g. IDP)
  edition_ref?: HarvestRef;        // the critical edition / source-language e-text where the passage is read (e.g. Vaidya on GRETIL/archive.org) — distinct from a WITNESS (source_link) and from an English translation (english_ref)
  english_ref?: HarvestRef;        // open-access English translation/study for THIS attestation (used for canonical comparanda that have no Source record; otherwise the Source's english_ref is used)
  confidence: Confidence;
  confidence_note?: string;
  citations: string[];
  seq: number;
}

export interface LineageRelation {
  id: string;
  subject_person_id: string;
  relation: string;                // teacher-of | pupil-of | companion-of | founds …
  object_person_id?: string;
  object_label?: string;           // free-text node (e.g. "the first nuns' order")
  attestation_id?: string;
  confidence?: Confidence;
  pstate: Pstate;
}

export interface ParallelColumn {
  label: string;                   // Gāndhārī / Pāli / Chinese / Tibetan
  witness_ref?: string;
  canonical_ref?: string;
  source_link?: string;
  rights_held?: boolean;           // reading exists but is withheld for rights (vs. simply not yet sourced)
}
export interface ParallelCell {
  source_text?: string;            // reading in its native script — never machine-translated; omitted while pending
  script?: string;                 // script/label for the reading, e.g. 'Kharoṣṭhī', 'Roman (Pāli)', 'Hanzi', 'Tibetan'
  source_ref?: string;             // citation for the source reading (e.g. 'T. 26 · 721c–723a')
  source_status?: 'draft';         // AI-assisted extraction pending scholarly proofing (absent = verified)
  translation_en?: string;         // a SOURCED English translation of the reading
  translation_source?: string;     // citation for the translation
  divergence?: 'div' | 'absent' | null;  // illustrative structural marker (pending sourcing)
}
export interface Pericope {
  label: string;                   // e.g. "§1 Setting" (i18n-eligible label only)
  cells: ParallelCell[];
}
export interface Parallel {
  id: string;
  title_romanized: string;
  witness_columns: ParallelColumn[];
  pericopes: Pericope[];
  data_status: DataStatus;
  pstate: Pstate;
}

export interface FacetValue { value: string; count: number; }
