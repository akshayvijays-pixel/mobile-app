// Dental OPD record for pregnant patients (dentist role).
// DRAFT format pending review by a dentist. Malayalam (ml) and Hindi (hi) are
// draft translations pending native-speaker review. Tooth numbers use FDI notation.
import type { Tx } from './i18n';
import { HISTORY_QS } from './care';

export type Opt = { id: string; t: Tx };

export type OpdRecord = {
  id: string; date: string;
  // 1. Patient details
  opdNo: string; name: string; age: string; phone: string; abha: string; weeks: string; edd: string; gp: string; referredBy: string | null;
  // 2. Chief complaint
  complaint: string; duration: string; pain: number | null;
  // 3. Medical history
  history: string[]; medicines: string; allergies: string; bp: string;
  // 4. Dental history
  lastVisit: string | null; brushTimes: string | null; brushMethod: string | null; tobacco: string | null; prevTreatment: string;
  // 5. Clinical examination
  extraOral: string; gingiva: string | null; bop: string | null; plaque: string | null;
  caries: string; missing: string; mobility: string; fillings: string; softTissue: string; erosion: string | null;
  // 6. Diagnosis
  diagnosis: string;
  // 7. Treatment plan
  todayTx: string; planned: string | null; xray: string | null; rx: string;
  // 8. Advice and follow-up
  ohAdvice: boolean; dietAdvice: boolean; nextVisit: string; referTo: string | null;
  // 9. Sign-off
  dentist: string; regNo: string; photo: string | null;
  // Online sync: the mother's app code (to share the record with her) and the stored photo.
  patientCode: string; photoPath?: string | null;
};

export const blankOpd = (): Omit<OpdRecord, 'id' | 'date'> => ({
  opdNo: '', name: '', age: '', phone: '', abha: '', weeks: '', edd: '', gp: '', referredBy: null,
  complaint: '', duration: '', pain: null,
  history: [], medicines: '', allergies: '', bp: '',
  lastVisit: null, brushTimes: null, brushMethod: null, tobacco: null, prevTreatment: '',
  extraOral: '', gingiva: null, bop: null, plaque: null, caries: '', missing: '', mobility: '', fillings: '', softTissue: '', erosion: null,
  diagnosis: '',
  todayTx: '', planned: null, xray: null, rx: '',
  ohAdvice: false, dietAdvice: false, nextVisit: '', referTo: null,
  dentist: '', regNo: '', photo: null, patientCode: '',
});

export const YES_NO: Opt[] = [
  { id: 'yes', t: { en: 'Yes', ml: 'ഉണ്ട്', hi: 'हाँ' } },
  { id: 'no', t: { en: 'No', ml: 'ഇല്ല', hi: 'नहीं' } },
];
export const REFERRED_BY: Opt[] = [
  { id: 'asha', t: { en: 'ASHA', ml: 'ആശാ', hi: 'आशा' } },
  { id: 'self', t: { en: 'Self', ml: 'സ്വയം', hi: 'स्वयं' } },
  { id: 'anc', t: { en: 'ANC clinic', ml: 'ANC ക്ലിനിക്', hi: 'ANC क्लिनिक' } },
];
export const LAST_VISIT: Opt[] = [
  { id: '<6m', t: { en: 'Under 6 months', ml: '6 മാസത്തിനുള്ളിൽ', hi: '6 महीने से कम' } },
  { id: '6-12m', t: { en: '6–12 months', ml: '6–12 മാസം', hi: '6–12 महीने' } },
  { id: '>1y', t: { en: 'Over 1 year', ml: '1 വർഷത്തിലേറെ', hi: '1 साल से ज़्यादा' } },
  { id: 'never', t: { en: 'Never', ml: 'ഒരിക്കലുമില്ല', hi: 'कभी नहीं' } },
];
export const BRUSH_TIMES: Opt[] = [
  { id: '0', t: { en: 'None', ml: 'ഇല്ല', hi: 'नहीं' } },
  { id: '1', t: { en: 'Once a day', ml: 'ദിവസം ഒരിക്കൽ', hi: 'दिन में एक बार' } },
  { id: '2', t: { en: 'Twice or more', ml: 'രണ്ടോ അതിലധികമോ', hi: 'दो बार या ज़्यादा' } },
];
export const BRUSH_METHOD: Opt[] = [
  { id: 'brush', t: { en: 'Toothbrush and paste', ml: 'ബ്രഷും പേസ്റ്റും', hi: 'ब्रश और पेस्ट' } },
  { id: 'finger', t: { en: 'Finger / powder', ml: 'വിരൽ / പൊടി', hi: 'उँगली / मंजन' } },
  { id: 'stick', t: { en: 'Neem stick / other', ml: 'വേപ്പിൻ കമ്പ് / മറ്റുള്ളവ', hi: 'नीम दातुन / अन्य' } },
];
export const GINGIVA: Opt[] = [
  { id: 'normal', t: { en: 'Normal', ml: 'സാധാരണം', hi: 'सामान्य' } },
  { id: 'gingivitis', t: { en: 'Gingivitis', ml: 'മോണവീക്കം (ജിഞ്ചിവൈറ്റിസ്)', hi: 'मसूड़ों की सूजन (जिंजिवाइटिस)' } },
  { id: 'epulis', t: { en: 'Pregnancy epulis', ml: 'ഗർഭകാല എപ്പുലിസ്', hi: 'गर्भावस्था एप्युलिस' } },
  { id: 'perio', t: { en: 'Periodontitis', ml: 'പെരിയോഡോണ്ടൈറ്റിസ്', hi: 'पेरियोडोंटाइटिस' } },
];
export const PLAQUE: Opt[] = [
  { id: 'low', t: { en: 'Low', ml: 'കുറവ്', hi: 'कम' } },
  { id: 'moderate', t: { en: 'Moderate', ml: 'മിതം', hi: 'मध्यम' } },
  { id: 'high', t: { en: 'High', ml: 'കൂടുതൽ', hi: 'ज़्यादा' } },
];
export const PLANNED: Opt[] = [
  { id: 'second', t: { en: '2nd trimester (preferred)', ml: 'രണ്ടാം ത്രൈമാസം (ഉചിതം)', hi: 'दूसरी तिमाही (बेहतर)' } },
  { id: 'after', t: { en: 'Postpone till after delivery', ml: 'പ്രസവശേഷത്തേക്ക് മാറ്റുക', hi: 'प्रसव के बाद तक टालें' } },
  { id: 'urgent', t: { en: 'Urgent', ml: 'അടിയന്തരം', hi: 'तुरंत' } },
];
export const REFER_TO: Opt[] = [
  { id: 'none', t: { en: 'Not needed', ml: 'ആവശ്യമില്ല', hi: 'ज़रूरत नहीं' } },
  { id: 'obstetrician', t: { en: 'Obstetrician', ml: 'പ്രസവ വിദഗ്ധ', hi: 'स्त्री रोग विशेषज्ञ' } },
  { id: 'higher', t: { en: 'Higher centre', ml: 'ഉയർന്ന കേന്ദ്രം', hi: 'उच्च केंद्र' } },
];

export const L = {
  title: { en: 'Dental OPD record', ml: 'ദന്ത OPD രേഖ', hi: 'दंत OPD रिकॉर्ड' },
  intro: { en: 'For pregnant patients. Fill what applies; tooth numbers in FDI notation.', ml: 'ഗർഭിണികൾക്കായി. ബാധകമായവ പൂരിപ്പിക്കുക; പല്ല് നമ്പറുകൾ FDI രീതിയിൽ.', hi: 'गर्भवती मरीज़ों के लिए। जो लागू हो भरें; दाँत नंबर FDI पद्धति में।' },
  s1: { en: '1. Patient details', ml: '1. രോഗിയുടെ വിവരങ്ങൾ', hi: '1. मरीज़ का विवरण' },
  opdNo: { en: 'OPD no.', ml: 'OPD നമ്പർ', hi: 'OPD नं.' },
  name: { en: 'Name', ml: 'പേര്', hi: 'नाम' },
  age: { en: 'Age', ml: 'പ്രായം', hi: 'उम्र' },
  phone: { en: 'Phone', ml: 'ഫോൺ', hi: 'फ़ोन' },
  abha: { en: 'ABHA ID', ml: 'ABHA ID', hi: 'ABHA ID' },
  weeks: { en: 'Gestational age (weeks)', ml: 'ഗർഭകാലം (ആഴ്ച)', hi: 'गर्भ की अवधि (सप्ताह)' },
  trimester: { en: 'Trimester', ml: 'ത്രൈമാസം', hi: 'तिमाही' },
  edd: { en: 'EDD (expected delivery date)', ml: 'EDD (പ്രതീക്ഷിത പ്രസവ തീയതി)', hi: 'EDD (प्रसव की अनुमानित तारीख)' },
  gp: { en: 'Gravida / Para (e.g. G2 P1)', ml: 'ഗ്രാവിഡ / പാര (ഉദാ. G2 P1)', hi: 'ग्रेविडा / पैरा (जैसे G2 P1)' },
  referredBy: { en: 'Referred by', ml: 'റഫർ ചെയ്തത്', hi: 'किसने भेजा' },
  s2: { en: '2. Chief complaint', ml: '2. പ്രധാന പരാതി', hi: '2. मुख्य शिकायत' },
  complaint: { en: 'Complaint', ml: 'പരാതി', hi: 'शिकायत' },
  duration: { en: 'Duration', ml: 'എത്ര നാളായി', hi: 'कब से' },
  pain: { en: 'Pain (0–10)', ml: 'വേദന (0–10)', hi: 'दर्द (0–10)' },
  s3: { en: '3. Medical history', ml: '3. മെഡിക്കൽ ചരിത്രം', hi: '3. चिकित्सा इतिहास' },
  medicines: { en: 'Current medicines (iron, folic acid, others)', ml: 'ഇപ്പോഴത്തെ മരുന്നുകൾ (അയൺ, ഫോളിക് ആസിഡ്, മറ്റുള്ളവ)', hi: 'मौजूदा दवाएँ (आयरन, फ़ोलिक एसिड, अन्य)' },
  allergies: { en: 'Allergies', ml: 'അലർജികൾ', hi: 'एलर्जी' },
  bp: { en: 'BP today (mmHg)', ml: 'ഇന്നത്തെ BP (mmHg)', hi: 'आज का BP (mmHg)' },
  s4: { en: '4. Dental history', ml: '4. ദന്ത ചരിത്രം', hi: '4. दंत इतिहास' },
  lastVisit: { en: 'Last dental visit', ml: 'അവസാന ദന്ത സന്ദർശനം', hi: 'पिछली दंत जाँच' },
  brushTimes: { en: 'Brushing (times a day)', ml: 'ബ്രഷിംഗ് (ദിവസം എത്ര തവണ)', hi: 'ब्रश (दिन में कितनी बार)' },
  brushMethod: { en: 'Brushing method', ml: 'ബ്രഷിംഗ് രീതി', hi: 'ब्रश करने का तरीका' },
  tobacco: { en: 'Tobacco / areca nut', ml: 'പുകയില / അടയ്ക്ക', hi: 'तंबाकू / सुपारी' },
  prevTreatment: { en: 'Previous dental treatment', ml: 'മുമ്പത്തെ ദന്ത ചികിത്സ', hi: 'पहले का दंत इलाज' },
  s5: { en: '5. Clinical examination', ml: '5. ക്ലിനിക്കൽ പരിശോധന', hi: '5. नैदानिक जाँच' },
  extraOral: { en: 'Extra-oral: face, TMJ, lymph nodes', ml: 'വായയ്ക്കു പുറത്ത്: മുഖം, TMJ, ലിംഫ് ഗ്രന്ഥികൾ', hi: 'मुँह के बाहर: चेहरा, TMJ, लिम्फ नोड्स' },
  gingiva: { en: 'Gingiva', ml: 'മോണ', hi: 'मसूड़े' },
  bop: { en: 'Bleeding on probing', ml: 'പ്രോബിംഗിൽ രക്തസ്രാവം', hi: 'प्रोबिंग पर खून' },
  plaque: { en: 'Plaque', ml: 'പ്ലാക്ക്', hi: 'प्लाक' },
  caries: { en: 'Caries (tooth nos.)', ml: 'ദന്തക്ഷയം (പല്ല് നമ്പറുകൾ)', hi: 'कैविटी (दाँत नं.)' },
  missing: { en: 'Missing teeth', ml: 'ഇല്ലാത്ത പല്ലുകൾ', hi: 'गायब दाँत' },
  mobility: { en: 'Mobility', ml: 'ഇളക്കം', hi: 'हिलते दाँत' },
  fillings: { en: 'Fillings', ml: 'ഫില്ലിംഗുകൾ', hi: 'फिलिंग' },
  softTissue: { en: 'Soft tissue lesions', ml: 'മൃദുകല മുറിവുകൾ / പാടുകൾ', hi: 'कोमल ऊतक के घाव' },
  erosion: { en: 'Erosion from vomiting', ml: 'ഛർദ്ദി മൂലമുള്ള ഇനാമൽ തേയ്മാനം', hi: 'उल्टी से इनेमल घिसना' },
  s6: { en: '6. Diagnosis', ml: '6. രോഗനിർണയം', hi: '6. निदान' },
  diagnosis: { en: 'Provisional diagnosis', ml: 'പ്രാഥമിക രോഗനിർണയം', hi: 'प्रारंभिक निदान' },
  s7: { en: '7. Treatment plan', ml: '7. ചികിത്സാ പദ്ധതി', hi: '7. उपचार योजना' },
  todayTx: { en: "Today's treatment", ml: 'ഇന്നത്തെ ചികിത്സ', hi: 'आज का इलाज' },
  planned: { en: 'Planned treatment', ml: 'ആസൂത്രിത ചികിത്സ', hi: 'आगे का इलाज' },
  xray: { en: 'X-ray needed (with lead apron)', ml: 'എക്സ്-റേ വേണം (ലെഡ് ആപ്രൺ സഹിതം)', hi: 'एक्स-रे ज़रूरी (लेड एप्रन के साथ)' },
  rx: { en: 'Medicines prescribed (pregnancy-safe)', ml: 'നിർദ്ദേശിച്ച മരുന്നുകൾ (ഗർഭകാലത്ത് സുരക്ഷിതം)', hi: 'दी गई दवाएँ (गर्भावस्था में सुरक्षित)' },
  s8: { en: '8. Advice and follow-up', ml: '8. ഉപദേശവും തുടർ സന്ദർശനവും', hi: '8. सलाह और फ़ॉलो-अप' },
  ohAdvice: { en: 'Oral hygiene advice given', ml: 'വായ ശുചിത്വ ഉപദേശം നൽകി', hi: 'मुँह की सफ़ाई की सलाह दी' },
  dietAdvice: { en: 'Diet advice given', ml: 'ഭക്ഷണ ഉപദേശം നൽകി', hi: 'आहार की सलाह दी' },
  nextVisit: { en: 'Next visit date', ml: 'അടുത്ത സന്ദർശന തീയതി', hi: 'अगली जाँच की तारीख' },
  referTo: { en: 'Referral', ml: 'റഫറൽ', hi: 'रेफ़रल' },
  s9: { en: '9. Sign-off', ml: '9. ഒപ്പ്', hi: '9. हस्ताक्षर' },
  dentist: { en: 'Dentist name', ml: 'ദന്തഡോക്ടറുടെ പേര്', hi: 'दंत चिकित्सक का नाम' },
  regNo: { en: 'Reg. no.', ml: 'രജി. നമ്പർ', hi: 'पंजीकरण नं.' },
  signNote: { en: 'Sign the printed or shared copy by hand.', ml: 'പ്രിന്റ് ചെയ്തതോ പങ്കിട്ടതോ ആയ പകർപ്പിൽ കൈകൊണ്ട് ഒപ്പിടുക.', hi: 'छपी या साझा की गई प्रति पर हाथ से हस्ताक्षर करें।' },
  photoAttached: { en: 'Photo attached', ml: 'ഫോട്ടോ ചേർത്തു', hi: 'फ़ोटो संलग्न' },
  save: { en: 'Save OPD record', ml: 'OPD രേഖ സേവ് ചെയ്യുക', hi: 'OPD रिकॉर्ड सेव करें' },
  needName: { en: 'Enter the patient name first.', ml: 'ആദ്യം രോഗിയുടെ പേര് നൽകുക.', hi: 'पहले मरीज़ का नाम डालें।' },
  listTitle: { en: 'OPD records', ml: 'OPD രേഖകൾ', hi: 'OPD रिकॉर्ड' },
  listEmpty: { en: 'No OPD records yet. Saved records appear here.', ml: 'ഇതുവരെ OPD രേഖകളില്ല. സേവ് ചെയ്തവ ഇവിടെ കാണാം.', hi: 'अभी कोई OPD रिकॉर्ड नहीं। सेव किए गए रिकॉर्ड यहाँ दिखेंगे।' },
  share: { en: 'Share record', ml: 'രേഖ പങ്കിടുക', hi: 'रिकॉर्ड साझा करें' },
  onPhone: { en: 'Records stay on this phone. Share by WhatsApp or print from there.', ml: 'രേഖകൾ ഈ ഫോണിൽ മാത്രം. WhatsApp വഴി പങ്കിടുകയോ അവിടെ നിന്ന് പ്രിന്റ് ചെയ്യുകയോ ചെയ്യാം.', hi: 'रिकॉर्ड इसी फ़ोन में रहते हैं। WhatsApp से साझा करें या वहीं से प्रिंट करें।' },
  draft: { en: 'Draft OPD format, to be reviewed by a dentist.', ml: 'കരട് OPD ഫോർമാറ്റ്, ദന്തഡോക്ടർ പരിശോധിക്കേണ്ടതുണ്ട്.', hi: 'ड्राफ़्ट OPD प्रारूप, दंत चिकित्सक द्वारा जाँच बाकी।' },
} satisfies Record<string, Tx>;

export const trimesterOf = (weeks: string): 1 | 2 | 3 | null => {
  const w = parseInt(weeks, 10);
  if (!w || w < 1 || w > 42) return null;
  return w <= 13 ? 1 : w <= 27 ? 2 : 3;
};

/** Plain-text copy of a record, for WhatsApp / SMS / print. */
export function opdText(r: OpdRecord, tx: (t: Tx) => string): string {
  const one = (opts: Opt[], id: string | null) => (id ? tx(opts.find((o) => o.id === id)?.t ?? { en: id, ml: id, hi: id }) : '');
  const line = (label: Tx, v: string | null | undefined) => (v ? `${tx(label)}: ${v}` : '');
  const tri = trimesterOf(r.weeks);
  const hist = HISTORY_QS.filter((q) => r.history.includes(q.id)).map((q) => `• ${tx(q.q)}`).join('\n');
  return [
    `🦷 ${tx(L.title)} — ${r.date}${r.opdNo ? ` · ${tx(L.opdNo)} ${r.opdNo}` : ''}`,
    '', tx(L.s1),
    `${tx(L.name)}: ${r.name}${r.age ? `, ${r.age}` : ''}`,
    line(L.phone, r.phone), line(L.abha, r.abha),
    line(L.weeks, r.weeks ? `${r.weeks}${tri ? ` (${tx(L.trimester)} ${tri})` : ''}` : ''),
    line(L.edd, r.edd), line(L.gp, r.gp), line(L.referredBy, one(REFERRED_BY, r.referredBy)),
    '', tx(L.s2),
    line(L.complaint, r.complaint), line(L.duration, r.duration), line(L.pain, r.pain == null ? '' : `${r.pain}/10`),
    '', tx(L.s3),
    hist, line(L.medicines, r.medicines), line(L.allergies, r.allergies), line(L.bp, r.bp),
    '', tx(L.s4),
    line(L.lastVisit, one(LAST_VISIT, r.lastVisit)), line(L.brushTimes, one(BRUSH_TIMES, r.brushTimes)),
    line(L.brushMethod, one(BRUSH_METHOD, r.brushMethod)), line(L.tobacco, one(YES_NO, r.tobacco)), line(L.prevTreatment, r.prevTreatment),
    '', tx(L.s5),
    line(L.extraOral, r.extraOral), line(L.gingiva, one(GINGIVA, r.gingiva)), line(L.bop, one(YES_NO, r.bop)),
    line(L.plaque, one(PLAQUE, r.plaque)), line(L.caries, r.caries), line(L.missing, r.missing), line(L.mobility, r.mobility),
    line(L.fillings, r.fillings), line(L.softTissue, r.softTissue), line(L.erosion, one(YES_NO, r.erosion)),
    '', tx(L.s6), line(L.diagnosis, r.diagnosis),
    '', tx(L.s7),
    line(L.todayTx, r.todayTx), line(L.planned, one(PLANNED, r.planned)), line(L.xray, one(YES_NO, r.xray)), line(L.rx, r.rx),
    '', tx(L.s8),
    r.ohAdvice ? `✓ ${tx(L.ohAdvice)}` : '', r.dietAdvice ? `✓ ${tx(L.dietAdvice)}` : '',
    line(L.nextVisit, r.nextVisit), line(L.referTo, one(REFER_TO, r.referTo)),
    '', tx(L.s9),
    line(L.dentist, r.dentist), line(L.regNo, r.regNo), line(L.photoAttached, tx(r.photo ? YES_NO[0].t : YES_NO[1].t)),
    '', tx(L.draft),
  ].filter((s, i, a) => s !== '' || (a[i - 1] !== '' && i > 0)).join('\n');
}
