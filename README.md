# Bloom Smile — pregnancy oral health app (MVP prototype)

Expo (React Native + TypeScript) app for iOS, Android and web.

## Features ("One app, one system")
On first launch the user picks a language and a role: **pregnant woman**, **ASHA worker** or **dentist**. Change either later from ⚙️.

**Pregnant woman** tabs: Home, Check, Facts, Records, Remind.
**ASHA worker** tabs: Screen, Referrals, Teach, Facts.
**Dentist** tabs: Screen, Referrals, Teach. The dentist's Screen form asks about the woman's medical history (diabetes, BP, heart, anaemia, bleeding/blood thinners, allergies, epilepsy, infections, high-risk pregnancy, tobacco, etc.) instead of the oral screening questions, then the same photo and referral steps.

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
- All data stays on the device (AsyncStorage). No accounts, no backend.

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
