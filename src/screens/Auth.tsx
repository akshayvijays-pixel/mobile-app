import React, { useState } from 'react';
import { ScrollView } from 'react-native';
import { supabase } from '../supabase';
import { Button, Card, Check, Field, H1, LanguagePicker, P, Seg } from '../ui';
import { useS } from '../strings-sync';
import { ConsentText } from './Online';
import { useX } from '../i18n';
import { C } from '../theme';

type Mode = 'login' | 'signup';

/** Log in / sign up with email and password (Supabase Auth). Sign-up asks for consent to keep health records online. */
export default function Auth({ onSkip }: { onSkip: () => void }) {
  const a = useX().auth;
  const s = useS();
  const [agree, setAgree] = useState(false);
  const [mode, setMode] = useState<Mode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ text: string; ok?: boolean } | null>(null);

  const run = async (fn: () => Promise<void>) => {
    setBusy(true); setMsg(null);
    try { await fn(); } catch { setMsg({ text: a.offline }); }
    setBusy(false);
  };

  const submit = () => run(async () => {
    if (!supabase) return;
    const em = email.trim();
    if (!em || !password) { setMsg({ text: a.needEmail }); return; }
    if (mode === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email: em, password });
      if (error) setMsg({ text: error.message });
    } else {
      if (!agree) { setMsg({ text: s.signupConsentNeeded }); return; }
      const { data, error } = await supabase.auth.signUp({ email: em, password, options: { data: { name: name.trim(), healthConsent: new Date().toISOString() } } });
      if (error) setMsg({ text: error.message });
      else if (!data.session) { setMsg({ text: a.checkEmail, ok: true }); setMode('login'); }
    }
  });

  const forgot = () => run(async () => {
    if (!supabase) return;
    const em = email.trim();
    if (!em) { setMsg({ text: a.needEmailOnly }); return; }
    const { error } = await supabase.auth.resetPasswordForEmail(em);
    setMsg(error ? { text: error.message } : { text: a.resetSent, ok: true });
  });

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <H1>🦷 Bloom Smile</H1>
      <Card><LanguagePicker /></Card>
      <Card>
        <H1>{a.title}</H1>
        {!supabase ? (
          <P>{a.notSetUp}</P>
        ) : (
          <>
            <Seg value={mode} onChange={(m) => { setMode(m); setMsg(null); }} options={[{ id: 'login', label: a.login }, { id: 'signup', label: a.signup }]} />
            {mode === 'signup' && <Field label={a.name} value={name} onChangeText={setName} />}
            <Field label={a.email} value={email} onChangeText={setEmail} keyboardType="email-address" placeholder="name@example.com" />
            <Field label={a.password} value={password} onChangeText={setPassword} secure />
            {mode === 'signup' && (
              <>
                <ConsentText />
                <Check label={s.signupConsent} value={agree} onChange={setAgree} />
              </>
            )}
            {!!msg && <P style={{ color: msg.ok ? C.teal : C.warn, marginBottom: 8 }}>{msg.text}</P>}
            <Button label={busy ? a.loading : mode === 'login' ? a.login : a.signup} onPress={() => { if (!busy) submit(); }} />
            {mode === 'login' && <Button label={a.forgot} kind="ghost" onPress={() => { if (!busy) forgot(); }} />}
          </>
        )}
        <P style={{ fontSize: 12, marginTop: 8 }}>{s.privacy}</P>
      </Card>
      <Button label={a.skip} kind="ghost" onPress={onSkip} />
    </ScrollView>
  );
}
