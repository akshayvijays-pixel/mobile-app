import React from 'react';
import { Pressable, StyleSheet, Text, View, ViewStyle, Linking } from 'react-native';
import { C, radius } from './theme';
import { sourceById } from './content';
import { LANGS, useLang, useT } from './i18n';

export const Card = ({ children, style }: { children: React.ReactNode; style?: ViewStyle }) => (
  <View style={[s.card, style]}>{children}</View>
);

export const H1 = ({ children }: { children: React.ReactNode }) => <Text style={s.h1}>{children}</Text>;
export const H2 = ({ children }: { children: React.ReactNode }) => <Text style={s.h2}>{children}</Text>;
export const P = ({ children, style }: { children: React.ReactNode; style?: any }) => <Text style={[s.p, style]}>{children}</Text>;

export const Chip = ({ label, active, onPress, color = C.primary }: { label: string; active?: boolean; onPress?: () => void; color?: string }) => (
  <Pressable onPress={onPress} accessibilityRole="button" accessibilityState={{ selected: !!active }}
    style={[s.chip, active && { backgroundColor: color, borderColor: color }]}>
    <Text style={[s.chipText, active && { color: '#fff' }]}>{label}</Text>
  </Pressable>
);

export const Button = ({ label, onPress, kind = 'primary' }: { label: string; onPress: () => void; kind?: 'primary' | 'ghost' }) => (
  <Pressable onPress={onPress} accessibilityRole="button"
    style={[s.btn, kind === 'ghost' && { backgroundColor: 'transparent', borderWidth: 1, borderColor: C.primary }]}>
    <Text style={[s.btnText, kind === 'ghost' && { color: C.primary }]}>{label}</Text>
  </Pressable>
);

export const Sources = ({ ids }: { ids: string[] }) => {
  const t = useT();
  return (
  <View style={{ marginTop: 6, flexDirection: 'row', flexWrap: 'wrap' }}>
    {ids.map((id, i) => {
      const src = sourceById(id);
      if (!src) return null;
      const short = src.cite.split('.')[0];
      return (
        <Text key={id} style={s.src} onPress={() => Linking.openURL('https://doi.org/' + src.doi)}>
          {i ? ' · ' : t.source}{short}
        </Text>
      );
    })}
  </View>
  );
};

export const ReviewBanner = () => {
  const t = useT();
  return (
    <View style={s.banner}>
      <Text style={s.bannerText}>{t.reviewBanner}</Text>
      {!!t.translationNote && <Text style={[s.bannerText, { marginTop: 4, fontStyle: 'italic' }]}>{t.translationNote}</Text>}
    </View>
  );
};

export const LanguagePicker = () => {
  const { lang, setLang } = useLang();
  const t = useT();
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', marginBottom: 8 }}>
      <Text style={{ color: C.sub, marginRight: 8, marginBottom: 8 }}>{t.language}:</Text>
      {LANGS.map((l) => <Chip key={l.id} label={l.name} active={lang === l.id} color={C.teal} onPress={() => setLang(l.id)} />)}
    </View>
  );
};

const s = StyleSheet.create({
  card: { backgroundColor: C.card, borderRadius: radius, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: C.line },
  h1: { fontSize: 24, fontWeight: '700', color: C.ink, marginBottom: 4 },
  h2: { fontSize: 17, fontWeight: '700', color: C.ink, marginBottom: 6 },
  p: { fontSize: 15, lineHeight: 22, color: C.sub },
  chip: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 999, borderWidth: 1, borderColor: C.line, backgroundColor: '#fff', marginRight: 8, marginBottom: 8 },
  chipText: { color: C.ink, fontSize: 14 },
  btn: { backgroundColor: C.primary, paddingVertical: 12, paddingHorizontal: 18, borderRadius: 12, alignItems: 'center', marginTop: 8 },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  src: { fontSize: 12, color: C.teal, textDecorationLine: 'underline' },
  banner: { backgroundColor: C.primarySoft, padding: 10, borderRadius: 12, marginBottom: 12 },
  bannerText: { fontSize: 12, color: C.primary, lineHeight: 17 },
});
