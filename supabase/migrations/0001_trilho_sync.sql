create table if not exists public.user_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_preferences (
  user_id uuid primary key references auth.users (id) on delete cascade,
  settings jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.bible_highlights (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  local_id bigint not null,
  book_id text not null,
  chapter integer not null check (chapter > 0),
  verse_start integer not null check (verse_start > 0),
  verse_end integer not null check (verse_end >= verse_start),
  color text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, local_id),
  unique (user_id, book_id, chapter, verse_start, verse_end)
);

create table if not exists public.user_backups (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  storage_path text not null,
  label text not null default 'Backup',
  size_bytes bigint not null default 0,
  created_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists user_profiles_set_updated_at on public.user_profiles;
create trigger user_profiles_set_updated_at
before update on public.user_profiles
for each row execute function public.set_updated_at();

drop trigger if exists user_preferences_set_updated_at on public.user_preferences;
create trigger user_preferences_set_updated_at
before update on public.user_preferences
for each row execute function public.set_updated_at();

drop trigger if exists bible_highlights_set_updated_at on public.bible_highlights;
create trigger bible_highlights_set_updated_at
before update on public.bible_highlights
for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.user_profiles (id, display_name)
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data ->> 'display_name',
      new.raw_user_meta_data ->> 'full_name',
      split_part(new.email, '@', 1)
    )
  )
  on conflict (id) do nothing;

  insert into public.user_preferences (user_id, settings)
  values (new.id, '{}'::jsonb)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.user_profiles enable row level security;
alter table public.user_preferences enable row level security;
alter table public.bible_highlights enable row level security;
alter table public.user_backups enable row level security;

drop policy if exists "profiles_select_own" on public.user_profiles;
create policy "profiles_select_own" on public.user_profiles
  for select to authenticated using (auth.uid() = id);

drop policy if exists "profiles_insert_own" on public.user_profiles;
create policy "profiles_insert_own" on public.user_profiles
  for insert to authenticated with check (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.user_profiles;
create policy "profiles_update_own" on public.user_profiles
  for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "preferences_select_own" on public.user_preferences;
create policy "preferences_select_own" on public.user_preferences
  for select to authenticated using (auth.uid() = user_id);

drop policy if exists "preferences_insert_own" on public.user_preferences;
create policy "preferences_insert_own" on public.user_preferences
  for insert to authenticated with check (auth.uid() = user_id);

drop policy if exists "preferences_update_own" on public.user_preferences;
create policy "preferences_update_own" on public.user_preferences
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "highlights_select_own" on public.bible_highlights;
create policy "highlights_select_own" on public.bible_highlights
  for select to authenticated using (auth.uid() = user_id);

drop policy if exists "highlights_insert_own" on public.bible_highlights;
create policy "highlights_insert_own" on public.bible_highlights
  for insert to authenticated with check (auth.uid() = user_id);

drop policy if exists "highlights_update_own" on public.bible_highlights;
create policy "highlights_update_own" on public.bible_highlights
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "highlights_delete_own" on public.bible_highlights;
create policy "highlights_delete_own" on public.bible_highlights
  for delete to authenticated using (auth.uid() = user_id);

drop policy if exists "backups_select_own" on public.user_backups;
create policy "backups_select_own" on public.user_backups
  for select to authenticated using (auth.uid() = user_id);

drop policy if exists "backups_insert_own" on public.user_backups;
create policy "backups_insert_own" on public.user_backups
  for insert to authenticated with check (auth.uid() = user_id);

drop policy if exists "backups_delete_own" on public.user_backups;
create policy "backups_delete_own" on public.user_backups
  for delete to authenticated using (auth.uid() = user_id);

insert into storage.buckets (id, name, public, file_size_limit)
values ('backups', 'backups', false, 10485760)
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit;

drop policy if exists "backups_storage_select_own" on storage.objects;
create policy "backups_storage_select_own" on storage.objects
  for select to authenticated
  using (bucket_id = 'backups' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "backups_storage_insert_own" on storage.objects;
create policy "backups_storage_insert_own" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'backups' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "backups_storage_update_own" on storage.objects;
create policy "backups_storage_update_own" on storage.objects
  for update to authenticated
  using (bucket_id = 'backups' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'backups' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "backups_storage_delete_own" on storage.objects;
create policy "backups_storage_delete_own" on storage.objects
  for delete to authenticated
  using (bucket_id = 'backups' and (storage.foldername(name))[1] = auth.uid()::text);

grant usage on schema public to authenticated;
grant select, insert, update, delete on public.user_profiles to authenticated;
grant select, insert, update, delete on public.user_preferences to authenticated;
grant select, insert, update, delete on public.bible_highlights to authenticated;
grant select, insert, update, delete on public.user_backups to authenticated;

create table if not exists public.user_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null default '',
  content text not null default '',
  book_id text,   -- null for free notes, or book ID for passage-linked notes
  chapter integer,  -- null for free notes, or chapter number for passage-linked notes
  verse_start integer,  -- null for free notes, or starting verse
  verse_end integer,    -- null for free notes, or ending verse (if range)
  color text not null default '#FFF9C4',  -- highlight color for display
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, book_id, chapter, verse_start, verse_end)
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists user_notes_set_updated_at on public.user_notes;
create trigger user_notes_set_updated_at
before update on public.user_notes
for each row execute function public.set_updated_at();

grant select, insert, update, delete on public.user_notes to authenticated;
