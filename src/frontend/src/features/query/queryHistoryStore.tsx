import { createContext, useContext, useState, ReactNode } from 'react';

export interface QueryHistoryEntry {
    text: string;
    timestamp: number;
    status: 'success' | 'error' | 'pending';
    result: string;
}

interface QueryHistoryContextType {
    queries: QueryHistoryEntry[];
    addQuery: (query: QueryHistoryEntry) => void;
    clearHistory: () => void;
}

const QueryHistoryContext = createContext<QueryHistoryContextType | undefined>(undefined);

export function QueryHistoryProvider({ children }: { children: ReactNode }) {
    const [queries, setQueries] = useState<QueryHistoryEntry[]>([]);

    const addQuery = (query: QueryHistoryEntry) => {
        setQueries((prev) => [query, ...prev]);
    };

    const clearHistory = () => {
        setQueries([]);
    };

    return (
        <QueryHistoryContext.Provider value={{ queries, addQuery, clearHistory }}>{children}</QueryHistoryContext.Provider>
    );
}

export function useQueryHistory() {
    const context = useContext(QueryHistoryContext);
    if (!context) {
        throw new Error('useQueryHistory must be used within QueryHistoryProvider');
    }
    return context;
}
