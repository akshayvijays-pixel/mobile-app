// Consultation booking: a pregnant woman asks a dentist for a consultation and
// the dentist confirms a time or declines.
//
// Unlike the other records, a booking belongs to two people, so the server is
// the first place it is saved and asking or answering needs internet. The last
// list is kept on the phone so it can still be read offline.
// Table and access rules: supabase/migrations/20261222_consultations.sql.
import { AppState } from 'react-native';
import { useCallback, useEffect, useState } from 'react';
import { supabase } from './supabase';
import { usePersisted } from './storage';
import { CONSULTS_KEY, syncNow } from './sync';

export type Slot = 'morning' | 'afternoon' | 'evening';
export const SLOTS: Slot[] = ['morning', 'afternoon', 'evening'];
export const REASONS = ['checkup', 'pain', 'bleeding', 'swelling', 'cavity', 'other'] as const;

export type Consult = {
  id: string; mother_id: string; dentist_id: string; mother_name: string; dentist_name: string;
  phone: string; week: number | null; reason: string; note: string; pref_date: string; pref_slot: Slot;
  status: 'pending' | 'confirmed' | 'declined' | 'cancelled';
  visit_date: string | null; visit_time: string | null; reply: string; created_at: string;
};

export type ConsultError = 'offline' | 'notSetUp' | 'noDentist' | 'tooMany' | 'timeTaken' | 'changed' | 'failed';

/** What went wrong, from a Supabase error. */
function reasonOf(e: { code?: string; message?: string } | null): ConsultError {
  const m = e?.message ?? '';
  // The table or functions are missing: the booking SQL has not been run.
  if (e?.code === 'PGRST202' || e?.code === 'PGRST205' || e?.code === '42P01' || e?.code === '42883') return 'notSetUp';
  if (e?.code === '23505') return 'timeTaken';
  if (m.includes('no_dentist')) return 'noDentist';
  if (m.includes('too_many')) return 'tooMany';
  if (m.includes('not_open')) return 'changed';
  if (!e?.code) return 'offline';
  return 'failed';
}

/** Half-hour times a dentist can offer in each part of the day. */
export function timesIn(slot: Slot): string[] {
  const from = { morning: 8, afternoon: 12, evening: 16 }[slot];
  return Array.from({ length: 8 }, (_, i) => `${String(from + Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`);
}
export const slotOf = (time: string): Slot => (time < '12:00' ? 'morning' : time < '16:00' ? 'afternoon' : 'evening');

/** 14:30 → 2:30 PM */
export function clock(time: string) {
  const [h, m] = time.split(':').map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

/** Look up a dentist by app code. Returns null if no dentist has it. */
export async function findDentist(code: string): Promise<{ name: string } | null | ConsultError> {
  if (!supabase) return 'notSetUp';
  const { data, error } = await supabase.rpc('find_dentist', { code });
  if (error) return reasonOf(error);
  return (data as { name: string }[])[0] ?? null;
}

export type Consults = ReturnType<typeof useConsults>;

/** The signed-in person's bookings: hers if a mother, the ones sent to them if a dentist. */
export function useConsults(userId: string | null, role: string | null) {
  const [saved, setSaved] = usePersisted<{ owner: string; list: Consult[] } | null>(CONSULTS_KEY, null);
  const [error, setError] = useState<ConsultError | null>(null);
  const [loading, setLoading] = useState(false);
  const active = !!supabase && !!userId && (role === 'mother' || role === 'dentist');

  const refresh = useCallback(async () => {
    if (!supabase || !active) return;
    setLoading(true);
    const { data, error: e } = await supabase.from('consultations').select('*')
      .eq(role === 'dentist' ? 'dentist_id' : 'mother_id', userId).order('created_at', { ascending: false }).limit(200);
    setLoading(false);
    setError(e ? reasonOf(e) : null);
    if (!e) setSaved({ owner: userId!, list: (data ?? []) as Consult[] });
  }, [active, role, userId, setSaved]);

  // On start, on return to the app, and every minute while it is open.
  useEffect(() => {
    if (!active) return;
    const load = () => { refresh().catch(() => {}); };
    load();
    const timer = setInterval(() => { if (AppState.currentState === 'active') load(); }, 60000);
    const sub = AppState.addEventListener('change', (s) => { if (s === 'active') load(); });
    return () => { clearInterval(timer); sub.remove(); };
  }, [active, refresh]);

  const run = async (fn: string, args: Record<string, unknown>): Promise<ConsultError | null> => {
    if (!supabase) return 'notSetUp';
    const { error: e } = await supabase.rpc(fn, args);
    await refresh().catch(() => {});
    return e ? reasonOf(e) : null;
  };

  const mine = saved && saved.owner === userId
    ? saved.list.filter((c) => (role === 'dentist' ? c.dentist_id : c.mother_id) === userId)
    : [];
  return {
    active, list: mine, error, loading, refresh,
    request: async (r: { code: string; date: string; slot: Slot; reason: string; note: string; phone: string; week: number | null }) => {
      // The server reads her name and role from her profile, so save that first.
      await syncNow().catch(() => {});
      return run('request_consultation', { code: r.code, p_date: r.date, p_slot: r.slot, p_reason: r.reason, p_note: r.note, p_phone: r.phone, p_week: r.week });
    },
    cancel: (id: string) => run('cancel_consultation', { p_id: id }),
    answer: (id: string, confirm: boolean, date: string | null, time: string | null, reply: string) =>
      run('answer_consultation', { p_id: id, p_confirm: confirm, p_date: date, p_time: time, p_reply: reply }),
  };
}
