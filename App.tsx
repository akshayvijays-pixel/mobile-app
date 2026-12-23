import React, { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { Linking, Platform, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { usePersisted, pregnancyStatus, dueDateFromWeek } from './src/storage';
import { C } from './src/theme';
import { Button, Card, Chip, H1, H2, LanguagePicker, P, ReviewBanner } from './src/ui';
import { Lang, LangProvider, useT, useX } from './src/i18n';
import Home from './src/screens/Home';
import Auth, { NewPassword } from './src/screens/Auth';
import { handleAuthUrl } from './src/authLinks';
import { accountLabel } from './src/contact';
import { supabase } from './src/supabase';
import Remind from './src/screens/Remind';
import Screen from './src/screens/Screen';
import Referrals from './src/screens/Referrals';
import OpdForm from './src/screens/OpdForm';
import OpdList from './src/screens/OpdList';
import { CheckScreen, FactsScreen, RecordsScreen } from './src/screens/Sections';
import { ConsentScreen, OnlineCard } from './src/screens/Online';
import { configureSync } from './src/sync';
import { useConsults } from './src/consults';
import Book from './src/screens/Book';
import Requests from './src/screens/Requests';

export type Role = 'mother' | 'asha' | 'dentist';
const ROLES: Role[] = ['mother', 'asha', 'dentist'];
const ROLE_ICON: Record<Role, string> = { mother: '🤰', asha: '👩🏽‍⚕️', dentist: '🦷' };

// Tabs follow the "One App, One System" layers: learn (prevention/promotion),
// check (promotion/early intervention), records (UHC link).
const MOTHER_TABS = [
  { id: 'home', icon: '🌸' },
  { id: 'check', icon: '🔍' },
  { id: 'book', icon: '📅' },
  { id: 'facts', icon: '🛡️' },
  { id: 'records', icon: '📋' },
  { id: 'remind', icon: '⏰' },
] as const;
const WORKER_TABS = [
  { id: 'screen', icon: '🔍' },
  { id: 'referrals', icon: '📤' },
  { id: 'teach', icon: '🌸' },
  { id: 'facts', icon: '🛡️' },
] as const;
// Dentists get consultation requests, the OPD record form and their saved OPD records (no Facts tab).
const DENTIST_TABS = [
  { id: 'requests', icon: '📅' },
  { id: 'opd', icon: '📝' },
  { id: 'opdList', icon: '🗂️' },
  { id: 'teach', icon: '🌸' },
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

function RolePicker({ role, onPick }: { role: Role | null; onPick: (r: Role) => void }) {
  const x = useX();
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
      {ROLES.map((r) => (
        <Pressable key={r} onPress={() => onPick(r)} accessibilityRole="radio" accessibilityState={{ selected: role === r }}
          style={[st.role, role === r && { borderColor: C.primary, backgroundColor: C.primarySoft }]}>
          <Text style={{ fontSize: 28 }}>{ROLE_ICON[r]}</Text>
          <Text style={{ color: C.ink, fontWeight: '700', textAlign: 'center', marginTop: 4 }}>{x.roles[r]}</Text>
        </Pressable>
      ))}
    </View>
  );
}

function WeekStepper({ week, setWeek }: { week: number; setWeek: (f: (w: number) => number) => void }) {
  const t = useT().onboarding;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
      <Pressable onPress={() => setWeek((w) => Math.max(1, w - 1))} style={st.step} accessibilityLabel={t.less}><Text style={st.stepT}>−</Text></Pressable>
      <Text style={{ fontSize: 36, fontWeight: '800', color: C.primary, minWidth: 90, textAlign: 'center' }}>{week}</Text>
      <Pressable onPress={() => setWeek((w) => Math.min(42, w + 1))} style={st.step} accessibilityLabel={t.more}><Text style={st.stepT}>+</Text></Pressable>
    </View>
  );
}

function Onboarding({ onDone }: { onDone: (role: Role, due: string | null) => void }) {
  const t = useT().onboarding;
  const x = useX();
  const [role, setRole] = useState<Role | null>(null);
  const [week, setWeek] = useState(12);
  return (
    <ScrollView contentContainerStyle={{ padding: 24, flexGrow: 1, justifyContent: 'center' }}>
      <LanguagePicker />
      <Text style={{ fontSize: 44, textAlign: 'center' }}>🌸🦷</Text>
      <H1>{t.welcome}</H1>
      <P style={{ marginBottom: 16 }}>{t.subtitle}</P>
      <Card>
        <Text style={{ color: C.ink, fontWeight: '700', marginBottom: 8 }}>{x.whoAreYou}</Text>
        <RolePicker role={role} onPick={setRole} />
        {role === 'mother' && (
          <>
            <Text style={{ color: C.ink, fontWeight: '700', marginVertical: 8 }}>{t.question}</Text>
            <WeekStepper week={week} setWeek={setWeek} />
          </>
        )}
        {role && <Button label={role === 'mother' ? t.start : x.continue} onPress={() => onDone(role, role === 'mother' ? dueDateFromWeek(week) : null)} />}
      </Card>
      <ReviewBanner />
    </ScrollView>
  );
}

function Account({ session, onLogin }: { session: Session | null; onLogin: () => void }) {
  const a = useX().auth;
  if (!supabase) return null;
  return (
    <Card>
      <H2>{a.title}</H2>
      <P>{session ? `${a.signedInAs} ${accountLabel(session.user)}` : a.notSignedIn}</P>
      {session
        ? <Button label={a.logout} kind="ghost" onPress={() => { supabase?.auth.signOut().catch(() => {}); }} />
        : <Button label={`${a.login} / ${a.signup}`} kind="ghost" onPress={onLogin} />}
    </Card>
  );
}

function Settings({ role, setRole, due, setDue, onClose, session, onLogin, consent, onTurnOn }: { role: Role; setRole: (r: Role) => void; due: string | null; setDue: (d: string | null) => void; onClose: () => void; session: Session | null; onLogin: () => void; consent: boolean; onTurnOn: () => void }) {
  const x = useX();
  const t = useT();
  const status = pregnancyStatus(due);
  const [week, setWeek] = useState(status?.week ?? 12);
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <H1>{x.settings}</H1>
      <Account session={session} onLogin={onLogin} />
      <OnlineCard session={session} consent={consent} role={role} onTurnOn={onTurnOn} onLogin={onLogin} />
      <Card><LanguagePicker /></Card>
      <Card>
        <H2>{x.role}</H2>
        <RolePicker role={role} onPick={setRole} />
      </Card>
      {role === 'mother' && (
        <Card>
          <H2>{t.home.changeDue}</H2>
          <WeekStepper week={week} setWeek={setWeek} />
          <Button label={x.save} kind="ghost" onPress={() => setDue(dueDateFromWeek(week))} />
        </Card>
      )}
      <Button label={x.done} onPress={onClose} />
    </ScrollView>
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
  const x = useX();
  const [role, setRoleLocal, roleLoaded] = usePersisted<string | null>('role', null);
  const [due, setDueLocal, dueLoaded] = usePersisted<string | null>('dueDate', null);
  const [tab, setTab] = useState<string>('home');
  const [settings, setSettings] = useState(false);
  // Accounts (Supabase): log in, sign up, or continue without an account.
  const [session, setSession] = useState<Session | null>(null);
  const [authLoaded, setAuthLoaded] = useState(!supabase);
  // "Continue without an account" lasts until the app is closed: the login page shows again on the next start.
  const [skipAuth, setSkipAuth] = useState(false);
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setAuthLoaded(true); }).catch(() => setAuthLoaded(true));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  // Links from Supabase emails (confirm sign-up, reset password) open the app and sign in.
  const [recovery, setRecovery] = useState(false);
  const [linkError, setLinkError] = useState(false);
  useEffect(() => {
    if (!supabase) return;
    const onUrl = (url?: string | null) => handleAuthUrl(url ?? null).then((r) => {
      if (!r) return;
      if (r.kind === 'error') { setLinkError(true); setSkipAuth(false); }
      if (r.kind === 'recovery') setRecovery(true);
      if (Platform.OS === 'web' && typeof window !== 'undefined') window.history.replaceState(null, '', window.location.pathname);
    }).catch(() => {});
    const initial = Platform.OS === 'web' && typeof window !== 'undefined' ? Promise.resolve(window.location.href) : Linking.getInitialURL();
    initial.then(onUrl).catch(() => {});
    const sub = Linking.addEventListener('url', ({ url }) => { onUrl(url); });
    return () => sub.remove();
  }, []);

  // Role and due date are kept with the account, so logging in (on any phone) goes straight to the right screens.
  const saveToAccount = (patch: { role?: string | null; dueDate?: string | null }) => {
    if (supabase && session) supabase.auth.updateUser({ data: patch }).catch(() => {});
  };
  const setRole = (r: Role) => { setRoleLocal(r); saveToAccount({ role: r }); };
  const setDue = (d: string | null) => { setDueLocal(d); saveToAccount({ dueDate: d }); };
  const userId = session?.user.id;
  useEffect(() => {
    if (!session || !roleLoaded || !dueLoaded) return;
    const m = session.user.user_metadata ?? {};
    if (typeof m.role === 'string' && (ROLES as string[]).includes(m.role)) {
      setRoleLocal(m.role);
      if (typeof m.dueDate === 'string' || m.dueDate === null) setDueLocal(m.dueDate);
    } else if (role && (ROLES as string[]).includes(role)) {
      saveToAccount({ role, dueDate: due });
    }
    // Run once per signed-in account, after local data has loaded.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, roleLoaded, dueLoaded]);
  const status = pregnancyStatus(due);

  // Online records: only after the account has agreed (at sign-up or on the consent page).
  const consent = !!session?.user.user_metadata?.healthConsent;
  // "Not now" on the consent page is remembered on this phone; Settings can turn it on later.
  const [declined, setDeclined, declinedLoaded] = usePersisted<string | null>('syncDeclined', null);
  const [askConsent, setAskConsent] = useState(false);

  // Earlier versions had no role: a saved due date means a mother.
  // The Doctor role was removed: anyone saved as one picks a role again.
  const savedRole: Role | null = role && (ROLES as string[]).includes(role) ? (role as Role) : null;
  const effectiveRole: Role | null = savedRole ?? (!role && due ? 'mother' : null);
  const worker = effectiveRole !== null && effectiveRole !== 'mother';
  const tabs = effectiveRole === 'dentist' ? DENTIST_TABS : worker ? WORKER_TABS : MOTHER_TABS;
  const current = tabs.some((t) => t.id === tab) ? tab : tabs[0].id;

  const syncUser = session && consent && effectiveRole ? session.user : null;
  const syncName = typeof syncUser?.user_metadata?.name === 'string' ? syncUser.user_metadata.name : '';
  useEffect(() => {
    configureSync(syncUser ? { userId: syncUser.id, name: syncName, role: effectiveRole } : null);
  }, [syncUser?.id, syncName, effectiveRole]); // eslint-disable-line react-hooks/exhaustive-deps

  const consults = useConsults(syncUser?.id ?? null, effectiveRole);
  const openRequests = effectiveRole === 'dentist' ? consults.list.filter((c) => c.status === 'pending').length : 0;

  const ready = roleLoaded && dueLoaded && authLoaded && declinedLoaded;
  const needsConsent = !!session && !consent && (askConsent || declined !== session.user.id);
  const needsAuth = !!supabase && !session && !skipAuth;
  const needsOnboarding = !effectiveRole || (effectiveRole === 'mother' && !status);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg, paddingTop: Platform.OS === 'android' ? 32 : 0 }}>
      <StatusBar style="dark" />
      <View style={st.frame}>
        {!ready ? null : recovery && session ? (
          <NewPassword onDone={() => setRecovery(false)} />
        ) : needsAuth ? (
          <Auth key={linkError ? 'link-error' : 'auth'} linkError={linkError} onRecovery={setRecovery} onSkip={() => setSkipAuth(true)} />
        ) : needsConsent ? (
          <ConsentScreen onDecline={() => { setDeclined(session!.user.id); setAskConsent(false); }} />
        ) : needsOnboarding ? (
          <Onboarding onDone={(r, d) => { setRole(r); setDue(d); setTab(r === 'mother' ? 'home' : 'screen'); }} />
        ) : settings ? (
          <Settings role={effectiveRole!} setRole={(r) => { setRole(r); if (r === 'mother' && !status) setDue(dueDateFromWeek(12)); }} due={due} setDue={setDue} onClose={() => setSettings(false)} session={session} onLogin={() => { setSkipAuth(false); setSettings(false); }} consent={consent} onTurnOn={() => setAskConsent(true)} />
        ) : (
          <>
            <View style={st.header}>
              <Text style={{ fontWeight: '800', color: C.primary, fontSize: 16 }}>Bloom Smile</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Chip label={`${ROLE_ICON[effectiveRole!]} ${x.roles[effectiveRole!]}`} onPress={() => setSettings(true)} />
                <Pressable onPress={() => setSettings(true)} accessibilityRole="button" accessibilityLabel={x.settings} style={{ padding: 6 }}>
                  <Text style={{ fontSize: 20 }}>⚙️</Text>
                </Pressable>
              </View>
            </View>
            <View style={{ flex: 1 }}>
              {current === 'home' && <Home status={status} onEditDue={() => setSettings(true)} />}
              {current === 'check' && <CheckScreen />}
              {current === 'book' && <Book consults={consults} week={status?.week ?? null} onSettings={() => setSettings(true)} />}
              {current === 'requests' && <Requests consults={consults} onSettings={() => setSettings(true)} />}
              {current === 'facts' && <FactsScreen />}
              {current === 'records' && <RecordsScreen online={!!syncUser} />}
              {current === 'remind' && <Remind />}
              {current === 'screen' && <Screen onSaved={() => setTab('referrals')} />}
              {current === 'referrals' && <Referrals />}
              {current === 'opd' && <OpdForm onSaved={() => setTab('opdList')} />}
              {current === 'opdList' && <OpdList />}
              {current === 'teach' && <Home status={null} worker />}
            </View>
            <View style={st.tabbar}>
              {tabs.map((t) => (
                <Pressable key={t.id} onPress={() => setTab(t.id)} style={st.tab} accessibilityRole="tab" accessibilityState={{ selected: current === t.id }}>
                  <Text style={{ fontSize: 20, opacity: current === t.id ? 1 : 0.5 }}>{t.icon}</Text>
                  {t.id === 'requests' && openRequests > 0 && (
                    <View style={st.badge}><Text style={{ color: '#fff', fontSize: 11, fontWeight: '700' }}>{openRequests}</Text></View>
                  )}
                  <Text numberOfLines={1} style={{ fontSize: 11, color: current === t.id ? C.primary : C.sub, fontWeight: current === t.id ? '700' : '400' }}>{x.tabs[t.id]}</Text>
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
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 8, borderBottomWidth: 1, borderColor: C.line, backgroundColor: '#fff' },
  tabbar: { flexDirection: 'row', borderTopWidth: 1, borderColor: C.line, backgroundColor: '#fff', paddingVertical: 8 },
  tab: { flex: 1, alignItems: 'center', paddingHorizontal: 2 },
  badge: { position: 'absolute', top: -4, left: '55%', minWidth: 18, height: 18, borderRadius: 9, paddingHorizontal: 4, backgroundColor: C.warn, alignItems: 'center', justifyContent: 'center' },
  role: { width: '47%', margin: '1.5%', padding: 12, borderRadius: 14, borderWidth: 1, borderColor: C.line, backgroundColor: '#fff', alignItems: 'center' },
  step: { width: 48, height: 48, borderRadius: 24, backgroundColor: C.primarySoft, alignItems: 'center', justifyContent: 'center' },
  stepT: { fontSize: 24, color: C.primary, fontWeight: '700' },
});
