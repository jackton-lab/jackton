-- ---------------------------------------------------------------------------
-- Post likes (1 per user per post)
-- ---------------------------------------------------------------------------
create table if not exists public.post_likes (
  id         uuid primary key default gen_random_uuid(),
  post_id    uuid not null references public.posts (id) on delete cascade,
  user_id    uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (post_id, user_id)
);

alter table public.post_likes enable row level security;

drop policy if exists "Likes: public baca" on public.post_likes;
create policy "Likes: public baca"
  on public.post_likes for select using (true);

drop policy if exists "Likes: user insert" on public.post_likes;
create policy "Likes: user insert"
  on public.post_likes for insert
  with check (auth.uid() = user_id);

drop policy if exists "Likes: user delete" on public.post_likes;
create policy "Likes: user delete"
  on public.post_likes for delete using (auth.uid() = user_id);

-- Auto update likes_count
create or replace function public.sync_likes_count()
returns trigger language plpgsql as $$
begin
  if tg_op = 'INSERT' then
    update public.posts set likes_count = likes_count + 1 where id = new.post_id;
  elsif tg_op = 'DELETE' then
    update public.posts set likes_count = greatest(0, likes_count - 1) where id = old.post_id;
  end if;
  return null;
end;
$$;

drop trigger if exists trg_likes_count on public.post_likes;
create trigger trg_likes_count
  after insert or delete on public.post_likes
  for each row execute function public.sync_likes_count();

-- ---------------------------------------------------------------------------
-- Saved posts
-- ---------------------------------------------------------------------------
create table if not exists public.saved_posts (
  id         uuid primary key default gen_random_uuid(),
  post_id    uuid not null references public.posts (id) on delete cascade,
  user_id    uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (post_id, user_id)
);

alter table public.saved_posts enable row level security;

drop policy if exists "Saved: user baca milik sendiri" on public.saved_posts;
create policy "Saved: user baca milik sendiri"
  on public.saved_posts for select using (auth.uid() = user_id);

drop policy if exists "Saved: user insert" on public.saved_posts;
create policy "Saved: user insert"
  on public.saved_posts for insert with check (auth.uid() = user_id);

drop policy if exists "Saved: user delete" on public.saved_posts;
create policy "Saved: user delete"
  on public.saved_posts for delete using (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- Storage bucket untuk post images (jalankan MANUAL di Supabase Dashboard:
-- Storage > New bucket > nama: "post-images", Public: ON)
-- ---------------------------------------------------------------------------
