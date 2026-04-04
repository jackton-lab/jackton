-- Jackton: profiles, listings (anti double listing saat live), leads.
-- Jalankan di Supabase: SQL Editor > New query, atau `supabase db push` jika pakai CLI.

-- ---------------------------------------------------------------------------
-- Profiles (1 baris per auth.users, dibuat otomatis saat signup)
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  kind text not null default 'buyer'
    check (kind in ('developer', 'owner', 'buyer')),
  legal_name text,
  verification_status text not null default 'pending'
    check (verification_status in ('pending', 'verified', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_profiles_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_updated_at on public.profiles;
create trigger profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_profiles_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id)
  values (new.id);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;

drop policy if exists "Profiles are readable" on public.profiles;
create policy "Profiles are readable"
  on public.profiles for select
  using (true);

drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- ---------------------------------------------------------------------------
-- Listings
-- ---------------------------------------------------------------------------
create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  publisher_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  normalized_address text not null,
  lat double precision,
  lng double precision,
  external_registry_id text,
  status text not null default 'draft'
    check (status in ('draft', 'in_review', 'live', 'paused', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_listings_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists listings_updated_at on public.listings;
create trigger listings_updated_at
  before update on public.listings
  for each row execute function public.set_listings_updated_at();

-- Satu listing LIVE per identity alamat (anti double listing lintas akun).
create unique index if not exists listings_one_live_per_address
  on public.listings (normalized_address)
  where status = 'live';

alter table public.listings enable row level security;

drop policy if exists "Listings select public or own" on public.listings;
create policy "Listings select public or own"
  on public.listings for select
  using (
    status = 'live'
    or (auth.uid() is not null and publisher_id = auth.uid())
  );

drop policy if exists "Developers and owners insert own listings" on public.listings;
create policy "Developers and owners insert own listings"
  on public.listings for insert
  with check (
    publisher_id = auth.uid()
    and exists (
      select 1 from public.profiles p
      where p.id = auth.uid()
        and p.kind in ('developer', 'owner')
    )
  );

drop policy if exists "Publishers update own listings" on public.listings;
create policy "Publishers update own listings"
  on public.listings for update
  using (publisher_id = auth.uid());

drop policy if exists "Publishers delete own listings" on public.listings;
create policy "Publishers delete own listings"
  on public.listings for delete
  using (publisher_id = auth.uid());

-- ---------------------------------------------------------------------------
-- Leads
-- ---------------------------------------------------------------------------
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings (id) on delete cascade,
  contact_email text,
  source text not null default 'jackton_app',
  stage text not null default 'new'
    check (stage in ('new', 'qualified', 'visit_scheduled', 'negotiation', 'won', 'lost')),
  created_at timestamptz not null default now()
);

alter table public.leads enable row level security;

drop policy if exists "Insert lead for live listing" on public.leads;
create policy "Insert lead for live listing"
  on public.leads for insert
  with check (
    exists (
      select 1 from public.listings l
      where l.id = listing_id and l.status = 'live'
    )
  );

drop policy if exists "View leads on own listings" on public.leads;
create policy "View leads on own listings"
  on public.leads for select
  using (
    exists (
      select 1 from public.listings l
      where l.id = listing_id and l.publisher_id = auth.uid()
    )
  );
