import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { QUIZ, QUIZ_SOURCES } from '../care';
import { Button, Card, H1, LAYER, LayerTag, P, Sources } from '../ui';
import { fill, useTx, useX } from '../i18n';
import { C } from '../theme';

/** Prevention: myth-busting true/false quiz. */
export default function Quiz() {
  const x = useX();
  const tx = useTx();
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<boolean | null>(null);
  const [right, setRight] = useState(0);

  const doneAll = i >= QUIZ.length;
  const q = QUIZ[Math.min(i, QUIZ.length - 1)];

  const choose = (v: boolean) => {
    if (pick !== null) return;
    setPick(v);
    if (v === q.answer) setRight((r) => r + 1);
  };

  return (
    <View>
      <LayerTag label={x.layers.prevention} color={LAYER.prevention} />
      <H1>{x.quizTitle}</H1>
      <P style={{ marginBottom: 12 }}>{x.quizIntro}</P>
      {doneAll ? (
        <Card>
          <Text style={{ fontSize: 22, fontWeight: '800', color: C.primary, marginBottom: 8 }}>{fill(x.score, { n: right, total: QUIZ.length })}</Text>
          <Button label={x.again} onPress={() => { setI(0); setPick(null); setRight(0); }} />
          <Sources ids={QUIZ_SOURCES} />
        </Card>
      ) : (
        <Card>
          <Text style={{ color: C.sub, marginBottom: 6 }}>{i + 1} / {QUIZ.length}</Text>
          <Text style={{ fontSize: 18, fontWeight: '700', color: C.ink, marginBottom: 12 }}>{tx(q.s)}</Text>
          <View style={{ flexDirection: 'row' }}>
            {[true, false].map((v) => {
              const chosen = pick === v;
              const isRight = v === q.answer;
              const bg = pick === null ? '#fff' : isRight ? C.tealSoft : chosen ? C.warnSoft : '#fff';
              const bc = pick === null ? C.line : isRight ? C.teal : chosen ? C.warn : C.line;
              return (
                <Pressable key={String(v)} onPress={() => choose(v)} accessibilityRole="button"
                  style={{ flex: 1, paddingVertical: 12, marginRight: v ? 8 : 0, borderRadius: 10, borderWidth: 2, borderColor: bc, backgroundColor: bg, alignItems: 'center' }}>
                  <Text style={{ fontWeight: '700', color: C.ink }}>{v ? x.tru : x.fals}</Text>
                </Pressable>
              );
            })}
          </View>
          {pick !== null && (
            <View style={{ marginTop: 12 }}>
              <Text style={{ fontWeight: '800', color: pick === q.answer ? C.teal : C.warn }}>{pick === q.answer ? x.correct : x.wrong}</Text>
              <P>{tx(q.why)}</P>
              <Button label={x.next} onPress={() => { setI(i + 1); setPick(null); }} />
            </View>
          )}
        </Card>
      )}
    </View>
  );
}
