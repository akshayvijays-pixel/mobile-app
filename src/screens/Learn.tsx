import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { FAQ, RED_FLAGS, SOURCES } from '../content';
import { Card, H1, H2, P, ReviewBanner, Sources } from '../ui';
import { C } from '../theme';
import { useT, useTx } from '../i18n';

export default function Learn() {
  const t = useT().learn;
  const tx = useTx();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <ReviewBanner />
      <H1>{t.title}</H1>
      <P style={{ marginBottom: 12 }}>{t.intro}</P>
      {FAQ.map((f, i) => (
        <Card key={f.q.en}>
          <Pressable onPress={() => setOpen(open === i ? null : i)} accessibilityRole="button">
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              {f.myth && <Text style={{ backgroundColor: C.warnSoft, color: C.warn, fontSize: 11, fontWeight: '700', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6, marginRight: 8 }}>{t.myth}</Text>}
              <Text style={{ flex: 1, fontWeight: '700', color: C.ink, fontSize: 15 }}>{tx(f.q)}</Text>
              <Text style={{ color: C.sub }}>{open === i ? '−' : '+'}</Text>
            </View>
          </Pressable>
          {open === i && (<View style={{ marginTop: 8 }}><P>{tx(f.a)}</P><Sources ids={f.sources} /></View>)}
        </Card>
      ))}

      <Card style={{ backgroundColor: C.warnSoft, borderColor: C.warn }}>
        <H2>{t.redFlags}</H2>
        {RED_FLAGS.map((r) => <Text key={r.en} style={{ color: C.warn, marginBottom: 2 }}>• {tx(r)}</Text>)}
      </Card>

      <H2>{t.refs}</H2>
      {SOURCES.map((s) => (
        <Text key={s.id} style={{ fontSize: 12, color: C.sub, marginBottom: 6 }}>{s.cite} doi:{s.doi}</Text>
      ))}
    </ScrollView>
  );
}
