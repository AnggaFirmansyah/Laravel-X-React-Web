<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Display the authenticated user's dashboard with active sessions.
     */
    public function __invoke(Request $request): Response
    {
        $user = $request->user();

        if ($user === null) {
            abort(401);
        }

        $currentSessionId = $request->session()->getId();

        // ponytail: query sessions table directly instead of adding a Session model; upgrade if session revocation/audit logs are needed
        $sessions = DB::table('sessions')
            ->where('user_id', $user->id)
            ->orderByDesc('last_activity')
            ->limit(5)
            ->get(['id', 'ip_address', 'user_agent', 'last_activity'])
            ->map(fn (object $session): array => [
                'id' => (string) $session->id,
                'ip_address' => $session->ip_address ? (string) $session->ip_address : null,
                'user_agent' => $session->user_agent ? (string) $session->user_agent : null,
                'last_active' => Carbon::createFromTimestamp((int) $session->last_activity)->diffForHumans(),
                'is_current' => (string) $session->id === $currentSessionId,
            ])
            ->values()
            ->all();

        return Inertia::render('dashboard', [
            'sessions' => $sessions,
            'sessionDriver' => (string) config('session.driver'),
        ]);
    }
}
