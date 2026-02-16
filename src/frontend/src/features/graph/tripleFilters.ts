import type { TripleWithMetadata } from './useCurrentDataset';

export function filterTriples(
    triples: TripleWithMetadata[],
    subjectFilter: string,
    predicateFilter: string,
    objectFilter: string
): TripleWithMetadata[] {
    return triples.filter((triple) => {
        const matchesSubject = !subjectFilter || triple.subject.toLowerCase().includes(subjectFilter.toLowerCase());
        const matchesPredicate = !predicateFilter || triple.predicate.toLowerCase().includes(predicateFilter.toLowerCase());
        const matchesObject = !objectFilter || triple.obj.toLowerCase().includes(objectFilter.toLowerCase());

        return matchesSubject && matchesPredicate && matchesObject;
    });
}

export function filterByEntity(triples: TripleWithMetadata[], entity: string): TripleWithMetadata[] {
    return triples.filter((triple) => triple.subject === entity || triple.obj === entity);
}
