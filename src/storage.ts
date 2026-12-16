import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState, useCallback } from 'react';

// Small persisted-state hook. Data stays on the device only.
export function usePersisted<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(key)
      .then((raw) => { if (raw != null) setValue(JSON.parse(raw)); })
      .finally(() => setLoaded(true));
  }, [key]);

  const update = useCallback((next: T | ((prev: T) => T)) => {
    setValue((prev) => {
      const v = typeof next === 'function' ? (next as (p: T) => T)(prev) : next;
      AsyncStorage.setItem(key, JSON.stringify(v)).catch(() => {});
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
