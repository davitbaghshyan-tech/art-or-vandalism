-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run

create table if not exists public.votes (
  id bigint generated always as identity primary key,
  artwork_id text not null,
  choice text not null check (choice in ('art', 'vandalism')),
  voter_id text not null,
  created_at timestamptz not null default now(),
  unique (artwork_id, voter_id)          -- one vote per visitor per picture
);

create index if not exists votes_artwork_idx on public.votes (artwork_id);

-- one row per picture with the two totals
create or replace view public.vote_counts with (security_invoker = true) as
select
  artwork_id,
  count(*) filter (where choice = 'art')::int as art_count,
  count(*) filter (where choice = 'vandalism')::int as vandalism_count
from public.votes
group by artwork_id;

-- Lock the table: no public access at all. Only our server (secret key) can read and write.
alter table public.votes enable row level security;
revoke all on public.votes from anon, authenticated;
revoke all on public.vote_counts from anon, authenticated;
