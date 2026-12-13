-- Opportunity Atlas: automatic date monitoring
-- Run once in Supabase SQL Editor before enabling the Vercel cron.

create table if not exists public.opportunity_date_monitoring (
  slug text primary key,
  source_url text not null,
  last_checked_at timestamptz,
  last_http_status integer,
  source_hash text,
  result text not null default 'pending',
  extracted_opens_at timestamptz,
  extracted_deadline_at timestamptz,
  note text,
  updated_at timestamptz not null default now()
);

alter table public.opportunity_date_monitoring enable row level security;

-- No public policies are created. The server-side service-role key accesses this table.
create index if not exists opportunity_date_monitoring_last_checked_idx
  on public.opportunity_date_monitoring (last_checked_at asc nulls first);
