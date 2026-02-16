import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import BrandHeader from './components/BrandHeader';
import AuthGate from './features/session/AuthGate';
import ProfileSetupDialog from './features/session/ProfileSetupDialog';
import PortalPanel from './features/portal/PortalPanel';
import ResultsPanel from './features/results/ResultsPanel';
import QueryPanel from './features/query/QueryPanel';
import InferencePanel from './features/inference/InferencePanel';
import SecurityTestsPanel from './features/security/SecurityTestsPanel';
import GraphTriplesView from './features/graph/GraphTriplesView';
import GuidedLabPanel from './features/guidedLab/GuidedLabPanel';
import { QueryHistoryProvider } from './features/query/queryHistoryStore';
import { InferenceProvider } from './features/inference/InferenceProvider';
import { SiFacebook, SiX, SiLinkedin } from 'react-icons/si';
import { Heart } from 'lucide-react';

function App() {
    return (
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <TooltipProvider>
                <QueryHistoryProvider>
                    <InferenceProvider>
                        <AuthGate>
                            <ProfileSetupDialog />
                            <div className="min-h-screen bg-background">
                                <BrandHeader />
                                <main className="container mx-auto px-4 py-6 space-y-6">
                                    <Tabs defaultValue="guided-lab" className="w-full">
                                        <TabsList className="grid w-full grid-cols-6 mb-6">
                                            <TabsTrigger value="guided-lab">Guided Lab</TabsTrigger>
                                            <TabsTrigger value="portal">Portal</TabsTrigger>
                                            <TabsTrigger value="query">Query Console</TabsTrigger>
                                            <TabsTrigger value="inference">Inference</TabsTrigger>
                                            <TabsTrigger value="security">Security Tests</TabsTrigger>
                                            <TabsTrigger value="graph">Graph View</TabsTrigger>
                                        </TabsList>

                                        <TabsContent value="guided-lab">
                                            <GuidedLabPanel />
                                        </TabsContent>

                                        <TabsContent value="portal" className="space-y-6">
                                            <PortalPanel />
                                            <ResultsPanel />
                                        </TabsContent>

                                        <TabsContent value="query">
                                            <QueryPanel />
                                        </TabsContent>

                                        <TabsContent value="inference">
                                            <InferencePanel />
                                        </TabsContent>

                                        <TabsContent value="security">
                                            <SecurityTestsPanel />
                                        </TabsContent>

                                        <TabsContent value="graph">
                                            <GraphTriplesView />
                                        </TabsContent>
                                    </Tabs>
                                </main>

                                <footer className="border-t mt-12 py-6 bg-card">
                                    <div className="container mx-auto px-4">
                                        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                                            <div className="text-sm text-muted-foreground">
                                                © {new Date().getFullYear()} Hospital Portal Demo. Built with{' '}
                                                <Heart className="inline h-4 w-4 text-red-500 fill-red-500" /> using{' '}
                                                <a
                                                    href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-primary hover:underline"
                                                >
                                                    caffeine.ai
                                                </a>
                                            </div>
                                            <div className="flex gap-4">
                                                <a
                                                    href="#"
                                                    className="text-muted-foreground hover:text-foreground transition-colors"
                                                    aria-label="Facebook"
                                                >
                                                    <SiFacebook className="h-5 w-5" />
                                                </a>
                                                <a
                                                    href="#"
                                                    className="text-muted-foreground hover:text-foreground transition-colors"
                                                    aria-label="X (Twitter)"
                                                >
                                                    <SiX className="h-5 w-5" />
                                                </a>
                                                <a
                                                    href="#"
                                                    className="text-muted-foreground hover:text-foreground transition-colors"
                                                    aria-label="LinkedIn"
                                                >
                                                    <SiLinkedin className="h-5 w-5" />
                                                </a>
                                            </div>
                                        </div>
                                        <div className="mt-4 text-center text-xs text-muted-foreground">
                                            <p>
                                                This is a demonstration application for educational purposes. It simulates semantic web
                                                concepts including SPARQL queries, OWL inference, and security testing.
                                            </p>
                                        </div>
                                    </div>
                                </footer>
                            </div>
                        </AuthGate>
                        <Toaster />
                    </InferenceProvider>
                </QueryHistoryProvider>
            </TooltipProvider>
        </ThemeProvider>
    );
}

export default App;
