import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import * as Speech from 'expo-speech';
import { RISK_TEXT, Risk, SCREEN_QS, scoreScreen } from '../care';
import type { Tx } from '../i18n';
import { Button, Card, H1, H2, LAYER, LayerTag, P } from '../ui';
import { fill, SPEECH_LANG, useLang, useTx, useX } from '../i18n';
import { usePersisted, todayKey } from '../storage';
import { C } from '../theme';

export const RISK_COLOR: Record<Risk, string> = { urgent: C.warn, high: '#C56A1B', medium: '#A8840E', low: C.teal };

/** Yes/no answers for the screening questions, with read-aloud. Shared by the mother's self-check and the worker's screening. */
export function ScreenQuestions({ answers, onChange, questions = SCREEN_QS }: { answers: Record<string, boolean>; onChange: (id: string, v: boolean) => void; questions?: { id: string; q: Tx }[] }) {
  const x = useX();
  const tx = useTx();
  const { lang } = useLang();
  const speak = (s: string) => { Speech.stop(); Speech.speak(s, { language: SPEECH_LANG[lang] }); };
  return (
    <>
      {questions.map((q) => {
        const a = answers[q.id];
        return (
          <Card key={q.id}>
            <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
              <Text style={{ flex: 1, color: C.ink, fontSize: 16, fontWeight: '600' }}>{tx(q.q)}</Text>
              <Pressable onPress={() => speak(tx(q.q))} accessibilityRole="button" accessibilityLabel={x.readAloud} style={{ paddingHorizontal: 8 }}>
                <Text style={{ fontSize: 20 }}>🔊</Text>
              </Pressable>
            </View>
            <View style={{ flexDirection: 'row', marginTop: 10 }}>
              {[true, false].map((v) => (
                <Pressable key={String(v)} onPress={() => onChange(q.id, v)} accessibilityRole="radio" accessibilityState={{ selected: a === v }}
                  style={{ flex: 1, paddingVertical: 10, marginRight: v ? 8 : 0, borderRadius: 10, borderWidth: 1, alignItems: 'center',
                    borderColor: a === v ? (v ? C.warn : C.teal) : C.line, backgroundColor: a === v ? (v ? C.warnSoft : C.tealSoft) : '#fff' }}>
                  <Text style={{ color: C.ink, fontWeight: '700' }}>{v ? x.yes : x.no}</Text>
                </Pressable>
              ))}
            </View>
          </Card>
        );
      })}
    </>
  );
}

export function RiskCard({ risk }: { risk: Risk }) {
  const x = useX();
  const tx = useTx();
  const col = RISK_COLOR[risk];
  return (
    <Card style={{ borderColor: col, borderWidth: 2 }}>
      <Text style={{ color: C.sub }}>{x.result}</Text>
      <Text style={{ color: col, fontSize: 22, fontWeight: '800', marginBottom: 4 }}>{tx(RISK_TEXT[risk].label)}</Text>
      <P>{tx(RISK_TEXT[risk].advice)}</P>
    </Card>
  );
}

type Saved = { date: string; yes: string[]; risk: Risk } | null;

/** Mother's mouth self-check in her own language. */
export default function SelfCheck() {
  const x = useX();
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [last, setLast] = usePersisted<Saved>('selfcheck', null);
  const [showResult, setShowResult] = useState(false);

  const yes = Object.keys(answers).filter((k) => answers[k]);
  const submit = () => {
    const risk = scoreScreen(yes);
    setLast({ date: todayKey(), yes, risk });
    setShowResult(true);
  };

  if (showResult && last) {
    return (
      <View>
        <RiskCard risk={last.risk} />
        <P style={{ marginBottom: 8 }}>{x.showAsha}</P>
        <Button label={x.redo} kind="ghost" onPress={() => { setAnswers({}); setShowResult(false); }} />
      </View>
    );
  }

  return (
    <View>
      <LayerTag label={x.layers.promotion} color={LAYER.promotion} />
      <H1>{x.selfTitle}</H1>
      <P style={{ marginBottom: 8 }}>{x.selfIntro}</P>
      {last && (
        <Pressable onPress={() => setShowResult(true)}>
          <Text style={{ color: RISK_COLOR[last.risk], marginBottom: 8, textDecorationLine: 'underline' }}>{fill(x.lastCheck, { date: last.date })}</Text>
        </Pressable>
      )}
      <ScreenQuestions answers={answers} onChange={(id, v) => setAnswers((a) => ({ ...a, [id]: v }))} />
      <Button label={x.seeResult} onPress={submit} />
      <H2>{' '}</H2>
    </View>
  );
}
