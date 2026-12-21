import React, { useState } from 'react';
import { Image, ScrollView, View } from 'react-native';
import { HISTORY_QS } from '../care';
import {
  BRUSH_METHOD, BRUSH_TIMES, GINGIVA, L, LAST_VISIT, Opt, OpdRecord, PLANNED, PLAQUE, REFER_TO, REFERRED_BY, YES_NO, blankOpd, trimesterOf,
} from '../opd';
import { Button, Card, Check, Chip, Field, H1, H2, LAYER, LayerTag, P } from '../ui';
import { useTx, useX } from '../i18n';
import { usePersisted, todayKey } from '../storage';
import { getPhoto } from '../photos';
import { formatAbha } from './HealthIds';
import { ScreenQuestions } from './SelfCheck';
import { C } from '../theme';
import { useS } from '../strings-sync';

type Form = ReturnType<typeof blankOpd>;
type PickKey = 'referredBy' | 'lastVisit' | 'brushTimes' | 'brushMethod' | 'tobacco' | 'gingiva' | 'bop' | 'plaque' | 'erosion' | 'planned' | 'xray' | 'referTo';
type TextKey = { [K in keyof Form]-?: Form[K] extends string ? K : never }[keyof Form];

/** Dentist's OPD record for a pregnant patient, saved on the phone. */
export default function OpdForm({ onSaved }: { onSaved: () => void }) {
  const x = useX();
  const tx = useTx();
  const s = useS();
  const [, setList] = usePersisted<OpdRecord[]>('opd', []);
  // The dentist's own name and registration number are remembered for the next record.
  const [me, setMe] = usePersisted<{ dentist: string; regNo: string }>('dentistSelf', { dentist: '', regNo: '' });
  const [f, setF] = useState<Form>(blankOpd());
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [consent, setConsent] = useState(false);
  const [msg, setMsg] = useState('');

  const v = { ...f, dentist: f.dentist || me.dentist, regNo: f.regNo || me.regNo };
  const set = <K extends keyof Form>(k: K, val: Form[K]) => setF((p) => ({ ...p, [k]: val }));
  const text = (k: TextKey, label: string, opts: { kb?: 'number-pad' | 'phone-pad'; multiline?: boolean; ph?: string } = {}) => (
    <Field label={label} value={v[k]} onChangeText={(t) => set(k, (k === 'abha' ? formatAbha(t) : k === 'patientCode' ? t.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) : t) as Form[typeof k])}
      keyboardType={opts.kb} multiline={opts.multiline} placeholder={opts.ph} />
  );
  const pick = (k: PickKey, label: string, opts: Opt[]) => (
    <View style={{ marginBottom: 6 }}>
      <P style={{ color: C.ink, fontWeight: '600' }}>{label}</P>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {opts.map((o) => <Chip key={o.id} label={tx(o.t)} active={f[k] === o.id} color={C.teal} onPress={() => set(k, f[k] === o.id ? null : o.id)} />)}
      </View>
    </View>
  );
  const two = (a: React.ReactNode, b: React.ReactNode) => (
    <View style={{ flexDirection: 'row' }}><View style={{ flex: 1, marginRight: 8 }}>{a}</View><View style={{ flex: 1 }}>{b}</View></View>
  );

  const tri = trimesterOf(f.weeks);
  const history = HISTORY_QS.filter((q) => answers[q.id]).map((q) => q.id);
  const alerts = HISTORY_QS.filter((q) => q.alert && answers[q.id]);

  const addPhoto = async (src: 'camera' | 'library') => {
    if (!consent) { setMsg(x.consentNeeded); return; }
    setMsg('');
    const uri = await getPhoto(src);
    if (uri) set('photo', uri);
  };

  const save = () => {
    if (!f.name.trim()) { setMsg(tx(L.needName)); return; }
    const rec: OpdRecord = { ...v, history, id: String(Date.now()), date: todayKey(), name: f.name.trim(), photo: consent ? f.photo : null };
    setList((l) => [rec, ...l]);
    setMe({ dentist: v.dentist, regNo: v.regNo });
    setF(blankOpd()); setAnswers({}); setConsent(false); setMsg('');
    onSaved();
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <LayerTag label={x.layers.early} color={LAYER.early} />
      <H1>{tx(L.title)}</H1>
      <P style={{ marginBottom: 12 }}>{tx(L.intro)}</P>

      <Card>
        <H2>{tx(L.s1)}</H2>
        {text('opdNo', tx(L.opdNo))}
        {text('name', tx(L.name))}
        {two(text('age', tx(L.age), { kb: 'number-pad' }), text('weeks', tx(L.weeks), { kb: 'number-pad' }))}
        {tri && <P style={{ marginTop: -4, marginBottom: 8 }}>{tx(L.trimester)}: {tri}</P>}
        {two(text('phone', tx(L.phone), { kb: 'phone-pad' }), text('edd', tx(L.edd), { ph: 'YYYY-MM-DD' }))}
        {text('abha', tx(L.abha), { kb: 'number-pad', ph: '12-3456-7890-1234' })}
        {text('patientCode', s.patientCode, { ph: 'ABC123' })}
        <P style={{ fontSize: 12, marginTop: -4 }}>{s.patientCodeHelp}</P>
        {text('gp', tx(L.gp))}
        {pick('referredBy', tx(L.referredBy), REFERRED_BY)}
      </Card>

      <Card>
        <H2>{tx(L.s2)}</H2>
        {text('complaint', tx(L.complaint), { multiline: true })}
        {text('duration', tx(L.duration))}
        <P style={{ color: C.ink, fontWeight: '600' }}>{tx(L.pain)}</P>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          {Array.from({ length: 11 }, (_, n) => (
            <Chip key={n} label={String(n)} active={f.pain === n} color={n >= 7 ? C.warn : C.teal} onPress={() => set('pain', f.pain === n ? null : n)} />
          ))}
        </View>
      </Card>

      <H2>{tx(L.s3)}</H2>
      <ScreenQuestions questions={HISTORY_QS} answers={answers} onChange={(id, yes) => setAnswers((a) => ({ ...a, [id]: yes }))} />
      {alerts.length > 0 && (
        <Card style={{ backgroundColor: C.warnSoft, borderColor: C.warn }}>
          <P style={{ color: C.warn, fontWeight: '700' }}>{x.historyAlert}</P>
          {alerts.map((q) => <P key={q.id} style={{ color: C.warn }}>• {tx(q.q)}</P>)}
        </Card>
      )}
      <Card>
        {text('medicines', tx(L.medicines), { multiline: true })}
        {text('allergies', tx(L.allergies))}
        {text('bp', tx(L.bp), { ph: '120/80' })}
      </Card>

      <Card>
        <H2>{tx(L.s4)}</H2>
        {pick('lastVisit', tx(L.lastVisit), LAST_VISIT)}
        {pick('brushTimes', tx(L.brushTimes), BRUSH_TIMES)}
        {pick('brushMethod', tx(L.brushMethod), BRUSH_METHOD)}
        {pick('tobacco', tx(L.tobacco), YES_NO)}
        {text('prevTreatment', tx(L.prevTreatment), { multiline: true })}
      </Card>

      <Card>
        <H2>{tx(L.s5)}</H2>
        {text('extraOral', tx(L.extraOral), { multiline: true })}
        {pick('gingiva', tx(L.gingiva), GINGIVA)}
        {pick('bop', tx(L.bop), YES_NO)}
        {pick('plaque', tx(L.plaque), PLAQUE)}
        {text('caries', tx(L.caries), { ph: '16, 26, 36' })}
        {two(text('missing', tx(L.missing)), text('mobility', tx(L.mobility)))}
        {text('fillings', tx(L.fillings))}
        {text('softTissue', tx(L.softTissue))}
        {pick('erosion', tx(L.erosion), YES_NO)}
      </Card>

      <Card>
        <H2>{tx(L.s6)}</H2>
        {text('diagnosis', tx(L.diagnosis), { multiline: true })}
      </Card>

      <Card>
        <H2>{tx(L.s7)}</H2>
        {text('todayTx', tx(L.todayTx), { multiline: true })}
        {pick('planned', tx(L.planned), PLANNED)}
        {pick('xray', tx(L.xray), YES_NO)}
        {text('rx', tx(L.rx), { multiline: true })}
      </Card>

      <Card>
        <H2>{tx(L.s8)}</H2>
        <Check label={tx(L.ohAdvice)} value={f.ohAdvice} onChange={(b) => set('ohAdvice', b)} />
        <Check label={tx(L.dietAdvice)} value={f.dietAdvice} onChange={(b) => set('dietAdvice', b)} />
        {text('nextVisit', tx(L.nextVisit), { ph: 'YYYY-MM-DD' })}
        {pick('referTo', tx(L.referTo), REFER_TO)}
      </Card>

      <Card>
        <H2>{tx(L.s9)}</H2>
        {two(text('dentist', tx(L.dentist)), text('regNo', tx(L.regNo)))}
        <P style={{ fontSize: 12, marginBottom: 8 }}>{tx(L.signNote)}</P>
        <H2>{x.photo}</H2>
        <Check label={x.consent} value={consent} onChange={(b) => { setConsent(b); if (!b) set('photo', null); }} />
        {f.photo && <Image source={{ uri: f.photo }} style={{ width: '100%', height: 200, borderRadius: 10, marginBottom: 8 }} resizeMode="cover" accessibilityLabel={x.photo} />}
        {two(<Button label={x.takePhoto} kind="ghost" onPress={() => addPhoto('camera')} />, <Button label={x.choosePhoto} kind="ghost" onPress={() => addPhoto('library')} />)}
        <Button label={tx(L.save)} onPress={save} />
        {!!msg && <P style={{ color: C.warn, marginTop: 6 }}>{msg}</P>}
      </Card>
      <P style={{ fontSize: 12 }}>{tx(L.onPhone)} {tx(L.draft)}</P>
    </ScrollView>
  );
}
