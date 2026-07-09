import type { Collection, Title, Place } from '../lib/types';

export const collections: Collection[] = [
  { id: 'CAFMTA-COL-0001', name: 'Female Monasticism', acronym: 'CAFMTA', status: 'active',
    genre: 'female monasticism', description: 'The inaugural collection: every attested bhikṣuṇī, śrāmaṇerī, and śikṣamāṇā of Gandhāra and Central Asia.', order: 1 },
  { id: 'CAFMTA-COL-0002', name: 'Prātimokṣa', status: 'future-round',
    genre: 'prātimokṣa', description: 'The code of monastic rules — bhikṣu and bhikṣuṇī prātimokṣa across schools.', order: 2 },
  { id: 'CAFMTA-COL-0003', name: 'Karmavācanā', status: 'future-round',
    genre: 'karmavācanā', description: 'Formularies for formal ecclesiastical acts — ordination, uposatha, and other saṅgha procedures.', order: 3 },
  { id: 'CAFMTA-COL-0004', name: 'Vibhaṅga & Skandhaka–Vastu', status: 'future-round',
    genre: 'vibhaṅga / skandhaka', description: 'The canonical rule-analysis and the books of monastic procedure.', order: 4 },
  { id: 'CAFMTA-COL-0005', name: 'Donative & documentary vinaya', status: 'future-round',
    genre: 'donative record', description: 'Inscriptions and legal documents bearing on monastic property and practice.', order: 5 },
];

export const titles: Title[] = [
  { id: 'CAFMTA-TTL-0001', term: 'bhikṣuṇī', gloss: 'fully ordained nun' },
  { id: 'CAFMTA-TTL-0002', term: 'śrāmaṇerī', gloss: 'female novice' },
  { id: 'CAFMTA-TTL-0003', term: 'śikṣamāṇā', gloss: 'probationary nun' },
  { id: 'CAFMTA-TTL-0004', term: 'upādhyāyinī', gloss: 'female preceptor', is_lineage_role: true },
  { id: 'CAFMTA-TTL-0005', term: 'sārdhavihāriṇī', gloss: 'co-resident pupil', is_lineage_role: true },
  { id: 'CAFMTA-TTL-0006', term: 'dharmabhāṇikā', gloss: 'female reciter of the Dharma' },
  { id: 'CAFMTA-TTL-0007', term: 'first ordained', gloss: 'the first fully ordained nun' },
  { id: 'CAFMTA-TTL-0008', term: 'lineage founder', gloss: 'founder of the female ordination lineage', is_lineage_role: true },
  { id: 'CAFMTA-TTL-0009', term: 'donor', gloss: 'female donor / patron' },
];

export const places: Place[] = [
  { id: 'CAFMTA-PLC-0001', name: 'Bajaur', region: 'Gandhāra', modern_location: 'Dir / Bajaur, Pakistan' },
  { id: 'CAFMTA-PLC-0002', name: 'Hadda', region: 'Gandhāra', modern_location: 'near Jalalabad, Afghanistan' },
];
