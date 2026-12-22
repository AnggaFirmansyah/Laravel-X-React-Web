import { usePage } from '@inertiajs/react';

export default function AppLogo() {
    const { name } = usePage().props;
    const label = typeof name === 'string' && name.trim() ? name : 'Workspace';

    return (
        <span className="flex min-w-0 items-center gap-2.5">
            <span aria-hidden="true" className="h-5 w-1 shrink-0 bg-primary" />
            <span className="truncate font-serif text-base font-semibold tracking-tight text-foreground">
                {label}
            </span>
        </span>
    );
}
