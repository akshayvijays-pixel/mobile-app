// "One App, One System" content: diet tips, baby oral care, self-screening,
// symptom checker and quiz. All text is DRAFT: health content needs clinical
// review, and Malayalam (ml) / Hindi (hi) need native-speaker review.
import type { Tx } from './i18n';

export type Card = { title: Tx; body: Tx; sources: string[] };

// ---------- Prevention: diet tips ----------
export const DIET_TIPS: Card[] = [
  {
    title: { en: 'Keep sweets to mealtimes', ml: 'മധുരം ഭക്ഷണസമയത്ത് മാത്രം', hi: 'मीठा सिर्फ़ भोजन के समय' },
    body: {
      en: 'How often you eat sugar matters more than how much. Have sweets, sweet tea or juice with meals instead of sipping and snacking through the day.',
      ml: 'എത്ര മധുരം കഴിക്കുന്നു എന്നതിനേക്കാൾ എത്ര തവണ കഴിക്കുന്നു എന്നതാണ് പ്രധാനം. ദിവസം മുഴുവൻ കുറേശ്ശെ കഴിക്കുന്നതിനു പകരം മധുരപലഹാരങ്ങളും മധുരമുള്ള ചായയും ജ്യൂസും ഭക്ഷണത്തോടൊപ്പം മാത്രം കഴിക്കുക.',
      hi: 'आप कितनी बार मीठा खाती हैं, यह कितना खाती हैं उससे ज़्यादा मायने रखता है। मिठाई, मीठी चाय या जूस दिन भर थोड़ा-थोड़ा लेने के बजाय भोजन के साथ लें।',
    },
    sources: ['steinberg2013', 'gomersall2024'],
  },
  {
    title: { en: 'Tooth-friendly snacks', ml: 'പല്ലിന് നല്ല ലഘുഭക്ഷണങ്ങൾ', hi: 'दाँतों के लिए अच्छे नाश्ते' },
    body: {
      en: 'Between meals choose fruit, raw vegetables, curd, paneer, nuts, roasted chana or sprouts instead of biscuits, chips and sweets.',
      ml: 'ഭക്ഷണങ്ങൾക്കിടയിൽ ബിസ്കറ്റ്, ചിപ്സ്, മധുരം എന്നിവയ്ക്ക് പകരം പഴങ്ങൾ, പച്ചക്കറികൾ, തൈര്, പനീർ, നട്സ്, വറുത്ത കടല അല്ലെങ്കിൽ മുളപ്പിച്ച പയർ തിരഞ്ഞെടുക്കുക.',
      hi: 'भोजन के बीच बिस्कुट, चिप्स और मिठाई की जगह फल, कच्ची सब्ज़ियाँ, दही, पनीर, मेवे, भुना चना या अंकुरित दाल चुनें।',
    },
    sources: ['steinberg2013'],
  },
  {
    title: { en: 'Water after every snack', ml: 'ഓരോ ലഘുഭക്ഷണത്തിനു ശേഷവും വെള്ളം', hi: 'हर नाश्ते के बाद पानी' },
    body: {
      en: 'Drink plain water through the day and rinse your mouth with water after eating. It washes away food and acid and helps with dry mouth.',
      ml: 'ദിവസം മുഴുവൻ വെള്ളം കുടിക്കുക, ഭക്ഷണശേഷം വെള്ളം കൊണ്ട് വായ കഴുകുക. ഇത് ഭക്ഷണാവശിഷ്ടങ്ങളും ആസിഡും കഴുകിക്കളയുകയും വായ വരളുന്നത് കുറയ്ക്കുകയും ചെയ്യും.',
      hi: 'दिन भर सादा पानी पिएँ और खाने के बाद पानी से कुल्ला करें। इससे खाने के कण और एसिड धुल जाते हैं और मुँह सूखना कम होता है।',
    },
    sources: ['steinberg2013'],
  },
  {
    title: { en: "Food for your baby's teeth", ml: 'കുഞ്ഞിന്റെ പല്ലുകൾക്കുള്ള ഭക്ഷണം', hi: 'शिशु के दाँतों के लिए भोजन' },
    body: {
      en: "Your baby's teeth begin forming during pregnancy. A balanced diet with milk, curd, ragi, green leafy vegetables, eggs, pulses and fruit supports you both. Take the supplements your doctor prescribes.",
      ml: 'ഗർഭകാലത്തു തന്നെ കുഞ്ഞിന്റെ പല്ലുകൾ രൂപപ്പെടാൻ തുടങ്ങും. പാൽ, തൈര്, റാഗി, ഇലക്കറികൾ, മുട്ട, പയറുവർഗങ്ങൾ, പഴങ്ങൾ എന്നിവയടങ്ങിയ സമീകൃതാഹാരം നിങ്ങൾക്കും കുഞ്ഞിനും നല്ലതാണ്. ഡോക്ടർ നിർദ്ദേശിക്കുന്ന സപ്ലിമെന്റുകൾ കഴിക്കുക.',
      hi: 'शिशु के दाँत गर्भावस्था में ही बनने लगते हैं। दूध, दही, रागी, हरी पत्तेदार सब्ज़ियाँ, अंडे, दालें और फल वाला संतुलित आहार आप दोनों के लिए अच्छा है। डॉक्टर की बताई गई दवाएँ और सप्लीमेंट लें।',
    },
    sources: ['fdi2024', 'steinberg2013'],
  },
  {
    title: { en: 'Sugar-free gum can help', ml: 'പഞ്ചസാരയില്ലാത്ത ച്യൂയിംഗം സഹായിക്കും', hi: 'शुगर-फ़्री च्युइंग गम मदद कर सकती है' },
    body: {
      en: 'If available, chewing xylitol or sugar-free gum after meals increases saliva. Some studies in mothers found fewer cavities in their children later.',
      ml: 'ലഭ്യമെങ്കിൽ, ഭക്ഷണശേഷം സൈലിറ്റോൾ അല്ലെങ്കിൽ പഞ്ചസാരയില്ലാത്ത ച്യൂയിംഗം ചവയ്ക്കുന്നത് ഉമിനീർ കൂട്ടും. അമ്മമാരിൽ നടത്തിയ ചില പഠനങ്ങളിൽ പിന്നീട് കുട്ടികൾക്ക് പല്ലുകേട് കുറവായിരുന്നു.',
      hi: 'अगर उपलब्ध हो, तो भोजन के बाद ज़ाइलिटॉल या शुगर-फ़्री गम चबाने से लार बढ़ती है। माताओं पर हुए कुछ अध्ययनों में बाद में उनके बच्चों में सड़न कम पाई गई।',
    },
    sources: ['xiao2019', 'gomersall2024'],
  },
];

// ---------- Promotion: baby feeding, cleaning and first visit ----------
export const BABY_TIPS: Card[] = [
  {
    title: { en: 'Your healthy mouth protects your baby', ml: 'നിങ്ങളുടെ ആരോഗ്യമുള്ള വായ കുഞ്ഞിനെ സംരക്ഷിക്കുന്നു', hi: 'आपका स्वस्थ मुँह शिशु की रक्षा करता है' },
    body: {
      en: 'Decay germs pass from mother to baby. Get your own cavities treated, and do not share spoons or clean a dummy (pacifier) with your mouth. Dental care in pregnancy was linked with fewer cavities in children.',
      ml: 'പല്ലുകേടുണ്ടാക്കുന്ന അണുക്കൾ അമ്മയിൽ നിന്ന് കുഞ്ഞിലേക്ക് പകരും. നിങ്ങളുടെ പല്ലുകേട് ചികിത്സിക്കുക, സ്പൂൺ പങ്കിടരുത്, കുഞ്ഞിന്റെ നിപ്പിൾ (പാസിഫയർ) വായ കൊണ്ട് വൃത്തിയാക്കരുത്. ഗർഭകാലത്തെ ദന്ത പരിചരണം കുട്ടികളിലെ പല്ലുകേട് കുറയുന്നതുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു.',
      hi: 'सड़न के कीटाणु माँ से शिशु में जाते हैं। अपनी सड़न का इलाज करवाएँ, चम्मच साझा न करें और चुसनी (पैसिफ़ायर) को अपने मुँह से साफ़ न करें। गर्भावस्था में दंत देखभाल बच्चों में कम सड़न से जुड़ी पाई गई है।',
    },
    sources: ['xiao2019'],
  },
  {
    title: { en: 'Breastfeeding and teeth', ml: 'മുലയൂട്ടലും പല്ലുകളും', hi: 'स्तनपान और दाँत' },
    body: {
      en: 'Breastfeeding in the first year is not linked to more cavities and may protect. If you continue after one year, brush your child\'s teeth well, especially before sleep, and keep sugar low.',
      ml: 'ആദ്യ വർഷത്തെ മുലയൂട്ടൽ പല്ലുകേട് കൂട്ടുന്നില്ല, സംരക്ഷണം നൽകിയേക്കാം. ഒരു വയസ്സിനു ശേഷവും തുടരുന്നെങ്കിൽ, പ്രത്യേകിച്ച് ഉറങ്ങുന്നതിനു മുമ്പ് കുട്ടിയുടെ പല്ലുകൾ നന്നായി ബ്രഷ് ചെയ്യുക, മധുരം കുറയ്ക്കുക.',
      hi: 'पहले साल में स्तनपान से सड़न नहीं बढ़ती और यह बचाव भी कर सकता है। एक साल के बाद भी जारी रखें तो बच्चे के दाँत, ख़ासकर सोने से पहले, अच्छी तरह ब्रश करें और मीठा कम रखें।',
    },
    sources: ['branger2019'],
  },
  {
    title: { en: 'Clean gums before teeth come', ml: 'പല്ല് വരുന്നതിനു മുമ്പേ മോണ വൃത്തിയാക്കുക', hi: 'दाँत आने से पहले मसूड़े साफ़ करें' },
    body: {
      en: "After feeds, gently wipe your baby's gums with a clean, soft, wet cloth wrapped on your finger.",
      ml: 'പാലൂട്ടിയ ശേഷം, വിരലിൽ ചുറ്റിയ വൃത്തിയുള്ള, മൃദുവായ, നനഞ്ഞ തുണി കൊണ്ട് കുഞ്ഞിന്റെ മോണ മെല്ലെ തുടയ്ക്കുക.',
      hi: 'दूध पिलाने के बाद, उंगली पर लपेटे साफ़, मुलायम, गीले कपड़े से शिशु के मसूड़ों को धीरे से पोंछें।',
    },
    sources: ['fdi2024'],
  },
  {
    title: { en: 'From the first tooth: brush twice a day', ml: 'ആദ്യ പല്ലു മുതൽ: ദിവസം രണ്ടു നേരം ബ്രഷ്', hi: 'पहले दाँत से: दिन में दो बार ब्रश' },
    body: {
      en: 'Use a soft baby toothbrush and a smear of fluoride toothpaste the size of a grain of rice, morning and before bed.',
      ml: 'മൃദുവായ കുഞ്ഞുബ്രഷും ഒരു അരിമണിയോളം ഫ്ലൂറൈഡ് ടൂത്ത്പേസ്റ്റും ഉപയോഗിച്ച് രാവിലെയും ഉറങ്ങുന്നതിനു മുമ്പും ബ്രഷ് ചെയ്യുക.',
      hi: 'मुलायम शिशु टूथब्रश और चावल के दाने जितना फ़्लोराइड टूथपेस्ट लेकर सुबह और सोने से पहले ब्रश करें।',
    },
    sources: ['holve2021', 'fdi2024'],
  },
  {
    title: { en: 'No bottle in bed, no sugar on the dummy', ml: 'കിടക്കയിൽ കുപ്പിപ്പാൽ വേണ്ട, നിപ്പിളിൽ മധുരം വേണ്ട', hi: 'बिस्तर में बोतल नहीं, चुसनी पर मीठा नहीं' },
    body: {
      en: 'Do not put your baby to sleep with a bottle. Never dip a dummy in sugar, honey or jaggery, and avoid sweet drinks and biscuits. Advice on feeding in the first year lowers the risk of early cavities.',
      ml: 'കുപ്പിയുമായി കുഞ്ഞിനെ ഉറക്കരുത്. നിപ്പിൾ പഞ്ചസാരയിലോ തേനിലോ ശർക്കരയിലോ മുക്കരുത്, മധുര പാനീയങ്ങളും ബിസ്കറ്റും ഒഴിവാക്കുക. ആദ്യ വർഷത്തെ ഭക്ഷണരീതി സംബന്ധിച്ച ഉപദേശം ചെറുപ്രായത്തിലെ പല്ലുകേട് കുറയ്ക്കുന്നു.',
      hi: 'शिशु को बोतल के साथ न सुलाएँ। चुसनी को कभी चीनी, शहद या गुड़ में न डुबोएँ, और मीठे पेय व बिस्कुट से बचें। पहले साल में खिलाने के बारे में सलाह से जल्दी सड़न का जोखिम घटता है।',
    },
    sources: ['gomersall2024'],
  },
  {
    title: { en: 'First dental visit by the first birthday', ml: 'ആദ്യ ദന്ത സന്ദർശനം ഒന്നാം പിറന്നാളിനു മുമ്പ്', hi: 'पहली दंत जाँच पहले जन्मदिन तक' },
    body: {
      en: "Take your child to a dentist when the first tooth appears, or by the first birthday at the latest. Ask your ASHA or doctor where to go.",
      ml: 'ആദ്യ പല്ല് വരുമ്പോൾ, അല്ലെങ്കിൽ ഏറ്റവും വൈകിയാൽ ഒന്നാം പിറന്നാളിനുള്ളിൽ, കുട്ടിയെ ദന്തഡോക്ടറെ കാണിക്കുക. എവിടെ പോകണമെന്ന് ആശാ പ്രവർത്തകയോടോ ഡോക്ടറോടോ ചോദിക്കുക.',
      hi: 'पहला दाँत आने पर, या ज़्यादा से ज़्यादा पहले जन्मदिन तक, बच्चे को दंत चिकित्सक को दिखाएँ। कहाँ जाना है, यह अपनी आशा दीदी या डॉक्टर से पूछें।',
    },
    sources: ['holve2021', 'fdi2024'],
  },
];

// ---------- Promotion: self-screening ----------
/** Dentist's medical history questions. "alert" items need care before dental treatment. */
export type HistoryQ = { id: string; q: Tx; alert?: boolean };
export const HISTORY_QS: HistoryQ[] = [
  { id: 'diabetes', alert: true, q: { en: 'Diabetes (before or during this pregnancy)?', ml: 'പ്രമേഹം (ഗർഭത്തിനു മുമ്പോ ഈ ഗർഭകാലത്തോ)?', hi: 'मधुमेह (गर्भावस्था से पहले या इस गर्भावस्था में)?' } },
  { id: 'bp', alert: true, q: { en: 'High blood pressure or pre-eclampsia?', ml: 'ഉയർന്ന രക്തസമ്മർദ്ദമോ പ്രീ-എക്ലാംപ്സിയയോ?', hi: 'उच्च रक्तचाप या प्री-एक्लेम्पसिया?' } },
  { id: 'heart', alert: true, q: { en: 'Heart disease, heart valve problem or rheumatic heart disease?', ml: 'ഹൃദ്രോഗം, ഹൃദയ വാൽവ് പ്രശ്നം അല്ലെങ്കിൽ റുമാറ്റിക് ഹൃദ്രോഗം?', hi: 'हृदय रोग, हृदय वाल्व की समस्या या रूमेटिक हृदय रोग?' } },
  { id: 'anaemia', alert: true, q: { en: 'Anaemia (low haemoglobin)?', ml: 'വിളർച്ച (ഹീമോഗ്ലോബിൻ കുറവ്)?', hi: 'खून की कमी (एनीमिया, कम हीमोग्लोबिन)?' } },
  { id: 'bleeding', alert: true, q: { en: 'Bleeding disorder, or taking blood thinners (such as aspirin or heparin)?', ml: 'രക്തസ്രാവ രോഗം, അല്ലെങ്കിൽ രക്തം നേർപ്പിക്കുന്ന മരുന്ന് (ആസ്പിരിൻ, ഹെപ്പാരിൻ പോലുള്ളവ) കഴിക്കുന്നുണ്ടോ?', hi: 'रक्तस्राव का रोग, या खून पतला करने की दवा (जैसे एस्पिरिन, हेपरिन) ले रही हैं?' } },
  { id: 'allergy', alert: true, q: { en: 'Allergy to any medicine (such as penicillin or local anaesthetic) or to latex?', ml: 'ഏതെങ്കിലും മരുന്നിനോട് (പെൻസിലിൻ, ലോക്കൽ അനസ്തേഷ്യ പോലുള്ളവ) അല്ലെങ്കിൽ ലാറ്റക്സിനോട് അലർജി?', hi: 'किसी दवा (जैसे पेनिसिलिन या सुन्न करने की दवा) या लेटेक्स से एलर्जी?' } },
  { id: 'asthma', q: { en: 'Asthma or breathing problems?', ml: 'ആസ്ത്മയോ ശ്വാസതടസ്സമോ?', hi: 'दमा या साँस की तकलीफ़?' } },
  { id: 'epilepsy', alert: true, q: { en: 'Epilepsy or fits?', ml: 'അപസ്മാരമോ ചുഴലിയോ?', hi: 'मिर्गी या दौरे?' } },
  { id: 'thyroid', q: { en: 'Thyroid problem?', ml: 'തൈറോയ്ഡ് പ്രശ്നം?', hi: 'थायराइड की समस्या?' } },
  { id: 'infection', alert: true, q: { en: 'HIV, hepatitis B or C, or tuberculosis?', ml: 'HIV, ഹെപ്പറ്റൈറ്റിസ് B അല്ലെങ്കിൽ C, അല്ലെങ്കിൽ ക്ഷയം?', hi: 'HIV, हेपेटाइटिस B या C, या टीबी?' } },
  { id: 'meds', q: { en: 'Taking regular medicines other than iron, folic acid and calcium?', ml: 'അയൺ, ഫോളിക് ആസിഡ്, കാൽസ്യം അല്ലാതെ സ്ഥിരമായി മറ്റു മരുന്നുകൾ കഴിക്കുന്നുണ്ടോ?', hi: 'आयरन, फ़ोलिक एसिड और कैल्शियम के अलावा कोई नियमित दवा ले रही हैं?' } },
  { id: 'highrisk', alert: true, q: { en: 'High-risk pregnancy, or past miscarriage or preterm birth?', ml: 'ഹൈ-റിസ്ക് ഗർഭം, അല്ലെങ്കിൽ മുമ്പ് ഗർഭം അലസലോ മാസം തികയാത്ത പ്രസവമോ?', hi: 'उच्च जोखिम वाली गर्भावस्था, या पहले गर्भपात या समय से पहले प्रसव?' } },
  { id: 'tobacco', q: { en: 'Uses tobacco, gutka, paan or areca nut, or smokes?', ml: 'പുകയില, ഗുട്ക, മുറുക്കാൻ, അടയ്ക്ക ഉപയോഗിക്കുകയോ പുകവലിക്കുകയോ ചെയ്യുന്നുണ്ടോ?', hi: 'तंबाकू, गुटखा, पान या सुपारी खाती हैं, या धूम्रपान करती हैं?' } },
  { id: 'surgery', q: { en: 'Any past surgery or hospital admission?', ml: 'മുമ്പ് ശസ്ത്രക്രിയയോ ആശുപത്രി പ്രവേശനമോ?', hi: 'पहले कोई ऑपरेशन या अस्पताल में भर्ती?' } },
];

export type ScreenQ = { id: string; q: Tx; weight: number; urgent?: boolean };

export const SCREEN_QS: ScreenQ[] = [
  { id: 'bleed', weight: 1, q: { en: 'Do your gums bleed when you brush?', ml: 'ബ്രഷ് ചെയ്യുമ്പോൾ മോണയിൽ നിന്ന് രക്തം വരാറുണ്ടോ?', hi: 'क्या ब्रश करते समय मसूड़ों से खून आता है?' } },
  { id: 'red', weight: 1, q: { en: 'Are your gums red, swollen or sore?', ml: 'മോണ ചുവന്നോ, വീർത്തോ, വേദനയോടെയോ ഇരിക്കുന്നുണ്ടോ?', hi: 'क्या मसूड़े लाल, सूजे हुए या दुखते हैं?' } },
  { id: 'breath', weight: 1, q: { en: 'Do you have bad breath or a bad taste that does not go away?', ml: 'മാറാത്ത വായ്നാറ്റമോ ചീത്ത രുചിയോ ഉണ്ടോ?', hi: 'क्या मुँह से बदबू या बुरा स्वाद रहता है जो जाता नहीं?' } },
  { id: 'holes', weight: 2, q: { en: 'Look in a mirror: do you see dark spots or holes in your teeth?', ml: 'കണ്ണാടിയിൽ നോക്കുക: പല്ലുകളിൽ കറുത്ത പാടുകളോ ദ്വാരങ്ങളോ കാണുന്നുണ്ടോ?', hi: 'आईने में देखें: क्या दाँतों पर काले धब्बे या छेद दिखते हैं?' } },
  { id: 'pain', weight: 1, q: { en: 'Do you have tooth pain, or pain with hot, cold or sweet food?', ml: 'പല്ലുവേദനയോ, ചൂടോ തണുപ്പോ മധുരമോ കഴിക്കുമ്പോൾ വേദനയോ ഉണ്ടോ?', hi: 'क्या दाँत में दर्द है, या गर्म, ठंडा या मीठा खाने पर दर्द होता है?' } },
  { id: 'loose', weight: 2, q: { en: 'Is any tooth loose, or are gums pulling away from teeth?', ml: 'ഏതെങ്കിലും പല്ല് ഇളകുന്നുണ്ടോ, അല്ലെങ്കിൽ മോണ പല്ലിൽ നിന്ന് ഇറങ്ങുന്നുണ്ടോ?', hi: 'क्या कोई दाँत हिल रहा है, या मसूड़े दाँतों से हट रहे हैं?' } },
  { id: 'lump', weight: 1, q: { en: 'Is there a lump or growth on your gums?', ml: 'മോണയിൽ മുഴയോ വളർച്ചയോ ഉണ്ടോ?', hi: 'क्या मसूड़े पर कोई गाँठ या उभार है?' } },
  { id: 'ulcer', weight: 2, q: { en: 'Is there a mouth ulcer or white/red patch for more than 2 weeks?', ml: '2 ആഴ്ചയിൽ കൂടുതലായി വായിൽ പുണ്ണോ വെള്ള/ചുവപ്പ് പാടോ ഉണ്ടോ?', hi: 'क्या मुँह में 2 हफ़्ते से ज़्यादा से छाला या सफ़ेद/लाल धब्बा है?' } },
  { id: 'swelling', weight: 3, urgent: true, q: { en: 'Is your face or jaw swollen, or is there pus?', ml: 'മുഖമോ താടിയെല്ലോ വീർത്തിട്ടുണ്ടോ, അല്ലെങ്കിൽ പഴുപ്പുണ്ടോ?', hi: 'क्या चेहरा या जबड़ा सूजा है, या मवाद है?' } },
  { id: 'vomit', weight: 1, q: { en: 'Are you vomiting often (morning sickness)?', ml: 'ഇടയ്ക്കിടെ ഛർദ്ദിക്കുന്നുണ്ടോ (മോണിംഗ് സിക്ക്നസ്)?', hi: 'क्या बार-बार उल्टी होती है (मॉर्निंग सिकनेस)?' } },
  { id: 'novisit', weight: 1, q: { en: 'Have you NOT seen a dentist during this pregnancy?', ml: 'ഈ ഗർഭകാലത്ത് ഇതുവരെ ദന്തഡോക്ടറെ കണ്ടിട്ടില്ലേ?', hi: 'क्या इस गर्भावस्था में अब तक दंत चिकित्सक को नहीं दिखाया है?' } },
];

export type Risk = 'urgent' | 'high' | 'medium' | 'low';

export function scoreScreen(yes: string[]): Risk {
  if (SCREEN_QS.some((q) => q.urgent && yes.includes(q.id))) return 'urgent';
  const score = SCREEN_QS.filter((q) => yes.includes(q.id)).reduce((a, q) => a + q.weight, 0);
  if (score >= 4 || yes.includes('ulcer')) return 'high';
  if (score >= 1) return 'medium';
  return 'low';
}

export const RISK_TEXT: Record<Risk, { label: Tx; advice: Tx }> = {
  urgent: {
    label: { en: 'Urgent', ml: 'അടിയന്തിരം', hi: 'तुरंत' },
    advice: {
      en: 'Please see a dentist or doctor today. Swelling or pus can mean an infection that needs treatment now.',
      ml: 'ഇന്നുതന്നെ ദന്തഡോക്ടറെയോ ഡോക്ടറെയോ കാണുക. നീരോ പഴുപ്പോ ഉടനടി ചികിത്സ വേണ്ട അണുബാധയുടെ ലക്ഷണമാകാം.',
      hi: 'कृपया आज ही दंत चिकित्सक या डॉक्टर को दिखाएँ। सूजन या मवाद संक्रमण का संकेत हो सकता है जिसका अभी इलाज ज़रूरी है।',
    },
  },
  high: {
    label: { en: 'See a dentist soon', ml: 'ഉടൻ ദന്തഡോക്ടറെ കാണുക', hi: 'जल्द दंत चिकित्सक को दिखाएँ' },
    advice: {
      en: 'Book a dental visit within the next 2 weeks. Show these answers to your ASHA worker or doctor.',
      ml: 'അടുത്ത 2 ആഴ്ചയ്ക്കുള്ളിൽ ദന്ത സന്ദർശനം ബുക്ക് ചെയ്യുക. ഈ ഉത്തരങ്ങൾ ആശാ പ്രവർത്തകയെയോ ഡോക്ടറെയോ കാണിക്കുക.',
      hi: 'अगले 2 हफ़्तों में दंत जाँच बुक करें। ये जवाब अपनी आशा दीदी या डॉक्टर को दिखाएँ।',
    },
  },
  medium: {
    label: { en: 'Book a check-up', ml: 'പരിശോധന ബുക്ക് ചെയ്യുക', hi: 'जाँच बुक करें' },
    advice: {
      en: 'Some signs need attention. Follow the daily care tips and plan a dental check-up, ideally in your second trimester.',
      ml: 'ചില ലക്ഷണങ്ങൾ ശ്രദ്ധിക്കേണ്ടതുണ്ട്. ദിവസേനയുള്ള പരിചരണ നുറുങ്ങുകൾ പാലിക്കുക, ദന്ത പരിശോധന ആസൂത്രണം ചെയ്യുക, രണ്ടാം ത്രൈമാസത്തിൽ ആയാൽ നല്ലത്.',
      hi: 'कुछ लक्षणों पर ध्यान देना ज़रूरी है। रोज़ की देखभाल के सुझाव अपनाएँ और दंत जाँच की योजना बनाएँ, बेहतर हो दूसरी तिमाही में।',
    },
  },
  low: {
    label: { en: 'Looking good', ml: 'നല്ല നിലയിൽ', hi: 'सब ठीक लग रहा है' },
    advice: {
      en: 'No warning signs today. Keep brushing twice a day and repeat this check every few weeks.',
      ml: 'ഇന്ന് മുന്നറിയിപ്പ് ലക്ഷണങ്ങളൊന്നുമില്ല. ദിവസം രണ്ടു നേരം ബ്രഷ് ചെയ്യുന്നത് തുടരുക, ഏതാനും ആഴ്ച കൂടുമ്പോൾ ഈ പരിശോധന ആവർത്തിക്കുക.',
      hi: 'आज कोई चेतावनी के लक्षण नहीं। दिन में दो बार ब्रश करती रहें और हर कुछ हफ़्तों में यह जाँच दोहराएँ।',
    },
  },
};

// ---------- Early intervention: symptom checker ----------
export type Urgency = 'home' | 'soon' | 'today';
export type Symptom = { id: string; name: Tx; urgency: Urgency; advice: Tx };

export const SYMPTOMS: Symptom[] = [
  {
    id: 'bleeding', urgency: 'home',
    name: { en: 'Bleeding gums', ml: 'മോണയിൽ നിന്ന് രക്തം', hi: 'मसूड़ों से खून' },
    advice: {
      en: 'Common in pregnancy. Keep brushing gently twice a day and clean between teeth. If it lasts more than 2 weeks or is heavy, see a dentist.',
      ml: 'ഗർഭകാലത്ത് സാധാരണമാണ്. ദിവസം രണ്ടു നേരം മൃദുവായി ബ്രഷ് ചെയ്യുന്നതും പല്ലുകൾക്കിടയിൽ വൃത്തിയാക്കുന്നതും തുടരുക. 2 ആഴ്ചയിൽ കൂടുതൽ നീണ്ടാലോ കൂടുതലാണെങ്കിലോ ദന്തഡോക്ടറെ കാണുക.',
      hi: 'गर्भावस्था में आम है। दिन में दो बार धीरे से ब्रश करती रहें और दाँतों के बीच सफ़ाई करें। 2 हफ़्ते से ज़्यादा रहे या ज़्यादा खून आए तो दंत चिकित्सक को दिखाएँ।',
    },
  },
  {
    id: 'sensitive', urgency: 'home',
    name: { en: 'Sensitive teeth', ml: 'പല്ലുപുളിപ്പ്', hi: 'दाँतों में झनझनाहट' },
    advice: {
      en: 'Use a fluoride toothpaste for sensitive teeth. After vomiting, rinse and wait 30 minutes before brushing. If it gets worse, see a dentist.',
      ml: 'സെൻസിറ്റീവ് പല്ലുകൾക്കുള്ള ഫ്ലൂറൈഡ് ടൂത്ത്പേസ്റ്റ് ഉപയോഗിക്കുക. ഛർദ്ദിച്ച ശേഷം വായ കഴുകി 30 മിനിറ്റ് കഴിഞ്ഞ് ബ്രഷ് ചെയ്യുക. കൂടുതലായാൽ ദന്തഡോക്ടറെ കാണുക.',
      hi: 'संवेदनशील दाँतों वाला फ़्लोराइड टूथपेस्ट इस्तेमाल करें। उल्टी के बाद कुल्ला करें और ब्रश करने से पहले 30 मिनट रुकें। बढ़ जाए तो दंत चिकित्सक को दिखाएँ।',
    },
  },
  {
    id: 'drymouth', urgency: 'home',
    name: { en: 'Dry mouth or bad taste', ml: 'വായ വരൾച്ച അല്ലെങ്കിൽ ചീത്ത രുചി', hi: 'मुँह सूखना या बुरा स्वाद' },
    advice: {
      en: 'Sip water often, avoid sugary drinks, and try sugar-free gum. Mention it at your next check-up.',
      ml: 'ഇടയ്ക്കിടെ വെള്ളം കുടിക്കുക, മധുര പാനീയങ്ങൾ ഒഴിവാക്കുക, പഞ്ചസാരയില്ലാത്ത ച്യൂയിംഗം പരീക്ഷിക്കുക. അടുത്ത പരിശോധനയിൽ പറയുക.',
      hi: 'बार-बार पानी पिएँ, मीठे पेय से बचें और शुगर-फ़्री गम आज़माएँ। अगली जाँच में बताएँ।',
    },
  },
  {
    id: 'lump', urgency: 'soon',
    name: { en: 'Lump on the gum', ml: 'മോണയിൽ മുഴ', hi: 'मसूड़े पर गाँठ' },
    advice: {
      en: 'Often a harmless "pregnancy epulis", but a dentist should look at it within the next week or two, especially if it bleeds or grows.',
      ml: 'പലപ്പോഴും അപകടമില്ലാത്ത "പ്രെഗ്നൻസി എപ്പുലിസ്" ആയിരിക്കും, എങ്കിലും ഒന്നുരണ്ട് ആഴ്ചയ്ക്കുള്ളിൽ ദന്തഡോക്ടറെ കാണിക്കുക, പ്രത്യേകിച്ച് രക്തം വരുന്നുണ്ടെങ്കിലോ വലുതാകുന്നുണ്ടെങ്കിലോ.',
      hi: 'अक्सर यह हानिरहित "प्रेगनेंसी एप्युलिस" होती है, फिर भी एक-दो हफ़्ते में दंत चिकित्सक को दिखाएँ, ख़ासकर अगर खून आए या बढ़े।',
    },
  },
  {
    id: 'toothache', urgency: 'soon',
    name: { en: 'Toothache', ml: 'പല്ലുവേദന', hi: 'दाँत दर्द' },
    advice: {
      en: 'See a dentist within a few days. Do not put aspirin or tobacco on the tooth. Ask a doctor before taking any painkiller. If you also have swelling or fever, go today.',
      ml: 'ഏതാനും ദിവസത്തിനുള്ളിൽ ദന്തഡോക്ടറെ കാണുക. പല്ലിൽ ആസ്പിരിനോ പുകയിലയോ വയ്ക്കരുത്. വേദനസംഹാരി കഴിക്കുന്നതിനു മുമ്പ് ഡോക്ടറോട് ചോദിക്കുക. നീരോ പനിയോ കൂടി ഉണ്ടെങ്കിൽ ഇന്നുതന്നെ പോകുക.',
      hi: 'कुछ दिनों में दंत चिकित्सक को दिखाएँ। दाँत पर एस्पिरिन या तंबाकू न रखें। कोई भी दर्द निवारक लेने से पहले डॉक्टर से पूछें। साथ में सूजन या बुखार हो तो आज ही जाएँ।',
    },
  },
  {
    id: 'loose', urgency: 'soon',
    name: { en: 'Loose or broken tooth', ml: 'ഇളകിയതോ പൊട്ടിയതോ ആയ പല്ല്', hi: 'हिलता या टूटा दाँत' },
    advice: {
      en: 'See a dentist within a week. Loose teeth can be a sign of advanced gum disease.',
      ml: 'ഒരാഴ്ചയ്ക്കുള്ളിൽ ദന്തഡോക്ടറെ കാണുക. ഇളകുന്ന പല്ലുകൾ ഗുരുതരമായ മോണരോഗത്തിന്റെ ലക്ഷണമാകാം.',
      hi: 'एक हफ़्ते में दंत चिकित्सक को दिखाएँ। हिलते दाँत मसूड़ों की गंभीर बीमारी का संकेत हो सकते हैं।',
    },
  },
  {
    id: 'ulcer', urgency: 'soon',
    name: { en: 'Ulcer or patch over 2 weeks', ml: '2 ആഴ്ചയിലേറെയുള്ള പുണ്ണോ പാടോ', hi: '2 हफ़्ते से ज़्यादा का छाला या धब्बा' },
    advice: {
      en: 'Any mouth ulcer, white or red patch that has not healed in 2 weeks must be checked by a dentist or doctor.',
      ml: '2 ആഴ്ചയായിട്ടും ഉണങ്ങാത്ത വായ്പ്പുണ്ണോ വെള്ള/ചുവപ്പ് പാടോ ദന്തഡോക്ടറെയോ ഡോക്ടറെയോ നിർബന്ധമായും കാണിക്കണം.',
      hi: '2 हफ़्ते में ठीक न होने वाला कोई भी छाला, सफ़ेद या लाल धब्बा दंत चिकित्सक या डॉक्टर को ज़रूर दिखाएँ।',
    },
  },
  {
    id: 'swelling', urgency: 'today',
    name: { en: 'Face or jaw swelling, pus or fever', ml: 'മുഖത്തോ താടിയിലോ നീര്, പഴുപ്പ് അല്ലെങ്കിൽ പനി', hi: 'चेहरे या जबड़े में सूजन, मवाद या बुखार' },
    advice: {
      en: 'This can be a spreading infection. Go to a dentist or hospital today. If breathing or swallowing is hard, call 112.',
      ml: 'ഇത് പടരുന്ന അണുബാധയാകാം. ഇന്നുതന്നെ ദന്തഡോക്ടറെയോ ആശുപത്രിയിലോ പോകുക. ശ്വസിക്കാനോ വിഴുങ്ങാനോ ബുദ്ധിമുട്ടുണ്ടെങ്കിൽ 112-ൽ വിളിക്കുക.',
      hi: 'यह फैलता हुआ संक्रमण हो सकता है। आज ही दंत चिकित्सक या अस्पताल जाएँ। साँस लेने या निगलने में दिक़्क़त हो तो 112 पर कॉल करें।',
    },
  },
];

export const URGENCY_TEXT: Record<Urgency, Tx> = {
  home: { en: 'Care at home, mention at next visit', ml: 'വീട്ടിൽ പരിചരിക്കുക, അടുത്ത സന്ദർശനത്തിൽ പറയുക', hi: 'घर पर देखभाल, अगली जाँच में बताएँ' },
  soon: { en: 'See a dentist within 1–2 weeks', ml: '1–2 ആഴ്ചയ്ക്കുള്ളിൽ ദന്തഡോക്ടറെ കാണുക', hi: '1–2 हफ़्ते में दंत चिकित्सक को दिखाएँ' },
  today: { en: 'Get care today', ml: 'ഇന്നുതന്നെ ചികിത്സ തേടുക', hi: 'आज ही इलाज लें' },
};

// ---------- Prevention: myth-busting quiz ----------
export type QuizQ = { s: Tx; answer: boolean; why: Tx };

export const QUIZ: QuizQ[] = [
  {
    answer: false,
    s: { en: 'Dental treatment is unsafe during pregnancy.', ml: 'ഗർഭകാലത്ത് ദന്ത ചികിത്സ സുരക്ഷിതമല്ല.', hi: 'गर्भावस्था में दंत इलाज सुरक्षित नहीं है।' },
    why: { en: 'False. Routine dental care, including local anaesthetic, is safe at any stage of pregnancy.', ml: 'തെറ്റ്. ലോക്കൽ അനസ്തേഷ്യ ഉൾപ്പെടെ സാധാരണ ദന്ത പരിചരണം ഗർഭകാലത്തെ ഏത് ഘട്ടത്തിലും സുരക്ഷിതമാണ്.', hi: 'ग़लत। लोकल एनेस्थीसिया सहित नियमित दंत देखभाल गर्भावस्था के किसी भी चरण में सुरक्षित है।' },
  },
  {
    answer: true,
    s: { en: 'Bleeding gums are common in pregnancy, and gentle brushing helps.', ml: 'ഗർഭകാലത്ത് മോണയിൽ നിന്ന് രക്തം വരുന്നത് സാധാരണമാണ്, മൃദുവായ ബ്രഷിംഗ് സഹായിക്കും.', hi: 'गर्भावस्था में मसूड़ों से खून आना आम है, और धीरे से ब्रश करना मदद करता है।' },
    why: { en: 'True. Hormones make gums react more to plaque. Keep brushing gently and cleaning between teeth.', ml: 'ശരി. ഹോർമോണുകൾ മോണയെ പ്ലാക്കിനോട് കൂടുതൽ പ്രതികരിക്കുന്നതാക്കുന്നു. മൃദുവായി ബ്രഷ് ചെയ്യുന്നതും പല്ലുകൾക്കിടയിൽ വൃത്തിയാക്കുന്നതും തുടരുക.', hi: 'सही। हार्मोन मसूड़ों को प्लाक पर ज़्यादा प्रतिक्रियाशील बनाते हैं। धीरे से ब्रश और दाँतों के बीच सफ़ाई करती रहें।' },
  },
  {
    answer: false,
    s: { en: "The baby takes calcium from the mother's teeth.", ml: 'കുഞ്ഞ് അമ്മയുടെ പല്ലിൽ നിന്ന് കാൽസ്യം എടുക്കുന്നു.', hi: 'बच्चा माँ के दाँतों से कैल्शियम ले लेता है।' },
    why: { en: 'False. This is a common myth. Mouth problems come from hormones, diet and acid, not lost calcium.', ml: 'തെറ്റ്. ഇതൊരു സാധാരണ തെറ്റിദ്ധാരണയാണ്. വായിലെ പ്രശ്നങ്ങൾക്ക് കാരണം ഹോർമോണുകൾ, ഭക്ഷണം, ആസിഡ് എന്നിവയാണ്, കാൽസ്യം നഷ്ടമല്ല.', hi: 'ग़लत। यह एक आम भ्रांति है। मुँह की समस्याएँ हार्मोन, खानपान और एसिड से होती हैं, कैल्शियम कम होने से नहीं।' },
  },
  {
    answer: false,
    s: { en: 'You should brush straight after vomiting.', ml: 'ഛർദ്ദിച്ച ഉടനെ ബ്രഷ് ചെയ്യണം.', hi: 'उल्टी के तुरंत बाद ब्रश करना चाहिए।' },
    why: { en: 'False. Rinse with water or baking soda water first, then wait about 30 minutes, because acid softens enamel.', ml: 'തെറ്റ്. ആസിഡ് ഇനാമലിനെ മൃദുവാക്കുന്നതിനാൽ ആദ്യം വെള്ളമോ ബേക്കിംഗ് സോഡ വെള്ളമോ കൊണ്ട് കഴുകുക, ഏകദേശം 30 മിനിറ്റ് കാത്തിരിക്കുക.', hi: 'ग़लत। एसिड इनेमल को नरम करता है, इसलिए पहले पानी या बेकिंग सोडा वाले पानी से कुल्ला करें, फिर लगभग 30 मिनट रुकें।' },
  },
  {
    answer: true,
    s: { en: 'Dental X-rays with a lead apron are okay when the dentist needs them.', ml: 'ദന്തഡോക്ടർക്ക് ആവശ്യമുള്ളപ്പോൾ ലെഡ് ഏപ്രണോടെ ദന്ത എക്സ്-റേ എടുക്കാം.', hi: 'दंत चिकित्सक को ज़रूरत हो तो लेड एप्रन के साथ दाँतों का एक्स-रे ठीक है।' },
    why: { en: 'True. The dose is very small and aimed at the mouth, and shielding adds protection.', ml: 'ശരി. ഡോസ് വളരെ ചെറുതും വായിലേക്ക് മാത്രം ലക്ഷ്യമിട്ടതുമാണ്, ഷീൽഡിംഗ് അധിക സംരക്ഷണം നൽകുന്നു.', hi: 'सही। मात्रा बहुत कम होती है और मुँह पर केंद्रित होती है, और कवच अतिरिक्त सुरक्षा देता है।' },
  },
  {
    answer: true,
    s: { en: "A baby's gums should be cleaned even before teeth come.", ml: 'പല്ല് വരുന്നതിനു മുമ്പേ കുഞ്ഞിന്റെ മോണ വൃത്തിയാക്കണം.', hi: 'दाँत आने से पहले ही शिशु के मसूड़े साफ़ करने चाहिए।' },
    why: { en: 'True. Wipe the gums with a clean, soft, wet cloth after feeds.', ml: 'ശരി. പാലൂട്ടിയ ശേഷം വൃത്തിയുള്ള, മൃദുവായ, നനഞ്ഞ തുണി കൊണ്ട് മോണ തുടയ്ക്കുക.', hi: 'सही। दूध पिलाने के बाद साफ़, मुलायम, गीले कपड़े से मसूड़े पोंछें।' },
  },
  {
    answer: false,
    s: { en: 'Putting a baby to bed with a bottle of milk is fine for the teeth.', ml: 'കുപ്പിപ്പാലുമായി കുഞ്ഞിനെ ഉറക്കുന്നത് പല്ലിന് കുഴപ്പമില്ല.', hi: 'दूध की बोतल के साथ शिशु को सुलाना दाँतों के लिए ठीक है।' },
    why: { en: 'False. Milk pooling on teeth overnight causes early cavities.', ml: 'തെറ്റ്. രാത്രി മുഴുവൻ പല്ലിൽ പാൽ തങ്ങിനിൽക്കുന്നത് ചെറുപ്രായത്തിലെ പല്ലുകേടിന് കാരണമാകും.', hi: 'ग़लत। रात भर दाँतों पर दूध जमा रहने से जल्दी सड़न होती है।' },
  },
  {
    answer: true,
    s: { en: "A child's first dental visit should be by the first birthday.", ml: 'കുട്ടിയുടെ ആദ്യ ദന്ത സന്ദർശനം ഒന്നാം പിറന്നാളിനുള്ളിൽ ആയിരിക്കണം.', hi: 'बच्चे की पहली दंत जाँच पहले जन्मदिन तक होनी चाहिए।' },
    why: { en: 'True. Go when the first tooth appears, or by age one at the latest.', ml: 'ശരി. ആദ്യ പല്ല് വരുമ്പോൾ, അല്ലെങ്കിൽ ഏറ്റവും വൈകിയാൽ ഒരു വയസ്സിനുള്ളിൽ പോകുക.', hi: 'सही। पहला दाँत आने पर, या ज़्यादा से ज़्यादा एक साल की उम्र तक जाएँ।' },
  },
];

