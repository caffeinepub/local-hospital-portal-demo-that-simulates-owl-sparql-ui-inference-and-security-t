import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import PanelHelp from '../../components/PanelHelp';
import { useQueryHistory } from './queryHistoryStore';
import { useQueryTriples } from '../../hooks/useQueries';
import { toast } from 'sonner';
import { Play, History } from 'lucide-react';

export default function QueryPanel() {
    const [customQuery, setCustomQuery] = useState('');
    const { queries, addQuery } = useQueryHistory();
    const queryTriples = useQueryTriples();

    const handleExecuteQuery = async () => {
        if (!customQuery.trim()) {
            toast.error('Please enter a query');
            return;
        }

        addQuery({
            text: customQuery,
            timestamp: Date.now(),
            status: 'pending',
            result: 'Executing...',
        });

        try {
            const result = await queryTriples.mutateAsync(customQuery);
            addQuery({
                text: customQuery,
                timestamp: Date.now(),
                status: 'success',
                result: `Returned ${result.length} triples`,
            });
            toast.success(`Query executed successfully: ${result.length} results`);
        } catch (error: any) {
            addQuery({
                text: customQuery,
                timestamp: Date.now(),
                status: 'error',
                result: error.message || 'Query execution failed',
            });
            toast.error(error.message || 'Query execution failed');
        }
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="flex items-center gap-2">
                                SPARQL Query Console
                                <PanelHelp
                                    title="Query Console"
                                    description="Enter SPARQL-like queries to execute against the RDF triplestore. The backend will process your query and return matching triples. All queries are logged in the history below."
                                />
                            </CardTitle>
                            <CardDescription>Execute custom SPARQL-like queries</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Textarea
                            placeholder="SELECT ?s ?p ?o WHERE { ?s ?p ?o }"
                            value={customQuery}
                            onChange={(e) => setCustomQuery(e.target.value)}
                            className="font-mono text-sm min-h-[120px]"
                        />
                        <div className="flex gap-2">
                            <Button onClick={handleExecuteQuery} disabled={queryTriples.isPending}>
                                <Play className="h-4 w-4 mr-2" />
                                {queryTriples.isPending ? 'Executing...' : 'Execute Query'}
                            </Button>
                            <Button variant="outline" onClick={() => setCustomQuery('')}>
                                Clear
                            </Button>
                        </div>
                    </div>

                    <div className="pt-4 border-t">
                        <p className="text-xs text-muted-foreground mb-2">Example queries:</p>
                        <div className="space-y-1">
                            <button
                                onClick={() => setCustomQuery('SELECT * WHERE { <patient1> ?p ?o }')}
                                className="block text-xs font-mono text-primary hover:underline"
                            >
                                SELECT * WHERE {'{ <patient1> ?p ?o }'}
                            </button>
                            <button
                                onClick={() => setCustomQuery('SELECT * WHERE { ?s <memberOf> <cardiology> }')}
                                className="block text-xs font-mono text-primary hover:underline"
                            >
                                SELECT * WHERE {'{ ?s <memberOf> <cardiology> }'}
                            </button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <History className="h-5 w-5" />
                        Query History
                    </CardTitle>
                    <CardDescription>Most recent queries (newest first)</CardDescription>
                </CardHeader>
                <CardContent>
                    {queries.length === 0 ? (
                        <p className="text-sm text-muted-foreground text-center py-8">No queries executed yet</p>
                    ) : (
                        <ScrollArea className="h-[400px]">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Time</TableHead>
                                        <TableHead>Query</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Result</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {queries.map((query, idx) => (
                                        <TableRow key={idx}>
                                            <TableCell className="text-xs whitespace-nowrap">
                                                {new Date(query.timestamp).toLocaleTimeString()}
                                            </TableCell>
                                            <TableCell className="font-mono text-xs max-w-md truncate">{query.text}</TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant={
                                                        query.status === 'success'
                                                            ? 'default'
                                                            : query.status === 'error'
                                                              ? 'destructive'
                                                              : 'secondary'
                                                    }
                                                >
                                                    {query.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-xs">{query.result}</TableCell>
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
