-- Run this in the Supabase SQL editor once.

create table if not exists public.user_stats (
  user_id uuid primary key references auth.users (id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_stats enable row level security;

drop policy if exists "Users manage their own stats" on public.user_stats;
create policy "Users manage their own stats"
  on public.user_stats
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Public house profile + honor-system boards. Browser scores can be faked;
-- this is a roster, not a prize race. Run this too if the first block already ran.

create table if not exists public.house_profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null,
  updated_at timestamptz not null default now()
);

alter table public.house_profiles enable row level security;

drop policy if exists "Anyone can read house profiles" on public.house_profiles;
create policy "Anyone can read house profiles"
  on public.house_profiles for select using (true);

drop policy if exists "Users write own house profile" on public.house_profiles;
create policy "Users write own house profile"
  on public.house_profiles for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create table if not exists public.posted_scores (
  user_id uuid not null references auth.users (id) on delete cascade,
  game text not null,
  score numeric not null,
  unit text not null default '',
  lower_is_better boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, game)
);

alter table public.posted_scores enable row level security;

drop policy if exists "Anyone can read posted scores" on public.posted_scores;
create policy "Anyone can read posted scores"
  on public.posted_scores for select using (true);

drop policy if exists "Users write own posted scores" on public.posted_scores;
create policy "Users write own posted scores"
  on public.posted_scores for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- RPG ledger. Levels = 1 + floor(xp / 100). Courses and rooms write events;
-- WordPress never writes here.

create table if not exists public.xp_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  source text not null,
  amount int not null check (amount > 0),
  created_at timestamptz not null default now()
);

alter table public.xp_events enable row level security;

drop policy if exists "Users read own xp events" on public.xp_events;
create policy "Users read own xp events"
  on public.xp_events for select using (auth.uid() = user_id);

drop policy if exists "Users insert own xp events" on public.xp_events;
create policy "Users insert own xp events"
  on public.xp_events for insert with check (auth.uid() = user_id);

create table if not exists public.xp_totals (
  user_id uuid primary key references auth.users (id) on delete cascade,
  xp int not null default 0,
  level int not null default 1,
  updated_at timestamptz not null default now()
);

alter table public.xp_totals enable row level security;

drop policy if exists "Anyone can read xp totals" on public.xp_totals;
create policy "Anyone can read xp totals"
  on public.xp_totals for select using (true);

drop policy if exists "Users write own xp totals" on public.xp_totals;
create policy "Users write own xp totals"
  on public.xp_totals for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
