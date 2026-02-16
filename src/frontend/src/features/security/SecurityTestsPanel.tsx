import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import PanelHelp from '../../components/PanelHelp';
import { SECURITY_TESTS, executeSecurityTest, type SecurityTestResult } from './securityTests';
import { Shield, Play, AlertTriangle, Info } from 'lucide-react';

export default function SecurityTestsPanel() {
    const [results, setResults] = useState<Map<string, SecurityTestResult>>(new Map());
    const [runningTest, setRunningTest] = useState<string | null>(null);

    const handleRunTest = async (testId: string) => {
        setRunningTest(testId);
        try {
            const result = await executeSecurityTest(testId);
            setResults((prev) => new Map(prev).set(testId, result));
        } finally {
            setRunningTest(null);
        }
    };

    const handleRunAll = async () => {
        for (const test of SECURITY_TESTS) {
            await handleRunTest(test.id);
        }
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="flex items-center gap-2">
                                <Shield className="h-5 w-5" />
                                Security Testing Suite
                                <PanelHelp
                                    title="Security Tests"
                                    description="These tests demonstrate common security vulnerabilities in semantic web applications. Each test attempts a specific attack pattern (SPARQL injection, unauthorized access, etc.) and shows whether the system blocks it. A 'PASS' means the security control worked correctly."
                                />
                            </CardTitle>
                            <CardDescription>Automated security vulnerability tests</CardDescription>
                        </div>
                        <Button onClick={handleRunAll} disabled={runningTest !== null}>
                            Run All Tests
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <Alert className="mb-4">
                        <AlertTriangle className="h-4 w-4" />
                        <AlertDescription>
                            These tests simulate real attack patterns. The system should block all malicious attempts. A passing
                            test means the security control is working correctly.
                        </AlertDescription>
                    </Alert>

                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Test</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {SECURITY_TESTS.map((test) => {
                                const result = results.get(test.id);
                                const isRunning = runningTest === test.id;

                                return (
                                    <TableRow key={test.id}>
                                        <TableCell>
                                            <div>
                                                <div className="font-medium">{test.name}</div>
                                                <div className="text-xs text-muted-foreground">{test.description}</div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="outline">{test.category}</Badge>
                                        </TableCell>
                                        <TableCell>
                                            {result ? (
                                                <Badge variant={result.passed ? 'default' : 'destructive'}>
                                                    {result.passed ? 'PASS' : 'FAIL'}
                                                </Badge>
                                            ) : (
                                                <Badge variant="secondary">Not Run</Badge>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => handleRunTest(test.id)}
                                                disabled={isRunning}
                                            >
                                                <Play className="h-3 w-3 mr-1" />
                                                {isRunning ? 'Running...' : 'Run'}
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {results.size > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle>Test Results Details</CardTitle>
                        <CardDescription>Detailed outcomes and explainability for executed security tests</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {Array.from(results.entries()).map(([testId, result]) => {
                            const test = SECURITY_TESTS.find((t) => t.id === testId);
                            if (!test) return null;

                            return (
                                <div
                                    key={testId}
                                    className={`p-4 rounded-lg border ${result.passed ? 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800' : 'bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800'}`}
                                >
                                    <div className="flex items-start justify-between mb-3">
                                        <div className="flex items-center gap-2">
                                            <Badge variant={result.passed ? 'default' : 'destructive'}>
                                                {result.passed ? 'PASS' : 'FAIL'}
                                            </Badge>
                                            <span className="font-semibold">{test.name}</span>
                                        </div>
                                    </div>

                                    <div className="space-y-2 text-sm mb-3">
                                        <div>
                                            <span className="font-medium">Expected:</span> {result.expected}
                                        </div>
                                        <div>
                                            <span className="font-medium">Actual:</span> {result.actual}
                                        </div>
                                        {result.details && (
                                            <div className="mt-2 p-2 bg-background/50 rounded font-mono text-xs">
                                                {result.details}
                                            </div>
                                        )}
                                    </div>

                                    {result.explainability && (
                                        <>
                                            <Separator className="my-3" />
                                            <div className="space-y-3">
                                                <div className="flex items-center gap-2 text-sm font-semibold">
                                                    <Info className="h-4 w-4" />
                                                    Explainability
                                                </div>

                                                <div className="grid gap-3 text-sm">
                                                    <div className="bg-background/50 p-3 rounded">
                                                        <p className="font-medium text-xs text-muted-foreground mb-1">
                                                            Attack Payload:
                                                        </p>
                                                        <p className="font-mono text-xs break-all">
                                                            {result.explainability.payload}
                                                        </p>
                                                    </div>

                                                    <div className="bg-background/50 p-3 rounded">
                                                        <p className="font-medium text-xs text-muted-foreground mb-1">
                                                            Expected Control:
                                                        </p>
                                                        <p className="text-xs">{result.explainability.expectedControl}</p>
                                                    </div>

                                                    <div className="bg-background/50 p-3 rounded">
                                                        <p className="font-medium text-xs text-muted-foreground mb-1">
                                                            Observed Outcome:
                                                        </p>
                                                        <p className="text-xs">{result.explainability.observedOutcome}</p>
                                                    </div>

                                                    <div className="bg-background/50 p-3 rounded">
                                                        <p className="font-medium text-xs text-muted-foreground mb-1">
                                                            Control Location:
                                                        </p>
                                                        <Badge variant="outline" className="text-xs">
                                                            {result.explainability.controlLocation === 'frontend-validation'
                                                                ? 'Frontend Validation'
                                                                : 'Backend Authorization'}
                                                        </Badge>
                                                    </div>

                                                    <div className="bg-background/50 p-3 rounded">
                                                        <p className="font-medium text-xs text-muted-foreground mb-1">
                                                            Evidence:
                                                        </p>
                                                        <p className="font-mono text-xs break-all">
                                                            {result.explainability.evidenceString}
                                                        </p>
                                                    </div>
                                                </div>

                                                {!result.passed && (
                                                    <Alert variant="destructive" className="mt-2">
                                                        <AlertTriangle className="h-4 w-4" />
                                                        <AlertDescription className="text-xs">
                                                            <strong>Vulnerability Detected:</strong> The{' '}
                                                            {result.explainability.controlLocation === 'frontend-validation'
                                                                ? 'frontend validation'
                                                                : 'backend authorization'}{' '}
                                                            control failed to block this attack. This indicates a security gap that
                                                            should be addressed.
                                                        </AlertDescription>
                                                    </Alert>
                                                )}
                                            </div>
                                        </>
                                    )}
                                </div>
                            );
                        })}
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
