import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import PanelHelp from '../../components/PanelHelp';
import { useQueryHistory } from '../query/queryHistoryStore';
import { useGetTriplesBySubject, useGetTriplesByPredicate, useGetDepartmentMembers } from '../../hooks/useQueries';
import { validateSparqlInput } from './inputValidation';
import { toast } from 'sonner';
import { Search, Users, Building2 } from 'lucide-react';

export default function PortalPanel() {
    const [patientId, setPatientId] = useState('');
    const [selectedDepartment, setSelectedDepartment] = useState('');
    const { addQuery } = useQueryHistory();

    const triplesBySubject = useGetTriplesBySubject();
    const triplesByPredicate = useGetTriplesByPredicate();
    const departmentMembers = useGetDepartmentMembers();

    const handlePatientLookup = async () => {
        const validation = validateSparqlInput(patientId);
        if (!validation.isValid) {
            toast.error(validation.error);
            addQuery({
                text: `SELECT * WHERE { <${patientId}> ?p ?o }`,
                timestamp: Date.now(),
                status: 'error',
                result: validation.error || 'Validation failed',
            });
            return;
        }

        const queryText = `SELECT * WHERE { <${patientId}> ?predicate ?object }`;
        addQuery({
            text: queryText,
            timestamp: Date.now(),
            status: 'pending',
            result: 'Executing...',
        });

        try {
            const result = await triplesBySubject.mutateAsync(patientId);
            addQuery({
                text: queryText,
                timestamp: Date.now(),
                status: 'success',
                result: `Found ${result.length} triples`,
            });
            toast.success(`Found ${result.length} triples for ${patientId}`);
        } catch (error: any) {
            addQuery({
                text: queryText,
                timestamp: Date.now(),
                status: 'error',
                result: error.message || 'Query failed',
            });
            toast.error(error.message || 'Query failed');
        }
    };

    const handleDepartmentLookup = async () => {
        if (!selectedDepartment) {
            toast.error('Please select a department');
            return;
        }

        const queryText = `SELECT ?member WHERE { ?member <memberOf> <${selectedDepartment}> }`;
        addQuery({
            text: queryText,
            timestamp: Date.now(),
            status: 'pending',
            result: 'Executing...',
        });

        try {
            const result = await departmentMembers.mutateAsync(selectedDepartment);
            addQuery({
                text: queryText,
                timestamp: Date.now(),
                status: 'success',
                result: `Found ${result.length} members`,
            });
            toast.success(`Found ${result.length} members in ${selectedDepartment}`);
        } catch (error: any) {
            addQuery({
                text: queryText,
                timestamp: Date.now(),
                status: 'error',
                result: error.message || 'Query failed',
            });
            toast.error(error.message || 'Query failed');
        }
    };

    const handleDiagnosisLookup = async () => {
        const queryText = `SELECT ?subject WHERE { ?subject <hasDiagnosis> ?diagnosis }`;
        addQuery({
            text: queryText,
            timestamp: Date.now(),
            status: 'pending',
            result: 'Executing...',
        });

        try {
            const result = await triplesByPredicate.mutateAsync('hasDiagnosis');
            addQuery({
                text: queryText,
                timestamp: Date.now(),
                status: 'success',
                result: `Found ${result.length} diagnoses`,
            });
            toast.success(`Found ${result.length} diagnosis records`);
        } catch (error: any) {
            addQuery({
                text: queryText,
                timestamp: Date.now(),
                status: 'error',
                result: error.message || 'Query failed',
            });
            toast.error(error.message || 'Query failed');
        }
    };

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle className="flex items-center gap-2">
                            Hospital Portal
                            <PanelHelp
                                title="Portal Actions"
                                description="Each UI action generates a SPARQL-like query that is executed against the RDF triplestore. Results are displayed in the Results panel below and logged in the Query Console."
                            />
                        </CardTitle>
                        <CardDescription>Perform common hospital data queries</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="patientId">Patient Lookup</Label>
                            <div className="flex gap-2">
                                <Input
                                    id="patientId"
                                    placeholder="e.g., patient1"
                                    value={patientId}
                                    onChange={(e) => setPatientId(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            handlePatientLookup();
                                        }
                                    }}
                                />
                                <Button onClick={handlePatientLookup} disabled={triplesBySubject.isPending}>
                                    <Search className="h-4 w-4 mr-2" />
                                    {triplesBySubject.isPending ? 'Searching...' : 'Search'}
                                </Button>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Queries all triples where the patient is the subject
                            </p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="department">Department Members</Label>
                            <div className="flex gap-2">
                                <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                                    <SelectTrigger id="department">
                                        <SelectValue placeholder="Select department" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="cardiology">Cardiology</SelectItem>
                                        <SelectItem value="oncology">Oncology</SelectItem>
                                        <SelectItem value="neurology">Neurology</SelectItem>
                                        <SelectItem value="emergency">Emergency</SelectItem>
                                    </SelectContent>
                                </Select>
                                <Button onClick={handleDepartmentLookup} disabled={departmentMembers.isPending}>
                                    <Building2 className="h-4 w-4 mr-2" />
                                    {departmentMembers.isPending ? 'Loading...' : 'Query'}
                                </Button>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Finds all staff members in the selected department
                            </p>
                        </div>
                    </div>
                </div>

                <div className="pt-4 border-t">
                    <Button onClick={handleDiagnosisLookup} disabled={triplesByPredicate.isPending} variant="outline">
                        <Users className="h-4 w-4 mr-2" />
                        {triplesByPredicate.isPending ? 'Loading...' : 'View All Diagnoses'}
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
