// UI strings for online storage (sync), consent and linking records to a
// mother. Malayalam (ml) and Hindi (hi) are DRAFT translations pending
// native-speaker review.
import { useLang } from './i18n';

const en = {
  consentTitle: 'Keep your records online?',
  consentBody:
    'Bloom Smile can keep a copy of your health records on its secure server (Supabase): your ABHA and MCP numbers, ANC visits, self-checks, dental history, referrals, OPD records and mouth photos. Then you can log in on another phone and get them back, and your ASHA or dentist can share their records about you with you.',
  consentPoints: [
    'Only you can see your own records. An ASHA or dentist sees only the records they made.',
    'A record an ASHA or dentist makes about you is shared with you only if you give them your app code.',
    'You can stop at any time in Settings, and delete everything stored online.',
    'Without this, your records stay on this phone only.',
  ],
  consentAgree: 'I agree to keep my health records online',
  consentYes: 'Agree and continue',
  consentNo: 'Not now, keep on this phone only',
  consentNeeded: 'Tick the box to agree, or choose “Not now”.',
  signupConsent: 'I agree that my health records are kept on the Bloom Smile server, as described above. I can delete them at any time.',
  signupConsentNeeded: 'Tick the box to agree before signing up.',
  privacy: 'With an account, your records are kept online so you can use them on any phone. Only you can see them.',
  backupTitle: 'Online records',
  backupOff: 'Your records are kept on this phone only.',
  backupTurnOn: 'Keep my records online',
  needLogin: 'Log in to keep your records online.',
  status: {
    off: 'Off',
    syncing: 'Saving…',
    ok: 'Saved online',
    offline: 'No internet. Changes are saved on this phone and will be sent later.',
  } as Record<string, string>,
  lastSync: 'Last saved online:',
  syncNow: 'Save now',
  stop: 'Stop and delete my online records',
  stopConfirm: 'Tap again to delete all your records from the server. Records on this phone stay.',
  stopped: 'Your online records were deleted. Records on this phone stay.',
  stopFailed: 'Could not delete. Check your internet and try again.',
  myCode: 'Your app code',
  myCodeHelp: 'Give this code to your ASHA or dentist. Records they make for you will then show here under “From health workers”.',
  myCodeWait: 'Your code appears after your records are saved online.',
  patientCode: 'Her app code (optional)',
  patientCodeHelp: 'If she uses Bloom Smile, ask for the code in her Settings. She will then see this record in her app.',
  sharedTitle: 'From health workers',
  sharedIntro: 'Referrals and dental OPD records that your ASHA or dentist shared with you.',
  sharedEmpty: 'Nothing here yet. Give your app code to your ASHA or dentist.',
  sharedOff: 'Turn on online records in Settings to see records from your ASHA or dentist.',
  referral: 'Referral',
  opd: 'Dental OPD record',
  onServer: 'Saved on this phone and online (when you are logged in and have agreed). Share by WhatsApp or SMS.',
};

export type SyncStrings = typeof en;

const ml: SyncStrings = {
  consentTitle: 'നിങ്ങളുടെ രേഖകൾ ഓൺലൈനിൽ സൂക്ഷിക്കണോ?',
  consentBody:
    'Bloom Smile-ന് നിങ്ങളുടെ ആരോഗ്യ രേഖകളുടെ ഒരു പകർപ്പ് സുരക്ഷിത സെർവറിൽ (Supabase) സൂക്ഷിക്കാം: ABHA, MCP നമ്പറുകൾ, ANC പരിശോധനകൾ, സ്വയം പരിശോധന, ദന്ത ചരിത്രം, റഫറലുകൾ, OPD രേഖകൾ, വായയുടെ ഫോട്ടോകൾ. അപ്പോൾ മറ്റൊരു ഫോണിൽ ലോഗിൻ ചെയ്ത് അവ തിരികെ ലഭിക്കും, നിങ്ങളുടെ ആശാ പ്രവർത്തകയ്‌ക്കോ ദന്തഡോക്ടർക്കോ നിങ്ങളെക്കുറിച്ചുള്ള രേഖകൾ നിങ്ങളുമായി പങ്കിടാം.',
  consentPoints: [
    'നിങ്ങളുടെ രേഖകൾ നിങ്ങൾക്ക് മാത്രമേ കാണാനാകൂ. ആശാ പ്രവർത്തകയോ ദന്തഡോക്ടറോ അവർ ഉണ്ടാക്കിയ രേഖകൾ മാത്രം കാണും.',
    'ആശാ പ്രവർത്തകയോ ദന്തഡോക്ടറോ നിങ്ങളെക്കുറിച്ച് ഉണ്ടാക്കുന്ന രേഖ, നിങ്ങൾ ആപ്പ് കോഡ് നൽകിയാൽ മാത്രമേ നിങ്ങളുമായി പങ്കിടൂ.',
    'എപ്പോൾ വേണമെങ്കിലും ക്രമീകരണങ്ങളിൽ നിർത്താനും ഓൺലൈനിലുള്ളതെല്ലാം ഇല്ലാതാക്കാനും കഴിയും.',
    'ഇതില്ലെങ്കിൽ രേഖകൾ ഈ ഫോണിൽ മാത്രം.',
  ],
  consentAgree: 'എന്റെ ആരോഗ്യ രേഖകൾ ഓൺലൈനിൽ സൂക്ഷിക്കാൻ ഞാൻ സമ്മതിക്കുന്നു',
  consentYes: 'സമ്മതിച്ച് തുടരുക',
  consentNo: 'ഇപ്പോൾ വേണ്ട, ഈ ഫോണിൽ മാത്രം',
  consentNeeded: 'സമ്മതിക്കാൻ ബോക്സ് ടിക്ക് ചെയ്യുക, അല്ലെങ്കിൽ “ഇപ്പോൾ വേണ്ട” തിരഞ്ഞെടുക്കുക.',
  signupConsent: 'മുകളിൽ പറഞ്ഞതുപോലെ എന്റെ ആരോഗ്യ രേഖകൾ Bloom Smile സെർവറിൽ സൂക്ഷിക്കുന്നതിന് ഞാൻ സമ്മതിക്കുന്നു. എപ്പോൾ വേണമെങ്കിലും അവ ഇല്ലാതാക്കാം.',
  signupConsentNeeded: 'സൈൻ അപ്പ് ചെയ്യുന്നതിനു മുമ്പ് സമ്മതത്തിന് ബോക്സ് ടിക്ക് ചെയ്യുക.',
  privacy: 'അക്കൗണ്ടുണ്ടെങ്കിൽ, ഏതു ഫോണിലും ഉപയോഗിക്കാൻ നിങ്ങളുടെ രേഖകൾ ഓൺലൈനിൽ സൂക്ഷിക്കും. നിങ്ങൾക്ക് മാത്രമേ കാണാനാകൂ.',
  backupTitle: 'ഓൺലൈൻ രേഖകൾ',
  backupOff: 'നിങ്ങളുടെ രേഖകൾ ഈ ഫോണിൽ മാത്രം.',
  backupTurnOn: 'എന്റെ രേഖകൾ ഓൺലൈനിൽ സൂക്ഷിക്കുക',
  needLogin: 'രേഖകൾ ഓൺലൈനിൽ സൂക്ഷിക്കാൻ ലോഗിൻ ചെയ്യുക.',
  status: {
    off: 'ഓഫ്',
    syncing: 'സേവ് ചെയ്യുന്നു…',
    ok: 'ഓൺലൈനിൽ സേവ് ചെയ്തു',
    offline: 'ഇന്റർനെറ്റ് ഇല്ല. മാറ്റങ്ങൾ ഈ ഫോണിൽ സേവ് ചെയ്തു, പിന്നീട് അയയ്ക്കും.',
  },
  lastSync: 'അവസാനം ഓൺലൈനിൽ സേവ് ചെയ്തത്:',
  syncNow: 'ഇപ്പോൾ സേവ് ചെയ്യുക',
  stop: 'നിർത്തി എന്റെ ഓൺലൈൻ രേഖകൾ ഇല്ലാതാക്കുക',
  stopConfirm: 'സെർവറിലെ എല്ലാ രേഖകളും ഇല്ലാതാക്കാൻ വീണ്ടും ടാപ്പ് ചെയ്യുക. ഈ ഫോണിലെ രേഖകൾ നിലനിൽക്കും.',
  stopped: 'ഓൺലൈൻ രേഖകൾ ഇല്ലാതാക്കി. ഈ ഫോണിലെ രേഖകൾ നിലനിൽക്കും.',
  stopFailed: 'ഇല്ലാതാക്കാനായില്ല. ഇന്റർനെറ്റ് പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കുക.',
  myCode: 'നിങ്ങളുടെ ആപ്പ് കോഡ്',
  myCodeHelp: 'ഈ കോഡ് നിങ്ങളുടെ ആശാ പ്രവർത്തകയ്‌ക്കോ ദന്തഡോക്ടർക്കോ നൽകുക. അവർ നിങ്ങൾക്കായി ഉണ്ടാക്കുന്ന രേഖകൾ “ആരോഗ്യ പ്രവർത്തകരിൽ നിന്ന്” എന്നതിൽ കാണാം.',
  myCodeWait: 'രേഖകൾ ഓൺലൈനിൽ സേവ് ചെയ്ത ശേഷം കോഡ് കാണാം.',
  patientCode: 'അവരുടെ ആപ്പ് കോഡ് (നിർബന്ധമില്ല)',
  patientCodeHelp: 'അവർ Bloom Smile ഉപയോഗിക്കുന്നുണ്ടെങ്കിൽ, ക്രമീകരണങ്ങളിലെ കോഡ് ചോദിക്കുക. അപ്പോൾ ഈ രേഖ അവരുടെ ആപ്പിലും കാണാം.',
  sharedTitle: 'ആരോഗ്യ പ്രവർത്തകരിൽ നിന്ന്',
  sharedIntro: 'നിങ്ങളുടെ ആശാ പ്രവർത്തകയോ ദന്തഡോക്ടറോ പങ്കിട്ട റഫറലുകളും ദന്ത OPD രേഖകളും.',
  sharedEmpty: 'ഇവിടെ ഒന്നുമില്ല. നിങ്ങളുടെ ആപ്പ് കോഡ് ആശാ പ്രവർത്തകയ്‌ക്കോ ദന്തഡോക്ടർക്കോ നൽകുക.',
  sharedOff: 'ആശാ പ്രവർത്തകയുടെയോ ദന്തഡോക്ടറുടെയോ രേഖകൾ കാണാൻ ക്രമീകരണങ്ങളിൽ ഓൺലൈൻ രേഖകൾ ഓണാക്കുക.',
  referral: 'റഫറൽ',
  opd: 'ദന്ത OPD രേഖ',
  onServer: 'ഈ ഫോണിലും (ലോഗിൻ ചെയ്ത് സമ്മതിച്ചാൽ) ഓൺലൈനിലും സേവ് ചെയ്യുന്നു. WhatsApp അല്ലെങ്കിൽ SMS വഴി പങ്കിടാം.',
};

const hi: SyncStrings = {
  consentTitle: 'क्या अपने रिकॉर्ड ऑनलाइन रखें?',
  consentBody:
    'Bloom Smile आपके स्वास्थ्य रिकॉर्ड की एक प्रति अपने सुरक्षित सर्वर (Supabase) पर रख सकता है: ABHA और MCP नंबर, ANC जाँच, स्व-जाँच, दंत इतिहास, रेफ़रल, OPD रिकॉर्ड और मुँह की फ़ोटो। फिर आप दूसरे फ़ोन पर लॉग इन करके उन्हें वापस पा सकती हैं, और आपकी आशा या दंत चिकित्सक आपके बारे में अपने रिकॉर्ड आपके साथ साझा कर सकते हैं।',
  consentPoints: [
    'आपके रिकॉर्ड केवल आप देख सकती हैं। आशा या दंत चिकित्सक केवल अपने बनाए रिकॉर्ड देखते हैं।',
    'आशा या दंत चिकित्सक का आपके बारे में बनाया रिकॉर्ड तभी आपसे साझा होता है जब आप उन्हें अपना ऐप कोड दें।',
    'आप कभी भी सेटिंग्स में इसे रोक सकती हैं और ऑनलाइन रखा सब कुछ मिटा सकती हैं।',
    'इसके बिना आपके रिकॉर्ड केवल इसी फ़ोन में रहते हैं।',
  ],
  consentAgree: 'मैं अपने स्वास्थ्य रिकॉर्ड ऑनलाइन रखने के लिए सहमत हूँ',
  consentYes: 'सहमत हूँ, आगे बढ़ें',
  consentNo: 'अभी नहीं, केवल इसी फ़ोन में रखें',
  consentNeeded: 'सहमति के लिए बॉक्स पर टिक करें, या “अभी नहीं” चुनें।',
  signupConsent: 'मैं सहमत हूँ कि मेरे स्वास्थ्य रिकॉर्ड ऊपर बताए अनुसार Bloom Smile सर्वर पर रखे जाएँ। मैं उन्हें कभी भी मिटा सकती/सकता हूँ।',
  signupConsentNeeded: 'साइन अप से पहले सहमति के बॉक्स पर टिक करें।',
  privacy: 'खाते के साथ आपके रिकॉर्ड ऑनलाइन रखे जाते हैं ताकि आप उन्हें किसी भी फ़ोन पर इस्तेमाल कर सकें। उन्हें केवल आप देख सकती हैं।',
  backupTitle: 'ऑनलाइन रिकॉर्ड',
  backupOff: 'आपके रिकॉर्ड केवल इसी फ़ोन में हैं।',
  backupTurnOn: 'मेरे रिकॉर्ड ऑनलाइन रखें',
  needLogin: 'रिकॉर्ड ऑनलाइन रखने के लिए लॉग इन करें।',
  status: {
    off: 'बंद',
    syncing: 'सेव हो रहा है…',
    ok: 'ऑनलाइन सेव हुआ',
    offline: 'इंटरनेट नहीं है। बदलाव इसी फ़ोन में सेव हैं और बाद में भेजे जाएँगे।',
  },
  lastSync: 'पिछली बार ऑनलाइन सेव:',
  syncNow: 'अभी सेव करें',
  stop: 'रोकें और मेरे ऑनलाइन रिकॉर्ड मिटाएँ',
  stopConfirm: 'सर्वर से अपने सभी रिकॉर्ड मिटाने के लिए फिर से टैप करें। इस फ़ोन के रिकॉर्ड बने रहेंगे।',
  stopped: 'आपके ऑनलाइन रिकॉर्ड मिटा दिए गए। इस फ़ोन के रिकॉर्ड बने रहेंगे।',
  stopFailed: 'मिटा नहीं सके। इंटरनेट जाँचें और फिर कोशिश करें।',
  myCode: 'आपका ऐप कोड',
  myCodeHelp: 'यह कोड अपनी आशा या दंत चिकित्सक को दें। वे आपके लिए जो रिकॉर्ड बनाएँगे, वे यहाँ “स्वास्थ्य कर्मियों से” में दिखेंगे।',
  myCodeWait: 'रिकॉर्ड ऑनलाइन सेव होने के बाद आपका कोड दिखेगा।',
  patientCode: 'उनका ऐप कोड (वैकल्पिक)',
  patientCodeHelp: 'अगर वे Bloom Smile इस्तेमाल करती हैं, तो उनकी सेटिंग्स से कोड पूछें। फिर यह रिकॉर्ड उनके ऐप में भी दिखेगा।',
  sharedTitle: 'स्वास्थ्य कर्मियों से',
  sharedIntro: 'आपकी आशा या दंत चिकित्सक के साझा किए रेफ़रल और दंत OPD रिकॉर्ड।',
  sharedEmpty: 'अभी यहाँ कुछ नहीं है। अपना ऐप कोड अपनी आशा या दंत चिकित्सक को दें।',
  sharedOff: 'आशा या दंत चिकित्सक के रिकॉर्ड देखने के लिए सेटिंग्स में ऑनलाइन रिकॉर्ड चालू करें।',
  referral: 'रेफ़रल',
  opd: 'दंत OPD रिकॉर्ड',
  onServer: 'इसी फ़ोन में और (लॉग इन और सहमति होने पर) ऑनलाइन सेव होता है। WhatsApp या SMS से साझा करें।',
};

const SYNC_STRINGS = { en, ml, hi };

/** Strings for online records, consent and app codes. */
export function useS(): SyncStrings {
  return SYNC_STRINGS[useLang().lang];
}
