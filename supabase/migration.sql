alter table public.opportunities
  add column if not exists region text default 'Global',
  add column if not exists host_type text default 'Organization',
  add column if not exists coverage jsonb not null default '[]'::jsonb,
  add column if not exists costs jsonb not null default '[]'::jsonb,
  add column if not exists eligibility jsonb not null default '{}'::jsonb,
  add column if not exists tips jsonb not null default '[]'::jsonb,
  add column if not exists opens_at timestamptz,
  add column if not exists deadline_at timestamptz,
  add column if not exists timezone text default 'UTC',
  add column if not exists date_note text default 'Indicative cycle dates. Always confirm on the official website.',
  add column if not exists duration text default 'Varies',
  add column if not exists mode text default 'onsite',
  add column if not exists verified_at date default current_date,
  add column if not exists tags jsonb not null default '[]'::jsonb;

create index if not exists idx_opp_category on public.opportunities (category);
create index if not exists idx_opp_country on public.opportunities (country);
create index if not exists idx_opp_deadline on public.opportunities (deadline_at);
create index if not exists idx_opp_funding on public.opportunities (funding_type);