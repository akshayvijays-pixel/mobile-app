-- Bloom Smile: consultation booking.
--
-- How to apply: open your Supabase project → SQL Editor → New query,
-- paste this whole file and press Run. It is safe to run again.
-- Run 20261221_app_data_sync.sql first (it makes the profiles table).
--
-- What it makes:
--   consultations   one row per booking request, from a pregnant woman to the
--                   dentist whose app code she typed.
--
-- Access rules:
--   * Only the woman who asked and the dentist she asked can read a request.
--   * Nobody writes to the table directly. The functions below make every
--     change, so she can only ask or cancel, and the dentist can
--     only confirm or decline.

create table if not exists public.consultations (
  id uuid primary key default gen_random_uuid(),
  mother_id uuid not null references auth.users (id) on delete cascade,
  dentist_id uuid not null references auth.users (id) on delete cascade,
  mother_name text not null default '',
  dentist_name text not null default '',
  phone text not null default '',
  week int check (week between 1 and 42),
  reason text not null,
  note text not null default '',
  pref_date date not null,
  pref_slot text not null check (pref_slot in ('morning', 'afternoon', 'evening')),
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'declined', 'cancelled')),
  visit_date date,
  visit_time text check (visit_time ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  reply text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (status <> 'confirmed' or (visit_date is not null and visit_time is not null))
);
create index if not exists consultations_mother_idx on public.consultations (mother_id);
create index if not exists consultations_dentist_idx on public.consultations (dentist_id);
-- A dentist cannot confirm two consultations for the same time.
create unique index if not exists consultations_one_per_time
  on public.consultations (dentist_id, visit_date, visit_time) where status = 'confirmed';

alter table public.consultations enable row level security;
revoke all on public.consultations from anon, authenticated;
grant select on public.consultations to authenticated;

drop policy if exists "consultations: the two people in it" on public.consultations;
create policy "consultations: the two people in it" on public.consultations
  for select to authenticated
  using (mother_id = (select auth.uid()) or dentist_id = (select auth.uid()));

-- Turns a dentist's app code into a name, so she can check it before asking.
create or replace function public.find_dentist(code text)
returns table (dentist_code text, name text)
language sql stable security definer set search_path = public as $$
  select p.link_code, p.name
  from public.profiles p
  where p.link_code = upper(trim(code))
    and p.role = 'dentist'
    and exists (select 1 from public.profiles me where me.id = auth.uid());
$$;

-- She asks for a consultation.
create or replace function public.request_consultation(
  code text, p_date date, p_slot text, p_reason text, p_note text, p_phone text, p_week int
) returns uuid
language plpgsql security definer set search_path = public as $$
declare
  me public.profiles;
  dentist public.profiles;
  new_id uuid;
begin
  select * into me from public.profiles where id = auth.uid() and role = 'mother';
  if me.id is null then raise exception 'not_mother'; end if;
  select * into dentist from public.profiles where link_code = upper(trim(code)) and role = 'dentist';
  if dentist.id is null then raise exception 'no_dentist'; end if;
  -- One day of slack, because the server clock is in UTC.
  if p_date < current_date - 1 or p_date > current_date + 90 then raise exception 'bad_date'; end if;
  if (select count(*) from public.consultations where mother_id = me.id and status = 'pending') >= 5 then
    raise exception 'too_many';
  end if;
  insert into public.consultations (mother_id, dentist_id, mother_name, dentist_name, phone, week, reason, note, pref_date, pref_slot)
  values (me.id, dentist.id, me.name, dentist.name, left(coalesce(p_phone, ''), 20), p_week,
          left(p_reason, 40), left(coalesce(p_note, ''), 500), p_date, p_slot)
  returning id into new_id;
  return new_id;
end $$;

-- She cancels a request or a confirmed consultation.
create or replace function public.cancel_consultation(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  update public.consultations set status = 'cancelled', updated_at = now()
  where id = p_id and mother_id = auth.uid() and status in ('pending', 'confirmed');
  if not found then raise exception 'not_open'; end if;
end $$;

-- The dentist confirms with a date and time (again to change it), or declines.
create or replace function public.answer_consultation(p_id uuid, p_confirm boolean, p_date date, p_time text, p_reply text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if p_confirm and (p_date is null or p_time is null or p_date < current_date - 1) then raise exception 'bad_date'; end if;
  update public.consultations set
    status = case when p_confirm then 'confirmed' else 'declined' end,
    visit_date = case when p_confirm then p_date end,
    visit_time = case when p_confirm then p_time end,
    reply = left(coalesce(p_reply, ''), 500),
    updated_at = now()
  where id = p_id and dentist_id = auth.uid() and status in ('pending', 'confirmed');
  if not found then raise exception 'not_open'; end if;
end $$;

-- Used by "Stop and delete my online records": removes the requests she made,
-- and declines open requests sent to a dentist who leaves.
create or replace function public.leave_consultations() returns void
language plpgsql security definer set search_path = public as $$
begin
  delete from public.consultations where mother_id = auth.uid();
  update public.consultations set status = 'declined', visit_date = null, visit_time = null, updated_at = now()
  where dentist_id = auth.uid() and status in ('pending', 'confirmed');
end $$;

revoke all on function public.find_dentist(text) from public, anon;
revoke all on function public.request_consultation(text, date, text, text, text, text, int) from public, anon;
revoke all on function public.cancel_consultation(uuid) from public, anon;
revoke all on function public.answer_consultation(uuid, boolean, date, text, text) from public, anon;
revoke all on function public.leave_consultations() from public, anon;
grant execute on function public.find_dentist(text) to authenticated;
grant execute on function public.request_consultation(text, date, text, text, text, text, int) to authenticated;
grant execute on function public.cancel_consultation(uuid) to authenticated;
grant execute on function public.answer_consultation(uuid, boolean, date, text, text) to authenticated;
grant execute on function public.leave_consultations() to authenticated;

-- Let the app see the new functions right away.
notify pgrst, 'reload schema';
