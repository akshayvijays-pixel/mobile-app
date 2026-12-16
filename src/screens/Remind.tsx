import React, { useState } from 'react';
import { ScrollView, Switch, Text, View, Pressable } from 'react-native';
import { usePersisted } from '../storage';
import { DEFAULT_REMINDERS, Reminder, remindersSupported, syncReminders } from '../reminders';
import { Button, Card, H1, H2, P } from '../ui';
import { C } from '../theme';
import { useT } from '../i18n';

const fmt = (h: number, m: number) => `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;

export default function Remind() {
  const all = useT();
  const t = all.remind;
  const [list, setList] = usePersisted<Reminder[]>('reminders', DEFAULT_REMINDERS);
  const [msg, setMsg] = useState('');
  const patch = (id: string, p: Partial<Reminder>) => setList((l) => l.map((r) => (r.id === id ? { ...r, ...p } : r)));
  const shift = (r: Reminder, mins: number) => {
    const t = (r.hour * 60 + r.minute + mins + 1440) % 1440;
    patch(r.id, { hour: Math.floor(t / 60), minute: t % 60 });
  };
  const save = async () => {
    const res = await syncReminders(list, t.labels, all.appName);
    setMsg(res === 'ok' ? t.saved : res === 'denied' ? t.denied : t.unsupported);
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <H1>{t.title}</H1>
      <P style={{ marginBottom: 12 }}>{t.intro}</P>
      {list.map((r) => (
        <Card key={r.id}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flex: 1, paddingRight: 8 }}>
              <H2>{t.labels[r.id] ?? r.label}</H2>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Pressable onPress={() => shift(r, -15)} accessibilityLabel={t.earlier}><Text style={{ fontSize: 20, color: C.primary, paddingHorizontal: 8 }}>−</Text></Pressable>
                <Text style={{ fontSize: 16, color: C.ink, minWidth: 80, textAlign: 'center' }}>{fmt(r.hour, r.minute)}</Text>
                <Pressable onPress={() => shift(r, 15)} accessibilityLabel={t.later}><Text style={{ fontSize: 20, color: C.primary, paddingHorizontal: 8 }}>+</Text></Pressable>
              </View>
            </View>
            <Switch value={r.on} onValueChange={(v) => patch(r.id, { on: v })} trackColor={{ true: C.primary, false: C.line }} />
          </View>
        </Card>
      ))}
      <Button label={t.save} onPress={save} />
      {!!msg && <P style={{ marginTop: 8 }}>{msg}</P>}
      {!remindersSupported && !msg && <P style={{ marginTop: 8, fontSize: 12 }}>{t.webNote}</P>}
    </ScrollView>
  );
}
