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

create unique index if not exists xp_events_user_source on public.xp_events (user_id, source);

-- Live chess: two signed-in people, one board, realtime row.

create table if not exists public.chess_games (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  white_id uuid references auth.users (id) on delete set null,
  black_id uuid references auth.users (id) on delete set null,
  fen text not null,
  pgn text not null default '',
  last_uci text,
  turn text not null default 'w' check (turn in ('w', 'b')),
  status text not null default 'waiting' check (
    status in ('waiting', 'playing', 'white_won', 'black_won', 'draw', 'aborted')
  ),
  white_ms int not null default 600000,
  black_ms int not null default 600000,
  turn_started_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.chess_games enable row level security;
alter table public.chess_games replica identity full;

drop policy if exists "Anyone can read chess games" on public.chess_games;
create policy "Anyone can read chess games"
  on public.chess_games for select using (true);

drop policy if exists "Players create chess games" on public.chess_games;
create policy "Players create chess games"
  on public.chess_games for insert
  with check (
    auth.uid() is not null
    and status = 'waiting'
    and (
      (white_id = auth.uid() and black_id is null)
      or (black_id = auth.uid() and white_id is null)
    )
  );

drop policy if exists "Players update chess games" on public.chess_games;
create policy "Players update chess games"
  on public.chess_games for update
  using (auth.uid() = white_id or auth.uid() = black_id)
  with check (auth.uid() = white_id or auth.uid() = black_id);

drop policy if exists "Join open chess seat" on public.chess_games;
create policy "Join open chess seat"
  on public.chess_games for update
  using (
    status = 'waiting'
    and auth.uid() is not null
    and (white_id is null or black_id is null)
    and auth.uid() is distinct from white_id
    and auth.uid() is distinct from black_id
  )
  with check (
    status = 'playing'
    and white_id is not null
    and black_id is not null
    and white_id is distinct from black_id
    and (white_id = auth.uid() or black_id = auth.uid())
  );

do $$
begin
  alter publication supabase_realtime add table public.chess_games;
exception
  when duplicate_object then null;
end $$;
