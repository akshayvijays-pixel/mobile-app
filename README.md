# Bloom Smile — pregnancy oral health app (MVP prototype)

Expo (React Native + TypeScript) app for iOS, Android and web.

## Features ("One app, one system")
On first launch the user picks a language and a role: **pregnant woman**, **ASHA worker** or **dentist**. Change either later from ⚙️.

**Pregnant woman** tabs: Home, Check, Facts, Records, Remind.
**ASHA worker** tabs: Screen, Referrals, Teach, Facts.
**Dentist** tabs: OPD form, OPD records, Teach. The OPD form is a dental OPD record for pregnant patients in 9 sections: patient details (with trimester from weeks), chief complaint and pain score, medical history (yes/no conditions with alerts, medicines, allergies, BP), dental history, clinical examination (gingiva, bleeding on probing, plaque, caries by FDI tooth number, erosion), diagnosis, treatment plan (2nd trimester / after delivery / urgent, X-ray with lead apron, pregnancy-safe medicines), advice and follow-up, and sign-off with an optional photo (with consent). Records are saved on the phone (key `opd`) and shared as text. Draft format: a dentist should review it.

| Layer | What is in the app |
|---|---|
| Prevention | Daily reminders (Remind); diet tips (Home → Diet); myth-busting facts and a true/false quiz (Facts) |
| Promotion | Self-screening questions in English, Malayalam or Hindi with read-aloud (Check → Self-check); baby feeding, mouth cleaning and first dental visit guidance (Home → Baby care) |
| Early intervention | Symptom checker that says "home care", "see a dentist soon" or "get care today" (Check → Symptoms); ASHA screening form with mouth photo (with consent) and referral (Screen, Referrals) |
| UHC link | ABHA number / address, MCP card and RCH numbers, ANC visit record (Records) |

Also kept from the MVP: trimester tips, daily gum/habit log with chart, dental visit plan and appointment list.

**Limits of this version**
- ABHA, MCP card and ANC details are typed in by hand and stored on the phone only. The app is not connected to ABDM / ABHA and does not verify the number.
- There is no server. ASHA referrals are saved on the worker's phone and sent with the phone's share sheet (WhatsApp, SMS, etc.) as a text slip, plus the photo if one was taken.
- Health data stays on the device (AsyncStorage). The only online part is the optional login (Supabase Auth).

## Accounts (login and sign-up)
The app has email login and sign-up through [Supabase Auth](https://supabase.com/docs/guides/auth). Only the account (name and email) is stored online. Health records, referrals and photos stay on the phone. The login page shows every time the app starts unless the user is signed in. Signed-in users stay signed in after closing the app and go straight to their screens. Their role and due date are saved with the account, so logging in on another phone restores them. "Continue without an account" skips login only until the app is closed. Users can log in or out from ⚙️ Settings.

Setup:
1. Create a Supabase project, in the Mumbai region if possible. In Authentication > Sign In / Providers, leave Email turned on.
2. Copy `.env.example` to `.env` and fill in the Project URL and the **publishable** key from the project's Connect dialog. Never use the secret / service_role key in the app.
3. Rebuild the app (`npx expo prebuild --clean`, then the Android build). Expo reads `EXPO_PUBLIC_*` variables at build time.

The app's own project (`bcvqcfkqldjzcoipznjz`) is built in as the default in `src/supabase.ts`, so no `.env` is needed for normal builds. Use `.env` only to point a build at a different project.

## Languages
English, Malayalam (മലയാളം) and Hindi (हिन्दी). The app follows the phone's language on first launch, and users can switch any time from the first screen or ⚙️ Settings.
- UI strings: `src/strings.ts` and `src/strings-extra.ts`
- Health content: `src/content.ts` and `src/care.ts` (each text has `en`, `ml`, `hi`)
- **Malayalam and Hindi are draft translations and need review by native speakers** (ideally a dentist or health worker who speaks the language).

## Run
```
npm install
npx expo start        # scan the QR code with Expo Go
npx expo start --web  # browser
npx tsc --noEmit      # typecheck
npx eslint .          # lint
```

## Medical content
All health content lives in `src/content.ts` and `src/care.ts` (diet, baby care, screening questions, symptoms, quiz), each item tagged with its sources. The screening and symptom checker are simple rule-based guides, not a diagnosis.
**It is a draft and must be reviewed by a dentist / obstetric clinician before release.**
