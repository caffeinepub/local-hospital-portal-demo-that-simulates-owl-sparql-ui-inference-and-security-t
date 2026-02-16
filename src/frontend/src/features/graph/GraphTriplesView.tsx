import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import PanelHelp from '../../components/PanelHelp';
import { useCurrentDataset } from './useCurrentDataset';
import { filterTriples } from './tripleFilters';
import { Network, Filter } from 'lucide-react';

export default function GraphTriplesView() {
    const { triples, isLoading, includeInferred } = useCurrentDataset();
    const [subjectFilter, setSubjectFilter] = useState('');
    const [predicateFilter, setPredicateFilter] = useState('');
    const [objectFilter, setObjectFilter] = useState('');

    if (isLoading) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Graph / Triples View</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Loading triples...</p>
                </CardContent>
            </Card>
        );
    }

    const filteredTriples = filterTriples(triples, subjectFilter, predicateFilter, objectFilter);

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="flex items-center gap-2">
                                <Network className="h-5 w-5" />
                                Graph / Triples View
                                <PanelHelp
                                    title="Triples View"
                                    description="This view displays the RDF triples in the dataset. Each triple represents a fact in subject-predicate-object form. Use the filters to search for specific entities or relationships. The view respects the inference toggle - when enabled, you'll see both base and inferred triples."
                                />
                            </CardTitle>
                            <CardDescription>
                                {includeInferred ? 'Base + Inferred Triples' : 'Base Triples Only'} ({filteredTriples.length}{' '}
                                of {triples.length})
                            </CardDescription>
                        </div>
                        <Badge variant={includeInferred ? 'default' : 'secondary'}>
                            {includeInferred ? 'With Inference' : 'Base Only'}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-3 gap-4 p-4 bg-muted rounded-lg">
                        <div className="space-y-2">
                            <Label htmlFor="subject-filter" className="flex items-center gap-2">
                                <Filter className="h-3 w-3" />
                                Subject Filter
                            </Label>
                            <Input
                                id="subject-filter"
                                placeholder="Filter by subject..."
                                value={subjectFilter}
                                onChange={(e) => setSubjectFilter(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="predicate-filter" className="flex items-center gap-2">
                                <Filter className="h-3 w-3" />
                                Predicate Filter
                            </Label>
                            <Input
                                id="predicate-filter"
                                placeholder="Filter by predicate..."
                                value={predicateFilter}
                                onChange={(e) => setPredicateFilter(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="object-filter" className="flex items-center gap-2">
                                <Filter className="h-3 w-3" />
                                Object Filter
                            </Label>
                            <Input
                                id="object-filter"
                                placeholder="Filter by object..."
                                value={objectFilter}
                                onChange={(e) => setObjectFilter(e.target.value)}
                            />
                        </div>
                    </div>

                    {filteredTriples.length === 0 ? (
                        <div className="text-center py-12 text-muted-foreground">
                            <Network className="h-12 w-12 mx-auto mb-4 opacity-50" />
                            <p>No triples match your filters</p>
                        </div>
                    ) : (
                        <ScrollArea className="h-[600px] rounded-md border">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[30%]">Subject</TableHead>
                                        <TableHead className="w-[30%]">Predicate</TableHead>
                                        <TableHead className="w-[30%]">Object</TableHead>
                                        <TableHead className="w-[10%]">Type</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredTriples.map((triple, idx) => (
                                        <TableRow key={idx}>
                                            <TableCell className="font-mono text-xs">{triple.subject}</TableCell>
                                            <TableCell className="font-mono text-xs">{triple.predicate}</TableCell>
                                            <TableCell className="font-mono text-xs">{triple.obj}</TableCell>
                                            <TableCell>
                                                <Badge variant={triple.isInferred ? 'default' : 'outline'} className="text-xs">
                                                    {triple.isInferred ? 'Inferred' : 'Base'}
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </ScrollArea>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
