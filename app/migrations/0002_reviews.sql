-- Saved source reviews. Every row belongs to one user; every query filters on user_id.
create table if not exists reviews (
  id text primary key,
  user_id text not null,
  target text not null check (target in ('sm_86', 'sm_75', 'unspecified')),
  code text not null,
  findings jsonb not null,
  created_at timestamptz not null default now()
);

create index if not exists reviews_user_created_idx on reviews (user_id, created_at desc);
