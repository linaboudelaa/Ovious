
"use client";

import { AppLayout } from '@/components/app-layout';
import { useUser } from '@/hooks/use-user';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getInitials } from '@/lib/utils';

// This forces the page to be rendered dynamically on the server at request time.
export const dynamic = 'force-dynamic';

export default function ProfilePage() {
    const { user } = useUser();

    if (!user) {
        return (
            <AppLayout>
                <div className="space-y-4 mb-8">
                    <Skeleton className="h-10 w-1/3" />
                </div>
                <Card>
                    <CardHeader>
                        <Skeleton className="h-8 w-1/4" />
                        <Skeleton className="h-4 w-1/2" />
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center space-x-4">
                            <Skeleton className="h-24 w-24 rounded-full" />
                            <div className="space-y-2">
                                <Skeleton className="h-6 w-48" />
                                <Skeleton className="h-6 w-32" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </AppLayout>
        )
    }

    return (
        <AppLayout>
            <div className="space-y-2 mb-8">
                <h1 className="text-3xl font-bold font-headline">Manage Profile</h1>
                <p className="text-muted-foreground">
                    View your account details below.
                </p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Your Information</CardTitle>
                    <CardDescription>
                        This information is managed by your Google account.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center space-x-4">
                        <Avatar className="h-24 w-24">
                            <AvatarImage src={user.picture} alt={user.name} />
                            <AvatarFallback className="text-3xl">
                                {getInitials(user.name)}
                            </AvatarFallback>
                        </Avatar>
                        <div>
                             <h2 className="text-2xl font-semibold">{user.name}</h2>
                             <p className="text-muted-foreground">{user.email}</p>
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" value={user.name} readOnly disabled />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" value={user.email} readOnly disabled />
                    </div>
                </CardContent>
            </Card>
        </AppLayout>
    );
}
