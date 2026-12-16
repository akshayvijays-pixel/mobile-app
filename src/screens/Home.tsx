import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { TRIMESTERS } from '../content';
import { Card, Chip, H1, H2, LanguagePicker, P, ReviewBanner, Sources } from '../ui';
import { fill, useT, useTx } from '../i18n';
import { C } from '../theme';

export default function Home({ status, onEditDue }: { status: { week: number; trimester: 1 | 2 | 3; daysLeft: number }; onEditDue: () => void }) {
  const t = useT();
  const tx = useTx();
  const [tri, setTri] = useState<1 | 2 | 3>(status.trimester);
  const cur = TRIMESTERS.find((x) => x.n === tri)!;
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <LanguagePicker />
      <ReviewBanner />
      <Card style={{ backgroundColor: C.primary, borderColor: C.primary }}>
        <Text style={{ color: '#fff', opacity: 0.9 }}>{t.home.youAreIn}</Text>
        <Text style={{ color: '#fff', fontSize: 28, fontWeight: '800' }}>{fill(t.home.week, { n: status.week })}</Text>
        <Text style={{ color: '#fff' }}>
          {tx(TRIMESTERS[status.trimester - 1].label)} · {status.daysLeft > 0 ? fill(t.home.daysToGo, { n: status.daysLeft }) : t.home.dueReached}
        </Text>
        <Text onPress={onEditDue} style={{ color: '#fff', textDecorationLine: 'underline', marginTop: 8, fontSize: 13 }}>{t.home.changeDue}</Text>
      </Card>

      <H1>{t.home.title}</H1>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginVertical: 8 }}>
        {TRIMESTERS.map((x) => (
          <Chip key={x.n} label={`${x.n === status.trimester ? '● ' : ''}${tx(x.label)}`} active={tri === x.n} onPress={() => setTri(x.n)} />
        ))}
      </View>
      <P style={{ marginBottom: 12 }}>{tx(cur.weeks)}. {tx(cur.focus)}</P>
      {cur.tips.map((tip) => (
        <Card key={tip.title.en}>
          <H2>{tx(tip.title)}</H2>
          <P>{tx(tip.body)}</P>
          <Sources ids={tip.sources} />
        </Card>
      ))}
    </ScrollView>
  );
}
