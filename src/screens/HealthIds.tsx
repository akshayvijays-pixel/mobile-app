import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { usePersisted } from '../storage';
import { Button, Card, Field, H1, LAYER, LayerTag, P } from '../ui';
import { useX } from '../i18n';
import { C } from '../theme';

export type Ids = { abha: string; abhaAddr: string; mcp: string; rch: string; facility: string; ashaName: string; ashaPhone: string };
const EMPTY: Ids = { abha: '', abhaAddr: '', mcp: '', rch: '', facility: '', ashaName: '', ashaPhone: '' };

/** Format 14 digits as XX-XXXX-XXXX-XXXX, the way ABHA numbers are printed. */
export function formatAbha(raw: string) {
  const d = raw.replace(/\D/g, '').slice(0, 14);
  return [d.slice(0, 2), d.slice(2, 6), d.slice(6, 10), d.slice(10, 14)].filter(Boolean).join('-');
}
export const abhaValid = (s: string) => s === '' || s.replace(/\D/g, '').length === 14;

/** UHC link: manual entry of ABHA, MCP card and RCH IDs. Not connected to ABDM. */
export default function HealthIds() {
  const x = useX();
  const [saved, setSaved] = usePersisted<Ids>('ids', EMPTY);
  const [form, setForm] = useState<Ids | null>(null);
  const f = form ?? saved;
  const set = (k: keyof Ids) => (v: string) => setForm({ ...f, [k]: k === 'abha' ? formatAbha(v) : v });
  const [msg, setMsg] = useState('');

  const save = () => {
    if (!abhaValid(f.abha)) { setMsg(x.abhaError); return; }
    setSaved(f); setForm(null); setMsg(x.saved);
  };

  return (
    <View>
      <LayerTag label={x.layers.uhc} color={LAYER.uhc} />
      <H1>{x.idsTitle}</H1>
      <Card style={{ backgroundColor: '#FFF7DD', borderColor: '#EAD9A0' }}>
        <P style={{ fontSize: 13 }}>{x.idsNote}</P>
      </Card>
      <Card>
        <Field label={x.abha} value={f.abha} onChangeText={set('abha')} keyboardType="number-pad" placeholder="12-3456-7890-1234" />
        {!abhaValid(f.abha) && <Text style={{ color: C.warn, fontSize: 12, marginBottom: 6 }}>{x.abhaError}</Text>}
        <Field label={x.abhaAddr} value={f.abhaAddr} onChangeText={set('abhaAddr')} keyboardType="email-address" />
        <Field label={x.mcp} value={f.mcp} onChangeText={set('mcp')} />
        <Field label={x.rch} value={f.rch} onChangeText={set('rch')} keyboardType="number-pad" />
        <Field label={x.facility} value={f.facility} onChangeText={set('facility')} />
        <Field label={x.ashaName} value={f.ashaName} onChangeText={set('ashaName')} />
        <Field label={x.ashaPhone} value={f.ashaPhone} onChangeText={set('ashaPhone')} keyboardType="phone-pad" />
        <Button label={x.save} onPress={save} />
        {!!msg && <P style={{ marginTop: 6 }}>{msg}</P>}
      </Card>
    </View>
  );
}
