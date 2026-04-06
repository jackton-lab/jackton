-- ---------------------------------------------------------------------------
-- Posts: konten feed Instagram-style dari developer/owner
-- ---------------------------------------------------------------------------
create table if not exists public.posts (
  id          uuid primary key default gen_random_uuid(),
  publisher_id uuid not null references public.profiles (id) on delete cascade,
  listing_id  uuid references public.listings (id) on delete set null,
  caption     text,
  likes_count integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create or replace function public.set_posts_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;

drop trigger if exists posts_updated_at on public.posts;
create trigger posts_updated_at
  before update on public.posts
  for each row execute function public.set_posts_updated_at();

alter table public.posts enable row level security;

drop policy if exists "Posts: public baca" on public.posts;
create policy "Posts: public baca"
  on public.posts for select using (true);

drop policy if exists "Posts: publisher insert" on public.posts;
create policy "Posts: publisher insert"
  on public.posts for insert
  with check (
    publisher_id = auth.uid()
    and exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.kind in ('developer','owner')
    )
  );

drop policy if exists "Posts: publisher update" on public.posts;
create policy "Posts: publisher update"
  on public.posts for update using (publisher_id = auth.uid());

drop policy if exists "Posts: publisher delete" on public.posts;
create policy "Posts: publisher delete"
  on public.posts for delete using (publisher_id = auth.uid());

-- ---------------------------------------------------------------------------
-- Post images (urutan penting untuk carousel)
-- ---------------------------------------------------------------------------
create table if not exists public.post_images (
  id         uuid primary key default gen_random_uuid(),
  post_id    uuid not null references public.posts (id) on delete cascade,
  storage_path text not null,
  position   smallint not null default 0,
  created_at timestamptz not null default now()
);

alter table public.post_images enable row level security;

drop policy if exists "Post images: public baca" on public.post_images;
create policy "Post images: public baca"
  on public.post_images for select using (true);

drop policy if exists "Post images: publisher insert" on public.post_images;
create policy "Post images: publisher insert"
  on public.post_images for insert
  with check (
    exists (
      select 1 from public.posts p
      where p.id = post_id and p.publisher_id = auth.uid()
    )
  );

drop policy if exists "Post images: publisher delete" on public.post_images;
create policy "Post images: publisher delete"
  on public.post_images for delete
  using (
    exists (
      select 1 from public.posts p
      where p.id = post_id and p.publisher_id = auth.uid()
    )
  );
