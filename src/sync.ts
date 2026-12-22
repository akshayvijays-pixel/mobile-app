// Copies the app's records to the Supabase server and back.
//
// The phone stays the first place data is saved, so the app works offline.
// When the person is signed in and has agreed to online storage, changes are
// uploaded a moment after they are made, and the server copy is downloaded on
// start, on return to the app, and after logging in on another phone.
// Tables and access rules: supabase/migrations/20261221_app_data_sync.sql.
import { AppState, Platform } from 'react-native';
import { useEffect, useState } from 'react';
import { File } from 'expo-file-system';
import { supabase } from './supabase';
import { getStored, onLocalChange, setStored } from './storage';

/** The person's own records, one server row per key. */
export const DOC_KEYS = ['ids', 'anc', 'selfcheck', 'dentalHistory', 'visits', 'asked', 'log', 'dentistSelf'] as const;
/** Lists made by ASHAs and dentists, one server row per item so the mother can see the ones about her. */
export const LIST_KEYS = { referrals: 'referral', opd: 'opd' } as const;
type ListKey = keyof typeof LIST_KEYS;
/** Local copy of the records ASHAs and dentists linked to this mother (read-only). */
export const FROM_CARERS_KEY = 'fromCarers';
/** This account's app code. A mother gives hers to her ASHA or dentist; a dentist gives theirs to patients for booking. */
export const MY_CODE_KEY = 'myAppCode';
/** Last downloaded consultation bookings (src/consults.ts). */
export const CONSULTS_KEY = 'consults';
/** The dentist a mother last booked with: app code and name. */
export const MY_DENTIST_KEY = 'myDentist';

const META_KEY = 'sync:meta';
const isDoc = (k: string): k is (typeof DOC_KEYS)[number] => (DOC_KEYS as readonly string[]).includes(k);
const isList = (k: string): k is ListKey => k in LIST_KEYS;

type Meta = {
  owner: string | null; // account whose data is on this phone
  dirty: string[]; // keys changed here and not yet uploaded
  changed: Record<string, string>; // when each key last changed (here or on the server)
  known: Record<string, string[]>; // list item ids already on the server
  codes: Record<string, string | null>; // app code → mother's account id
  lastSync: string | null;
};
const emptyMeta = (): Meta => ({ owner: null, dirty: [], changed: {}, known: {}, codes: {}, lastSync: null });

/** Items in the referral and OPD lists carry these sync fields. */
type Item = { id: string; photo?: string | null; photoPath?: string | null; patientCode?: string; [k: string]: unknown };

export type SyncState = 'off' | 'syncing' | 'ok' | 'offline';
let state: { status: SyncState; lastSync: string | null } = { status: 'off', lastSync: null };
const statusListeners = new Set<(s: typeof state) => void>();
const setStatus = (status: SyncState, lastSync = state.lastSync) => {
  state = { status, lastSync };
  statusListeners.forEach((l) => l(state));
};

/** Sync status for the Settings screen. */
export function useSyncStatus() {
  const [s, setS] = useState(state);
  useEffect(() => { statusListeners.add(setS); return () => { statusListeners.delete(setS); }; }, []);
  return s;
}

let config: { userId: string; name: string; role: string | null } | null = null;
let running: Promise<void> | null = null;
let again = false;
let timer: ReturnType<typeof setTimeout> | null = null;
let metaCache: Meta | null = null;

async function loadMeta(): Promise<Meta> {
  if (!metaCache) metaCache = { ...emptyMeta(), ...((await getStored<Meta>(META_KEY)) ?? {}) };
  return metaCache;
}
async function saveMeta() {
  if (metaCache) await setStored(META_KEY, metaCache, true);
}

// Note every local change, even when sync is off, so it is uploaded later.
onLocalChange((key) => {
  if (!isDoc(key) && !isList(key)) return;
  loadMeta().then((m) => {
    if (!m.dirty.includes(key)) m.dirty.push(key);
    m.changed[key] = new Date().toISOString();
    return saveMeta();
  }).then(() => schedule(1500)).catch(() => {});
});

function schedule(ms: number) {
  if (!config) return;
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => { timer = null; syncNow().catch(() => {}); }, ms);
}

if (Platform.OS !== 'web') {
  AppState.addEventListener('change', (s) => { if (s === 'active') schedule(300); });
}

/**
 * Turn sync on (signed in and agreed) or off. Called by App whenever the
 * account, role or consent changes.
 */
export function configureSync(next: { userId: string; name: string; role: string | null } | null) {
  config = next;
  if (!next) { if (timer) clearTimeout(timer); setStatus('off'); return; }
  schedule(200);
}

/** Upload local changes, then download the server copy. Safe to call any time. */
export function syncNow(): Promise<void> {
  if (running) { again = true; return running; }
  running = (async () => {
    do {
      again = false;
      await runOnce();
    } while (again);
  })().finally(() => { running = null; });
  return running;
}

async function runOnce() {
  const cfg = config;
  if (!supabase || !cfg) return;
  const db = supabase;
  setStatus('syncing');
  try {
    const m = await loadMeta();
    await adoptPhoneData(m, cfg.userId);

    // Profile: name, role, consent time, and the app code.
    const { data: prof, error: pe } = await db.from('profiles')
      .upsert({ id: cfg.userId, name: cfg.name, role: cfg.role, consent_at: new Date().toISOString() })
      .select('link_code').single();
    if (pe) throw pe;
    if (prof?.link_code) await setStored(MY_CODE_KEY, prof.link_code, true);

    // 1. Upload the person's own records.
    for (const key of m.dirty.filter(isDoc)) {
      const at = m.changed[key] ?? new Date().toISOString();
      const data = await getStored(key);
      const { error } = await db.from('app_data').upsert({ owner: cfg.userId, key, data, updated_at: at });
      if (error) throw error;
      if (m.changed[key] === at) m.dirty = m.dirty.filter((k) => k !== key);
    }

    // 2. Upload referral and OPD lists, item by item.
    for (const key of m.dirty.filter(isList)) {
      const at = m.changed[key];
      await pushList(m, cfg.userId, key);
      if (m.changed[key] === at) m.dirty = m.dirty.filter((k) => k !== key);
    }
    await saveMeta();

    // 3. Download the person's own records changed on another phone.
    const { data: docs, error: de } = await db.from('app_data').select('key, data, updated_at').eq('owner', cfg.userId);
    if (de) throw de;
    for (const row of docs ?? []) {
      if (!isDoc(row.key) || m.dirty.includes(row.key)) continue;
      const local = m.changed[row.key];
      if (!local || new Date(row.updated_at) > new Date(local)) {
        await setStored(row.key, row.data ?? undefined, true);
        m.changed[row.key] = row.updated_at;
      }
    }

    // 4. Download referral and OPD lists.
    const { data: recs, error: re } = await db.from('care_records').select('id, kind, data, photo_path, deleted').eq('owner', cfg.userId);
    if (re) throw re;
    for (const key of Object.keys(LIST_KEYS) as ListKey[]) {
      if (m.dirty.includes(key)) continue;
      const rows = (recs ?? []).filter((r) => r.kind === LIST_KEYS[key] && !r.deleted);
      if (!rows.length && !(m.known[key]?.length)) continue;
      const local = (await getStored<Item[]>(key)) ?? [];
      const byId = new Map(local.map((i) => [i.id, i]));
      const merged = rows.map((r) => {
        const here = byId.get(r.id);
        return { ...(r.data as Item), id: r.id, photoPath: r.photo_path, photo: here?.photo ?? null };
      }).sort((a, b) => Number(b.id) - Number(a.id));
      if (JSON.stringify(merged) !== JSON.stringify(local)) await setStored(key, merged, true);
      m.known[key] = merged.map((i) => i.id);
    }

    // 5. Mothers: records their ASHA or dentist linked to them.
    if (cfg.role === 'mother') {
      const { data: mine, error: me } = await db.from('care_records')
        .select('id, kind, data, photo_path, updated_at').eq('patient_id', cfg.userId).eq('deleted', false);
      if (me) throw me;
      const list = (mine ?? []).map((r) => ({ ...(r.data as Item), id: r.id, recordType: r.kind, photoPath: r.photo_path, photo: null }))
        .sort((a, b) => Number(b.id) - Number(a.id));
      await setStored(FROM_CARERS_KEY, list, true);
    }

    m.lastSync = new Date().toISOString();
    await saveMeta();
    setStatus('ok', m.lastSync);
  } catch {
    setStatus('offline');
  }
}

/** Data on this phone that belongs to no account (or to another account). */
async function adoptPhoneData(m: Meta, userId: string) {
  if (m.owner === userId) return;
  const keys = [...DOC_KEYS, ...Object.keys(LIST_KEYS)];
  if (m.owner) {
    // Another account was used on this phone. Keep its unsent changes aside
    // (they are sent when it logs in again) and start clean for this one.
    if (m.dirty.length) {
      const backup: Record<string, unknown> = {};
      for (const k of m.dirty) backup[k] = await getStored(k);
      await setStored(`sync:backup:${m.owner}`, backup, true);
    }
    for (const k of [...keys, FROM_CARERS_KEY, MY_CODE_KEY, MY_DENTIST_KEY]) await setStored(k, undefined, true);
    // Bookings may already have been downloaded for the new account.
    const bookings = await getStored<{ owner: string }>(CONSULTS_KEY);
    if (bookings?.owner !== userId) await setStored(CONSULTS_KEY, undefined, true);
    Object.assign(m, emptyMeta());
    const mine = await getStored<Record<string, unknown>>(`sync:backup:${userId}`);
    if (mine) {
      for (const [k, v] of Object.entries(mine)) { await setStored(k, v, true); m.dirty.push(k); m.changed[k] = new Date().toISOString(); }
      await setStored(`sync:backup:${userId}`, undefined, true);
    }
  } else {
    // First sync on this phone: upload what is already here, unless the
    // account already has that kind of record online (then the online copy
    // wins). Referral and OPD items are merged.
    const { data: online, error } = await supabase!.from('app_data').select('key').eq('owner', userId);
    if (error) throw error;
    const onServer = new Set((online ?? []).map((r) => r.key as string));
    for (const k of keys) {
      if (isDoc(k) && onServer.has(k)) { m.dirty = m.dirty.filter((d) => d !== k); delete m.changed[k]; continue; }
      if ((await getStored(k)) != null && !m.dirty.includes(k)) {
        m.dirty.push(k);
        m.changed[k] = m.changed[k] ?? new Date().toISOString();
      }
    }
  }
  m.owner = userId;
  await saveMeta();
}

async function pushList(m: Meta, userId: string, key: ListKey) {
  const db = supabase!;
  let list = (await getStored<Item[]>(key)) ?? [];
  let changedHere = false;
  for (const item of list) {
    // Link to the mother's account if the worker entered her app code.
    let patientId: string | null = null;
    const code = item.patientCode?.trim().toUpperCase();
    if (code) {
      if (!(code in m.codes)) {
        const { data, error } = await db.rpc('find_patient', { code });
        if (error) throw error;
        m.codes[code] = (data as { patient_id: string }[] | null)?.[0]?.patient_id ?? null;
      }
      patientId = m.codes[code];
    }
    // Upload the photo once.
    let photoPath = item.photoPath ?? null;
    if (item.photo && !photoPath) {
      photoPath = `${userId}/${key}-${item.id}.jpg`;
      const body = await readPhoto(item.photo);
      if (body) {
        const { error } = await db.storage.from('photos').upload(photoPath, body, { contentType: 'image/jpeg', upsert: true });
        if (error) throw error;
        item.photoPath = photoPath;
        changedHere = true;
      } else {
        photoPath = null;
      }
    }
    // The phone's own file path means nothing on another phone.
    const { photo: _photo, photoPath: _path, ...data } = item;
    const { error } = await db.from('care_records').upsert({
      owner: userId, id: item.id, kind: LIST_KEYS[key], patient_id: patientId, data, photo_path: photoPath, deleted: false, updated_at: new Date().toISOString(),
    });
    if (error) throw error;
  }
  // Items removed on this phone are removed on the server too.
  const ids = list.map((i) => i.id);
  const gone = (m.known[key] ?? []).filter((id) => !ids.includes(id));
  if (gone.length) {
    const { error } = await db.from('care_records').update({ deleted: true, data: {}, photo_path: null, updated_at: new Date().toISOString() })
      .eq('owner', userId).in('id', gone);
    if (error) throw error;
    await db.storage.from('photos').remove(gone.map((id) => `${userId}/${key}-${id}.jpg`)).catch(() => {});
  }
  m.known[key] = ids;
  if (changedHere) {
    // Save the photo paths, keeping anything added on this phone meanwhile.
    const now = (await getStored<Item[]>(key)) ?? [];
    const paths = new Map(list.map((i) => [i.id, i.photoPath]));
    list = now.map((i) => (paths.get(i.id) && !i.photoPath ? { ...i, photoPath: paths.get(i.id) } : i));
    await setStored(key, list, true);
  }
}

async function readPhoto(uri: string): Promise<ArrayBuffer | null> {
  try {
    if (Platform.OS === 'web') return await (await fetch(uri)).arrayBuffer();
    const f = new File(uri);
    return f.exists ? await f.arrayBuffer() : null;
  } catch {
    return null;
  }
}

/** A short-lived link to a photo stored on the server. */
export async function photoUrl(path: string): Promise<string | null> {
  if (!supabase) return null;
  const { data } = await supabase.storage.from('photos').createSignedUrl(path, 3600);
  return data?.signedUrl ?? null;
}

/**
 * Withdraw consent: delete everything this account stored online and stop
 * syncing. The records on this phone stay.
 */
export async function deleteOnlineData(userId: string) {
  if (!supabase) return;
  const db = supabase;
  // Stop syncing first so nothing is uploaded again meanwhile.
  configureSync(null);
  if (running) await running.catch(() => {});
  const { data: files } = await db.storage.from('photos').list(userId, { limit: 1000 });
  if (files?.length) await db.storage.from('photos').remove(files.map((f) => `${userId}/${f.name}`));
  // Bookings. PGRST202 means the booking SQL was never run, so there are none.
  const { error: ce } = await db.rpc('leave_consultations');
  if (ce && ce.code !== 'PGRST202') throw ce;
  for (const t of ['care_records', 'app_data'] as const) {
    const { error } = await db.from(t).delete().eq('owner', userId);
    if (error) throw error;
  }
  const { error } = await db.from('profiles').delete().eq('id', userId);
  if (error) throw error;
  const m = await loadMeta();
  Object.assign(m, emptyMeta());
  await saveMeta();
  await setStored(FROM_CARERS_KEY, undefined, true);
  await setStored(MY_CODE_KEY, undefined, true);
  await setStored(CONSULTS_KEY, undefined, true);
}
