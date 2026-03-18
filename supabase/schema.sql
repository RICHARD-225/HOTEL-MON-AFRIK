create extension if not exists "pgcrypto";

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  comment text not null,
  rating int2 not null check (rating between 1 and 5),
  image_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.reviews enable row level security;
alter table public.contact_messages enable row level security;

create policy "Public reviews are viewable"
  on public.reviews
  for select
  using (true);

create policy "Public can insert reviews"
  on public.reviews
  for insert
  with check (true);

create policy "Public can insert contact messages"
  on public.contact_messages
  for insert
  with check (true);
