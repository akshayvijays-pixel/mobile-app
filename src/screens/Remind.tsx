import React, { useState } from 'react';
import { ScrollView, Switch, Text, View, Pressable } from 'react-native';
import { usePersisted } from '../storage';
import { DEFAULT_REMINDERS, Reminder, remindersSupported, syncReminders } from '../reminders';
import { Button, Card, H1, H2, P } from '../ui';
import { C } from '../theme';

const fmt = (h: number, m: number) => `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;

export default function Remind() {
  const [list, setList] = usePersisted<Reminder[]>('reminders', DEFAULT_REMINDERS);
  const [msg, setMsg] = useState('');
  const patch = (id: string, p: Partial<Reminder>) => setList((l) => l.map((r) => (r.id === id ? { ...r, ...p } : r)));
  const shift = (r: Reminder, mins: number) => {
    const t = (r.hour * 60 + r.minute + mins + 1440) % 1440;
    patch(r.id, { hour: Math.floor(t / 60), minute: t % 60 });
  };
  const save = async () => {
    const res = await syncReminders(list);
    setMsg(res === 'ok' ? 'Reminders saved.' : res === 'denied' ? 'Notifications are turned off for this app in your phone settings.' : 'Reminders work in the phone app, not in this web preview.');
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <H1>Reminders</H1>
      <P style={{ marginBottom: 12 }}>Brush twice a day for two minutes with fluoride toothpaste, and clean between your teeth once a day.</P>
      {list.map((r) => (
        <Card key={r.id}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flex: 1, paddingRight: 8 }}>
              <H2>{r.label}</H2>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Pressable onPress={() => shift(r, -15)} accessibilityLabel="15 minutes earlier"><Text style={{ fontSize: 20, color: C.primary, paddingHorizontal: 8 }}>−</Text></Pressable>
                <Text style={{ fontSize: 16, color: C.ink, minWidth: 80, textAlign: 'center' }}>{fmt(r.hour, r.minute)}</Text>
                <Pressable onPress={() => shift(r, 15)} accessibilityLabel="15 minutes later"><Text style={{ fontSize: 20, color: C.primary, paddingHorizontal: 8 }}>+</Text></Pressable>
              </View>
            </View>
            <Switch value={r.on} onValueChange={(v) => patch(r.id, { on: v })} trackColor={{ true: C.primary, false: C.line }} />
          </View>
        </Card>
      ))}
      <Button label="Save reminders" onPress={save} />
      {!!msg && <P style={{ marginTop: 8 }}>{msg}</P>}
      {!remindersSupported && !msg && <P style={{ marginTop: 8, fontSize: 12 }}>Notifications are sent by the iOS and Android app. This web preview only stores your times.</P>}
    </ScrollView>
  );
}
