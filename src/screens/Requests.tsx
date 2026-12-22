import React, { useState } from 'react';
import { Linking, ScrollView, Share, Text, View } from 'react-native';
import { Consult, ConsultError, Consults, SLOTS, clock, slotOf, timesIn } from '../consults';
import { useC } from '../strings-consult';
import { fill } from '../i18n';
import { usePersisted, todayKey } from '../storage';
import { MY_CODE_KEY } from '../sync';
import { Button, Card, Chip, Field, H1, H2, P } from '../ui';
import { C } from '../theme';
import { DayPicker, NeedsOnline, STATUS_COLOR, TapTwice, useDay } from './Book';

/** Pick a day and time for one request, or decline it. */
function Answer({ r, taken, consults, onDone }: { r: Consult; taken: Set<string>; consults: Consults; onDone: () => void }) {
  const c = useC();
  // Start from the time already given, or else from what she asked for.
  const [date, setDate] = useState<string | null>(r.visit_date ?? (r.pref_date >= todayKey() ? r.pref_date : null));
  const [slot, setSlot] = useState(r.visit_time ? slotOf(r.visit_time) : r.pref_slot);
  const [time, setTime] = useState<string | null>(r.visit_time);
  const [reply, setReply] = useState(r.reply);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const answer = async (confirm: boolean) => {
    if (busy) return;
    if (confirm && (!date || !time)) { setMsg(c.needTime); return; }
    setBusy(true); setMsg('');
    const e = await consults.answer(r.id, confirm, date, time, reply.trim()).catch((): ConsultError => 'offline');
    setBusy(false);
    if (e) setMsg(c.errors[e]); else onDone();
  };
  return (
    <View style={{ marginTop: 10 }}>
      <DayPicker from={0} count={30} value={date} onChange={(d) => { setDate(d); setTime(null); }} />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {SLOTS.map((s) => <Chip key={s} label={c.slots[s]} active={slot === s} onPress={() => { setSlot(s); setTime(null); }} />)}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {timesIn(slot).filter((t) => !taken.has(`${date} ${t}`)).map((t) => (
          <Chip key={t} label={clock(t)} active={time === t} color={C.teal} onPress={() => setTime(t)} />
        ))}
      </View>
      <Field label={c.reply} value={reply} onChangeText={setReply} multiline />
      <Button label={c.confirm} onPress={() => { answer(true); }} />
      {!!msg && <P style={{ color: C.warn, marginTop: 6 }}>{msg}</P>}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <TapTwice label={c.decline} sure={c.declineSure} onConfirm={() => { answer(false); }} />
        <Text accessibilityRole="button" onPress={onDone} style={{ color: C.sub, paddingVertical: 10 }}>{c.close}</Text>
      </View>
    </View>
  );
}

/** Dentist: consultation requests from patients, and the confirmed ones by date. */
export default function Requests({ consults, onSettings }: { consults: Consults; onSettings: () => void }) {
  const c = useC();
  const day = useDay();
  const [code] = usePersisted<string | null>(MY_CODE_KEY, null);
  const [open, setOpen] = useState<string | null>(null);
  const today = todayKey();
  const at = (r: Consult) => `${r.visit_date} ${r.visit_time}`;
  const { list } = consults;
  const fresh = list.filter((r) => r.status === 'pending').sort((a, b) => a.pref_date.localeCompare(b.pref_date));
  const upcoming = list.filter((r) => r.status === 'confirmed' && (r.visit_date ?? '') >= today).sort((a, b) => at(a).localeCompare(at(b)));
  const past = list.filter((r) => !fresh.includes(r) && !upcoming.includes(r));

  const card = (r: Consult) => (
    <Card key={r.id} style={{ borderLeftWidth: 5, borderLeftColor: STATUS_COLOR[r.status] }}>
      <H2>{r.mother_name || '—'}</H2>
      {r.status === 'confirmed' && r.visit_date && r.visit_time
        ? <Text style={{ color: C.teal, fontSize: 18, fontWeight: '800' }}>{day(r.visit_date)}, {clock(r.visit_time)}</Text>
        : <P>{fill(c.asked, { when: `${day(r.pref_date)}, ${c.slots[r.pref_slot]}` })}</P>}
      <P style={{ color: C.ink, fontWeight: '600' }}>{c.reasons[r.reason] ?? r.reason}{r.week ? ` · ${fill(c.week, { n: r.week })}` : ''}</P>
      {!!r.note && <P>{r.note}</P>}
      {!!r.phone && (
        <Text accessibilityRole="link" onPress={() => { Linking.openURL(`tel:${r.phone.replace(/[^\d+]/g, '')}`).catch(() => {}); }}
          style={{ color: C.primary, paddingVertical: 6, fontWeight: '600' }}>📞 {fill(c.call, { phone: r.phone })}</Text>
      )}
      {past.includes(r)
        ? r.status !== 'confirmed' && <Text style={{ color: STATUS_COLOR[r.status], fontWeight: '700' }}>{c.status[r.status]}</Text>
        : open === r.id
          ? <Answer r={r} consults={consults} onDone={() => setOpen(null)}
              taken={new Set(upcoming.filter((u) => u.id !== r.id).map(at))} />
          : <Button label={r.status === 'pending' ? c.reqAnswer : c.changeTime} kind={r.status === 'pending' ? 'primary' : 'ghost'} onPress={() => setOpen(r.id)} />}
    </Card>
  );

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <H1>{c.reqTitle}</H1>
      {!consults.active ? <NeedsOnline onSettings={onSettings} /> : (
        <>
          <Card>
            <P style={{ color: C.ink, fontWeight: '700' }}>{c.yourCode}</P>
            {code
              ? <Text selectable style={{ fontSize: 28, fontWeight: '800', letterSpacing: 4, color: C.primary }}>{code}</Text>
              : <P>{c.codeWait}</P>}
            <P style={{ fontSize: 12 }}>{c.yourCodeHelp}</P>
            {code && <Button label={c.shareCode} kind="ghost" onPress={() => { Share.share({ message: fill(c.shareText, { code }) }).catch(() => {}); }} />}
          </Card>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <H2>{c.fresh}</H2>
            <Chip label={c.refresh} onPress={() => { consults.refresh().catch(() => {}); }} />
          </View>
          {consults.error && <P style={{ color: C.warn, marginBottom: 8 }}>{c.errors[consults.error]}</P>}
          {fresh.length === 0 && !consults.error && <P style={{ marginBottom: 12 }}>{c.freshNone}</P>}
          {fresh.map(card)}
          <H2>{c.upcoming}</H2>
          {upcoming.length === 0 && <P style={{ marginBottom: 12 }}>{c.upcomingNone}</P>}
          {upcoming.map(card)}
          {past.length > 0 && <H2>{c.past}</H2>}
          {past.map(card)}
        </>
      )}
    </ScrollView>
  );
}
