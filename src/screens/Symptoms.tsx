import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { SYMPTOMS, URGENCY_TEXT, Urgency } from '../care';
import { Card, H1, LAYER, LayerTag, P, Sources } from '../ui';
import { useTx, useX } from '../i18n';
import { C } from '../theme';

const URG_COLOR: Record<Urgency, string> = { home: C.teal, soon: '#C56A1B', today: C.warn };

/** Early intervention: pick a symptom, see what to do and how soon. */
export default function Symptoms() {
  const x = useX();
  const tx = useTx();
  const [open, setOpen] = useState<string | null>(null);
  return (
    <View>
      <LayerTag label={x.layers.early} color={LAYER.early} />
      <H1>{x.symTitle}</H1>
      <P style={{ marginBottom: 12 }}>{x.symIntro}</P>
      {SYMPTOMS.map((s) => {
        const on = open === s.id;
        const col = URG_COLOR[s.urgency];
        return (
          <Card key={s.id} style={on ? { borderColor: col, borderWidth: 2 } : undefined}>
            <Pressable onPress={() => setOpen(on ? null : s.id)} accessibilityRole="button" accessibilityState={{ expanded: on }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: col, marginRight: 10 }} />
                <Text style={{ flex: 1, color: C.ink, fontSize: 16, fontWeight: '600' }}>{tx(s.name)}</Text>
                <Text style={{ color: C.sub }}>{on ? '−' : '+'}</Text>
              </View>
            </Pressable>
            {on && (
              <View style={{ marginTop: 8 }}>
                <Text style={{ color: col, fontWeight: '800', marginBottom: 4 }}>{tx(URGENCY_TEXT[s.urgency])}</Text>
                <P>{tx(s.advice)}</P>
                <Sources ids={['steinberg2013']} />
              </View>
            )}
          </Card>
        );
      })}
    </View>
  );
}
