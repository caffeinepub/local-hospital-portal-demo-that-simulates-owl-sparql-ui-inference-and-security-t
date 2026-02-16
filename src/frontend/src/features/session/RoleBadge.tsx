import { Badge } from '@/components/ui/badge';
import { useGetCallerUserRole, useGetCallerUserProfile } from '../../hooks/useQueries';
import { UserRole } from '../../backend';
import { Shield, User, UserX } from 'lucide-react';

export default function RoleBadge() {
    const { data: role, isLoading: roleLoading } = useGetCallerUserRole();
    const { data: profile } = useGetCallerUserProfile();

    if (roleLoading || !role) {
        return null;
    }

    const roleConfig: Record<UserRole, { icon: typeof Shield; variant: 'default' | 'secondary' | 'outline'; label: string }> = {
        [UserRole.admin]: { icon: Shield, variant: 'default', label: 'Admin' },
        [UserRole.user]: { icon: User, variant: 'secondary', label: 'User' },
        [UserRole.guest]: { icon: UserX, variant: 'outline', label: 'Guest' },
    };

    const config = roleConfig[role];
    const Icon = config.icon;

    return (
        <div className="flex items-center gap-2">
            {profile && <span className="text-sm text-muted-foreground">{profile.username}</span>}
            <Badge variant={config.variant} className="gap-1">
                <Icon className="h-3 w-3" />
                {config.label}
            </Badge>
        </div>
    );
}
