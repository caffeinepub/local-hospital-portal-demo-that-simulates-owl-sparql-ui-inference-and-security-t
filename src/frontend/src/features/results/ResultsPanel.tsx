import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useQueryHistory } from '../query/queryHistoryStore';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, XCircle, Clock } from 'lucide-react';

export default function ResultsPanel() {
    const { queries } = useQueryHistory();

    const latestQuery = queries[0];

    if (!latestQuery) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Results</CardTitle>
                    <CardDescription>Query results will appear here</CardDescription>
                </CardHeader>
                <CardContent>
                    <Alert>
                        <AlertDescription>No queries executed yet. Use the portal actions above to get started.</AlertDescription>
                    </Alert>
                </CardContent>
            </Card>
        );
    }

    const statusConfig = {
        success: { icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50 dark:bg-green-950' },
        error: { icon: XCircle, color: 'text-red-600', bg: 'bg-red-50 dark:bg-red-950' },
        pending: { icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-50 dark:bg-yellow-950' },
    };

    const config = statusConfig[latestQuery.status];
    const Icon = config.icon;

    return (
        <Card>
            <CardHeader>
                <CardTitle>Latest Query Results</CardTitle>
                <CardDescription>Most recent query execution details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className={`p-4 rounded-lg ${config.bg}`}>
                    <div className="flex items-start gap-3">
                        <Icon className={`h-5 w-5 mt-0.5 ${config.color}`} />
                        <div className="flex-1 space-y-2">
                            <div className="flex items-center justify-between">
                                <Badge variant={latestQuery.status === 'success' ? 'default' : 'destructive'}>
                                    {latestQuery.status.toUpperCase()}
                                </Badge>
                                <span className="text-xs text-muted-foreground">
                                    {new Date(latestQuery.timestamp).toLocaleTimeString()}
                                </span>
                            </div>
                            <pre className="text-xs font-mono bg-background/50 p-2 rounded overflow-x-auto">
                                {latestQuery.text}
                            </pre>
                            <p className="text-sm">{latestQuery.result}</p>
                        </div>
                    </div>
                </div>

                {queries.length > 1 && (
                    <div className="pt-4 border-t">
                        <h4 className="text-sm font-semibold mb-3">Recent Queries</h4>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Time</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Result</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {queries.slice(1, 6).map((query, idx) => (
                                    <TableRow key={idx}>
                                        <TableCell className="text-xs">
                                            {new Date(query.timestamp).toLocaleTimeString()}
                                        </TableCell>
                                        <TableCell>
                                            <Badge
                                                variant={query.status === 'success' ? 'secondary' : 'outline'}
                                                className="text-xs"
                                            >
                                                {query.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-xs">{query.result}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
