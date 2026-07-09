import { collections, titles as baseTitles, places as basePlaces } from './base';
import {
  sourcesExemplar, witnessesExemplar, personsExemplar,
  attestationsExemplar, lineageExemplar, parallelsExemplar,
} from './exemplars';
import {
  researchSources, researchPersons, researchAttestations, researchTitles, researchPlaces,
} from './research';

// Merged data layer: hand-authored exemplars + curated research seed.
export const collectionsAll = collections;
export const titles = [...baseTitles, ...researchTitles];
export const places = [...basePlaces, ...researchPlaces];
export const sources = [...sourcesExemplar, ...researchSources];
export const witnesses = [...witnessesExemplar];
export const persons = [...personsExemplar, ...researchPersons];
export const attestations = [...attestationsExemplar, ...researchAttestations];
export const lineage = [...lineageExemplar];
export const parallels = [...parallelsExemplar];
