import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { usePersisted, todayKey } from '../storage';
import { Button, Card, Check, Field, H1, H2, LAYER, LayerTag, P } from '../ui';
import { useX } from '../i18n';
import { C } from '../theme';

type Visit = { id: string; date: string; weeks: string; weight: string; bp: string; hb: string; oral: boolean; notes: string };

/** UHC link: ANC visit records copied from the MCP card. */
export default function Anc() {
  const x = useX();
  const [list, setList] = usePersisted<Visit[]>('anc', []);
  const blank = (): Visit => ({ id: '', date: todayKey(), weeks: '', weight: '', bp: '', hb: '', oral: false, notes: '' });
  const [v, setV] = useState<Visit>(blank());
  const set = (k: keyof Visit) => (s: string) => setV({ ...v, [k]: s });
  const valid = /^\d{4}-\d{2}-\d{2}$/.test(v.date) && !isNaN(Date.parse(v.date));

  const add = () => {
    if (!valid) return;
    setList((l) => [...l, { ...v, id: String(Date.now()) }].sort((a, b) => b.date.localeCompare(a.date)));
    setV(blank());
  };

  return (
    <View>
      <LayerTag label={x.layers.uhc} color={LAYER.uhc} />
      <H1>{x.ancTitle}</H1>
      <P style={{ marginBottom: 8 }}>{x.ancIntro}</P>
      <Card>
        <Field label={x.ancDate} value={v.date} onChangeText={set('date')} />
        <View style={{ flexDirection: 'row' }}>
          <View style={{ flex: 1, marginRight: 8 }}><Field label={x.ancWeeks} value={v.weeks} onChangeText={set('weeks')} keyboardType="number-pad" /></View>
          <View style={{ flex: 1 }}><Field label={x.ancWeight} value={v.weight} onChangeText={set('weight')} keyboardType="decimal-pad" /></View>
        </View>
        <View style={{ flexDirection: 'row' }}>
          <View style={{ flex: 1, marginRight: 8 }}><Field label={x.ancBp} value={v.bp} onChangeText={set('bp')} /></View>
          <View style={{ flex: 1 }}><Field label={x.ancHb} value={v.hb} onChangeText={set('hb')} keyboardType="decimal-pad" /></View>
        </View>
        <Check label={x.ancOral} value={v.oral} onChange={(b) => setV({ ...v, oral: b })} />
        <Field label={x.ancNotes} value={v.notes} onChangeText={set('notes')} multiline />
        <Button label={x.ancAdd} onPress={add} />
      </Card>
      {list.length === 0 && <P>{x.ancEmpty}</P>}
      {list.map((a) => (
        <Card key={a.id}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <H2>{a.date}{a.weeks ? ` · ${a.weeks} wk` : ''}</H2>
            <Text onPress={() => setList((l) => l.filter((y) => y.id !== a.id))} style={{ color: C.sub }}>{x.remove}</Text>
          </View>
          <P>
            {[a.weight && `${a.weight} kg`, a.bp && `BP ${a.bp}`, a.hb && `Hb ${a.hb}`].filter(Boolean).join(' · ')}
          </P>
          <Text style={{ color: a.oral ? C.teal : C.sub, marginTop: 4 }}>{a.oral ? '✓ ' : '○ '}{x.ancOral}</Text>
          {!!a.notes && <P style={{ marginTop: 4 }}>{a.notes}</P>}
        </Card>
      ))}
    </View>
  );
}
