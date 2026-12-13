# Automatic opportunity date monitoring

This feature checks up to 8 listings per day (the least recently checked first), so a 33-item catalogue is cycled through about every 4–5 days.

## One-time setup

1. In Supabase, open SQL Editor and run `supabase/migrations/202612130001_automatic_date_monitoring.sql`.
2. In Vercel → Project → Settings → Environment Variables, add `CRON_SECRET` with a long random secret. Keep it private.
3. Confirm `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are configured in Vercel for the production environment.
4. Redeploy the project after adding the environment variable.

Vercel calls `/api/cron/date-monitor` daily at 04:00 UTC. The endpoint requires the matching bearer secret.

## What it updates

The monitor only updates dates when the official application page exposes explicit, machine-readable fields named `applicationStartDate`, `applicationDeadline`, `applicationEndDate`, or `applicationDueDate` (including equivalent metadata). It never guesses dates from ordinary prose, generic event start/end dates, or a page's modified timestamp.

If no reliable date metadata is present, the existing dates remain unchanged and the monitor records the reason. Source errors are also recorded. This conservative behavior is intentional: many scholarship and programme websites publish dates only in ordinary page text or PDFs, and silently guessing could mislead applicants.

Review results in the Supabase `opportunity_date_monitoring` table. Result values include `updated`, `unchanged`, `no_structured_dates`, `needs_review`, and `check_failed`.

## Important limitation

This is automatic monitoring, not a guarantee that every provider publishes structured dates. Some listings will remain unchanged until their official site exposes machine-readable application dates. The monitor does not invent a new annual cycle or roll expired dates forward.
