// The login field takes an email address or a phone number.

export type Contact = { kind: 'email'; email: string } | { kind: 'phone'; phone: string };

/**
 * Work out whether the text is an email or a phone number. Returns null if it is neither.
 * Phone numbers come back in international form (+919876543210), which Supabase needs.
 * A 10-digit number without a country code is taken as an Indian mobile number.
 */
export function parseContact(text: string): Contact | null {
  const t = text.trim();
  if (t.includes('@')) return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t) ? { kind: 'email', email: t } : null;
  let p = t.replace(/[\s().-]/g, '');
  if (p.startsWith('00')) p = `+${p.slice(2)}`;
  if (/^(0|91)?[6-9]\d{9}$/.test(p)) p = `+91${p.slice(-10)}`;
  if (p.startsWith('+91') && !/^\+91[6-9]\d{9}$/.test(p)) return null;
  return /^\+[1-9]\d{7,14}$/.test(p) ? { kind: 'phone', phone: p } : null;
}

/** What to show for a signed-in account. Supabase keeps phone numbers without the "+". */
export function accountLabel(user: { email?: string; phone?: string }): string {
  return user.email || (user.phone ? `+${user.phone.replace(/^\+/, '')}` : '');
}
