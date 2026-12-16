import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { TRIMESTERS } from '../content';
import { Card, Chip, H1, H2, P, ReviewBanner, Sources } from '../ui';
import { C } from '../theme';

export default function Home({ status, onEditDue }: { status: { week: number; trimester: 1 | 2 | 3; daysLeft: number }; onEditDue: () => void }) {
  const [tri, setTri] = useState<1 | 2 | 3>(status.trimester);
  const t = TRIMESTERS.find((x) => x.n === tri)!;
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <ReviewBanner />
      <Card style={{ backgroundColor: C.primary, borderColor: C.primary }}>
        <Text style={{ color: '#fff', opacity: 0.9 }}>You are in</Text>
        <Text style={{ color: '#fff', fontSize: 28, fontWeight: '800' }}>Week {status.week}</Text>
        <Text style={{ color: '#fff' }}>
          {TRIMESTERS[status.trimester - 1].label} · {status.daysLeft > 0 ? `${status.daysLeft} days to go` : 'due date reached'}
        </Text>
        <Text onPress={onEditDue} style={{ color: '#fff', textDecorationLine: 'underline', marginTop: 8, fontSize: 13 }}>Change due date</Text>
      </Card>

      <H1>Your smile, week by week</H1>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginVertical: 8 }}>
        {TRIMESTERS.map((x) => (
          <Chip key={x.n} label={`${x.n === status.trimester ? '● ' : ''}${x.label}`} active={tri === x.n} onPress={() => setTri(x.n)} />
        ))}
      </View>
      <P style={{ marginBottom: 12 }}>{t.weeks}. {t.focus}</P>
      {t.tips.map((tip) => (
        <Card key={tip.title}>
          <H2>{tip.title}</H2>
          <P>{tip.body}</P>
          <Sources ids={tip.sources} />
        </Card>
      ))}
    </ScrollView>
  );
}
