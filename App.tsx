import React, { useState } from 'react';
import { Platform, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { usePersisted, pregnancyStatus, dueDateFromWeek } from './src/storage';
import { C } from './src/theme';
import { Button, Card, H1, P, ReviewBanner } from './src/ui';
import Home from './src/screens/Home';
import Track from './src/screens/Track';
import Remind from './src/screens/Remind';
import Visits from './src/screens/Visits';
import Learn from './src/screens/Learn';

const TABS = [
  { id: 'home', label: 'Tips', icon: '🌸' },
  { id: 'track', label: 'Track', icon: '📝' },
  { id: 'remind', label: 'Remind', icon: '⏰' },
  { id: 'visits', label: 'Visits', icon: '🦷' },
  { id: 'learn', label: 'Safety', icon: '🛡️' },
] as const;
type TabId = (typeof TABS)[number]['id'];

function Onboarding({ onDone }: { onDone: (due: string) => void }) {
  const [week, setWeek] = useState(12);
  return (
    <View style={{ flex: 1, padding: 24, justifyContent: 'center' }}>
      <Text style={{ fontSize: 44, textAlign: 'center' }}>🌸🦷</Text>
      <H1>Welcome to Bloom Smile</H1>
      <P style={{ marginBottom: 16 }}>Simple, research-based care for your teeth and gums through pregnancy.</P>
      <Card>
        <Text style={{ color: C.ink, fontWeight: '700', marginBottom: 8 }}>How many weeks pregnant are you?</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
          <Pressable onPress={() => setWeek((w) => Math.max(1, w - 1))} style={st.step} accessibilityLabel="One week less"><Text style={st.stepT}>−</Text></Pressable>
          <Text style={{ fontSize: 36, fontWeight: '800', color: C.primary, minWidth: 90, textAlign: 'center' }}>{week}</Text>
          <Pressable onPress={() => setWeek((w) => Math.min(42, w + 1))} style={st.step} accessibilityLabel="One week more"><Text style={st.stepT}>+</Text></Pressable>
        </View>
        <Button label="Start" onPress={() => onDone(dueDateFromWeek(week))} />
      </Card>
      <ReviewBanner />
    </View>
  );
}

export default function App() {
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
                  <Text style={{ fontSize: 11, color: tab === t.id ? C.primary : C.sub, fontWeight: tab === t.id ? '700' : '400' }}>{t.label}</Text>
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
