import { Link } from '@inertiajs/react';
import AppLogo from '@/components/app-logo';
import ThemeToggle from '@/components/theme-toggle';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="min-h-svh bg-background text-foreground">
            <header className="flex items-center justify-between border-b border-border px-6 py-3 lg:hidden">
                <Link
                    href={home()}
                    className="inline-flex min-h-11 items-center rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                    <AppLogo />
                </Link>
                <ThemeToggle />
            </header>

            <div className="mx-auto grid min-h-[calc(100svh-69px)] w-full max-w-6xl lg:min-h-svh lg:grid-cols-12">
                <aside className="px-6 pt-8 pb-6 lg:col-span-5 lg:flex lg:flex-col lg:justify-between lg:border-r lg:border-border lg:px-12 lg:py-12">
                    <div className="hidden items-center justify-between lg:flex">
                        <Link
                            href={home()}
                            className="inline-flex min-h-11 items-center rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                        >
                            <AppLogo />
                        </Link>
                        <ThemeToggle />
                    </div>

                    <div className="lg:my-auto">
                        <div
                            aria-hidden="true"
                            className="mb-6 h-0.5 w-10 bg-primary"
                        />
                        <h1 className="font-serif text-3xl leading-tight font-medium tracking-tight text-foreground lg:text-4xl">
                            {title}
                        </h1>
                        {description && (
                            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                                {description}
                            </p>
                        )}
                    </div>

                    <p className="hidden text-xs text-muted-foreground lg:block">
                        Session protected with standard Laravel authentication.
                    </p>
                </aside>

                <main className="flex items-start justify-center px-6 pb-12 lg:col-span-7 lg:items-center lg:px-16 lg:py-12">
                    <div className="w-full max-w-md rounded-md border border-t-2 border-border border-t-primary bg-card p-6 sm:p-8">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
