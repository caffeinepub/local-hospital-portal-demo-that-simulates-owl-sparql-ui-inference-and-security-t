import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useGetCallerUserProfile, useSaveCallerUserProfile } from '../../hooks/useQueries';
import { Role } from '../../backend';
import { toast } from 'sonner';

export default function ProfileSetupDialog() {
    const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
    const saveProfile = useSaveCallerUserProfile();
    const [username, setUsername] = useState('');

    const showDialog = isFetched && userProfile === null && !profileLoading;

    const handleSave = async () => {
        if (!username.trim()) {
            toast.error('Please enter a username');
            return;
        }

        try {
            await saveProfile.mutateAsync({
                username: username.trim(),
                role: Role.user,
            });
            toast.success('Profile created successfully!');
        } catch (error) {
            toast.error('Failed to create profile');
            console.error(error);
        }
    };

    return (
        <Dialog open={showDialog}>
            <DialogContent className="sm:max-w-md" onPointerDownOutside={(e) => e.preventDefault()}>
                <DialogHeader>
                    <DialogTitle>Welcome to Hospital Portal Demo</DialogTitle>
                    <DialogDescription>Please set up your profile to continue</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="username">Username</Label>
                        <Input
                            id="username"
                            placeholder="Enter your username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    handleSave();
                                }
                            }}
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button onClick={handleSave} disabled={saveProfile.isPending || !username.trim()}>
                        {saveProfile.isPending ? 'Creating...' : 'Create Profile'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
