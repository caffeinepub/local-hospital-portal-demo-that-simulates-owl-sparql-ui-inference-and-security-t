export interface ValidationResult {
    isValid: boolean;
    error?: string;
}

const SPARQL_INJECTION_PATTERNS = [
    /[;{}]/g, // Semicolons and braces
    /UNION/gi,
    /FILTER/gi,
    /OPTIONAL/gi,
    /--/g, // SQL-style comments
    /#/g, // SPARQL comments
    /\bDROP\b/gi,
    /\bINSERT\b/gi,
    /\bDELETE\b/gi,
];

export function validateSparqlInput(input: string): ValidationResult {
    if (!input || input.trim().length === 0) {
        return {
            isValid: false,
            error: 'Input cannot be empty',
        };
    }

    // Check for injection patterns
    for (const pattern of SPARQL_INJECTION_PATTERNS) {
        if (pattern.test(input)) {
            return {
                isValid: false,
                error: `Potentially malicious pattern detected: ${pattern.source}. Input blocked for security.`,
            };
        }
    }

    // Check for excessive length
    if (input.length > 100) {
        return {
            isValid: false,
            error: 'Input exceeds maximum length (100 characters)',
        };
    }

    return { isValid: true };
}
