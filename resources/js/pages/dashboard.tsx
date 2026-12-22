import { Head, router, usePage } from '@inertiajs/react';
import { RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { dashboard } from '@/routes';

type SessionItem = {
    id: string;
    ip_address: string | null;
    user_agent: string | null;
    last_active: string;
    is_current: boolean;
};

type Props = {
    sessions: SessionItem[];
    sessionDriver: string;
};

function formatUserAgent(userAgent: string | null): string {
    if (!userAgent) {
        return 'Unknown device';
    }

    let browser = 'Browser';

    if (userAgent.includes('Edg/')) {
        browser = 'Edge';
    } else if (userAgent.includes('Chrome/')) {
        browser = 'Chrome';
    } else if (userAgent.includes('Firefox/')) {
        browser = 'Firefox';
    } else if (userAgent.includes('Safari/')) {
        browser = 'Safari';
    }

    let os = 'Unknown OS';

    if (userAgent.includes('Windows')) {
        os = 'Windows';
    } else if (userAgent.includes('iPhone') || userAgent.includes('iPad')) {
        os = 'iOS';
    } else if (userAgent.includes('Mac OS X')) {
        os = 'macOS';
    } else if (userAgent.includes('Android')) {
        os = 'Android';
    } else if (userAgent.includes('Linux')) {
        os = 'Linux';
    }

    return `${browser} on ${os}`;
}

function formatMemberSince(value: string): string | null {
    const parsed = new Date(value);

    if (Number.isNaN(parsed.getTime())) {
        return null;
    }

    return new Intl.DateTimeFormat(undefined, {
        month: 'long',
        year: 'numeric',
    }).format(parsed);
}

export default function Dashboard({ sessions, sessionDriver }: Props) {
    const { auth } = usePage().props;
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const memberSince = formatMemberSince(auth.user.created_at);

    const refreshSessions = () => {
        router.reload({
            only: ['sessions'],
            onStart: () => {
                setLoading(true);
                setError(null);
            },
            onFinish: () => setLoading(false),
            onError: () =>
                setError('Could not refresh sessions. Please try again.'),
        });
    };

    return (
        <>
            <Head title="Dashboard" />

            <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-6 py-8 md:px-10 md:py-10">
                <header className="border-b border-border pb-6">
                    <div
                        aria-hidden="true"
                        className="mb-3 h-0.5 w-8 bg-primary"
                    />
                    <h1 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
                        {auth.user.name}
                    </h1>
                    <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
                        <span>{auth.user.email}</span>
                        {memberSince && (
                            <>
                                <span aria-hidden="true">&middot;</span>
                                <span>Member since {memberSince}</span>
                            </>
                        )}
                    </p>
                </header>

                <section
                    aria-labelledby="sessions-heading"
                    className="w-full max-w-3xl rounded-md border border-border bg-card"
                >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
                        <div>
                            <h2
                                id="sessions-heading"
                                className="font-serif text-xl font-medium text-foreground"
                            >
                                Active sessions
                            </h2>
                            <p className="mt-0.5 text-sm text-muted-foreground">
                                {sessions.length === 1
                                    ? '1 session recorded'
                                    : `${sessions.length} sessions recorded`}
                            </p>
                        </div>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={refreshSessions}
                            disabled={loading}
                            className="min-h-11 px-3.5"
                        >
                            <RefreshCw className="size-4" aria-hidden="true" />
                            {loading ? 'Refreshing...' : 'Refresh'}
                        </Button>
                    </div>

                    {loading && (
                        <p
                            role="status"
                            className="border-b border-border bg-secondary/50 px-5 py-3 text-sm text-muted-foreground"
                        >
                            Refreshing sessions...
                        </p>
                    )}

                    {error && (
                        <div
                            role="alert"
                            className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-secondary px-5 py-3 text-sm text-destructive dark:text-red-400"
                        >
                            <span>{error}</span>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={refreshSessions}
                                className="min-h-11 px-3.5 text-foreground"
                            >
                                Retry
                            </Button>
                        </div>
                    )}

                    {sessions.length === 0 ? (
                        <div className="px-5 py-8">
                            <p className="text-sm font-medium text-foreground">
                                No database sessions recorded for this account.
                            </p>
                            <p className="mt-1 text-sm text-muted-foreground">
                                {sessionDriver !== 'database'
                                    ? `Current session driver is "${sessionDriver}". Switch to database sessions to list active devices.`
                                    : 'Refresh after signing in to see active sessions.'}
                            </p>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={refreshSessions}
                                disabled={loading}
                                className="mt-4 min-h-11 px-4"
                            >
                                Refresh
                            </Button>
                        </div>
                    ) : (
                        <ul className="divide-y divide-border">
                            {sessions.map((session) => (
                                <li
                                    key={session.id}
                                    className="flex flex-wrap items-start justify-between gap-3 px-5 py-4"
                                >
                                    <div className="min-w-0">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <p className="text-sm font-medium text-foreground">
                                                {formatUserAgent(
                                                    session.user_agent,
                                                )}
                                            </p>
                                            {session.is_current && (
                                                <span className="text-xs font-medium text-primary">
                                                    Current
                                                </span>
                                            )}
                                        </div>
                                        <p className="mt-1 text-sm text-muted-foreground">
                                            {session.ip_address ?? 'Unknown IP'}
                                        </p>
                                    </div>
                                    <p className="shrink-0 text-sm text-muted-foreground">
                                        {session.last_active}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
