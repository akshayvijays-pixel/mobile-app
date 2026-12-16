import React, { useState } from 'react';
import { ScrollView, Text, TextInput, View, Pressable } from 'react-native';
import { usePersisted, todayKey } from '../storage';
import { DENTIST_QUESTIONS, VISIT_PLAN } from '../content';
import { Button, Card, H1, H2, P } from '../ui';
import { C } from '../theme';
import { useT, useTx } from '../i18n';

type Visit = { id: string; date: string; note: string; done: boolean };

export default function Visits() {
  const t = useT().visits;
  const tx = useTx();
  const [visits, setVisits] = usePersisted<Visit[]>('visits', []);
  const [asked, setAsked] = usePersisted<string[]>('asked', []);
  const [date, setDate] = useState(todayKey());
  const [note, setNote] = useState('');
  const valid = /^\d{4}-\d{2}-\d{2}$/.test(date) && !isNaN(Date.parse(date));

  const add = () => {
    if (!valid) return;
    setVisits((v) => [...v, { id: String(Date.now()), date, note: note.trim() || t.defaultNote, done: false }].sort((a, b) => a.date.localeCompare(b.date)));
    setNote('');
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <H1>{t.title}</H1>
      <Card>
        <H2>{t.plan}</H2>
        {VISIT_PLAN.map((p) => (
          <View key={p.when.en} style={{ marginBottom: 8 }}>
            <Text style={{ fontWeight: '700', color: C.ink }}>{tx(p.when)}</Text>
            <P>{tx(p.what)}</P>
          </View>
        ))}
      </Card>

      <Card>
        <H2>{t.add}</H2>
        <TextInput value={date} onChangeText={setDate} placeholder={t.datePh} style={inp} accessibilityLabel="Appointment date" />
        <TextInput value={note} onChangeText={setNote} placeholder={t.notePh} style={inp} accessibilityLabel="Appointment note" />
        {!valid && <Text style={{ color: C.warn, fontSize: 12 }}>{t.dateError}</Text>}
        <Button label={t.addBtn} onPress={add} />
      </Card>

      {visits.map((v) => (
        <Card key={v.id} style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Pressable onPress={() => setVisits((l) => l.map((x) => (x.id === v.id ? { ...x, done: !x.done } : x)))}
            accessibilityRole="checkbox" accessibilityState={{ checked: v.done }}
            style={{ width: 24, height: 24, borderRadius: 6, borderWidth: 2, borderColor: C.teal, backgroundColor: v.done ? C.teal : '#fff', marginRight: 12 }} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontWeight: '700', color: C.ink, textDecorationLine: v.done ? 'line-through' : 'none' }}>{v.date}</Text>
            <P>{v.note}</P>
          </View>
          <Text onPress={() => setVisits((l) => l.filter((x) => x.id !== v.id))} style={{ color: C.sub, padding: 6 }}>{t.remove}</Text>
        </Card>
      ))}

      <Card>
        <H2>{t.questions}</H2>
        {DENTIST_QUESTIONS.map((q) => {
          const on = asked.includes(q.en);
          return (
            <Pressable key={q.en} onPress={() => setAsked((a) => (on ? a.filter((x) => x !== q.en) : [...a, q.en]))} style={{ flexDirection: 'row', marginBottom: 8 }}>
              <Text style={{ color: on ? C.teal : C.sub, marginRight: 8 }}>{on ? '☑' : '☐'}</Text>
              <Text style={{ color: C.ink, flex: 1 }}>{tx(q)}</Text>
            </Pressable>
          );
        })}
      </Card>
    </ScrollView>
  );
}

const inp = { borderWidth: 1, borderColor: C.line, borderRadius: 10, padding: 10, marginBottom: 8, fontSize: 15, color: C.ink, backgroundColor: '#fff' } as const;
