import React, { useState } from 'react';
import { Platform, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { usePersisted, pregnancyStatus, dueDateFromWeek } from './src/storage';
import { C } from './src/theme';
import { Button, Card, H1, LanguagePicker, P, ReviewBanner } from './src/ui';
import { Lang, LangProvider, useT } from './src/i18n';
import Home from './src/screens/Home';
import Track from './src/screens/Track';
import Remind from './src/screens/Remind';
import Visits from './src/screens/Visits';
import Learn from './src/screens/Learn';

const TABS = [
  { id: 'home', icon: '🌸' },
  { id: 'track', icon: '📝' },
  { id: 'remind', icon: '⏰' },
  { id: 'visits', icon: '🦷' },
  { id: 'learn', icon: '🛡️' },
] as const;

// First launch: follow the phone's language if it is Malayalam or Hindi.
function deviceLang(): Lang {
  try {
    const loc = Intl.DateTimeFormat().resolvedOptions().locale.toLowerCase();
    if (loc.startsWith('ml')) return 'ml';
    if (loc.startsWith('hi')) return 'hi';
  } catch {}
  return 'en';
}
type TabId = (typeof TABS)[number]['id'];

function Onboarding({ onDone }: { onDone: (due: string) => void }) {
  const t = useT().onboarding;
  const [week, setWeek] = useState(12);
  return (
    <View style={{ flex: 1, padding: 24, justifyContent: 'center' }}>
      <LanguagePicker />
      <Text style={{ fontSize: 44, textAlign: 'center' }}>🌸🦷</Text>
      <H1>{t.welcome}</H1>
      <P style={{ marginBottom: 16 }}>{t.subtitle}</P>
      <Card>
        <Text style={{ color: C.ink, fontWeight: '700', marginBottom: 8 }}>{t.question}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
          <Pressable onPress={() => setWeek((w) => Math.max(1, w - 1))} style={st.step} accessibilityLabel={t.less}><Text style={st.stepT}>−</Text></Pressable>
          <Text style={{ fontSize: 36, fontWeight: '800', color: C.primary, minWidth: 90, textAlign: 'center' }}>{week}</Text>
          <Pressable onPress={() => setWeek((w) => Math.min(42, w + 1))} style={st.step} accessibilityLabel={t.more}><Text style={st.stepT}>+</Text></Pressable>
        </View>
        <Button label={t.start} onPress={() => onDone(dueDateFromWeek(week))} />
      </Card>
      <ReviewBanner />
    </View>
  );
}

export default function App() {
  const [lang, setLang, langLoaded] = usePersisted<Lang>('lang', deviceLang());
  return (
    <LangProvider value={{ lang, setLang }}>
      {langLoaded ? <Main /> : null}
    </LangProvider>
  );
}

function Main() {
  const tabLabels = useT().tabs;
  const [due, setDue, loaded] = usePersisted<string | null>('dueDate', null);
  const [tab, setTab] = useState<TabId>('home');
  const status = pregnancyStatus(due);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg, paddingTop: Platform.OS === 'android' ? 32 : 0 }}>
      <StatusBar style="dark" />
      <View style={st.frame}>
        {!loaded ? null : !status ? (
          <Onboarding onDone={setDue} />
        ) : (
          <>
            <View style={{ flex: 1 }}>
              {tab === 'home' && <Home status={status} onEditDue={() => setDue(null)} />}
              {tab === 'track' && <Track />}
              {tab === 'remind' && <Remind />}
              {tab === 'visits' && <Visits />}
              {tab === 'learn' && <Learn />}
            </View>
            <View style={st.tabbar}>
              {TABS.map((t) => (
                <Pressable key={t.id} onPress={() => setTab(t.id)} style={st.tab} accessibilityRole="tab" accessibilityState={{ selected: tab === t.id }}>
                  <Text style={{ fontSize: 20, opacity: tab === t.id ? 1 : 0.5 }}>{t.icon}</Text>
                  <Text style={{ fontSize: 11, color: tab === t.id ? C.primary : C.sub, fontWeight: tab === t.id ? '700' : '400' }}>{tabLabels[t.id]}</Text>
                </Pressable>
              ))}
            </View>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const st = StyleSheet.create({
  frame: { flex: 1, width: '100%', maxWidth: 480, alignSelf: 'center' },
  tabbar: { flexDirection: 'row', borderTopWidth: 1, borderColor: C.line, backgroundColor: '#fff', paddingVertical: 8 },
  tab: { flex: 1, alignItems: 'center' },
  step: { width: 48, height: 48, borderRadius: 24, backgroundColor: C.primarySoft, alignItems: 'center', justifyContent: 'center' },
  stepT: { fontSize: 24, color: C.primary, fontWeight: '700' },
});
