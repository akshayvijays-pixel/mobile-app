import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { usePersisted, todayKey } from '../storage';
import { Card, Chip, H1, H2, P } from '../ui';
import { C } from '../theme';
import { RED_FLAGS } from '../content';
import { fill, useT, useTx } from '../i18n';

type Entry = { bleeding: 0 | 1 | 2; swelling: boolean; sensitivity: boolean; pain: 0 | 1 | 2 | 3; vomited: boolean; brushedAM: boolean; brushedPM: boolean; flossed: boolean };
const EMPTY: Entry = { bleeding: 0, swelling: false, sensitivity: false, pain: 0, vomited: false, brushedAM: false, brushedPM: false, flossed: false };

export default function Track() {
  const t = useT().track;
  const tx = useTx();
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
      <H1>{t.title}</H1>
      <P style={{ marginBottom: 12 }}>{t.intro}</P>

      <Card>
        <H2>{t.habits}</H2>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          <Chip label={t.brushedAM} active={e.brushedAM} color={C.teal} onPress={() => set({ brushedAM: !e.brushedAM })} />
          <Chip label={t.brushedPM} active={e.brushedPM} color={C.teal} onPress={() => set({ brushedPM: !e.brushedPM })} />
          <Chip label={t.flossed} active={e.flossed} color={C.teal} onPress={() => set({ flossed: !e.flossed })} />
        </View>
      </Card>

      <Card>
        <H2>{t.bleeding}</H2>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          {t.bleedingLevels.map((l, i) => <Chip key={l} label={l} active={e.bleeding === i} onPress={() => set({ bleeding: i as 0 | 1 | 2 })} />)}
        </View>
        <H2>{t.pain}</H2>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          {t.painLevels.map((l, i) => <Chip key={l} label={l} active={e.pain === i} onPress={() => set({ pain: i as 0 | 1 | 2 | 3 })} />)}
        </View>
        <H2>{t.other}</H2>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          <Chip label={t.swelling} active={e.swelling} onPress={() => set({ swelling: !e.swelling })} />
          <Chip label={t.sensitivity} active={e.sensitivity} onPress={() => set({ sensitivity: !e.sensitivity })} />
          <Chip label={t.vomited} active={e.vomited} onPress={() => set({ vomited: !e.vomited })} />
        </View>
        {e.vomited && <P style={{ marginTop: 4 }}>{t.vomitTip}</P>}
      </Card>

      {alert && (
        <Card style={{ backgroundColor: C.warnSoft, borderColor: C.warn }}>
          <H2>{t.alertTitle}</H2>
          {RED_FLAGS.map((r) => <Text key={r.en} style={{ color: C.warn, marginBottom: 2 }}>• {tx(r)}</Text>)}
        </Card>
      )}

      <Card>
        <H2>{t.last14}</H2>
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
        <P style={{ marginTop: 8 }}>{fill(t.summary, { bleed: bleedDays, logged: recent.length, streak })}</P>
        {bleedDays >= 5 && <P style={{ color: C.warn, marginTop: 4 }}>{t.bleedingOften}</P>}
      </Card>
    </ScrollView>
  );
}
