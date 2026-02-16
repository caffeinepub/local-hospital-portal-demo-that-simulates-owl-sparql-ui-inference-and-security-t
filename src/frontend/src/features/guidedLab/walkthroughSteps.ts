export interface WalkthroughStep {
    id: string;
    title: string;
    action: string;
    expectedObservation: string;
    panelReference: string;
}

export const WALKTHROUGH_STEPS: WalkthroughStep[] = [
    {
        id: 'step-1',
        title: 'Login with Internet Identity',
        action: 'Click the "Login" button in the top-right corner and complete the Internet Identity authentication flow.',
        expectedObservation: 'After successful login, you should see your username displayed and a "Logout" button. The app will prompt you to set up your profile if this is your first login.',
        panelReference: 'Header (all panels)',
    },
    {
        id: 'step-2',
        title: 'Explore the Portal Panel',
        action: 'Navigate to the "Portal" tab. Enter "patient1" in the Patient ID field and click "Search Patient".',
        expectedObservation: 'The Results panel below will show a SPARQL-like query that was generated (e.g., "SELECT * WHERE { <patient1> ?p ?o }"). The query history will update with this new entry.',
        panelReference: 'Portal tab',
    },
    {
        id: 'step-3',
        title: 'Query Department Members',
        action: 'In the Portal panel, select "cardiology" from the Department dropdown and click "Query Department".',
        expectedObservation: 'A new query appears in the Results panel showing members of the cardiology department. You should see entries like "doctor1" who is a member of cardiology.',
        panelReference: 'Portal tab',
    },
    {
        id: 'step-4',
        title: 'Use the Query Console',
        action: 'Navigate to the "Query Console" tab. Try one of the example queries by clicking on it, then click "Execute Query".',
        expectedObservation: 'The query executes and results appear below. The query is also added to the history table at the bottom, showing timestamp, query text, and status.',
        panelReference: 'Query Console tab',
    },
    {
        id: 'step-5',
        title: 'View the Graph/Triples',
        action: 'Navigate to the "Graph View" tab. Use the filter inputs to search for "patient1" in the Subject field.',
        expectedObservation: 'The table filters to show only triples where the subject is "patient1". You should see triples like "patient1 hasDiagnosis diabetes" and "patient1 hasAllergy penicillin".',
        panelReference: 'Graph View tab',
    },
    {
        id: 'step-6',
        title: 'Enable Inference',
        action: 'Navigate to the "Inference" tab. Toggle the "Include Inferred Facts" switch to ON.',
        expectedObservation: 'The "Inferred Triples" counter increases. The "Derived Facts" table appears below showing new triples that were inferred from the base data using ontology rules (R1, R2, R3).',
        panelReference: 'Inference tab',
    },
    {
        id: 'step-7',
        title: 'Observe Inference Impact on Graph View',
        action: 'With inference still enabled, navigate back to the "Graph View" tab.',
        expectedObservation: 'The triple count at the top increases. New inferred triples appear in the table with a "Derived" badge. For example, you might see "doctor1 canAccess patient1" derived from department membership rules.',
        panelReference: 'Graph View tab (with inference enabled)',
    },
    {
        id: 'step-8',
        title: 'Run Security Tests',
        action: 'Navigate to the "Security Tests" tab. Click "Run All Tests" to execute all six security tests.',
        expectedObservation: 'Each test runs and displays a PASS or FAIL badge. PASS means the security control worked correctly (the attack was blocked). The "Test Results Details" section below shows what each test attempted and whether it was blocked.',
        panelReference: 'Security Tests tab',
    },
    {
        id: 'step-9',
        title: 'Examine a Security Test in Detail',
        action: 'In the Security Tests panel, look at the "Test Results Details" section. Find the "SPARQL Injection - UNION Attack" test result.',
        expectedObservation: 'You should see: Expected: "Input validation should block UNION keyword", Actual: "Input was blocked (PASS)", and Details showing the exact error message from the validation layer.',
        panelReference: 'Security Tests tab',
    },
    {
        id: 'step-10',
        title: 'Review Inference Rules',
        action: 'Navigate back to the "Inference" tab. Expand each of the three inference rules (R1, R2, R3) in the accordion.',
        expectedObservation: 'Each rule shows its pattern (IF condition) and inference (THEN conclusion). For example, R1 states: IF someone is a memberOf a department, THEN they canAccess patients in that department.',
        panelReference: 'Inference tab',
    },
];
