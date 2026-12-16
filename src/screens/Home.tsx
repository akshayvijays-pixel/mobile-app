import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { TRIMESTERS } from '../content';
import { BABY_TIPS, DIET_TIPS } from '../care';
import { Card, Chip, H1, H2, LAYER, LayerTag, LanguagePicker, P, ReviewBanner, Seg, Sources } from '../ui';
import { fill, useT, useTx, useX } from '../i18n';
import { C } from '../theme';

type Status = { week: number; trimester: 1 | 2 | 3; daysLeft: number };
type Tab = 'preg' | 'diet' | 'baby';

/** Education hub. Mothers see their week; health workers use it to counsel ("Teach"). */
export default function Home({ status, onEditDue, worker }: { status: Status | null; onEditDue?: () => void; worker?: boolean }) {
  const t = useT();
  const x = useX();
  const tx = useTx();
  const [tab, setTab] = useState<Tab>('preg');
  const [tri, setTri] = useState<1 | 2 | 3>(status?.trimester ?? 1);
  const cur = TRIMESTERS.find((v) => v.n === tri)!;

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <LanguagePicker />
      <ReviewBanner />
      {status && !worker && (
        <Card style={{ backgroundColor: C.primary, borderColor: C.primary }}>
          <Text style={{ color: '#fff', opacity: 0.9 }}>{t.home.youAreIn}</Text>
          <Text style={{ color: '#fff', fontSize: 28, fontWeight: '800' }}>{fill(t.home.week, { n: status.week })}</Text>
          <Text style={{ color: '#fff' }}>
            {tx(TRIMESTERS[status.trimester - 1].label)} · {status.daysLeft > 0 ? fill(t.home.daysToGo, { n: status.daysLeft }) : t.home.dueReached}
          </Text>
          {onEditDue && <Text onPress={onEditDue} style={{ color: '#fff', textDecorationLine: 'underline', marginTop: 8, fontSize: 13 }}>{t.home.changeDue}</Text>}
        </Card>
      )}
      {worker && <P style={{ marginBottom: 8 }}>{x.teachIntro}</P>}

      <Seg value={tab} onChange={setTab} options={[
        { id: 'preg', label: x.homeSeg.preg },
        { id: 'diet', label: x.homeSeg.diet },
        { id: 'baby', label: x.homeSeg.baby },
      ]} />

      {tab === 'preg' && (
        <>
          <H1>{t.home.title}</H1>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginVertical: 8 }}>
            {TRIMESTERS.map((v) => (
              <Chip key={v.n} label={`${status && v.n === status.trimester && !worker ? '● ' : ''}${tx(v.label)}`} active={tri === v.n} onPress={() => setTri(v.n)} />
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
        </>
      )}

      {tab === 'diet' && (
        <>
          <LayerTag label={x.layers.prevention} color={LAYER.prevention} />
          {DIET_TIPS.map((c) => (
            <Card key={c.title.en}>
              <H2>{tx(c.title)}</H2>
              <P>{tx(c.body)}</P>
              <Sources ids={c.sources} />
            </Card>
          ))}
        </>
      )}

      {tab === 'baby' && (
        <>
          <LayerTag label={x.layers.promotion} color={LAYER.promotion} />
          {BABY_TIPS.map((c) => (
            <Card key={c.title.en}>
              <H2>{tx(c.title)}</H2>
              <P>{tx(c.body)}</P>
              <Sources ids={c.sources} />
            </Card>
          ))}
        </>
      )}
    </ScrollView>
  );
}
