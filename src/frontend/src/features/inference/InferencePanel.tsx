import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import PanelHelp from '../../components/PanelHelp';
import { useInference } from './InferenceProvider';
import { applyInferenceRules, INFERENCE_RULES } from './inferenceEngine';
import { useGetAllTriples } from '../../hooks/useQueries';
import { Lightbulb, Database, Info } from 'lucide-react';

export default function InferencePanel() {
    const { includeInferred, setIncludeInferred } = useInference();
    const { data: baseTriples, isLoading } = useGetAllTriples();

    if (isLoading) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Inference & Reasoning</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Loading triples...</p>
                </CardContent>
            </Card>
        );
    }

    const inferenceResult = baseTriples ? applyInferenceRules(baseTriples) : { derivedTriples: [], explanations: [] };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="flex items-center gap-2">
                                Inference & Reasoning
                                <PanelHelp
                                    title="Inference Engine"
                                    description="This panel demonstrates how ontology rules derive new facts from base triples. Toggle between base facts only and base + inferred facts to see the difference. Derived permissions show access rights that aren't explicitly stored but are inferred from rules."
                                />
                            </CardTitle>
                            <CardDescription>Ontology-based reasoning and derived facts</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    <Alert>
                        <Info className="h-4 w-4" />
                        <AlertDescription>
                            <strong>Example:</strong> When you enable inference, you'll see derived triples like "doctor1
                            canAccess patient1" (inferred from Rule R1 because both are members of the cardiology department).
                            This demonstrates how ontology rules can automatically derive access permissions from organizational
                            structure.
                        </AlertDescription>
                    </Alert>

                    <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                        <div className="flex items-center gap-3">
                            <Database className="h-5 w-5 text-muted-foreground" />
                            <div>
                                <Label htmlFor="inference-toggle" className="text-base font-semibold">
                                    Include Inferred Facts
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                    Toggle to view base facts only or base + inferred facts
                                </p>
                            </div>
                        </div>
                        <Switch id="inference-toggle" checked={includeInferred} onCheckedChange={setIncludeInferred} />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                        <Card>
                            <CardHeader className="pb-3">
                                <CardTitle className="text-sm">Base Triples</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{baseTriples?.length || 0}</div>
                                <p className="text-xs text-muted-foreground">Explicitly stored facts</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="pb-3">
                                <CardTitle className="text-sm flex items-center gap-2">
                                    <Lightbulb className="h-4 w-4" />
                                    Inferred Triples
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{inferenceResult.derivedTriples.length}</div>
                                <p className="text-xs text-muted-foreground">Derived from rules</p>
                            </CardContent>
                        </Card>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Inference Rules</CardTitle>
                    <CardDescription>Ontology rules used to derive new facts</CardDescription>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                        {INFERENCE_RULES.map((rule, idx) => (
                            <AccordionItem key={idx} value={`rule-${idx}`}>
                                <AccordionTrigger>
                                    <div className="flex items-center gap-2">
                                        <Badge variant="outline">{rule.id}</Badge>
                                        <span className="text-sm">{rule.name}</span>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent>
                                    <div className="space-y-2 pl-4">
                                        <p className="text-sm text-muted-foreground">{rule.description}</p>
                                        <div className="bg-muted p-3 rounded font-mono text-xs">
                                            <div className="text-muted-foreground mb-1">IF:</div>
                                            <div className="ml-2">{rule.pattern}</div>
                                            <div className="text-muted-foreground mt-2 mb-1">THEN:</div>
                                            <div className="ml-2">{rule.inference}</div>
                                        </div>
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </CardContent>
            </Card>

            {inferenceResult.derivedTriples.length > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle>Derived Facts</CardTitle>
                        <CardDescription>
                            Facts inferred from base triples using the rules above (e.g., "doctor1 canAccess patient1" derived
                            from department membership)
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Subject</TableHead>
                                    <TableHead>Predicate</TableHead>
                                    <TableHead>Object</TableHead>
                                    <TableHead>Rule</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {inferenceResult.derivedTriples.map((triple, idx) => {
                                    const explanation = inferenceResult.explanations.find((e) => e.derivedTriple === triple);
                                    return (
                                        <TableRow key={idx}>
                                            <TableCell className="font-mono text-xs">{triple.subject}</TableCell>
                                            <TableCell className="font-mono text-xs">{triple.predicate}</TableCell>
                                            <TableCell className="font-mono text-xs">{triple.obj}</TableCell>
                                            <TableCell>
                                                <Badge variant="secondary" className="text-xs">
                                                    {explanation?.ruleId || 'N/A'}
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
