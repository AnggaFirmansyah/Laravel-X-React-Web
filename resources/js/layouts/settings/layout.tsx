import type { PropsWithChildren } from 'react';

type SettingsLayoutProps = PropsWithChildren<{
    title?: string;
    description?: string;
}>;

export default function SettingsLayout({
    children,
    title = 'Settings',
    description,
}: SettingsLayoutProps) {
    return (
        <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-6 py-8 md:px-10 md:py-10">
            <header className="border-b border-border pb-6">
                <div aria-hidden="true" className="mb-3 h-0.5 w-8 bg-primary" />
                <h1 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
                    {title}
                </h1>
                {description && (
                    <p className="mt-2 text-sm text-muted-foreground">
                        {description}
                    </p>
                )}
            </header>

            <section className="w-full max-w-xl space-y-10">{children}</section>
        </div>
    );
}
