import { Info } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface PanelHelpProps {
    title: string;
    description: string;
    inline?: boolean;
}

export default function PanelHelp({ title, description, inline = false }: PanelHelpProps) {
    if (inline) {
        return (
            <Alert className="mb-4">
                <Info className="h-4 w-4" />
                <AlertDescription>
                    <strong>{title}:</strong> {description}
                </AlertDescription>
            </Alert>
        );
    }

    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <button className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors">
                    <Info className="h-4 w-4" />
                </button>
            </TooltipTrigger>
            <TooltipContent className="max-w-sm">
                <p className="font-semibold mb-1">{title}</p>
                <p className="text-sm">{description}</p>
            </TooltipContent>
        </Tooltip>
    );
}
