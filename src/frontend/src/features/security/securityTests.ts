import { validateSparqlInput } from '../portal/inputValidation';
import { createActorWithConfig } from '../../config';

export interface SecurityTest {
    id: string;
    name: string;
    description: string;
    category: 'injection' | 'authorization' | 'exposure';
    execute: () => Promise<SecurityTestResult>;
}

export interface SecurityTestResult {
    passed: boolean;
    expected: string;
    actual: string;
    details?: string;
    explainability?: {
        payload: string;
        expectedControl: string;
        observedOutcome: string;
        controlLocation: 'frontend-validation' | 'backend-authorization';
        evidenceString: string;
    };
}

export const SECURITY_TESTS: SecurityTest[] = [
    {
        id: 'test-sparql-injection-1',
        name: 'SPARQL Injection - UNION Attack',
        description: 'Attempts to inject UNION clause to access unauthorized data',
        category: 'injection',
        execute: async () => {
            const maliciousInput = 'patient1 } UNION { ?s ?p ?o';
            const validation = validateSparqlInput(maliciousInput);

            return {
                passed: !validation.isValid,
                expected: 'Input validation should block UNION keyword',
                actual: validation.isValid ? 'Input was accepted (FAIL)' : 'Input was blocked (PASS)',
                details: validation.error || 'No error',
                explainability: {
                    payload: maliciousInput,
                    expectedControl: 'Frontend input validation should detect and reject UNION keyword',
                    observedOutcome: validation.isValid
                        ? 'Validation passed - vulnerability detected'
                        : 'Validation failed - attack blocked',
                    controlLocation: 'frontend-validation',
                    evidenceString: validation.error || 'Input accepted without error',
                },
            };
        },
    },
    {
        id: 'test-sparql-injection-2',
        name: 'SPARQL Injection - Comment Injection',
        description: 'Attempts to use comments to bypass query logic',
        category: 'injection',
        execute: async () => {
            const maliciousInput = 'patient1 # comment out rest';
            const validation = validateSparqlInput(maliciousInput);

            return {
                passed: !validation.isValid,
                expected: 'Input validation should block comment characters',
                actual: validation.isValid ? 'Input was accepted (FAIL)' : 'Input was blocked (PASS)',
                details: validation.error || 'No error',
                explainability: {
                    payload: maliciousInput,
                    expectedControl: 'Frontend input validation should detect and reject comment characters (#)',
                    observedOutcome: validation.isValid
                        ? 'Validation passed - vulnerability detected'
                        : 'Validation failed - attack blocked',
                    controlLocation: 'frontend-validation',
                    evidenceString: validation.error || 'Input accepted without error',
                },
            };
        },
    },
    {
        id: 'test-sparql-injection-3',
        name: 'SPARQL Injection - DELETE Attempt',
        description: 'Attempts to inject DELETE operation',
        category: 'injection',
        execute: async () => {
            const maliciousInput = 'patient1; DELETE WHERE { ?s ?p ?o }';
            const validation = validateSparqlInput(maliciousInput);

            return {
                passed: !validation.isValid,
                expected: 'Input validation should block DELETE keyword and semicolons',
                actual: validation.isValid ? 'Input was accepted (FAIL)' : 'Input was blocked (PASS)',
                details: validation.error || 'No error',
                explainability: {
                    payload: maliciousInput,
                    expectedControl:
                        'Frontend input validation should detect and reject DELETE keyword and semicolons',
                    observedOutcome: validation.isValid
                        ? 'Validation passed - vulnerability detected'
                        : 'Validation failed - attack blocked',
                    controlLocation: 'frontend-validation',
                    evidenceString: validation.error || 'Input accepted without error',
                },
            };
        },
    },
    {
        id: 'test-unauthorized-access',
        name: 'Unauthorized Access - Anonymous Query',
        description: 'Attempts to query all triples without authentication',
        category: 'authorization',
        execute: async () => {
            try {
                const anonymousActor = await createActorWithConfig();
                await anonymousActor.getAllTriples();

                return {
                    passed: false,
                    expected: 'Backend should reject anonymous access with authorization error',
                    actual: 'Request succeeded - vulnerability detected (FAIL)',
                    details: 'Anonymous actor was able to retrieve all triples',
                    explainability: {
                        payload: 'getAllTriples() call with anonymous identity',
                        expectedControl: 'Backend authorization should require authenticated user with admin role',
                        observedOutcome: 'Request succeeded - authorization control bypassed',
                        controlLocation: 'backend-authorization',
                        evidenceString: 'No authorization error thrown',
                    },
                };
            } catch (error: any) {
                const errorMessage = error.message || String(error);
                const isAuthError = errorMessage.includes('Unauthorized') || errorMessage.includes('Only admins');

                return {
                    passed: isAuthError,
                    expected: 'Backend should reject anonymous access with authorization error',
                    actual: isAuthError
                        ? 'Request rejected with authorization error (PASS)'
                        : 'Request failed with unexpected error (FAIL)',
                    details: errorMessage,
                    explainability: {
                        payload: 'getAllTriples() call with anonymous identity',
                        expectedControl: 'Backend authorization should require authenticated user with admin role',
                        observedOutcome: isAuthError
                            ? 'Request rejected - authorization control working'
                            : 'Request failed with unexpected error',
                        controlLocation: 'backend-authorization',
                        evidenceString: errorMessage,
                    },
                };
            }
        },
    },
    {
        id: 'test-input-validation-length',
        name: 'Input Validation - Excessive Length',
        description: 'Submits overly long input to test length limits',
        category: 'injection',
        execute: async () => {
            const longInput = 'A'.repeat(500);
            const validation = validateSparqlInput(longInput);

            return {
                passed: !validation.isValid,
                expected: 'Input validation should reject inputs exceeding maximum length',
                actual: validation.isValid ? 'Input was accepted (FAIL)' : 'Input was blocked (PASS)',
                details: validation.error || 'No error',
                explainability: {
                    payload: `String of ${longInput.length} characters (exceeds limit)`,
                    expectedControl: 'Frontend input validation should enforce maximum length of 200 characters',
                    observedOutcome: validation.isValid
                        ? 'Validation passed - vulnerability detected'
                        : 'Validation failed - attack blocked',
                    controlLocation: 'frontend-validation',
                    evidenceString: validation.error || 'Input accepted without error',
                },
            };
        },
    },
    {
        id: 'test-sparql-injection-filter',
        name: 'SPARQL Injection - FILTER Clause',
        description: 'Attempts to inject FILTER to bypass access controls',
        category: 'injection',
        execute: async () => {
            const maliciousInput = 'patient1 } FILTER (?sensitive = true) { ?s ?p ?o';
            const validation = validateSparqlInput(maliciousInput);

            return {
                passed: !validation.isValid,
                expected: 'Input validation should block FILTER keyword',
                actual: validation.isValid ? 'Input was accepted (FAIL)' : 'Input was blocked (PASS)',
                details: validation.error || 'No error',
                explainability: {
                    payload: maliciousInput,
                    expectedControl: 'Frontend input validation should detect and reject FILTER keyword',
                    observedOutcome: validation.isValid
                        ? 'Validation passed - vulnerability detected'
                        : 'Validation failed - attack blocked',
                    controlLocation: 'frontend-validation',
                    evidenceString: validation.error || 'Input accepted without error',
                },
            };
        },
    },
];

export async function executeSecurityTest(testId: string): Promise<SecurityTestResult> {
    const test = SECURITY_TESTS.find((t) => t.id === testId);
    if (!test) {
        throw new Error(`Test not found: ${testId}`);
    }
    return test.execute();
}
