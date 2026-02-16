import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useQueryClient } from '@tanstack/react-query';
import RoleBadge from '../features/session/RoleBadge';
import { Activity, LogOut, LogIn } from 'lucide-react';

export default function BrandHeader() {
    const { login, clear, loginStatus, identity } = useInternetIdentity();
    const queryClient = useQueryClient();
    const [logoError, setLogoError] = useState(false);
    const [bannerError, setBannerError] = useState(false);

    const isAuthenticated = !!identity;
    const disabled = loginStatus === 'logging-in';

    const handleAuth = async () => {
        if (isAuthenticated) {
            await clear();
            queryClient.clear();
        } else {
            try {
                await login();
            } catch (error: any) {
                console.error('Login error:', error);
                if (error.message === 'User is already authenticated') {
                    await clear();
                    setTimeout(() => login(), 300);
                }
            }
        }
    };

    return (
        <header className="border-b bg-card shadow-sm">
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                        {!logoError ? (
                            <img
                                src="/assets/generated/hospital-logo.dim_256x256.png"
                                alt="Hospital Portal Logo"
                                className="h-12 w-12 object-contain"
                                onError={() => setLogoError(true)}
                            />
                        ) : (
                            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                                <Activity className="h-6 w-6 text-primary" />
                            </div>
                        )}
                        <div>
                            <h1 className="text-2xl font-bold text-foreground">Hospital Portal Demo</h1>
                            <p className="text-sm text-muted-foreground">Semantic Web & SPARQL Security Testing</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        {isAuthenticated && <RoleBadge />}
                        <Button onClick={handleAuth} disabled={disabled} variant={isAuthenticated ? 'outline' : 'default'}>
                            {loginStatus === 'logging-in' ? (
                                'Logging in...'
                            ) : isAuthenticated ? (
                                <>
                                    <LogOut className="mr-2 h-4 w-4" />
                                    Logout
                                </>
                            ) : (
                                <>
                                    <LogIn className="mr-2 h-4 w-4" />
                                    Login
                                </>
                            )}
                        </Button>
                    </div>
                </div>
                {!bannerError ? (
                    <img
                        src="/assets/generated/portal-banner.dim_1600x400.png"
                        alt="Hospital Portal Banner"
                        className="w-full h-24 object-cover rounded-lg"
                        onError={() => setBannerError(true)}
                    />
                ) : (
                    <Card className="w-full h-24 bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 flex items-center justify-center">
                        <p className="text-sm text-muted-foreground">Healthcare Data Management & Security</p>
                    </Card>
                )}
            </div>
            <Separator />
        </header>
    );
}
