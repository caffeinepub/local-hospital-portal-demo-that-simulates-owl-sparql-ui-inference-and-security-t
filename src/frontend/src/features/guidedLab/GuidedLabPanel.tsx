import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { BookOpen, GraduationCap, Target, CheckCircle2, AlertTriangle, Lightbulb } from 'lucide-react';
import { WALKTHROUGH_STEPS } from './walkthroughSteps';
import { LAB_MODULES } from './labModules';
import ArtifactsSection from './ArtifactsSection';

export default function GuidedLabPanel() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <GraduationCap className="h-6 w-6" />
                        Guided Learning Lab
                    </CardTitle>
                    <CardDescription>
                        Step-by-step walkthrough and hands-on lab modules for learning OWL/OBO security testing
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Alert>
                        <BookOpen className="h-4 w-4" />
                        <AlertDescription>
                            This guided lab will teach you how to identify and test security vulnerabilities in semantic web
                            applications. Follow the walkthrough to get familiar with the app, then complete the lab modules to
                            practice real security testing techniques.
                        </AlertDescription>
                    </Alert>
                </CardContent>
            </Card>

            <Tabs defaultValue="walkthrough" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="walkthrough">Walkthrough</TabsTrigger>
                    <TabsTrigger value="labs">Lab Modules</TabsTrigger>
                    <TabsTrigger value="artifacts">Artifacts</TabsTrigger>
                </TabsList>

                <TabsContent value="walkthrough" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <CheckCircle2 className="h-5 w-5" />
                                Getting Started Walkthrough
                            </CardTitle>
                            <CardDescription>
                                Follow these steps to explore all features of the application
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Accordion type="single" collapsible className="w-full">
                                {WALKTHROUGH_STEPS.map((step, idx) => (
                                    <AccordionItem key={step.id} value={step.id}>
                                        <AccordionTrigger>
                                            <div className="flex items-center gap-3">
                                                <Badge variant="outline">Step {idx + 1}</Badge>
                                                <span className="text-sm font-medium">{step.title}</span>
                                            </div>
                                        </AccordionTrigger>
                                        <AccordionContent>
                                            <div className="space-y-3 pl-4">
                                                <div>
                                                    <p className="text-xs font-semibold text-muted-foreground mb-1">
                                                        ACTION:
                                                    </p>
                                                    <p className="text-sm">{step.action}</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs font-semibold text-muted-foreground mb-1">
                                                        WHAT YOU SHOULD OBSERVE:
                                                    </p>
                                                    <p className="text-sm">{step.expectedObservation}</p>
                                                </div>
                                                <div>
                                                    <Badge variant="secondary" className="text-xs">
                                                        {step.panelReference}
                                                    </Badge>
                                                </div>
                                            </div>
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="labs" className="space-y-4">
                    {LAB_MODULES.map((lab) => (
                        <Card key={lab.id}>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Target className="h-5 w-5" />
                                    {lab.title}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <h3 className="font-semibold text-sm mb-2 flex items-center gap-2">
                                        <Target className="h-4 w-4" />
                                        Objective
                                    </h3>
                                    <p className="text-sm text-muted-foreground">{lab.objective}</p>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-sm mb-2 flex items-center gap-2">
                                        <CheckCircle2 className="h-4 w-4" />
                                        Prerequisites
                                    </h3>
                                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                                        {lab.prerequisites.map((prereq, idx) => (
                                            <li key={idx}>{prereq}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-sm mb-2 flex items-center gap-2">
                                        <BookOpen className="h-4 w-4" />
                                        Procedure
                                    </h3>
                                    <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
                                        {lab.procedure.map((step, idx) => (
                                            <li key={idx} className="ml-2">
                                                {step}
                                            </li>
                                        ))}
                                    </ol>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-sm mb-2 flex items-center gap-2">
                                        <AlertTriangle className="h-4 w-4" />
                                        Detection Signals
                                    </h3>
                                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                                        {lab.signals.map((signal, idx) => (
                                            <li key={idx}>{signal}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="bg-muted p-4 rounded-lg">
                                    <h3 className="font-semibold text-sm mb-2 flex items-center gap-2">
                                        <Lightbulb className="h-4 w-4" />
                                        Technique Explanation
                                    </h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        {lab.techniqueExplanation}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </TabsContent>

                <TabsContent value="artifacts">
                    <ArtifactsSection />
                </TabsContent>
            </Tabs>
        </div>
    );
}
