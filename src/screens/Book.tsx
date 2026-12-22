import React, { useEffect, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Consult, ConsultError, Consults, REASONS, SLOTS, Slot, clock, findDentist } from '../consults';
import { useC } from '../strings-consult';
import { SPEECH_LANG, fill, useLang } from '../i18n';
import { usePersisted, todayKey } from '../storage';
import { MY_DENTIST_KEY } from '../sync';
import { Button, Card, Chip, Field, H1, H2, P } from '../ui';
import { C } from '../theme';

/** A YYYY-MM-DD day in the app's language, such as "Wed, 23 Dec". */
export function useDay() {
  const { lang } = useLang();
  return (key: string) => {
    const d = new Date(`${key}T00:00:00`);
    try { return d.toLocaleDateString(SPEECH_LANG[lang], { weekday: 'short', day: 'numeric', month: 'short' }); } catch { return key; }
  };
}

/** A sideways-scrolling row of days to pick from. */
export function DayPicker({ from, count, value, onChange }: { from: number; count: number; value: string | null; onChange: (d: string) => void }) {
  const day = useDay();
  const days = Array.from({ length: count }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + from + i); return todayKey(d); });
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 4, flexGrow: 0 }}>
      {days.map((d) => <Chip key={d} label={day(d)} active={value === d} color={C.teal} onPress={() => onChange(d)} />)}
    </ScrollView>
  );
}

export const STATUS_COLOR: Record<Consult['status'], string> = { pending: '#A8840E', confirmed: C.teal, declined: C.warn, cancelled: C.sub };

/** Shown when the person has no account or has not turned on online records. */
export function NeedsOnline({ onSettings }: { onSettings: () => void }) {
  const c = useC();
  return (
    <Card>
      <H2>{c.offTitle}</H2>
      <P>{c.offBody}</P>
      <Button label={c.openSettings} onPress={onSettings} />
    </Card>
  );
}

/** Text that acts only on the second tap. */
export function TapTwice({ label, sure, onConfirm }: { label: string; sure: string; onConfirm: () => void }) {
  const [asked, setAsked] = useState(false);
  return (
    <Text accessibilityRole="button" onPress={() => { if (asked) { setAsked(false); onConfirm(); } else setAsked(true); }}
      style={{ color: C.warn, paddingVertical: 10, fontWeight: asked ? '700' : '400' }}>{asked ? sure : label}</Text>
  );
}

const CODE_LENGTH = 6;

/** Mother: ask a dentist for a consultation and see the answers. */
export default function Book({ consults, week, onSettings }: { consults: Consults; week: number | null; onSettings: () => void }) {
  const c = useC();
  const day = useDay();
  // The dentist from the last booking is filled in for the next one.
  const [dentist, setDentist] = usePersisted<{ code: string; name: string } | null>(MY_DENTIST_KEY, null);
  const [typed, setTyped] = useState<string | null>(null);
  const code = typed ?? dentist?.code ?? '';
  const known = dentist && dentist.code === code ? dentist : null;
  const [codeError, setCodeError] = useState<ConsultError | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const [slot, setSlot] = useState<Slot | null>(null);
  const [reason, setReason] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [phone, setPhone] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ text: string; ok: boolean } | null>(null);

  // Show the dentist's name as soon as the whole code is typed.
  const { active } = consults;
  const needsLookup = active && code.length === CODE_LENGTH && !known;
  useEffect(() => {
    if (!needsLookup) return;
    let live = true;
    findDentist(code).then((r) => {
      if (!live) return;
      if (r === null) setCodeError('noDentist');
      else if (typeof r === 'string') setCodeError(r);
      else setDentist({ code, name: r.name });
    }).catch(() => { if (live) setCodeError('offline'); });
    return () => { live = false; };
  }, [needsLookup, code, setDentist]);

  const send = async () => {
    if (busy) return;
    if (code.length !== CODE_LENGTH || !date || !slot || !reason) { setMsg({ text: c.needAll, ok: false }); return; }
    setBusy(true); setMsg(null);
    const e = await consults.request({ code, date, slot, reason, note: note.trim(), phone: phone.trim(), week }).catch((): ConsultError => 'offline');
    setBusy(false);
    if (e) { setMsg({ text: c.errors[e], ok: false }); return; }
    setDate(null); setSlot(null); setReason(null); setNote('');
    setMsg({ text: c.sent, ok: true });
  };
  const cancel = async (id: string) => {
    const e = await consults.cancel(id).catch((): ConsultError => 'offline');
    setMsg(e ? { text: c.errors[e], ok: false } : null);
  };

  const label = (text: string) => <Text style={{ color: C.ink, fontWeight: '700', marginTop: 8, marginBottom: 6 }}>{text}</Text>;

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <H1>{c.bookTitle}</H1>
      <P style={{ marginBottom: 12 }}>{c.bookIntro}</P>
      <Card style={{ backgroundColor: C.warnSoft, borderColor: C.warn }}><P style={{ color: C.warn }}>{c.urgent}</P></Card>

      {!active ? <NeedsOnline onSettings={onSettings} /> : (
        <>
          <Card>
            <Field label={c.code} value={code} placeholder="ABC123"
              onChangeText={(t) => { setCodeError(null); setTyped(t.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, CODE_LENGTH)); }} />
            {known
              ? <P style={{ color: C.teal, fontWeight: '700' }}>✓ {known.name || c.dentist}</P>
              : codeError && needsLookup
                ? <P style={{ color: C.warn }}>{c.errors[codeError]}</P>
                : <P style={{ fontSize: 12 }}>{c.codeHelp}</P>}
            {label(c.day)}
            <DayPicker from={1} count={21} value={date} onChange={setDate} />
            {label(c.part)}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {SLOTS.map((s) => <Chip key={s} label={c.slots[s]} active={slot === s} color={C.teal} onPress={() => setSlot(s)} />)}
            </View>
            {label(c.reason)}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {REASONS.map((r) => <Chip key={r} label={c.reasons[r]} active={reason === r} color={C.teal} onPress={() => setReason(r)} />)}
            </View>
            <Field label={c.note} value={note} onChangeText={setNote} multiline />
            <Field label={c.phone} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
            <P style={{ fontSize: 12 }}>{c.shared}</P>
            <Button label={busy ? c.sending : c.send} onPress={send} />
            {msg && <P style={{ color: msg.ok ? C.teal : C.warn, marginTop: 8, fontWeight: '600' }}>{msg.text}</P>}
          </Card>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <H2>{c.mine}</H2>
            <Chip label={c.refresh} onPress={() => { consults.refresh().catch(() => {}); }} />
          </View>
          {consults.error && <P style={{ color: C.warn, marginBottom: 8 }}>{c.errors[consults.error]}</P>}
          {consults.list.length === 0 && !consults.error && <P>{c.none}</P>}
          {consults.list.map((r) => (
            <Card key={r.id} style={{ borderLeftWidth: 5, borderLeftColor: STATUS_COLOR[r.status] }}>
              <Text style={{ color: STATUS_COLOR[r.status], fontWeight: '800' }}>{c.status[r.status]}</Text>
              {r.status === 'confirmed' && r.visit_date && r.visit_time && (
                <Text style={{ color: C.ink, fontSize: 20, fontWeight: '800', marginVertical: 4 }}>{day(r.visit_date)}, {clock(r.visit_time)}</Text>
              )}
              <P style={{ color: C.ink }}>{r.dentist_name || c.dentist} · {c.reasons[r.reason] ?? r.reason}</P>
              {r.status !== 'confirmed' && <P>{fill(c.asked, { when: `${day(r.pref_date)}, ${c.slots[r.pref_slot]}` })}</P>}
              {!!r.reply && <P style={{ marginTop: 4 }}>{c.replyFrom} {r.reply}</P>}
              {(r.status === 'pending' || (r.status === 'confirmed' && (r.visit_date ?? '') >= todayKey())) && (
                <TapTwice label={c.cancel} sure={c.cancelSure} onConfirm={() => { cancel(r.id); }} />
              )}
            </Card>
          ))}
        </>
      )}
    </ScrollView>
  );
}
