import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { FAQ, RED_FLAGS, SOURCES } from '../content';
import { Card, H1, H2, P, ReviewBanner, Sources } from '../ui';
import { C } from '../theme';

export default function Learn() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <ReviewBanner />
      <H1>Is it safe?</H1>
      <P style={{ marginBottom: 12 }}>Common questions and myths, answered from published research.</P>
      {FAQ.map((f, i) => (
        <Card key={f.q}>
          <Pressable onPress={() => setOpen(open === i ? null : i)} accessibilityRole="button">
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              {f.myth && <Text style={{ backgroundColor: C.warnSoft, color: C.warn, fontSize: 11, fontWeight: '700', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6, marginRight: 8 }}>MYTH</Text>}
              <Text style={{ flex: 1, fontWeight: '700', color: C.ink, fontSize: 15 }}>{f.q}</Text>
              <Text style={{ color: C.sub }}>{open === i ? '−' : '+'}</Text>
            </View>
          </Pressable>
          {open === i && (<View style={{ marginTop: 8 }}><P>{f.a}</P><Sources ids={f.sources} /></View>)}
        </Card>
      ))}

      <Card style={{ backgroundColor: C.warnSoft, borderColor: C.warn }}>
        <H2>Get care the same day if you have</H2>
        {RED_FLAGS.map((r) => <Text key={r} style={{ color: C.warn, marginBottom: 2 }}>• {r}</Text>)}
      </Card>

      <H2>References (via PubMed)</H2>
      {SOURCES.map((s) => (
        <Text key={s.id} style={{ fontSize: 12, color: C.sub, marginBottom: 6 }}>{s.cite} doi:{s.doi}</Text>
      ))}
    </ScrollView>
  );
}
