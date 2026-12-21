import React, { useEffect, useState } from 'react';
import { Image, ScrollView, Text, View } from 'react-native';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '../supabase';
import { usePersisted } from '../storage';
import { FROM_CARERS_KEY, MY_CODE_KEY, deleteOnlineData, photoUrl, syncNow, useSyncStatus } from '../sync';
import { useS } from '../strings-sync';
import { useTx, useX } from '../i18n';
import { Button, Card, Check, H1, H2, LAYER, LayerTag, P } from '../ui';
import { RISK_TEXT } from '../care';
import { GINGIVA, L, OpdRecord, PLANNED } from '../opd';
import type { Referral } from './Referrals';
import { C } from '../theme';

/** Record the person's agreement to keep health records online (Supabase user metadata). */
export async function giveConsent() {
  if (!supabase) return;
  const { error } = await supabase.auth.updateUser({ data: { healthConsent: new Date().toISOString() } });
  if (error) throw error;
}

/** The consent points, shown at sign-up and on the consent page. */
export function ConsentText() {
  const s = useS();
  return (
    <>
      <P>{s.consentBody}</P>
      {s.consentPoints.map((p) => <P key={p}>• {p}</P>)}
    </>
  );
}

/** Asked once after logging in, if the account has not agreed yet. */
export function ConsentScreen({ onDecline }: { onDecline: () => void }) {
  const s = useS();
  const a = useX().auth;
  const [agree, setAgree] = useState(false);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const yes = async () => {
    if (!agree) { setMsg(s.consentNeeded); return; }
    setBusy(true); setMsg('');
    try { await giveConsent(); } catch { setMsg(a.offline); }
    setBusy(false);
  };
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <H1>🔒 {s.consentTitle}</H1>
      <Card>
        <ConsentText />
        <Check label={s.consentAgree} value={agree} onChange={setAgree} />
        {!!msg && <P style={{ color: C.warn }}>{msg}</P>}
        <Button label={busy ? a.loading : s.consentYes} onPress={() => { if (!busy) yes(); }} />
        <Button label={s.consentNo} kind="ghost" onPress={onDecline} />
      </Card>
    </ScrollView>
  );
}

/** Settings card: whether records are online, sync status, the app code, and withdrawing consent. */
export function OnlineCard({ session, consent, role, onTurnOn, onLogin }: {
  session: Session | null; consent: boolean; role: string; onTurnOn: () => void; onLogin: () => void;
}) {
  const s = useS();
  const sync = useSyncStatus();
  const [code] = usePersisted<string | null>(MY_CODE_KEY, null);
  const [confirm, setConfirm] = useState(false);
  const [msg, setMsg] = useState('');
  if (!supabase) return null;

  const stop = async () => {
    if (!session) return;
    if (!confirm) { setConfirm(true); setMsg(s.stopConfirm); return; }
    try {
      await deleteOnlineData(session.user.id);
      await supabase!.auth.updateUser({ data: { healthConsent: null } });
      setMsg(s.stopped);
    } catch {
      setMsg(s.stopFailed);
    }
    setConfirm(false);
  };

  return (
    <Card>
      <H2>{s.backupTitle}</H2>
      {!session ? (
        <>
          <P>{s.backupOff}</P>
          <Button label={s.needLogin} kind="ghost" onPress={onLogin} />
        </>
      ) : !consent ? (
        <>
          <P>{s.backupOff}</P>
          <Button label={s.backupTurnOn} kind="ghost" onPress={onTurnOn} />
        </>
      ) : (
        <>
          <P style={{ color: sync.status === 'offline' ? C.warn : C.teal, fontWeight: '700' }}>{s.status[sync.status]}</P>
          {sync.lastSync && <P style={{ fontSize: 12 }}>{s.lastSync} {new Date(sync.lastSync).toLocaleString()}</P>}
          <Button label={s.syncNow} kind="ghost" onPress={() => { syncNow().catch(() => {}); }} />
          {role === 'mother' && (
            <View style={{ marginVertical: 8 }}>
              <P style={{ color: C.ink, fontWeight: '700' }}>{s.myCode}</P>
              {code
                ? <Text selectable style={{ fontSize: 28, fontWeight: '800', letterSpacing: 4, color: C.primary }}>{code}</Text>
                : <P>{s.myCodeWait}</P>}
              <P style={{ fontSize: 12 }}>{s.myCodeHelp}</P>
            </View>
          )}
          <Text onPress={stop} style={{ color: C.warn, marginTop: 8 }}>{s.stop}</Text>
        </>
      )}
      {!!msg && <P style={{ marginTop: 6 }}>{msg}</P>}
    </Card>
  );
}

/** A mouth photo: the file on this phone, or else the copy on the server. */
export function RecordPhoto({ photo, photoPath, height = 140, label }: { photo?: string | null; photoPath?: string | null; height?: number; label: string }) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    let live = true;
    if (!photo && photoPath) photoUrl(photoPath).then((u) => { if (live) setUrl(u); }).catch(() => {});
    return () => { live = false; };
  }, [photo, photoPath]);
  const uri = photo || url;
  if (!uri) return null;
  return <Image source={{ uri }} style={{ width: '100%', height, borderRadius: 10, marginVertical: 8 }} resizeMode="cover" accessibilityLabel={label} />;
}

type Shared = (Partial<Referral> & Partial<OpdRecord>) & { id: string; recordType: 'referral' | 'opd'; photoPath?: string | null };

/** Mother's Records → From health workers: what her ASHA or dentist linked to her. */
export function SharedRecords({ online }: { online: boolean }) {
  const s = useS();
  const x = useX();
  const tx = useTx();
  const [list] = usePersisted<Shared[]>(FROM_CARERS_KEY, []);
  const [code] = usePersisted<string | null>(MY_CODE_KEY, null);
  const label = (opts: { id: string; t: Parameters<typeof tx>[0] }[], id?: string | null) => (id ? tx(opts.find((o) => o.id === id)?.t ?? { en: id, ml: id, hi: id }) : '');
  return (
    <>
      <LayerTag label={x.layers.uhc} color={LAYER.uhc} />
      <H1>{s.sharedTitle}</H1>
      <P style={{ marginBottom: 8 }}>{s.sharedIntro}</P>
      {!online ? <Card><P>{s.sharedOff}</P></Card> : (
        <Card>
          <P style={{ color: C.ink, fontWeight: '700' }}>{s.myCode}</P>
          {code
            ? <Text selectable style={{ fontSize: 26, fontWeight: '800', letterSpacing: 4, color: C.primary }}>{code}</Text>
            : <P>{s.myCodeWait}</P>}
          <P style={{ fontSize: 12 }}>{s.myCodeHelp}</P>
        </Card>
      )}
      {online && list.length === 0 && <P>{s.sharedEmpty}</P>}
      {list.map((r) => (
        <Card key={`${r.recordType}-${r.id}`} style={{ borderLeftWidth: 5, borderLeftColor: C.teal }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <H2>{r.recordType === 'opd' ? s.opd : s.referral}</H2>
            <Text style={{ color: C.sub }}>{r.date}</Text>
          </View>
          {r.recordType === 'opd' ? (
            <>
              {!!r.dentist && <P>{tx(L.dentist)}: {r.dentist}</P>}
              {!!r.gingiva && <P>{label(GINGIVA, r.gingiva)}</P>}
              {!!r.diagnosis && <P style={{ color: C.ink, fontWeight: '600' }}>{r.diagnosis}</P>}
              {!!r.todayTx && <P>{r.todayTx}</P>}
              {!!r.planned && <P style={{ color: r.planned === 'urgent' ? C.warn : C.teal, fontWeight: '700' }}>{label(PLANNED, r.planned)}</P>}
              {!!r.nextVisit && <P>{tx(L.nextVisit)}: {r.nextVisit}</P>}
            </>
          ) : (
            <>
              {r.kind !== 'history' && r.risk && <P style={{ fontWeight: '700' }}>{tx(RISK_TEXT[r.risk].label)}</P>}
              {r.place != null && <P>{x.referTo}: {x.referPlaces[r.place]}</P>}
              {r.status && <P>{x.status[r.status]}</P>}
              {!!r.notes && <P>{x.notes}: {r.notes}</P>}
            </>
          )}
          <RecordPhoto photoPath={r.photoPath} label={x.photo} />
        </Card>
      ))}
    </>
  );
}
