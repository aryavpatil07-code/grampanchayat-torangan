-- =====================================================================
-- ग्रामपंचायत तोरंगण — Supabase database setup
-- Run this ONCE in: Supabase Dashboard → SQL Editor → New query → Run
-- Safe to re-run (uses IF NOT EXISTS / OR REPLACE).
-- =====================================================================

-- 1. Officer profiles: which village each login belongs to -------------
create table if not exists public.profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  name       text not null,                 -- 'श्री. राजेंद्र पाटील'
  village    text not null,                 -- 'तोरंगण' | 'मेटकवरा' | 'हेडपाडा'
  role       text not null default 'officer',
  created_at timestamptz not null default now()
);

-- 2. Village data: one JSONB document per (village, section) ------------
--    slice_key = nondvahi | bhogolik | shikshan | aarogya | suvidha | pani
--                | aawas | samitya | bachatgat | assk | karVasuli
create table if not exists public.village_data (
  village    text not null,
  slice_key  text not null,
  data       jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id),
  primary key (village, slice_key)
);

-- 3. Every original Excel/CSV that was imported (file kept in Storage) --
create table if not exists public.uploads (
  id           uuid primary key default gen_random_uuid(),
  village      text not null,
  section      text not null,               -- file base name, e.g. 'कर_वसुली'
  file_name    text not null,
  storage_path text not null,
  row_count    int,
  uploaded_by  uuid references auth.users(id) default auth.uid(),
  created_at   timestamptz not null default now()
);

-- 4. Audit log: automatic before/after snapshot of every change --------
create table if not exists public.audit_log (
  id         bigserial primary key,
  village    text,
  slice_key  text,
  action     text,                          -- INSERT | UPDATE | DELETE
  actor      uuid,
  before     jsonb,
  after      jsonb,
  at         timestamptz not null default now()
);

create or replace function public.log_village_data()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into audit_log (village, slice_key, action, actor, before, after)
  values (
    coalesce(new.village, old.village),
    coalesce(new.slice_key, old.slice_key),
    tg_op,
    auth.uid(),
    case when tg_op in ('UPDATE','DELETE') then old.data end,
    case when tg_op in ('INSERT','UPDATE') then new.data end
  );
  return coalesce(new, old);
end $$;

drop trigger if exists trg_village_data_audit on public.village_data;
create trigger trg_village_data_audit
  after insert or update or delete on public.village_data
  for each row execute function public.log_village_data();

-- 5. Helper: the logged-in officer's village --------------------------
create or replace function public.my_village()
returns text language sql stable security definer set search_path = public as $$
  select village from profiles where id = auth.uid()
$$;

-- 6. Row Level Security: an officer sees ONLY their own village --------
alter table public.profiles     enable row level security;
alter table public.village_data enable row level security;
alter table public.uploads      enable row level security;
alter table public.audit_log    enable row level security;

drop policy if exists "own profile" on public.profiles;
create policy "own profile" on public.profiles
  for select using (id = auth.uid());

drop policy if exists "village read"  on public.village_data;
drop policy if exists "village write" on public.village_data;
drop policy if exists "village update" on public.village_data;
drop policy if exists "village delete" on public.village_data;
create policy "village read"   on public.village_data for select using (village = public.my_village());
create policy "village write"  on public.village_data for insert with check (village = public.my_village());
create policy "village update" on public.village_data for update using (village = public.my_village()) with check (village = public.my_village());
create policy "village delete" on public.village_data for delete using (village = public.my_village());

drop policy if exists "uploads read"  on public.uploads;
drop policy if exists "uploads write" on public.uploads;
create policy "uploads read"  on public.uploads for select using (village = public.my_village());
create policy "uploads write" on public.uploads for insert with check (village = public.my_village());

drop policy if exists "audit read" on public.audit_log;
create policy "audit read" on public.audit_log for select using (village = public.my_village());

-- 7. Storage bucket for original uploaded files (private) --------------
insert into storage.buckets (id, name, public)
values ('uploads', 'uploads', false)
on conflict (id) do nothing;

-- Files are stored as  <village-hex>/<timestamp>.xlsx  (Storage paths must be ASCII,
-- so the Marathi village name is hex-encoded; the original file name is kept in public.uploads)
create or replace function public.my_village_hex()
returns text language sql stable security definer set search_path = public as $$
  select encode(convert_to(village, 'UTF8'), 'hex') from profiles where id = auth.uid()
$$;
drop policy if exists "uploads bucket read"  on storage.objects;
drop policy if exists "uploads bucket write" on storage.objects;
create policy "uploads bucket read" on storage.objects for select
  using (bucket_id = 'uploads' and (storage.foldername(name))[1] = public.my_village_hex());
create policy "uploads bucket write" on storage.objects for insert
  with check (bucket_id = 'uploads' and (storage.foldername(name))[1] = public.my_village_hex());

-- 8. Keep-alive ping (stops the free project pausing after 7 idle days)
create or replace function public.ping()
returns timestamptz language sql security definer set search_path = public as $$
  select now()
$$;
grant execute on function public.ping() to anon, authenticated;

-- 9. Lock down helper functions (Supabase security advisor) ------------
revoke execute on function public.log_village_data() from public, anon, authenticated;
revoke execute on function public.my_village() from public, anon;
revoke execute on function public.my_village_hex() from public, anon;
grant execute on function public.my_village() to authenticated;
grant execute on function public.my_village_hex() to authenticated;

-- 10. Defence in depth: no table access for logged-out visitors, and
--     officers cannot edit the audit trail or anyone's profile directly.
revoke all on public.profiles, public.village_data, public.uploads, public.audit_log from anon;
revoke all on sequence public.audit_log_id_seq from anon;
revoke insert, update, delete on public.audit_log from authenticated;
revoke insert, update, delete on public.profiles from authenticated;
revoke update, delete on public.uploads from authenticated;

-- =====================================================================
-- ADD AN OFFICER (repeat for each person):
--   a) Dashboard → Authentication → Users → "Add user" → enter email +
--      password, tick "Auto confirm user".
--   b) Then run (change the email, name and village):
--
-- insert into public.profiles (id, name, village)
-- select id, 'श्री. राजेंद्र पाटील', 'तोरंगण' from auth.users
-- where email = 'officer@example.com'
-- on conflict (id) do update set name = excluded.name, village = excluded.village;
-- =====================================================================
