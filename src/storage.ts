import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState, useCallback } from 'react';

// Small persisted-state store. Data is kept on the phone first, so the app
// works offline; src/sync.ts copies it to the server when the person is
// signed in and has agreed to that.

type Listener = (value: unknown) => void;
const listeners = new Map<string, Set<Listener>>();
const changeHooks = new Set<(key: string) => void>();

/** Called after any local change made in the app (sync uses it to upload). */
export function onLocalChange(fn: (key: string) => void) {
  changeHooks.add(fn);
  return () => { changeHooks.delete(fn); };
}

/** Read a stored value. */
export async function getStored<T>(key: string): Promise<T | null> {
  const raw = await AsyncStorage.getItem(key);
  return raw == null ? null : (JSON.parse(raw) as T);
}

/**
 * Save a value and update every screen showing it.
 * `fromSync` marks values that came from the server, so they are not sent back.
 */
export async function setStored(key: string, value: unknown, fromSync = false) {
  listeners.get(key)?.forEach((l) => l(value));
  if (value === undefined) await AsyncStorage.removeItem(key);
  else await AsyncStorage.setItem(key, JSON.stringify(value));
  if (!fromSync) changeHooks.forEach((fn) => fn(key));
}

export function usePersisted<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let live = true;
    AsyncStorage.getItem(key)
      .then((raw) => { if (live && raw != null) setValue(JSON.parse(raw)); })
      .finally(() => { if (live) setLoaded(true); });
    // Other screens (or a sync from the server) can change the same key.
    const l: Listener = (v) => setValue(v === undefined ? initial : (v as T));
    if (!listeners.has(key)) listeners.set(key, new Set());
    listeners.get(key)!.add(l);
    return () => { live = false; listeners.get(key)?.delete(l); };
    // `initial` is only the first value; changing it later should not reload.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const update = useCallback((next: T | ((prev: T) => T)) => {
    setValue((prev) => {
      const v = typeof next === 'function' ? (next as (p: T) => T)(prev) : next;
      // Save after this render so other screens can update too.
      setTimeout(() => { setStored(key, v).catch(() => {}); }, 0);
      return v;
    });
  }, [key]);

  return [value, update, loaded] as const;
}

export const todayKey = (d = new Date()) => {
  const z = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
};

export function pregnancyStatus(dueISO: string | null) {
  if (!dueISO) return null;
  const due = new Date(dueISO + 'T00:00:00');
  const daysLeft = Math.round((due.getTime() - new Date(todayKey() + 'T00:00:00').getTime()) / 86400000);
  const week = Math.max(1, Math.min(42, Math.floor((280 - daysLeft) / 7)));
  const trimester: 1 | 2 | 3 = week <= 13 ? 1 : week <= 27 ? 2 : 3;
  return { week, trimester, daysLeft };
}

export function dueDateFromWeek(week: number) {
  const d = new Date();
  d.setDate(d.getDate() + (40 - week) * 7);
  return todayKey(d);
}
