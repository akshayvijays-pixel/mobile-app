// Links in Supabase emails (confirm sign-up, reset password).
//
// The email link first goes to Supabase, which confirms the email, then sends
// the browser on to `authRedirect` with the login tokens after "#". On a phone
// that is the app's own link (bloomsmile://auth), which opens Bloom Smile and
// signs the person in. That address must be in Supabase → Authentication →
// URL Configuration → Redirect URLs.
import { Platform } from 'react-native';
import { supabase } from './supabase';

export const APP_AUTH_LINK = 'bloomsmile://auth';

/** Where Supabase sends the browser after the person taps the email link. */
export function authRedirect(): string {
  if (Platform.OS === 'web' && typeof window !== 'undefined') return window.location.origin + window.location.pathname;
  return APP_AUTH_LINK;
}

export type LinkResult = { kind: 'signedIn' | 'recovery' | 'error'; message?: string } | null;

/** Read the tokens (or error) from an email link and sign in. Returns null if the URL is not an auth link. */
export async function handleAuthUrl(url: string | null): Promise<LinkResult> {
  if (!url || !supabase) return null;
  const i = url.search(/[#?]/);
  if (i < 0) return null;
  const params = new URLSearchParams(url.slice(i + 1).replace(/#/g, '&'));
  const error = params.get('error_description') || params.get('error');
  if (error) return { kind: 'error', message: error.replace(/\+/g, ' ') };
  const access_token = params.get('access_token');
  const refresh_token = params.get('refresh_token');
  if (!access_token || !refresh_token) return null;
  const { error: e } = await supabase.auth.setSession({ access_token, refresh_token });
  if (e) return { kind: 'error', message: e.message };
  return { kind: params.get('type') === 'recovery' ? 'recovery' : 'signedIn' };
}
