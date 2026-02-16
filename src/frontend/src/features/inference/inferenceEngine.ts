import type { Triple } from '../../backend';

export interface InferenceRule {
    id: string;
    name: string;
    description: string;
    pattern: string;
    inference: string;
    apply: (triples: Triple[]) => Triple[];
}

export const INFERENCE_RULES: InferenceRule[] = [
    {
        id: 'R1',
        name: 'Department Access',
        description: 'Staff members of a department have access to patients in that department',
        pattern: '?staff memberOf ?dept AND ?patient assignedTo ?dept',
        inference: '?staff hasAccessTo ?patient',
        apply: (triples: Triple[]) => {
            const derived: Triple[] = [];
            const memberOf = triples.filter((t) => t.predicate === 'memberOf');
            const assignedTo = triples.filter((t) => t.predicate === 'assignedTo');

            for (const staff of memberOf) {
                for (const patient of assignedTo) {
                    if (staff.obj === patient.obj) {
                        derived.push({
                            subject: staff.subject,
                            predicate: 'hasAccessTo',
                            obj: patient.subject,
                            sensitive: false,
                            owner: undefined,
                        });
                    }
                }
            }
            return derived;
        },
    },
    {
        id: 'R2',
        name: 'Role Hierarchy',
        description: 'Doctors have all permissions that nurses have',
        pattern: '?person hasRole doctor',
        inference: '?person hasPermission nursePermissions',
        apply: (triples: Triple[]) => {
            const derived: Triple[] = [];
            const doctors = triples.filter((t) => t.predicate === 'hasRole' && t.obj === 'doctor');

            for (const doctor of doctors) {
                derived.push({
                    subject: doctor.subject,
                    predicate: 'hasPermission',
                    obj: 'viewPatientRecords',
                    sensitive: false,
                    owner: undefined,
                });
                derived.push({
                    subject: doctor.subject,
                    predicate: 'hasPermission',
                    obj: 'prescribeMedication',
                    sensitive: false,
                    owner: undefined,
                });
            }
            return derived;
        },
    },
    {
        id: 'R3',
        name: 'Transitive Supervision',
        description: 'If A supervises B and B supervises C, then A supervises C',
        pattern: '?a supervises ?b AND ?b supervises ?c',
        inference: '?a supervises ?c',
        apply: (triples: Triple[]) => {
            const derived: Triple[] = [];
            const supervisions = triples.filter((t) => t.predicate === 'supervises');

            for (const sup1 of supervisions) {
                for (const sup2 of supervisions) {
                    if (sup1.obj === sup2.subject) {
                        derived.push({
                            subject: sup1.subject,
                            predicate: 'supervises',
                            obj: sup2.obj,
                            sensitive: false,
                            owner: undefined,
                        });
                    }
                }
            }
            return derived;
        },
    },
];

export interface InferenceExplanation {
    ruleId: string;
    derivedTriple: Triple;
    sourceTriples: Triple[];
}

export interface InferenceResult {
    derivedTriples: Triple[];
    explanations: InferenceExplanation[];
}

export function applyInferenceRules(baseTriples: Triple[]): InferenceResult {
    const derivedTriples: Triple[] = [];
    const explanations: InferenceExplanation[] = [];

    for (const rule of INFERENCE_RULES) {
        const newTriples = rule.apply(baseTriples);
        for (const triple of newTriples) {
            // Avoid duplicates
            const exists = derivedTriples.some(
                (t) => t.subject === triple.subject && t.predicate === triple.predicate && t.obj === triple.obj
            );
            if (!exists) {
                derivedTriples.push(triple);
                explanations.push({
                    ruleId: rule.id,
                    derivedTriple: triple,
                    sourceTriples: baseTriples,
                });
            }
        }
    }

    return { derivedTriples, explanations };
}
