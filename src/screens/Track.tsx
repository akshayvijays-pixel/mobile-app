import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { usePersisted, todayKey } from '../storage';
import { Card, Chip, H1, H2, P } from '../ui';
import { C } from '../theme';
import { RED_FLAGS } from '../content';

type Entry = { bleeding: 0 | 1 | 2; swelling: boolean; sensitivity: boolean; pain: 0 | 1 | 2 | 3; vomited: boolean; brushedAM: boolean; brushedPM: boolean; flossed: boolean };
const EMPTY: Entry = { bleeding: 0, swelling: false, sensitivity: false, pain: 0, vomited: false, brushedAM: false, brushedPM: false, flossed: false };

export default function Track() {
  const [log, setLog] = usePersisted<Record<string, Entry>>('log', {});
  const key = todayKey();
  const e = log[key] ?? EMPTY;
  const set = (patch: Partial<Entry>) => setLog((l) => ({ ...l, [key]: { ...(l[key] ?? EMPTY), ...patch } }));

  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (13 - i));
    return { k: todayKey(d), label: d.getDate() };
  });
  const recent = days.map((d) => log[d.k]).filter(Boolean) as Entry[];
  const bleedDays = recent.filter((x) => x.bleeding > 0).length;
  let streak = 0;
  for (let i = days.length - 1; i >= 0; i--) { const x = log[days[i].k]; if (x && x.brushedAM && x.brushedPM) streak++; else if (i < days.length - 1) break; }
  const alert = e.swelling || e.pain >= 3 || e.bleeding === 2;

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <H1>Today</H1>
      <P style={{ marginBottom: 12 }}>A 20-second check-in. Your log stays on this phone.</P>

      <Card>
        <H2>Habits</H2>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          <Chip label="Brushed morning" active={e.brushedAM} color={C.teal} onPress={() => set({ brushedAM: !e.brushedAM })} />
          <Chip label="Brushed night" active={e.brushedPM} color={C.teal} onPress={() => set({ brushedPM: !e.brushedPM })} />
          <Chip label="Flossed" active={e.flossed} color={C.teal} onPress={() => set({ flossed: !e.flossed })} />
        </View>
      </Card>

      <Card>
        <H2>Gum bleeding</H2>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          {(['None', 'A little', 'A lot'] as const).map((l, i) => <Chip key={l} label={l} active={e.bleeding === i} onPress={() => set({ bleeding: i as 0 | 1 | 2 })} />)}
        </View>
        <H2>Tooth or gum pain</H2>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          {(['None', 'Mild', 'Moderate', 'Severe'] as const).map((l, i) => <Chip key={l} label={l} active={e.pain === i} onPress={() => set({ pain: i as 0 | 1 | 2 | 3 })} />)}
        </View>
        <H2>Anything else?</H2>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          <Chip label="Swelling" active={e.swelling} onPress={() => set({ swelling: !e.swelling })} />
          <Chip label="Sensitive teeth" active={e.sensitivity} onPress={() => set({ sensitivity: !e.sensitivity })} />
          <Chip label="Vomited today" active={e.vomited} onPress={() => set({ vomited: !e.vomited })} />
        </View>
        {e.vomited && <P style={{ marginTop: 4 }}>Tip: rinse with water or baking soda in water, then wait about 30 minutes before brushing.</P>}
      </Card>

      {alert && (
        <Card style={{ backgroundColor: C.warnSoft, borderColor: C.warn }}>
          <H2>Please contact your dentist today</H2>
          {RED_FLAGS.map((r) => <Text key={r} style={{ color: C.warn, marginBottom: 2 }}>• {r}</Text>)}
        </Card>
      )}

      <Card>
        <H2>Last 14 days</H2>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 70 }}>
          {days.map((d) => {
            const x = log[d.k];
            const h = x ? 14 + x.bleeding * 22 : 6;
            const col = !x ? C.line : x.bleeding === 0 ? C.teal : x.bleeding === 1 ? '#E3A15A' : C.warn;
            return (
              <View key={d.k} style={{ alignItems: 'center', flex: 1 }}>
                <View style={{ width: 10, height: h, borderRadius: 5, backgroundColor: col }} />
                <Text style={{ fontSize: 10, color: C.sub, marginTop: 4 }}>{d.label}</Text>
              </View>
            );
          })}
        </View>
        <P style={{ marginTop: 8 }}>Bleeding on {bleedDays} of {recent.length} logged days · brushing streak {streak} {streak === 1 ? 'day' : 'days'}</P>
        {bleedDays >= 5 && <P style={{ color: C.warn, marginTop: 4 }}>Bleeding most days? Mention it at your next dental visit — a cleaning usually helps.</P>}
      </Card>
    </ScrollView>
  );
}
