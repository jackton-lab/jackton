-- Jackton: profil, listing (anti-duplikasi alamat), lead
-- Jalankan via Supabase SQL Editor atau: supabase db push

-- Profil 1:1 dengan auth.users
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  kind text not null default 'owner' check (kind in ('developer', 'owner')),
  legal_name text,
  verification_status text not null default 'pending'
    check (verification_status in ('pending', 'verified', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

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

-- Satu identitas alamat per platform (anti double listing)
create unique index if not exists listings_unique_normalized_address
  on public.listings (lower(trim(normalized_address)));

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings (id) on delete cascade,
  source text not null default 'jackton_app',
  stage text not null default 'new',
  contact_email text,
  contact_phone text,
  message text,
  created_at timestamptz not null default now()
);

-- updated_at otomatis
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists listings_set_updated_at on public.listings;
create trigger listings_set_updated_at
  before update on public.listings
  for each row execute function public.set_updated_at();

-- Profil dari registrasi
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  k text;
begin
  k := coalesce(new.raw_user_meta_data->>'kind', 'owner');
  if k not in ('developer', 'owner') then
    k := 'owner';
  end if;

  insert into public.profiles (id, full_name, kind)
  values (
    new.id,
    nullif(trim(new.raw_user_meta_data->>'full_name'), ''),
    k
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.listings enable row level security;
alter table public.leads enable row level security;

drop policy if exists "profiles_select_public" on public.profiles;
create policy "profiles_select_public" on public.profiles for select using (true);

drop policy if exists "profiles_insert_self" on public.profiles;
create policy "profiles_insert_self" on public.profiles for insert with check (auth.uid() = id);

drop policy if exists "profiles_update_self" on public.profiles;
create policy "profiles_update_self" on public.profiles for update using (auth.uid() = id);

drop policy if exists "listings_select" on public.listings;
create policy "listings_select" on public.listings for select using (
  status = 'live' or auth.uid() = publisher_id
);

drop policy if exists "listings_insert" on public.listings;
create policy "listings_insert" on public.listings for insert with check (auth.uid() = publisher_id);

drop policy if exists "listings_update" on public.listings;
create policy "listings_update" on public.listings for update using (auth.uid() = publisher_id);

drop policy if exists "listings_delete" on public.listings;
create policy "listings_delete" on public.listings for delete using (auth.uid() = publisher_id);

drop policy if exists "leads_insert_public_live" on public.leads;
create policy "leads_insert_public_live" on public.leads for insert with check (
  exists (
    select 1 from public.listings l
    where l.id = listing_id and l.status = 'live'
  )
);

drop policy if exists "leads_select_publisher" on public.leads;
create policy "leads_select_publisher" on public.leads for select using (
  exists (
    select 1 from public.listings l
    where l.id = listing_id and l.publisher_id = auth.uid()
  )
);
