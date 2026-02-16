import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, FileText, Code } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function ArtifactsSection() {
    const handleDownload = (filename: string) => {
        const link = document.createElement('a');
        link.href = `/artifacts/${filename}`;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <FileText className="h-5 w-5" />
                        Downloadable Artifacts
                    </CardTitle>
                    <CardDescription>
                        Sample OWL and Turtle files for use with Protégé and SPARQL tools
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Alert>
                        <AlertDescription>
                            These files contain the same conceptual model used in this demo application. You can open them in
                            Protégé to explore the ontology structure or query them with SPARQL tools.
                        </AlertDescription>
                    </Alert>

                    <div className="grid md:grid-cols-2 gap-4">
                        <Card>
                            <CardHeader className="pb-3">
                                <CardTitle className="text-sm flex items-center gap-2">
                                    <Code className="h-4 w-4" />
                                    hospital-demo.ttl
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <p className="text-xs text-muted-foreground">
                                    Turtle (TTL) format containing sample triples for patients, staff, departments, and
                                    diagnoses.
                                </p>
                                <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleDownload('hospital-demo.ttl')}
                                    className="w-full"
                                >
                                    <Download className="h-3 w-3 mr-2" />
                                    Download TTL
                                </Button>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="pb-3">
                                <CardTitle className="text-sm flex items-center gap-2">
                                    <Code className="h-4 w-4" />
                                    hospital-demo.owl
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <p className="text-xs text-muted-foreground">
                                    OWL format defining the ontology classes, properties, and axioms for the hospital domain.
                                </p>
                                <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleDownload('hospital-demo.owl')}
                                    className="w-full"
                                >
                                    <Download className="h-3 w-3 mr-2" />
                                    Download OWL
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Using the Artifacts</CardTitle>
                    <CardDescription>Instructions for Protégé and SPARQL queries</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <h3 className="font-semibold mb-2">Opening in Protégé</h3>
                        <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
                            <li>Download and install Protégé from https://protege.stanford.edu/</li>
                            <li>Launch Protégé and select "File" → "Open"</li>
                            <li>Navigate to the downloaded .owl or .ttl file</li>
                            <li>Explore the "Classes" tab to see the ontology hierarchy (Patient, Staff, Department, etc.)</li>
                            <li>
                                Explore the "Object Properties" tab to see relationships (memberOf, canAccess, hasDiagnosis,
                                etc.)
                            </li>
                            <li>Use the "Individuals" tab to see specific instances (patient1, doctor1, etc.)</li>
                            <li>Run the reasoner (Pellet or HermiT) to see inferred relationships</li>
                        </ol>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-2">Example SPARQL Queries</h3>
                        <div className="space-y-3">
                            <div className="bg-muted p-3 rounded">
                                <p className="text-xs font-semibold mb-1">Query 1: Find all patients</p>
                                <pre className="text-xs font-mono">
                                    {`SELECT ?patient WHERE {
  ?patient rdf:type :Patient .
}`}
                                </pre>
                            </div>

                            <div className="bg-muted p-3 rounded">
                                <p className="text-xs font-semibold mb-1">Query 2: Find all staff in cardiology</p>
                                <pre className="text-xs font-mono">
                                    {`SELECT ?staff WHERE {
  ?staff :memberOf :cardiology .
}`}
                                </pre>
                            </div>

                            <div className="bg-muted p-3 rounded">
                                <p className="text-xs font-semibold mb-1">Query 3: Find all diagnoses for a patient</p>
                                <pre className="text-xs font-mono">
                                    {`SELECT ?diagnosis WHERE {
  :patient1 :hasDiagnosis ?diagnosis .
}`}
                                </pre>
                            </div>

                            <div className="bg-muted p-3 rounded">
                                <p className="text-xs font-semibold mb-1">Query 4: Find who can access a patient</p>
                                <pre className="text-xs font-mono">
                                    {`SELECT ?staff WHERE {
  ?staff :canAccess :patient1 .
}`}
                                </pre>
                            </div>

                            <div className="bg-muted p-3 rounded">
                                <p className="text-xs font-semibold mb-1">Query 5: Find sensitive triples</p>
                                <pre className="text-xs font-mono">
                                    {`SELECT ?s ?p ?o WHERE {
  ?s ?p ?o .
  ?triple :sensitive true .
}`}
                                </pre>
                            </div>
                        </div>
                    </div>

                    <Alert>
                        <AlertDescription>
                            <strong>Note:</strong> The SPARQL queries above use the conceptual model from this demo. Actual
                            query syntax may vary depending on your SPARQL endpoint and namespace prefixes. Adjust the
                            prefixes and URIs as needed for your environment.
                        </AlertDescription>
                    </Alert>
                </CardContent>
            </Card>
        </div>
    );
}
