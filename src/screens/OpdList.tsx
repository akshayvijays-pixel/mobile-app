import React from 'react';
import { Image, Platform, ScrollView, Share, Text, View } from 'react-native';
import * as Sharing from 'expo-sharing';
import { GINGIVA, L, OpdRecord, PLANNED, opdText } from '../opd';
import { Button, Card, H1, H2, LAYER, LayerTag, P } from '../ui';
import { useTx, useX } from '../i18n';
import { usePersisted } from '../storage';
import { C } from '../theme';

/** Saved dental OPD records, each shareable as text (and photo). */
export default function OpdList() {
  const x = useX();
  const tx = useTx();
  const [list, setList] = usePersisted<OpdRecord[]>('opd', []);
  const label = (opts: { id: string; t: Parameters<typeof tx>[0] }[], id: string | null) => (id ? tx(opts.find((o) => o.id === id)?.t ?? { en: id, ml: id, hi: id }) : '');
  const sharePhoto = async (r: OpdRecord) => {
    if (r.photo && Platform.OS !== 'web' && (await Sharing.isAvailableAsync())) {
      await Sharing.shareAsync(r.photo, { mimeType: 'image/jpeg', dialogTitle: x.sharePhoto }).catch(() => {});
    }
  };
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <LayerTag label={x.layers.early} color={LAYER.early} />
      <H1>{tx(L.listTitle)}</H1>
      <P style={{ marginBottom: 12 }}>{tx(L.onPhone)}</P>
      {list.length === 0 && <P>{tx(L.listEmpty)}</P>}
      {list.map((r) => (
        <Card key={r.id} style={{ borderLeftWidth: 5, borderLeftColor: r.planned === 'urgent' ? C.warn : C.teal }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <H2>{r.name}</H2>
            <Text style={{ color: C.sub }}>{r.date}</Text>
          </View>
          <P>{[r.opdNo && `${tx(L.opdNo)} ${r.opdNo}`, r.weeks && `${r.weeks} wk`, label(GINGIVA, r.gingiva)].filter(Boolean).join(' · ')}</P>
          {!!r.diagnosis && <P style={{ color: C.ink, fontWeight: '600' }}>{r.diagnosis}</P>}
          {!!r.planned && <P style={{ color: r.planned === 'urgent' ? C.warn : C.teal, fontWeight: '700' }}>{label(PLANNED, r.planned)}</P>}
          {r.photo && <Image source={{ uri: r.photo }} style={{ width: '100%', height: 140, borderRadius: 10, marginVertical: 8 }} resizeMode="cover" accessibilityLabel={x.photo} />}
          <View style={{ flexDirection: 'row' }}>
            <View style={{ flex: 1, marginRight: r.photo ? 8 : 0 }}><Button label={tx(L.share)} onPress={() => { Share.share({ message: opdText(r, tx) }).catch(() => {}); }} /></View>
            {r.photo && Platform.OS !== 'web' && <View style={{ flex: 1 }}><Button label={x.sharePhoto} kind="ghost" onPress={() => sharePhoto(r)} /></View>}
          </View>
          <Text onPress={() => setList((l) => l.filter((y) => y.id !== r.id))} style={{ color: C.sub, marginTop: 8, alignSelf: 'flex-end' }}>{x.remove}</Text>
        </Card>
      ))}
    </ScrollView>
  );
}
