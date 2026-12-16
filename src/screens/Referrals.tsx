import React from 'react';
import { Image, Platform, ScrollView, Share, Text, View } from 'react-native';
import * as Sharing from 'expo-sharing';
import { RISK_TEXT, Risk, SCREEN_QS } from '../care';
import { Button, Card, Chip, H1, H2, LAYER, LayerTag, P } from '../ui';
import { useTx, useX } from '../i18n';
import { usePersisted } from '../storage';
import { RISK_COLOR } from './SelfCheck';
import { C } from '../theme';

export type Referral = {
  id: string; date: string; name: string; age: string; weeks: string; phone: string; village: string; abha: string; notes: string;
  yes: string[]; risk: Risk; place: number; photo: string | null; status: 'open' | 'seen' | 'treated';
};

const STATUSES: Referral['status'][] = ['open', 'seen', 'treated'];

/** List of saved referrals, each shareable as a text slip (and photo) by WhatsApp or SMS. */
export default function Referrals() {
  const x = useX();
  const tx = useTx();
  const [refs, setRefs] = usePersisted<Referral[]>('referrals', []);

  const slip = (r: Referral) => [
    `🦷 ${x.slipHeader} — ${r.date}`,
    `${x.name}: ${r.name}${r.age ? `, ${r.age}` : ''}${r.weeks ? ` · ${x.weeks}: ${r.weeks}` : ''}`,
    r.phone && `${x.phone}: ${r.phone}`,
    r.village && `${x.village}: ${r.village}`,
    r.abha && `ABHA: ${r.abha}`,
    `${x.result}: ${tx(RISK_TEXT[r.risk].label)}`,
    r.yes.length ? `${x.findings}:\n${SCREEN_QS.filter((q) => r.yes.includes(q.id)).map((q) => `• ${tx(q.q)}`).join('\n')}` : '',
    `${x.referTo}: ${x.referPlaces[r.place]}`,
    r.notes && `${x.notes}: ${r.notes}`,
    `\n${x.slipFooter}`,
  ].filter(Boolean).join('\n');

  const shareSlip = (r: Referral) => Share.share({ message: slip(r) }).catch(() => {});
  const sharePhoto = async (r: Referral) => {
    if (!r.photo) return;
    if (Platform.OS !== 'web' && (await Sharing.isAvailableAsync())) {
      await Sharing.shareAsync(r.photo, { mimeType: 'image/jpeg', dialogTitle: x.sharePhoto }).catch(() => {});
    }
  };
  const setStatus = (id: string, status: Referral['status']) => setRefs((l) => l.map((r) => (r.id === id ? { ...r, status } : r)));

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <LayerTag label={x.layers.early} color={LAYER.early} />
      <H1>{x.refTitle}</H1>
      <P style={{ marginBottom: 12 }}>{x.shareNoServer}</P>
      {refs.length === 0 && <P>{x.refEmpty}</P>}
      {refs.map((r) => (
        <Card key={r.id} style={{ borderLeftWidth: 5, borderLeftColor: RISK_COLOR[r.risk] }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <H2>{r.name}</H2>
            <Text style={{ color: C.sub }}>{r.date}</Text>
          </View>
          <Text style={{ color: RISK_COLOR[r.risk], fontWeight: '800' }}>{tx(RISK_TEXT[r.risk].label)} · {x.referPlaces[r.place]}</Text>
          {!!r.village && <P>{r.village}{r.weeks ? ` · ${x.weeks}: ${r.weeks}` : ''}</P>}
          {r.photo && <Image source={{ uri: r.photo }} style={{ width: '100%', height: 140, borderRadius: 10, marginVertical: 8 }} resizeMode="cover" accessibilityLabel={x.photo} />}
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 6 }}>
            {STATUSES.map((s) => <Chip key={s} label={x.status[s]} active={r.status === s} color={C.teal} onPress={() => setStatus(r.id, s)} />)}
          </View>
          <View style={{ flexDirection: 'row' }}>
            <View style={{ flex: 1, marginRight: r.photo ? 8 : 0 }}><Button label={x.shareSlip} onPress={() => shareSlip(r)} /></View>
            {r.photo && Platform.OS !== 'web' && <View style={{ flex: 1 }}><Button label={x.sharePhoto} kind="ghost" onPress={() => sharePhoto(r)} /></View>}
          </View>
          <Text onPress={() => setRefs((l) => l.filter((y) => y.id !== r.id))} style={{ color: C.sub, marginTop: 8, alignSelf: 'flex-end' }}>{x.remove}</Text>
        </Card>
      ))}
    </ScrollView>
  );
}
