import { Head } from '@inertiajs/react';
import AppearanceTabs from '@/components/appearance-tabs';
import { edit as editAppearance } from '@/routes/appearance';

export default function Appearance() {
    return (
        <>
            <Head title="Appearance" />

            <div className="space-y-4 rounded-md border border-border bg-card p-6">
                <p className="text-sm text-muted-foreground">
                    Choose how the interface looks on this device.
                </p>
                <AppearanceTabs />
            </div>
        </>
    );
}

Appearance.layout = {
    title: 'Appearance',
    description: 'Choose light, dark, or system theme.',
    breadcrumbs: [
        {
            title: 'Appearance',
            href: editAppearance(),
        },
    ],
};
