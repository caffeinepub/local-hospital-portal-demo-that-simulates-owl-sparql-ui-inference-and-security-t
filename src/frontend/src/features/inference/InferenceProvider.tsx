import { createContext, useContext, useState, ReactNode } from 'react';

interface InferenceContextType {
    includeInferred: boolean;
    setIncludeInferred: (value: boolean) => void;
}

const InferenceContext = createContext<InferenceContextType | undefined>(undefined);

export function InferenceProvider({ children }: { children: ReactNode }) {
    const [includeInferred, setIncludeInferred] = useState(false);

    return (
        <InferenceContext.Provider value={{ includeInferred, setIncludeInferred }}>{children}</InferenceContext.Provider>
    );
}

export function useInference() {
    const context = useContext(InferenceContext);
    if (!context) {
        throw new Error('useInference must be used within InferenceProvider');
    }
    return context;
}
