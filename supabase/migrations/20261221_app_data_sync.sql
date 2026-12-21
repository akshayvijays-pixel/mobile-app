-- Bloom Smile: store app data on the Supabase server.
--
-- How to apply: open your Supabase project → SQL Editor → New query,
-- paste this whole file and press Run. It is safe to run again.
--
-- What it makes:
--   profiles      one row per account: name, role and a short "app code"
--                 that a mother gives her ASHA or dentist to link records to her.
--   app_data      each person's own records (ABHA/MCP IDs, ANC visits,
--                 self-check, dental history, dental visits, daily log …),
--                 one row per kind of record, stored as JSON.
--   care_records  referrals (ASHA screening, dentist history) and dentist OPD
--                 records, one row each. The worker who made it owns it; the
--                 mother it is linked to can read it.
--   storage bucket "photos" (private) for mouth photos.
--
-- Access rules (row-level security):
--   * Everyone reads and writes only their own profile, app_data and care_records.
--   * A mother can also read care_records linked to her, and their photos.
--   * Nobody can read another person's records otherwise.

-- ---------------------------------------------------------------- profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null default '',
  role text check (role in ('mother', 'asha', 'dentist')),
  link_code text unique,
  consent_at timestamptz,
  updated_at timestamptz not null default now()
);

-- Six letters/digits without look-alikes (no 0/O, 1/I/L).
create or replace function public.new_link_code() returns text
language plpgsql volatile set search_path = public as $$
declare
  alphabet constant text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  c text;
begin
  loop
    c := '';
    for i in 1..6 loop
      c := c || substr(alphabet, 1 + floor(random() * length(alphabet))::int, 1);
    end loop;
    exit when not exists (select 1 from public.profiles where link_code = c);
  end loop;
  return c;
end $$;

alter table public.profiles alter column link_code set default public.new_link_code();

alter table public.profiles enable row level security;

drop policy if exists "own profile: read" on public.profiles;
create policy "own profile: read" on public.profiles
  for select to authenticated using (id = (select auth.uid()));
drop policy if exists "own profile: insert" on public.profiles;
create policy "own profile: insert" on public.profiles
  for insert to authenticated with check (id = (select auth.uid()));
drop policy if exists "own profile: update" on public.profiles;
create policy "own profile: update" on public.profiles
  for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
drop policy if exists "own profile: delete" on public.profiles;
create policy "own profile: delete" on public.profiles
  for delete to authenticated using (id = (select auth.uid()));

-- The app code cannot be changed from the app (only read).
create or replace function public.keep_link_code() returns trigger
language plpgsql set search_path = public as $$
begin
  if old.link_code is not null then new.link_code := old.link_code; end if;
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists keep_link_code on public.profiles;
create trigger keep_link_code before update on public.profiles
  for each row execute function public.keep_link_code();

-- An ASHA or dentist turns a mother's app code into her account id and name.
-- It reveals nothing else about her.
create or replace function public.find_patient(code text)
returns table (patient_id uuid, name text)
language sql stable security definer set search_path = public as $$
  select p.id, p.name
  from public.profiles p
  where p.link_code = upper(trim(code))
    and p.role = 'mother'
    and exists (
      select 1 from public.profiles me
      where me.id = auth.uid() and me.role in ('asha', 'dentist')
    );
$$;
revoke all on function public.find_patient(text) from public, anon;
grant execute on function public.find_patient(text) to authenticated;

-- ---------------------------------------------------------------- app_data
create table if not exists public.app_data (
  owner uuid not null references auth.users (id) on delete cascade default auth.uid(),
  key text not null,
  data jsonb,
  updated_at timestamptz not null default now(),
  primary key (owner, key)
);

alter table public.app_data enable row level security;

drop policy if exists "own app data" on public.app_data;
create policy "own app data" on public.app_data
  for all to authenticated
  using (owner = (select auth.uid()))
  with check (owner = (select auth.uid()));

-- ------------------------------------------------------------ care_records
create table if not exists public.care_records (
  owner uuid not null references auth.users (id) on delete cascade default auth.uid(),
  id text not null,
  kind text not null check (kind in ('referral', 'opd')),
  patient_id uuid references auth.users (id) on delete set null,
  data jsonb not null,
  photo_path text,
  deleted boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (owner, id)
);
create index if not exists care_records_patient_idx on public.care_records (patient_id) where patient_id is not null;

alter table public.care_records enable row level security;

drop policy if exists "worker: own records" on public.care_records;
create policy "worker: own records" on public.care_records
  for all to authenticated
  using (owner = (select auth.uid()))
  with check (owner = (select auth.uid()));

drop policy if exists "mother: records about her" on public.care_records;
create policy "mother: records about her" on public.care_records
  for select to authenticated
  using (patient_id = (select auth.uid()) and not deleted);

-- ------------------------------------------------------------------ photos
insert into storage.buckets (id, name, public)
values ('photos', 'photos', false)
on conflict (id) do nothing;

-- Each account keeps photos in a folder named after its own id.
drop policy if exists "photos: own folder read" on storage.objects;
create policy "photos: own folder read" on storage.objects
  for select to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = (select auth.uid())::text);
drop policy if exists "photos: own folder insert" on storage.objects;
create policy "photos: own folder insert" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'photos' and (storage.foldername(name))[1] = (select auth.uid())::text);
drop policy if exists "photos: own folder update" on storage.objects;
create policy "photos: own folder update" on storage.objects
  for update to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = (select auth.uid())::text);
drop policy if exists "photos: own folder delete" on storage.objects;
create policy "photos: own folder delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = (select auth.uid())::text);

-- A mother can see the photo on a record linked to her.
drop policy if exists "photos: mother reads her records" on storage.objects;
create policy "photos: mother reads her records" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'photos'
    and exists (
      select 1 from public.care_records r
      where r.patient_id = (select auth.uid()) and not r.deleted and r.photo_path = storage.objects.name
    )
  );
