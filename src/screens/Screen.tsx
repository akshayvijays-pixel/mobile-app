import React, { useState } from 'react';
import { Image, ScrollView, View } from 'react-native';
import { HISTORY_QS, scoreScreen } from '../care';
import { Button, Card, Check, Chip, Field, H1, H2, LAYER, LayerTag, P } from '../ui';
import { useTx, useX } from '../i18n';
import { usePersisted, todayKey } from '../storage';
import { getPhoto } from '../photos';
import { formatAbha } from './HealthIds';
import { RiskCard, ScreenQuestions } from './SelfCheck';
import { C } from '../theme';
import type { Referral } from './Referrals';
import { useS } from '../strings-sync';

const blank = () => ({ name: '', age: '', weeks: '', phone: '', village: '', abha: '', notes: '', patientCode: '' });

/** Health worker form: ASHA oral screening questions, or the dentist's medical history; then mouth photo with consent and a referral. */
export default function Screen({ onSaved, history = false }: { onSaved: () => void; history?: boolean }) {
  const x = useX();
  const tx = useTx();
  const s = useS();
  const [, setRefs] = usePersisted<Referral[]>('referrals', []);
  const [f, setF] = useState(blank());
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [consent, setConsent] = useState(false);
  const [photo, setPhoto] = useState<string | null>(null);
  const [place, setPlace] = useState(0);
  const [msg, setMsg] = useState('');
  const set = (k: keyof ReturnType<typeof blank>) => (v: string) => setF({ ...f, [k]: k === 'abha' ? formatAbha(v) : k === 'patientCode' ? v.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) : v });

  const yes = Object.keys(answers).filter((k) => answers[k]);
  const risk = history ? 'low' : scoreScreen(yes);
  const alerts = HISTORY_QS.filter((q) => q.alert && yes.includes(q.id));

  const addPhoto = async (src: 'camera' | 'library') => {
    if (!consent) { setMsg(x.consentNeeded); return; }
    setMsg('');
    const uri = await getPhoto(src);
    if (uri) setPhoto(uri);
  };

  const save = () => {
    if (!f.name.trim()) { setMsg(x.needName); return; }
    const r: Referral = { id: String(Date.now()), date: todayKey(), ...f, name: f.name.trim(), yes, risk, place, photo: consent ? photo : null, status: 'open', kind: history ? 'history' : 'oral' };
    setRefs((l) => [r, ...l]);
    setF(blank()); setAnswers({}); setConsent(false); setPhoto(null); setPlace(0); setMsg('');
    onSaved();
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <LayerTag label={x.layers.early} color={LAYER.early} />
      <H1>{history ? x.historyTitle : x.screenTitle}</H1>
      <P style={{ marginBottom: 12 }}>{history ? x.historyIntro : x.screenIntro}</P>

      <Card>
        <Field label={x.name} value={f.name} onChangeText={set('name')} />
        <View style={{ flexDirection: 'row' }}>
          <View style={{ flex: 1, marginRight: 8 }}><Field label={x.age} value={f.age} onChangeText={set('age')} keyboardType="number-pad" /></View>
          <View style={{ flex: 1 }}><Field label={x.weeks} value={f.weeks} onChangeText={set('weeks')} keyboardType="number-pad" /></View>
        </View>
        <Field label={x.phone} value={f.phone} onChangeText={set('phone')} keyboardType="phone-pad" />
        <Field label={x.village} value={f.village} onChangeText={set('village')} />
        <Field label={x.abha} value={f.abha} onChangeText={set('abha')} keyboardType="number-pad" placeholder="12-3456-7890-1234" />
        <Field label={s.patientCode} value={f.patientCode} onChangeText={set('patientCode')} placeholder="ABC123" />
        <P style={{ fontSize: 12, marginTop: -4 }}>{s.patientCodeHelp}</P>
      </Card>

      <H2>{history ? x.history : x.findings}</H2>
      <ScreenQuestions questions={history ? HISTORY_QS : undefined} answers={answers} onChange={(id, v) => setAnswers((a) => ({ ...a, [id]: v }))} />
      {!history && yes.length > 0 && <RiskCard risk={risk} />}
      {history && alerts.length > 0 && (
        <Card style={{ backgroundColor: C.warnSoft, borderColor: C.warn }}>
          <P style={{ color: C.warn, fontWeight: '700' }}>{x.historyAlert}</P>
          {alerts.map((q) => <P key={q.id} style={{ color: C.warn }}>• {tx(q.q)}</P>)}
        </Card>
      )}

      <Card>
        <H2>{x.photo}</H2>
        <Check label={x.consent} value={consent} onChange={(v) => { setConsent(v); if (!v) setPhoto(null); }} />
        {photo && <Image source={{ uri: photo }} style={{ width: '100%', height: 200, borderRadius: 10, marginBottom: 8 }} resizeMode="cover" accessibilityLabel={x.photo} />}
        <View style={{ flexDirection: 'row' }}>
          <View style={{ flex: 1, marginRight: 8 }}><Button label={x.takePhoto} kind="ghost" onPress={() => addPhoto('camera')} /></View>
          <View style={{ flex: 1 }}><Button label={x.choosePhoto} kind="ghost" onPress={() => addPhoto('library')} /></View>
        </View>
      </Card>

      <Card>
        <H2>{x.referTo}</H2>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          {x.referPlaces.map((p, i) => <Chip key={p} label={p} active={place === i} color={C.teal} onPress={() => setPlace(i)} />)}
        </View>
        <Field label={x.notes} value={f.notes} onChangeText={set('notes')} multiline />
        <Button label={x.saveReferral} onPress={save} />
        {!!msg && <P style={{ color: C.warn, marginTop: 6 }}>{msg}</P>}
      </Card>
      <P style={{ fontSize: 12 }}>{s.onServer}</P>
    </ScrollView>
  );
}
