import type { Tx } from './i18n';
// All health content below is DRAFT and must be reviewed by a qualified
// dentist / obstetric clinician before release. Each item lists its source ids.

export type Source = { id: string; cite: string; doi: string };

export const SOURCES: Source[] = [
  { id: 'steinberg2013', cite: 'Steinberg BJ et al. Oral health and dental care during pregnancy. Dent Clin North Am. 2013;57(2):195-210.', doi: '10.1016/j.cden.2013.01.002' },
  { id: 'hagai2015', cite: 'Hagai A et al. Pregnancy outcome after in utero exposure to local anesthetics as part of dental treatment. J Am Dent Assoc. 2015;146(8):572-580.', doi: '10.1016/j.adaj.2015.04.002' },
  { id: 'wu2015', cite: 'Wu M et al. Relationship between gingival inflammation and pregnancy. Mediators Inflamm. 2015;2015:623427.', doi: '10.1155/2015/623427' },
  { id: 'chen2022', cite: 'Chen P et al. Prevalence of periodontal disease in pregnancy: a systematic review and meta-analysis. J Dent. 2022;125:104253.', doi: '10.1016/j.jdent.2022.104253' },
  { id: 'kamalabadi2023', cite: 'Kamalabadi YM et al. Unfavourable beliefs about oral health and safety of dental care during pregnancy: a systematic review. BMC Oral Health. 2023;23:762.', doi: '10.1186/s12903-023-03439-4' },
  { id: 'aliabadi2022', cite: 'Aliabadi T et al. Antibiotic use in endodontic treatment during pregnancy: a narrative review. Eur J Transl Myol. 2022;32(4).', doi: '10.4081/ejtm.2022.10813' },
  { id: 'montoya2024', cite: 'Montoya-Carralero JM et al. Relationship between periodontal disease and preterm birth: systematic review and meta-analysis. Med Oral Patol Oral Cir Bucal. 2024;29(6):e857-e865.', doi: '10.4317/medoral.26830' },
  { id: 'xu2025', cite: 'Xu B et al. Role of periodontal treatment in pregnancy gingivitis and adverse outcomes: systematic review and meta-analysis. J Matern Fetal Neonatal Med. 2025;38(1):2416595.', doi: '10.1080/14767058.2024.2416595' },
  { id: 'xiao2019', cite: 'Xiao J et al. Prenatal oral health care and early childhood caries prevention: a systematic review and meta-analysis. Caries Res. 2019;53(4):411-421.', doi: '10.1159/000495187' },
  { id: 'gomersall2024', cite: 'Gomersall JC et al. Interventions with pregnant women, new mothers and other primary caregivers for preventing early childhood caries. Cochrane Database Syst Rev. 2024;5:CD012155.', doi: '10.1002/14651858.CD012155.pub3' },
  { id: 'branger2019', cite: 'Branger B et al. Breastfeeding and early childhood caries: review of the literature, recommendations, and prevention. Arch Pediatr. 2019;26(8):497-503.', doi: '10.1016/j.arcped.2019.10.004' },
  { id: 'holve2021', cite: 'Holve S et al. Early childhood caries in Indigenous communities (AAP / CPS policy statement). Pediatrics. 2021;147(6).', doi: '10.1542/peds.2021-051481' },
  { id: 'fdi2024', cite: 'FDI World Dental Federation. Perinatal and infant oral health care (policy statement). Int Dent J. 2024;74(1):167-168.', doi: '10.1016/j.identj.2023.10.009' },
  { id: 'jawed2025', cite: 'Jawed STM et al. Understanding the link between hormonal changes and gingival health in women: a review. Cureus. 2025;17(6):e85270.', doi: '10.7759/cureus.85270' },
];

// Malayalam (ml) and Hindi (hi) are DRAFT translations, pending native-speaker
// and clinical review.

export type Tip = { title: Tx; body: Tx; sources: string[] };

export const TRIMESTERS: { n: 1 | 2 | 3; label: Tx; weeks: Tx; focus: Tx; tips: Tip[] }[] = [
  {
    n: 1,
    label: { en: 'First trimester', ml: 'ആദ്യ ത്രൈമാസം', hi: 'पहली तिमाही' },
    weeks: { en: 'Weeks 1–13', ml: 'ആഴ്ച 1–13', hi: 'सप्ताह 1–13' },
    focus: {
      en: 'Tell your dentist you are pregnant and protect your teeth from morning sickness.',
      ml: 'ഗർഭിണിയാണെന്ന് ദന്തഡോക്ടറെ അറിയിക്കുക, ഛർദ്ദിയിൽ നിന്ന് പല്ലുകളെ സംരക്ഷിക്കുക.',
      hi: 'अपने दंत चिकित्सक को बताएँ कि आप गर्भवती हैं, और सुबह की मतली से अपने दाँतों को बचाएँ।',
    },
    tips: [
      {
        title: { en: 'Book a check-up now', ml: 'ഇപ്പോൾ തന്നെ പരിശോധന ബുക്ക് ചെയ്യുക', hi: 'अभी जाँच बुक करें' },
        body: {
          en: 'Routine dental care is safe and recommended at any stage of pregnancy. Let your dentist know you are pregnant and which medicines or vitamins you take.',
          ml: 'ഗർഭകാലത്തിന്റെ ഏത് ഘട്ടത്തിലും സാധാരണ ദന്ത പരിചരണം സുരക്ഷിതവും ശുപാർശ ചെയ്യപ്പെടുന്നതുമാണ്. ഗർഭിണിയാണെന്നും കഴിക്കുന്ന മരുന്നുകളും വിറ്റാമിനുകളും ഏതൊക്കെയെന്നും ദന്തഡോക്ടറെ അറിയിക്കുക.',
          hi: 'गर्भावस्था के किसी भी चरण में नियमित दंत देखभाल सुरक्षित है और इसकी सलाह दी जाती है। अपने दंत चिकित्सक को बताएँ कि आप गर्भवती हैं और कौन-सी दवाएँ या विटामिन लेती हैं।',
        },
        sources: ['steinberg2013'],
      },
      {
        title: { en: 'After vomiting, rinse first', ml: 'ഛർദ്ദിച്ച ശേഷം ആദ്യം വായ കഴുകുക', hi: 'उल्टी के बाद पहले कुल्ला करें' },
        body: {
          en: 'Stomach acid softens enamel. Rinse with water, or a teaspoon of baking soda in a cup of water, and wait about 30 minutes before brushing.',
          ml: 'വയറ്റിലെ ആസിഡ് പല്ലിന്റെ ഇനാമലിനെ മൃദുവാക്കും. വെള്ളം കൊണ്ടോ, ഒരു കപ്പ് വെള്ളത്തിൽ ഒരു ടീസ്പൂൺ ബേക്കിംഗ് സോഡ കലക്കിയോ വായ കഴുകുക. ബ്രഷ് ചെയ്യാൻ ഏകദേശം 30 മിനിറ്റ് കാത്തിരിക്കുക.',
          hi: 'पेट का एसिड दाँतों के इनेमल को नरम कर देता है। पानी से, या एक कप पानी में एक चम्मच बेकिंग सोडा मिलाकर कुल्ला करें, और ब्रश करने से पहले लगभग 30 मिनट रुकें।',
        },
        sources: ['steinberg2013'],
      },
      {
        title: { en: 'If brushing makes you gag', ml: 'ബ്രഷ് ചെയ്യുമ്പോൾ ഓക്കാനം വന്നാൽ', hi: 'अगर ब्रश करते समय उबकाई आए' },
        body: {
          en: 'Try a small-headed soft brush, a mild-flavoured fluoride toothpaste, and brushing slowly with your head tilted forward.',
          ml: 'ചെറിയ തലയുള്ള മൃദുവായ ബ്രഷ്, നേരിയ രുചിയുള്ള ഫ്ലൂറൈഡ് ടൂത്ത്പേസ്റ്റ് എന്നിവ ഉപയോഗിക്കുക. തല അൽപം മുന്നോട്ട് ചായ്ച്ച് സാവധാനം ബ്രഷ് ചെയ്യുക.',
          hi: 'छोटे सिर वाला नरम ब्रश और हल्के स्वाद वाला फ़्लोराइड टूथपेस्ट आज़माएँ, और सिर थोड़ा आगे झुकाकर धीरे-धीरे ब्रश करें।',
        },
        sources: ['steinberg2013'],
      },
      {
        title: { en: 'Expect gums to react', ml: 'മോണയിൽ മാറ്റങ്ങൾ പ്രതീക്ഷിക്കാം', hi: 'मसूड़ों में बदलाव सामान्य है' },
        body: {
          en: 'Rising oestrogen and progesterone make gums react more strongly to plaque, so bleeding when brushing is common. Keep brushing gently — do not stop.',
          ml: 'ഈസ്ട്രജൻ, പ്രൊജസ്റ്ററോൺ ഹോർമോണുകൾ കൂടുന്നതിനാൽ മോണ പ്ലാക്കിനോട് കൂടുതൽ പ്രതികരിക്കും, അതിനാൽ ബ്രഷ് ചെയ്യുമ്പോൾ രക്തം വരുന്നത് സാധാരണമാണ്. മൃദുവായി ബ്രഷ് ചെയ്യുന്നത് തുടരുക — നിർത്തരുത്.',
          hi: 'एस्ट्रोजन और प्रोजेस्टेरोन बढ़ने से मसूड़े प्लाक पर ज़्यादा प्रतिक्रिया करते हैं, इसलिए ब्रश करते समय खून आना आम है। धीरे-धीरे ब्रश करती रहें — बंद न करें।',
        },
        sources: ['wu2015', 'jawed2025'],
      },
    ],
  },
  {
    n: 2,
    label: { en: 'Second trimester', ml: 'രണ്ടാം ത്രൈമാസം', hi: 'दूसरी तिमाही' },
    weeks: { en: 'Weeks 14–27', ml: 'ആഴ്ച 14–27', hi: 'सप्ताह 14–27' },
    focus: {
      en: 'Usually the most comfortable time for cleanings and any treatment you need.',
      ml: 'ക്ലീനിംഗിനും ആവശ്യമായ ചികിത്സകൾക്കും സാധാരണയായി ഏറ്റവും സൗകര്യപ്രദമായ സമയം.',
      hi: 'आमतौर पर सफ़ाई और ज़रूरी इलाज के लिए सबसे आरामदायक समय।',
    },
    tips: [
      {
        title: { en: 'Good time for treatment', ml: 'ചികിത്സയ്ക്ക് നല്ല സമയം', hi: 'इलाज के लिए अच्छा समय' },
        body: {
          en: 'Cleanings, fillings and other needed treatment are commonly scheduled now, when nausea has often eased and lying back is still comfortable.',
          ml: 'ഓക്കാനം കുറയുകയും ചാരിക്കിടക്കാൻ ഇപ്പോഴും സുഖകരമാവുകയും ചെയ്യുന്ന ഈ സമയത്താണ് ക്ലീനിംഗ്, ഫില്ലിംഗ്, മറ്റ് ആവശ്യമായ ചികിത്സകൾ സാധാരണയായി നടത്തുന്നത്.',
          hi: 'सफ़ाई, फ़िलिंग और दूसरे ज़रूरी इलाज आमतौर पर इसी समय किए जाते हैं, जब मतली अक्सर कम हो जाती है और पीछे लेटना अभी भी आरामदायक होता है।',
        },
        sources: ['steinberg2013'],
      },
      {
        title: { en: 'Gum inflammation rises', ml: 'മോണവീക്കം കൂടുന്നു', hi: 'मसूड़ों की सूजन बढ़ती है' },
        body: {
          en: 'Studies find bleeding gums become more common as pregnancy goes on. Brush twice a day with fluoride toothpaste and clean between teeth daily.',
          ml: 'ഗർഭകാലം മുന്നോട്ട് പോകുന്തോറും മോണയിൽ നിന്ന് രക്തം വരുന്നത് കൂടുതൽ സാധാരണമാകുന്നുവെന്ന് പഠനങ്ങൾ കാണിക്കുന്നു. ദിവസം രണ്ടു നേരം ഫ്ലൂറൈഡ് ടൂത്ത്പേസ്റ്റ് ഉപയോഗിച്ച് ബ്രഷ് ചെയ്യുക, ദിവസവും പല്ലുകൾക്കിടയിൽ വൃത്തിയാക്കുക.',
          hi: 'अध्ययनों में पाया गया है कि गर्भावस्था आगे बढ़ने के साथ मसूड़ों से खून आना ज़्यादा आम हो जाता है। दिन में दो बार फ़्लोराइड टूथपेस्ट से ब्रश करें और रोज़ दाँतों के बीच सफ़ाई करें।',
        },
        sources: ['chen2022', 'wu2015'],
      },
      {
        title: { en: 'A lump on the gum?', ml: 'മോണയിൽ ഒരു മുഴ?', hi: 'मसूड़े पर गाँठ?' },
        body: {
          en: 'Some women develop a red, soft swelling on the gum ("pregnancy epulis"). It is usually harmless and often shrinks after birth, but show it to your dentist.',
          ml: 'ചില സ്ത്രീകൾക്ക് മോണയിൽ ചുവന്ന, മൃദുവായ ഒരു വീക്കം ഉണ്ടാകാം ("പ്രെഗ്നൻസി എപ്പുലിസ്"). ഇത് സാധാരണയായി അപകടകരമല്ല, പ്രസവശേഷം പലപ്പോഴും ചുരുങ്ങും, എങ്കിലും ദന്തഡോക്ടറെ കാണിക്കുക.',
          hi: 'कुछ महिलाओं के मसूड़े पर लाल, नरम सूजन हो जाती है ("प्रेगनेंसी एप्युलिस")। यह आमतौर पर हानिरहित होती है और अक्सर प्रसव के बाद छोटी हो जाती है, फिर भी अपने दंत चिकित्सक को दिखाएँ।',
        },
        sources: ['jawed2025'],
      },
      {
        title: { en: 'Snack smart', ml: 'ലഘുഭക്ഷണം ശ്രദ്ധയോടെ', hi: 'समझदारी से नाश्ता करें' },
        body: {
          en: 'Frequent sugary snacks and drinks feed decay. Choose water, milk, yoghurt, cheese, fruit and vegetables between meals.',
          ml: 'ഇടയ്ക്കിടെയുള്ള മധുര പലഹാരങ്ങളും പാനീയങ്ങളും പല്ലുകേടിന് കാരണമാകും. ഭക്ഷണങ്ങൾക്കിടയിൽ വെള്ളം, പാൽ, തൈര്, ചീസ്, പഴങ്ങൾ, പച്ചക്കറികൾ എന്നിവ തിരഞ്ഞെടുക്കുക.',
          hi: 'बार-बार मीठा खाने-पीने से दाँतों में सड़न बढ़ती है। भोजन के बीच पानी, दूध, दही, पनीर, फल और सब्ज़ियाँ चुनें।',
        },
        sources: ['steinberg2013'],
      },
    ],
  },
  {
    n: 3,
    label: { en: 'Third trimester', ml: 'മൂന്നാം ത്രൈമാസം', hi: 'तीसरी तिमाही' },
    weeks: { en: 'Weeks 28–40', ml: 'ആഴ്ച 28–40', hi: 'सप्ताह 28–40' },
    focus: {
      en: "Keep gums healthy and plan your own and your baby's oral care after birth.",
      ml: 'മോണയുടെ ആരോഗ്യം നിലനിർത്തുക, പ്രസവശേഷം നിങ്ങളുടെയും കുഞ്ഞിന്റെയും ദന്ത പരിചരണം ആസൂത്രണം ചെയ്യുക.',
      hi: 'मसूड़ों को स्वस्थ रखें और प्रसव के बाद अपनी व अपने शिशु की मुँह की देखभाल की योजना बनाएँ।',
    },
    tips: [
      {
        title: { en: 'Keep flossing', ml: 'ഫ്ലോസിംഗ് തുടരുക', hi: 'फ़्लॉस करती रहें' },
        body: {
          en: 'Gum bleeding is often at its peak now. Daily cleaning between teeth helps calm it.',
          ml: 'ഈ സമയത്ത് മോണയിൽ നിന്നുള്ള രക്തസ്രാവം പലപ്പോഴും ഏറ്റവും കൂടുതലായിരിക്കും. ദിവസവും പല്ലുകൾക്കിടയിൽ വൃത്തിയാക്കുന്നത് അത് കുറയ്ക്കാൻ സഹായിക്കും.',
          hi: 'इस समय मसूड़ों से खून आना अक्सर सबसे ज़्यादा होता है। रोज़ दाँतों के बीच सफ़ाई से इसमें आराम मिलता है।',
        },
        sources: ['chen2022'],
      },
      {
        title: { en: 'Comfort in the chair', ml: 'ഡെന്റൽ കസേരയിൽ സുഖമായി', hi: 'डेंटल कुर्सी में आराम' },
        body: {
          en: 'Ask for short appointments, a more upright position, and a small pillow under your right hip if lying back makes you dizzy.',
          ml: 'ചെറിയ അപ്പോയിന്റ്മെന്റുകൾ ആവശ്യപ്പെടുക, കൂടുതൽ നിവർന്നിരിക്കുക. മലർന്നു കിടക്കുമ്പോൾ തലകറക്കം തോന്നിയാൽ വലത് ഇടുപ്പിന് താഴെ ഒരു ചെറിയ തലയണ വയ്ക്കാൻ ആവശ്യപ്പെടുക.',
          hi: 'छोटी अपॉइंटमेंट और ज़्यादा सीधी बैठने की स्थिति माँगें, और अगर पीछे लेटने पर चक्कर आए तो दाएँ कूल्हे के नीचे छोटा तकिया रखवाएँ।',
        },
        sources: ['steinberg2013'],
      },
      {
        title: { en: 'Treatment can still go ahead', ml: 'ചികിത്സ ഇപ്പോഴും നടത്താം', hi: 'इलाज अब भी हो सकता है' },
        body: {
          en: 'Needed or urgent dental treatment should not be put off because of pregnancy. Untreated infection carries its own risks.',
          ml: 'ആവശ്യമായതോ അടിയന്തിരമോ ആയ ദന്ത ചികിത്സ ഗർഭത്തിന്റെ പേരിൽ മാറ്റിവയ്ക്കരുത്. ചികിത്സിക്കാത്ത അണുബാധയ്ക്ക് അതിന്റേതായ അപകടസാധ്യതകളുണ്ട്.',
          hi: 'ज़रूरी या आपातकालीन दंत इलाज को गर्भावस्था की वजह से टालना नहीं चाहिए। बिना इलाज का संक्रमण अपने आप में जोखिम भरा होता है।',
        },
        sources: ['steinberg2013', 'aliabadi2022'],
      },
      {
        title: { en: 'Plan after birth', ml: 'പ്രസവശേഷമുള്ള പദ്ധതി', hi: 'प्रसव के बाद की योजना' },
        body: {
          en: 'Book a check-up for yourself a few months after delivery. Your own healthy mouth helps protect your baby from decay-causing germs.',
          ml: 'പ്രസവശേഷം ഏതാനും മാസങ്ങൾക്കുള്ളിൽ നിങ്ങൾക്കായി ഒരു പരിശോധന ബുക്ക് ചെയ്യുക. നിങ്ങളുടെ വായയുടെ ആരോഗ്യം, പല്ലുകേടുണ്ടാക്കുന്ന അണുക്കളിൽ നിന്ന് കുഞ്ഞിനെ സംരക്ഷിക്കാൻ സഹായിക്കും.',
          hi: 'प्रसव के कुछ महीने बाद अपनी जाँच बुक करें। आपका स्वस्थ मुँह आपके शिशु को सड़न पैदा करने वाले कीटाणुओं से बचाने में मदद करता है।',
        },
        sources: ['steinberg2013'],
      },
    ],
  },
];

export type Faq = { q: Tx; a: Tx; myth?: boolean; sources: string[] };

export const FAQ: Faq[] = [
  {
    q: { en: 'Is it safe to see the dentist while pregnant?', ml: 'ഗർഭകാലത്ത് ദന്തഡോക്ടറെ കാണുന്നത് സുരക്ഷിതമാണോ?', hi: 'क्या गर्भावस्था में दंत चिकित्सक के पास जाना सुरक्षित है?' },
    a: {
      en: 'Yes. A US national consensus statement says routine dental care is safe and important throughout pregnancy. Delaying needed care can be riskier than treatment.',
      ml: 'അതെ. ഗർഭകാലം മുഴുവൻ സാധാരണ ദന്ത പരിചരണം സുരക്ഷിതവും പ്രധാനവുമാണെന്ന് യുഎസ് ദേശീയ സമവായ പ്രസ്താവന പറയുന്നു. ആവശ്യമായ ചികിത്സ വൈകിപ്പിക്കുന്നത് ചികിത്സയേക്കാൾ അപകടകരമാകാം.',
      hi: 'हाँ। अमेरिका के एक राष्ट्रीय सहमति वक्तव्य के अनुसार पूरी गर्भावस्था में नियमित दंत देखभाल सुरक्षित और ज़रूरी है। ज़रूरी इलाज टालना, इलाज करवाने से ज़्यादा जोखिम भरा हो सकता है।',
    },
    sources: ['steinberg2013'],
  },
  {
    q: { en: 'Is a numbing injection (local anaesthetic) safe?', ml: 'മരവിപ്പിക്കുന്ന കുത്തിവയ്പ്പ് (ലോക്കൽ അനസ്തേഷ്യ) സുരക്ഷിതമാണോ?', hi: 'क्या सुन्न करने का इंजेक्शन (लोकल एनेस्थीसिया) सुरक्षित है?' },
    a: {
      en: 'Evidence is reassuring. A cohort study of 210 pregnancies exposed to dental local anaesthetics, half in the first trimester, found no increase in birth defects, miscarriage or low birth weight.',
      ml: 'തെളിവുകൾ ആശ്വാസകരമാണ്. ദന്ത ലോക്കൽ അനസ്തേഷ്യ ലഭിച്ച 210 ഗർഭങ്ങളെക്കുറിച്ചുള്ള പഠനത്തിൽ (പകുതിയും ആദ്യ ത്രൈമാസത്തിൽ) ജനന വൈകല്യങ്ങൾ, ഗർഭം അലസൽ, കുറഞ്ഞ ജനന ഭാരം എന്നിവയിൽ വർധനവ് കണ്ടില്ല.',
      hi: 'प्रमाण आश्वस्त करने वाले हैं। दंत लोकल एनेस्थीसिया पाने वाली 210 गर्भावस्थाओं (आधी पहली तिमाही में) के एक अध्ययन में जन्म दोष, गर्भपात या कम जन्म वज़न में कोई बढ़ोतरी नहीं मिली।',
    },
    sources: ['hagai2015'],
  },
  {
    q: { en: 'Can I have dental X-rays?', ml: 'എനിക്ക് ദന്ത എക്സ്-റേ എടുക്കാമോ?', hi: 'क्या मैं दाँतों का एक्स-रे करवा सकती हूँ?' },
    a: {
      en: 'Yes, when your dentist needs them to diagnose a problem. Dental X-rays use a very small dose aimed at the mouth, and a lead apron and thyroid collar add protection.',
      ml: 'അതെ, ഒരു പ്രശ്നം കണ്ടെത്താൻ ദന്തഡോക്ടർക്ക് ആവശ്യമുള്ളപ്പോൾ. ദന്ത എക്സ്-റേയിൽ വായിലേക്ക് മാത്രം ലക്ഷ്യമിടുന്ന വളരെ ചെറിയ ഡോസാണ് ഉപയോഗിക്കുന്നത്. ലെഡ് ഏപ്രണും തൈറോയ്ഡ് കോളറും അധിക സംരക്ഷണം നൽകുന്നു.',
      hi: 'हाँ, जब किसी समस्या की पहचान के लिए आपके दंत चिकित्सक को इसकी ज़रूरत हो। दाँतों के एक्स-रे में मुँह पर केंद्रित बहुत कम मात्रा का उपयोग होता है, और लेड एप्रन व थायरॉइड कॉलर अतिरिक्त सुरक्षा देते हैं।',
    },
    sources: ['steinberg2013', 'hagai2015'],
  },
  {
    q: { en: 'Are antibiotics for a tooth infection OK?', ml: 'പല്ലിലെ അണുബാധയ്ക്ക് ആന്റിബയോട്ടിക്കുകൾ കഴിക്കാമോ?', hi: 'क्या दाँत के संक्रमण के लिए एंटीबायोटिक लेना ठीक है?' },
    a: {
      en: 'Many commonly used dental antibiotics can be used in pregnancy. Some, such as tetracyclines, are avoided. Your dentist or doctor will choose a suitable one.',
      ml: 'സാധാരണ ഉപയോഗിക്കുന്ന പല ദന്ത ആന്റിബയോട്ടിക്കുകളും ഗർഭകാലത്ത് ഉപയോഗിക്കാം. ടെട്രാസൈക്ലിൻ പോലുള്ള ചിലത് ഒഴിവാക്കുന്നു. അനുയോജ്യമായത് ദന്തഡോക്ടറോ ഡോക്ടറോ തിരഞ്ഞെടുക്കും.',
      hi: 'आमतौर पर इस्तेमाल होने वाली कई दंत एंटीबायोटिक दवाएँ गर्भावस्था में ली जा सकती हैं। टेट्रासाइक्लिन जैसी कुछ दवाओं से बचा जाता है। सही दवा आपके दंत चिकित्सक या डॉक्टर चुनेंगे।',
    },
    sources: ['aliabadi2022'],
  },
  {
    myth: true,
    q: { en: '"The baby takes calcium from my teeth."', ml: '"കുഞ്ഞ് എന്റെ പല്ലിൽ നിന്ന് കാൽസ്യം എടുക്കുന്നു."', hi: '"बच्चा मेरे दाँतों से कैल्शियम ले लेता है।"' },
    a: {
      en: 'Myth. Your teeth do not lose calcium to the baby. Changes in your mouth come from hormones, diet, and acid from vomiting — all manageable.',
      ml: 'തെറ്റിദ്ധാരണ. നിങ്ങളുടെ പല്ലുകളിൽ നിന്ന് കുഞ്ഞിലേക്ക് കാൽസ്യം നഷ്ടപ്പെടുന്നില്ല. വായിലെ മാറ്റങ്ങൾക്ക് കാരണം ഹോർമോണുകൾ, ഭക്ഷണക്രമം, ഛർദ്ദിയിലെ ആസിഡ് എന്നിവയാണ് — ഇവയെല്ലാം നിയന്ത്രിക്കാവുന്നതാണ്.',
      hi: 'भ्रांति। आपके दाँतों का कैल्शियम बच्चे में नहीं जाता। मुँह में बदलाव हार्मोन, खानपान और उल्टी के एसिड से होते हैं — और इन सबको संभाला जा सकता है।',
    },
    sources: ['kamalabadi2023'],
  },
  {
    myth: true,
    q: { en: '"You lose a tooth for every baby."', ml: '"ഓരോ കുഞ്ഞിനും ഒരു പല്ല് നഷ്ടപ്പെടും."', hi: '"हर बच्चे के साथ एक दाँत चला जाता है।"' },
    a: {
      en: 'Myth. With brushing, cleaning between teeth and dental visits, pregnancy does not have to cost you a tooth.',
      ml: 'തെറ്റിദ്ധാരണ. ബ്രഷിംഗ്, പല്ലുകൾക്കിടയിലെ ശുചീകരണം, ദന്ത സന്ദർശനങ്ങൾ എന്നിവയുണ്ടെങ്കിൽ ഗർഭം കാരണം ഒരു പല്ലും നഷ്ടപ്പെടേണ്ടതില്ല.',
      hi: 'भ्रांति। ब्रश करने, दाँतों के बीच सफ़ाई और दंत जाँच से गर्भावस्था में कोई दाँत खोने की ज़रूरत नहीं है।',
    },
    sources: ['kamalabadi2023'],
  },
  {
    q: { en: 'Does gum disease cause preterm birth?', ml: 'മോണരോഗം മാസം തികയാതെയുള്ള പ്രസവത്തിന് കാരണമാകുമോ?', hi: 'क्या मसूड़ों की बीमारी से समय से पहले प्रसव होता है?' },
    a: {
      en: 'The evidence is mixed. Gum treatment in pregnancy is safe and improves your gum health, but high-quality trials have not shown that it prevents preterm birth or low birth weight.',
      ml: 'തെളിവുകൾ സമ്മിശ്രമാണ്. ഗർഭകാലത്തെ മോണ ചികിത്സ സുരക്ഷിതമാണ്, മോണയുടെ ആരോഗ്യം മെച്ചപ്പെടുത്തുകയും ചെയ്യും. എന്നാൽ അത് മാസം തികയാതെയുള്ള പ്രസവമോ കുറഞ്ഞ ജനന ഭാരമോ തടയുമെന്ന് ഉയർന്ന നിലവാരമുള്ള പഠനങ്ങൾ തെളിയിച്ചിട്ടില്ല.',
      hi: 'प्रमाण मिले-जुले हैं। गर्भावस्था में मसूड़ों का इलाज सुरक्षित है और मसूड़ों का स्वास्थ्य सुधारता है, लेकिन उच्च-गुणवत्ता वाले अध्ययनों में यह साबित नहीं हुआ कि इससे समय से पहले प्रसव या कम जन्म वज़न रुकता है।',
    },
    sources: ['montoya2024', 'xu2025'],
  },
  {
    q: { en: 'Why do my gums bleed more now?', ml: 'ഇപ്പോൾ മോണയിൽ നിന്ന് കൂടുതൽ രക്തം വരുന്നത് എന്തുകൊണ്ട്?', hi: 'अब मेरे मसूड़ों से ज़्यादा खून क्यों आता है?' },
    a: {
      en: 'Pregnancy hormones increase blood flow and make gums react more strongly to plaque. Gentle, thorough brushing and daily flossing usually help.',
      ml: 'ഗർഭകാല ഹോർമോണുകൾ രക്തയോട്ടം കൂട്ടുകയും മോണയെ പ്ലാക്കിനോട് കൂടുതൽ പ്രതികരിക്കുന്നതാക്കുകയും ചെയ്യുന്നു. മൃദുവായ, നന്നായുള്ള ബ്രഷിംഗും ദിവസേനയുള്ള ഫ്ലോസിംഗും സാധാരണയായി സഹായിക്കും.',
      hi: 'गर्भावस्था के हार्मोन रक्त प्रवाह बढ़ाते हैं और मसूड़ों को प्लाक पर ज़्यादा प्रतिक्रियाशील बनाते हैं। हल्के हाथ से अच्छी तरह ब्रश करना और रोज़ फ़्लॉस करना आमतौर पर मदद करता है।',
    },
    sources: ['wu2015', 'chen2022'],
  },
];

export const RED_FLAGS: Tx[] = [
  { en: 'Swelling of the face, jaw or under the tongue', ml: 'മുഖത്തോ താടിയെല്ലിലോ നാവിനടിയിലോ നീര്', hi: 'चेहरे, जबड़े या जीभ के नीचे सूजन' },
  { en: 'Tooth pain with fever', ml: 'പനിയോടൊപ്പം പല്ലുവേദന', hi: 'बुखार के साथ दाँत दर्द' },
  { en: 'Severe pain that stops you eating or sleeping', ml: 'ഭക്ഷണം കഴിക്കാനോ ഉറങ്ങാനോ കഴിയാത്തത്ര കഠിനമായ വേദന', hi: 'इतना तेज़ दर्द कि खाना या सोना मुश्किल हो' },
  { en: 'Gum bleeding that will not stop', ml: 'നിൽക്കാത്ത മോണ രക്തസ്രാവം', hi: 'मसूड़ों से खून जो रुक न रहा हो' },
  { en: 'Difficulty swallowing or breathing — call emergency services', ml: 'വിഴുങ്ങാനോ ശ്വസിക്കാനോ ബുദ്ധിമുട്ട് — അടിയന്തിര സേവനങ്ങളെ (112) വിളിക്കുക', hi: 'निगलने या साँस लेने में कठिनाई — आपातकालीन सेवा (112) को कॉल करें' },
];

export const VISIT_PLAN: { when: Tx; what: Tx }[] = [
  {
    when: { en: 'As soon as you know you are pregnant', ml: 'ഗർഭിണിയാണെന്ന് അറിഞ്ഞാലുടൻ', hi: 'गर्भावस्था का पता चलते ही' },
    what: { en: 'Check-up and cleaning; tell the dentist your due date and medicines.', ml: 'പരിശോധനയും ക്ലീനിംഗും; പ്രസവ തീയതിയും മരുന്നുകളും ദന്തഡോക്ടറെ അറിയിക്കുക.', hi: 'जाँच और सफ़ाई; दंत चिकित्सक को अपनी प्रसव तिथि और दवाएँ बताएँ।' },
  },
  {
    when: { en: 'Second trimester', ml: 'രണ്ടാം ത്രൈമാസം', hi: 'दूसरी तिमाही' },
    what: { en: 'Ideal window for fillings or other planned treatment.', ml: 'ഫില്ലിംഗിനോ മറ്റ് ആസൂത്രിത ചികിത്സകൾക്കോ ഏറ്റവും അനുയോജ്യമായ സമയം.', hi: 'फ़िलिंग या दूसरे नियोजित इलाज के लिए सबसे अच्छा समय।' },
  },
  {
    when: { en: 'Third trimester', ml: 'മൂന്നാം ത്രൈമാസം', hi: 'तीसरी तिमाही' },
    what: { en: 'Short visit if needed; urgent care should never wait.', ml: 'ആവശ്യമെങ്കിൽ ചെറിയ സന്ദർശനം; അടിയന്തിര ചികിത്സ ഒരിക്കലും വൈകിക്കരുത്.', hi: 'ज़रूरत हो तो छोटी विज़िट; आपातकालीन इलाज कभी नहीं टालना चाहिए।' },
  },
  {
    when: { en: 'A few months after birth', ml: 'പ്രസവശേഷം ഏതാനും മാസങ്ങൾക്കുള്ളിൽ', hi: 'प्रसव के कुछ महीने बाद' },
    what: { en: 'Your postpartum check-up.', ml: 'പ്രസവാനന്തര പരിശോധന.', hi: 'प्रसव के बाद की आपकी जाँच।' },
  },
];

export const DENTIST_QUESTIONS: Tx[] = [
  { en: 'Are my gums healthy, or is there any gum disease?', ml: 'എന്റെ മോണ ആരോഗ്യകരമാണോ, മോണരോഗം ഉണ്ടോ?', hi: 'क्या मेरे मसूड़े स्वस्थ हैं, या कोई मसूड़ों की बीमारी है?' },
  { en: 'Do I need any treatment, and when is the best time?', ml: 'എനിക്ക് എന്തെങ്കിലും ചികിത്സ വേണോ, ഏറ്റവും നല്ല സമയം എപ്പോഴാണ്?', hi: 'क्या मुझे कोई इलाज चाहिए, और उसके लिए सबसे अच्छा समय कब है?' },
  { en: 'Which toothpaste and mouthwash should I use?', ml: 'ഏത് ടൂത്ത്പേസ്റ്റും മൗത്ത്‌വാഷും ഉപയോഗിക്കണം?', hi: 'मुझे कौन-सा टूथपेस्ट और माउथवॉश इस्तेमाल करना चाहिए?' },
  { en: 'How should I protect my teeth if I am vomiting?', ml: 'ഛർദ്ദിക്കുന്നുണ്ടെങ്കിൽ പല്ലുകളെ എങ്ങനെ സംരക്ഷിക്കാം?', hi: 'उल्टी हो रही हो तो मैं अपने दाँतों को कैसे बचाऊँ?' },
  { en: 'When should my baby first see a dentist?', ml: 'എന്റെ കുഞ്ഞിനെ ആദ്യമായി എപ്പോൾ ദന്തഡോക്ടറെ കാണിക്കണം?', hi: 'मेरे शिशु को पहली बार दंत चिकित्सक के पास कब ले जाना चाहिए?' },
];

export const sourceById = (id: string) => SOURCES.find((s) => s.id === id);
