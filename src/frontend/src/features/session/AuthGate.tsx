import { ReactNode } from 'react';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, Lock } from 'lucide-react';

interface AuthGateProps {
    children: ReactNode;
}

export default function AuthGate({ children }: AuthGateProps) {
    const { identity, login, loginStatus, isInitializing } = useInternetIdentity();

    if (isInitializing) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <Card className="w-full max-w-md">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Shield className="h-5 w-5 animate-pulse" />
                            Initializing...
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">Loading authentication system...</p>
                    </CardContent>
                </Card>
            </div>
        );
    }

    if (!identity) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <Card className="w-full max-w-md">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Lock className="h-5 w-5" />
                            Authentication Required
                        </CardTitle>
                        <CardDescription>
                            Please log in with Internet Identity to access the Hospital Portal Demo
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground">
                            This demo requires authentication to demonstrate role-based access control and secure SPARQL query
                            execution.
                        </p>
                        <Button onClick={login} disabled={loginStatus === 'logging-in'} className="w-full" size="lg">
                            {loginStatus === 'logging-in' ? 'Logging in...' : 'Login with Internet Identity'}
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return <>{children}</>;
}
