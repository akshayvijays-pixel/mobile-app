# Bloom Smile — pregnancy oral health app (MVP prototype)

Expo (React Native + TypeScript) app for iOS, Android and web.

## Features
- **Tips**: trimester-by-trimester oral care tips, based on the week of pregnancy entered at start.
- **Track**: daily log of brushing, flossing, gum bleeding, pain, swelling, sensitivity, vomiting; 14-day chart; red-flag alert.
- **Remind**: daily brushing / flossing / logging reminders (local notifications on iOS & Android).
- **Visits**: suggested dental visit plan, appointment list, questions to ask the dentist.
- **Safety**: FAQ and myth-busting with PubMed references, plus "get care today" warning signs.

All data stays on the device (AsyncStorage). No accounts, no backend.

## Languages
English, Malayalam (മലയാളം) and Hindi (हिन्दी). The app follows the phone's language on first launch, and users can switch any time from the picker on the first screen and the Tips tab.
- UI strings: `src/strings.ts`
- Health content: `src/content.ts` (each text has `en`, `ml`, `hi`)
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
All health content lives in `src/content.ts`, each item tagged with its sources.
**It is a draft and must be reviewed by a dentist / obstetric clinician before release.**
