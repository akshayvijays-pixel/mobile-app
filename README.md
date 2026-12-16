# Bloom Smile — pregnancy oral health app (MVP prototype)

Expo (React Native + TypeScript) app for iOS, Android and web.

## Features
- **Tips**: trimester-by-trimester oral care tips, based on the week of pregnancy entered at start.
- **Track**: daily log of brushing, flossing, gum bleeding, pain, swelling, sensitivity, vomiting; 14-day chart; red-flag alert.
- **Remind**: daily brushing / flossing / logging reminders (local notifications on iOS & Android).
- **Visits**: suggested dental visit plan, appointment list, questions to ask the dentist.
- **Safety**: FAQ and myth-busting with PubMed references, plus "get care today" warning signs.

All data stays on the device (AsyncStorage). No accounts, no backend.

## Run
```
npm install
npx expo start        # scan the QR code with Expo Go
npx expo start --web  # browser
```

## Medical content
All health content lives in `src/content.ts`, each item tagged with its sources.
**It is a draft and must be reviewed by a dentist / obstetric clinician before release.**
