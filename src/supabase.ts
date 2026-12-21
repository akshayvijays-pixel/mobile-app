import 'react-native-url-polyfill/auto';
import { AppState, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Bloom Smile's Supabase project. The publishable key is meant to ship in the
// app (it only allows what the project's Auth and row-level security allow).
// A .env file (see .env.example) can point a build at another project.
// Never put the secret / service_role key here.
const url = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://bcvqcfkqldjzcoipznjz.supabase.co';
const key = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_NjpFavMuALL2qQJ0lpl3ZQ_eg88o_EZ';

export const supabase: SupabaseClient | null = url && key
  ? createClient(url, key, {
      auth: {
        ...(Platform.OS !== 'web' ? { storage: AsyncStorage } : {}),
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    })
  : null;

// Keep the session fresh only while the app is open.
if (supabase && Platform.OS !== 'web') {
  AppState.addEventListener('change', (state) => {
    if (state === 'active') supabase.auth.startAutoRefresh();
    else supabase.auth.stopAutoRefresh();
  });
}
