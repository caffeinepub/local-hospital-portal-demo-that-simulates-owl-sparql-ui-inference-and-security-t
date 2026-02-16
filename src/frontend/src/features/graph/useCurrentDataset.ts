import { useMemo } from 'react';
import { useGetAllTriples } from '../../hooks/useQueries';
import { useInference } from '../inference/InferenceProvider';
import { applyInferenceRules } from '../inference/inferenceEngine';
import type { Triple } from '../../backend';

export interface TripleWithMetadata extends Triple {
    isInferred?: boolean;
}

export function useCurrentDataset() {
    const { data: baseTriples, isLoading } = useGetAllTriples();
    const { includeInferred } = useInference();

    const triples = useMemo<TripleWithMetadata[]>(() => {
        if (!baseTriples) return [];

        const base: TripleWithMetadata[] = baseTriples.map((t) => ({ ...t, isInferred: false }));

        if (!includeInferred) {
            return base;
        }

        const inferenceResult = applyInferenceRules(baseTriples);
        const inferred: TripleWithMetadata[] = inferenceResult.derivedTriples.map((t) => ({ ...t, isInferred: true }));

        return [...base, ...inferred];
    }, [baseTriples, includeInferred]);

    return {
        triples,
        isLoading,
        includeInferred,
    };
}
