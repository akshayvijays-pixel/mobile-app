import React, { useState } from 'react';
import { ScrollView } from 'react-native';
import { AuthError, isAuthRetryableFetchError } from '@supabase/supabase-js';
import { supabase } from '../supabase';
import { Button, Card, Check, Field, H1, LanguagePicker, P, Seg } from '../ui';
import { useS } from '../strings-sync';
import { ConsentText } from './Online';
import { authRedirect } from '../authLinks';
import { useX } from '../i18n';
import { parseContact } from '../contact';
import { C } from '../theme';

type Mode = 'login' | 'signup';
/** Waiting for the SMS code: to confirm a new number, or to log in and set a new password. */
type CodeStep = { phone: string; reason: 'confirm' | 'reset' };

/**
 * Log in / sign up with an email address or a phone number, and a password (Supabase Auth).
 * Sign-up asks for consent to keep health records online.
 *
 * Phone sign-up works with or without SMS codes. If "phone confirmations" are on in Supabase,
 * sign-up returns no session and the code page opens; if they are off, the person is logged in at once.
 */
export default function Auth({ onSkip, onRecovery, linkError = false }: { onSkip: () => void; onRecovery: (on: boolean) => void; linkError?: boolean }) {
  const a = useX().auth;
  const s = useS();
  const [agree, setAgree] = useState(false);
  const [mode, setMode] = useState<Mode>('login');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');
  const [step, setStep] = useState<CodeStep | null>(null);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ text: string; ok?: boolean } | null>(linkError ? { text: s.linkError } : null);

  const run = async (fn: () => Promise<void>) => {
    setBusy(true); setMsg(null);
    try { await fn(); } catch { setMsg({ text: a.offline }); }
    setBusy(false);
  };

  const errorText = (e: AuthError): string => {
    if (isAuthRetryableFetchError(e)) return a.offline;
    switch (e.code) {
      case 'invalid_credentials': return a.wrongLogin;
      case 'user_already_exists': case 'phone_exists': case 'email_exists': return a.exists;
      case 'phone_provider_disabled': return a.phoneOff;
      case 'sms_send_failed': return a.smsOff;
      case 'otp_expired': return a.codeBad;
      case 'over_sms_send_rate_limit': case 'over_request_rate_limit': case 'over_email_send_rate_limit': return a.tooMany;
      default: return e.message;
    }
  };

  const openCode = (next: CodeStep) => { setCode(''); setStep(next); };

  /** Send (or send again) the SMS code. Returns an error to show, or null. */
  const sendCode = async ({ phone, reason }: CodeStep): Promise<AuthError | null> => {
    if (!supabase) return null;
    const { error } = reason === 'confirm'
      ? await supabase.auth.resend({ type: 'sms', phone })
      : await supabase.auth.signInWithOtp({ phone, options: { shouldCreateUser: false } });
    // Supabase answers otp_disabled for a number without an account. Don't reveal that.
    return error && !(reason === 'reset' && error.code === 'otp_disabled') ? error : null;
  };

  const submit = () => run(async () => {
    if (!supabase) return;
    if (!contact.trim() || !password) { setMsg({ text: a.needEmail }); return; }
    const c = parseContact(contact);
    if (!c) { setMsg({ text: a.badContact }); return; }
    if (mode === 'login') {
      const { error } = await supabase.auth.signInWithPassword(c.kind === 'email' ? { email: c.email, password } : { phone: c.phone, password });
      if (error?.code === 'phone_not_confirmed' && c.kind === 'phone') {
        const next: CodeStep = { phone: c.phone, reason: 'confirm' };
        const failed = await sendCode(next);
        if (failed) setMsg({ text: errorText(failed) });
        else openCode(next);
      } else if (error) setMsg({ text: errorText(error) });
      return;
    }
    if (!agree) { setMsg({ text: s.signupConsentNeeded }); return; }
    const data = { name: name.trim(), healthConsent: new Date().toISOString() };
    const { data: res, error } = await supabase.auth.signUp(c.kind === 'email'
      ? { email: c.email, password, options: { emailRedirectTo: authRedirect(), data } }
      : { phone: c.phone, password, options: { data } });
    if (error) setMsg({ text: errorText(error) });
    else if (!res.session && c.kind === 'phone') openCode({ phone: c.phone, reason: 'confirm' });
    else if (!res.session) { setMsg({ text: a.checkEmail, ok: true }); setMode('login'); }
  });

  const forgot = () => run(async () => {
    if (!supabase) return;
    if (!contact.trim()) { setMsg({ text: a.needEmailOnly }); return; }
    const c = parseContact(contact);
    if (!c) { setMsg({ text: a.badContact }); return; }
    if (c.kind === 'phone') {
      const next: CodeStep = { phone: c.phone, reason: 'reset' };
      const failed = await sendCode(next);
      if (failed) setMsg({ text: errorText(failed) });
      else openCode(next);
      return;
    }
    const { error } = await supabase.auth.resetPasswordForEmail(c.email, { redirectTo: authRedirect() });
    setMsg(error ? { text: errorText(error) } : { text: a.resetSent, ok: true });
  });

  const confirmCode = () => run(async () => {
    if (!supabase || !step) return;
    const token = code.trim();
    if (!/^\d{6}$/.test(token)) { setMsg({ text: a.codeNeeded }); return; }
    // Set first, so the new-password page opens as soon as the code logs the person in.
    const reset = step.reason === 'reset';
    if (reset) onRecovery(true);
    let ok = false;
    try {
      const { error } = await supabase.auth.verifyOtp({ phone: step.phone, token, type: 'sms' });
      ok = !error;
      if (error) setMsg({ text: errorText(error) });
    } finally {
      if (reset && !ok) onRecovery(false);
    }
  });

  const again = () => run(async () => {
    if (!step) return;
    const failed = await sendCode(step);
    setMsg(failed ? { text: errorText(failed) } : { text: `${a.codeSent} ${step.phone}`, ok: true });
  });

  const message = !!msg && <P style={{ color: msg.ok ? C.teal : C.warn, marginBottom: 8 }}>{msg.text}</P>;

  if (step) {
    return (
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <H1>📱 {a.codeTitle}</H1>
        <Card>
          <P>{a.codeSent} {step.phone}</P>
          <Field label={a.code} value={code} onChangeText={setCode} keyboardType="number-pad" placeholder="123456" />
          {message}
          <Button label={busy ? a.loading : a.codeOk} onPress={() => { if (!busy) confirmCode(); }} />
          <Button label={a.codeAgain} kind="ghost" onPress={() => { if (!busy) again(); }} />
        </Card>
        <Button label={a.back} kind="ghost" onPress={() => { if (!busy) { setStep(null); setMsg(null); } }} />
      </ScrollView>
    );
  }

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
            <Field label={a.email} value={contact} onChangeText={setContact} keyboardType="email-address" placeholder="name@example.com / 98765 43210" />
            <Field label={a.password} value={password} onChangeText={setPassword} secure />
            {mode === 'signup' && (
              <>
                <ConsentText />
                <Check label={s.signupConsent} value={agree} onChange={setAgree} />
              </>
            )}
            {message}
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

/** Opened from a reset-password email or SMS code: the person is signed in and picks a new password. */
export function NewPassword({ onDone }: { onDone: () => void }) {
  const a = useX().auth;
  const s = useS();
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ text: string; ok?: boolean } | null>(null);
  const save = async () => {
    if (!supabase || password.length < 6) { setMsg({ text: s.newPass }); return; }
    setBusy(true); setMsg(null);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) setMsg({ text: error.message });
      else { setMsg({ text: s.newPassDone, ok: true }); setTimeout(onDone, 1200); }
    } catch {
      setMsg({ text: a.offline });
    }
    setBusy(false);
  };
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <H1>🔑 {s.newPassTitle}</H1>
      <Card>
        <Field label={s.newPass} value={password} onChangeText={setPassword} secure />
        {!!msg && <P style={{ color: msg.ok ? C.teal : C.warn, marginBottom: 8 }}>{msg.text}</P>}
        <Button label={busy ? a.loading : s.newPassSave} onPress={() => { if (!busy) save(); }} />
      </Card>
    </ScrollView>
  );
}
