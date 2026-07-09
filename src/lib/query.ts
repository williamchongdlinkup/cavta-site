import {
  persons, sources, witnesses, attestations, titles, parallels, lineage,
} from '../data';
import type { Person, Source, TextWitness, Title, Parallel, Attestation, LineageRelation } from './types';

export const personById = (id: string): Person | undefined => persons.find((p) => p.id === id);
export const sourceById = (id: string): Source | undefined => sources.find((s) => s.id === id);
export const witnessById = (id: string): TextWitness | undefined => witnesses.find((w) => w.id === id);
export const titleById = (id: string): Title | undefined => titles.find((t) => t.id === id);
export const parallelById = (id: string): Parallel | undefined => parallels.find((p) => p.id === id);

export const attestationsForPerson = (id: string): Attestation[] =>
  attestations.filter((a) => a.person_id === id).sort((a, b) => a.seq - b.seq);

export const attestationCount = (id: string): number =>
  attestations.filter((a) => a.person_id === id).length;

export const lineageForPerson = (id: string): LineageRelation[] =>
  lineage.filter((l) => l.subject_person_id === id || l.object_person_id === id);

export const femalePersons = (): Person[] => persons.filter((p) => p.gender === 'female');

/** Named or name-lost individuals — the one-card-per-woman register. */
export const femaleIndividuals = (): Person[] =>
  femalePersons().filter((p) => !p.is_collective);

/** Aggregate/group records (e.g. "women of Cadota") — many women, not one individual. */
export const femaleGroups = (): Person[] =>
  femalePersons().filter((p) => p.is_collective);

export const titleTermsForPerson = (p: Person): string[] =>
  p.title_ids.map((id) => titleById(id)?.term).filter((t): t is string => Boolean(t));

/** Headline counts for the front-page "at a glance" strip — all derived, none hardcoded. */
export function heroStats() {
  const sourced = sources.filter((s) => s.data_status === 'sourced');
  return {
    sources: sourced.length,
    women: femaleIndividuals().filter((p) => p.data_status === 'sourced').length,
    inscriptions: sourced.filter((s) => s.source_type === 'inscription').length,
    parallels: parallels.reduce((n, p) => n + p.pericopes.length, 0),
  };
}
