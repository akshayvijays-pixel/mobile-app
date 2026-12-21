import React, { useState } from 'react';
import { Share, View } from 'react-native';
import { todayKey, usePersisted } from '../storage';
import { Button, Card, Chip, Field, H1, H2, LAYER, LayerTag, P } from '../ui';
import { fill, Tx, useTx, useX } from '../i18n';
import { C } from '../theme';

// Mother's own dental history. Malayalam and Hindi are DRAFT translations pending native-speaker review.

type Opt = { id: string; t: Tx };
export type DentalRecord = {
  lastCheckup: string | null; dentistInformed: string | null; symptoms: string[]; past: string[];
  brushing: string | null; flossing: string | null; tobacco: string | null; sugar: string | null;
  plannedTreatment: string; notes: string; updatedAt: string | null;
};
const EMPTY: DentalRecord = {
  lastCheckup: null, dentistInformed: null, symptoms: [], past: [],
  brushing: null, flossing: null, tobacco: null, sugar: null, plannedTreatment: '', notes: '', updatedAt: null,
};

const YES_NO: Opt[] = [
  { id: 'yes', t: { en: 'Yes', ml: 'അതെ', hi: 'हाँ' } },
  { id: 'no', t: { en: 'No', ml: 'ഇല്ല', hi: 'नहीं' } },
];
const LAST: Opt[] = [
  { id: '<6m', t: { en: 'Under 6 months', ml: '6 മാസത്തിനുള്ളിൽ', hi: '6 महीने से कम' } },
  { id: '6-12m', t: { en: '6–12 months', ml: '6–12 മാസം', hi: '6–12 महीने' } },
  { id: '>1y', t: { en: 'Over 1 year', ml: '1 വർഷത്തിലേറെ', hi: '1 साल से ज़्यादा' } },
  { id: 'never', t: { en: 'Never / not sure', ml: 'ഒരിക്കലുമില്ല / ഉറപ്പില്ല', hi: 'कभी नहीं / पता नहीं' } },
];
const SYMPTOMS: Opt[] = [
  { id: 'bleeding_gums', t: { en: 'Bleeding gums when brushing', ml: 'ബ്രഷ് ചെയ്യുമ്പോൾ മോണയിൽ നിന്ന് രക്തം', hi: 'ब्रश करते समय मसूड़ों से खून' } },
  { id: 'swollen_gums', t: { en: 'Swollen or tender gums', ml: 'മോണ വീക്കം അല്ലെങ്കിൽ വേദന', hi: 'मसूड़ों में सूजन या दर्द' } },
  { id: 'toothache', t: { en: 'Toothache or sensitivity', ml: 'പല്ലുവേദന അല്ലെങ്കിൽ പുളിപ്പ്', hi: 'दाँत दर्द या झनझनाहट' } },
  { id: 'loose_tooth', t: { en: 'Loose tooth', ml: 'ഇളകുന്ന പല്ല്', hi: 'हिलता दाँत' } },
  { id: 'gum_lump', t: { en: 'Lump on the gum', ml: 'മോണയിൽ മുഴ', hi: 'मसूड़े पर गाँठ' } },
  { id: 'dry_mouth', t: { en: 'Dry mouth', ml: 'വായ വരളൽ', hi: 'मुँह सूखना' } },
  { id: 'vomiting', t: { en: 'Vomiting often (morning sickness)', ml: 'ഇടയ്ക്കിടെ ഛർദ്ദി', hi: 'बार-बार उल्टी' } },
];
const PAST: Opt[] = [
  { id: 'gum_disease', t: { en: 'Gum disease or deep cleaning before', ml: 'മുമ്പ് മോണരോഗം / ആഴത്തിലുള്ള ക്ലീനിംഗ്', hi: 'पहले मसूड़ों की बीमारी / गहरी सफ़ाई' } },
  { id: 'restorations', t: { en: 'Fillings, root canal or extractions', ml: 'ഫില്ലിംഗ്, റൂട്ട് കനാൽ അല്ലെങ്കിൽ പല്ല് എടുക്കൽ', hi: 'फिलिंग, रूट कैनाल या दाँत निकलवाना' } },
  { id: 'orthodontics', t: { en: 'Braces, retainer or aligners', ml: 'ബ്രേസസ്, റിറ്റെയ്നർ അല്ലെങ്കിൽ അലൈനർ', hi: 'ब्रेसेस, रिटेनर या अलाइनर' } },
  { id: 'prosthetics', t: { en: 'Dentures, bridge or implant', ml: 'കൃത്രിമ പല്ല്, ബ്രിഡ്ജ് അല്ലെങ്കിൽ ഇംപ്ലാന്റ്', hi: 'नकली दाँत, ब्रिज या इम्प्लांट' } },
  { id: 'anaesthetic_reaction', t: { en: 'Reaction to a dental anaesthetic', ml: 'ദന്ത മരവിപ്പിക്കൽ മരുന്നിനോട് പ്രതികരണം', hi: 'दाँत के सुन्न करने वाले इंजेक्शन से रिएक्शन' } },
];
const BRUSH: Opt[] = [
  { id: 'twice', t: { en: 'Twice a day', ml: 'ദിവസം രണ്ടുതവണ', hi: 'दिन में दो बार' } },
  { id: 'once', t: { en: 'Once', ml: 'ഒരു തവണ', hi: 'एक बार' } },
  { id: 'less', t: { en: 'Less', ml: 'അതിൽ കുറവ്', hi: 'उससे कम' } },
];
const FLOSS: Opt[] = [
  { id: 'daily', t: { en: 'Daily', ml: 'ദിവസവും', hi: 'रोज़' } },
  { id: 'sometimes', t: { en: 'Sometimes', ml: 'ചിലപ്പോൾ', hi: 'कभी-कभी' } },
  { id: 'never', t: { en: 'Never', ml: 'ഒരിക്കലുമില്ല', hi: 'कभी नहीं' } },
];
const SUGAR: Opt[] = [
  { id: 'rarely', t: { en: 'Rarely', ml: 'വല്ലപ്പോഴും', hi: 'कभी-कभार' } },
  { id: 'daily', t: { en: 'Daily', ml: 'ദിവസവും', hi: 'रोज़' } },
  { id: 'often', t: { en: 'Several times a day', ml: 'ദിവസം പലതവണ', hi: 'दिन में कई बार' } },
];

const L = {
  title: { en: 'My dental history', ml: 'എന്റെ ദന്ത ചരിത്രം', hi: 'मेरा दंत इतिहास' },
  intro: { en: 'Tap your answers. Update them once each trimester.', ml: 'ഉത്തരങ്ങൾ തൊടുക. ഓരോ ത്രൈമാസത്തിലും ഒരിക്കൽ പുതുക്കുക.', hi: 'अपने जवाब चुनें। हर तिमाही में एक बार अपडेट करें।' },
  lastVisit: { en: 'Last visit', ml: 'അവസാന സന്ദർശനം', hi: 'पिछली जाँच' },
  lastCheckup: { en: 'Last dental check-up', ml: 'അവസാന ദന്ത പരിശോധന', hi: 'पिछली दंत जाँच' },
  dentistInformed: { en: 'My dentist knows I am pregnant', ml: 'ഞാൻ ഗർഭിണിയാണെന്ന് എന്റെ ദന്തഡോക്ടർക്ക് അറിയാം', hi: 'मेरे दंत चिकित्सक को पता है कि मैं गर्भवती हूँ' },
  symptoms: { en: 'Now (tap all that apply)', ml: 'ഇപ്പോൾ (ബാധകമായതെല്ലാം തൊടുക)', hi: 'अभी (जो लागू हों सब चुनें)' },
  past: { en: 'In the past', ml: 'മുമ്പ്', hi: 'पहले' },
  habits: { en: 'Habits', ml: 'ശീലങ്ങൾ', hi: 'आदतें' },
  brushing: { en: 'Brushing', ml: 'ബ്രഷിംഗ്', hi: 'ब्रश करना' },
  flossing: { en: 'Flossing', ml: 'ഫ്ലോസിംഗ്', hi: 'फ़्लॉस करना' },
  tobacco: { en: 'Smoking or chewing tobacco', ml: 'പുകവലി അല്ലെങ്കിൽ പുകയില ചവയ്ക്കൽ', hi: 'धूम्रपान या तंबाकू चबाना' },
  sugar: { en: 'Sugary snacks or drinks', ml: 'മധുരമുള്ള പലഹാരം / പാനീയം', hi: 'मीठे स्नैक्स या पेय' },
  planned: { en: 'Upcoming dental treatment (what, when)', ml: 'വരാനിരിക്കുന്ന ദന്ത ചികിത്സ (എന്ത്, എപ്പോൾ)', hi: 'आने वाला दंत इलाज (क्या, कब)' },
  notes: { en: 'Notes', ml: 'കുറിപ്പുകൾ', hi: 'नोट्स' },
  save: { en: 'Save', ml: 'സേവ് ചെയ്യുക', hi: 'सेव करें' },
  saved: { en: 'Saved on {date}', ml: '{date}-ന് സേവ് ചെയ്തു', hi: '{date} को सेव किया' },
  share: { en: 'Share with my dentist / doctor', ml: 'ദന്തഡോക്ടറുമായി / ഡോക്ടറുമായി പങ്കിടുക', hi: 'दंत चिकित्सक / डॉक्टर से साझा करें' },
  tips: { en: 'What to do', ml: 'ചെയ്യേണ്ടത്', hi: 'क्या करें' },
  none: { en: 'None', ml: 'ഒന്നുമില്ല', hi: 'कोई नहीं' },
};

// Gentle prompts from the answers. They point to a professional and never diagnose.
const TIPS: { when: (d: DentalRecord) => boolean; t: Tx }[] = [
  { when: (d) => d.lastCheckup === '>1y' || d.lastCheckup === 'never',
    t: { en: 'Book a dental check-up and tell the dentist you are pregnant.', ml: 'ദന്ത പരിശോധന ബുക്ക് ചെയ്യുക, ഗർഭിണിയാണെന്ന് ദന്തഡോക്ടറോട് പറയുക.', hi: 'दंत जाँच बुक करें और दंत चिकित्सक को बताएँ कि आप गर्भवती हैं।' } },
  { when: (d) => d.dentistInformed === 'no',
    t: { en: 'Tell your dentist you are pregnant.', ml: 'ഗർഭിണിയാണെന്ന് ദന്തഡോക്ടറോട് പറയുക.', hi: 'अपने दंत चिकित्सक को बताएँ कि आप गर्भवती हैं।' } },
  { when: (d) => d.symptoms.includes('bleeding_gums') || d.symptoms.includes('swollen_gums'),
    t: { en: 'Mention bleeding or swollen gums at your next dental visit.', ml: 'മോണയിലെ രക്തം / വീക്കം അടുത്ത ദന്ത സന്ദർശനത്തിൽ പറയുക.', hi: 'मसूड़ों से खून या सूजन के बारे में अगली दंत जाँच में बताएँ।' } },
  { when: (d) => ['toothache', 'loose_tooth', 'gum_lump'].some((s) => d.symptoms.includes(s)),
    t: { en: 'See a dentist soon about this.', ml: 'ഇതിനായി എത്രയും വേഗം ദന്തഡോക്ടറെ കാണുക.', hi: 'इसके लिए जल्दी दंत चिकित्सक को दिखाएँ।' } },
  { when: (d) => d.symptoms.includes('vomiting'),
    t: { en: 'After vomiting, rinse your mouth with water and wait a while before brushing.', ml: 'ഛർദ്ദിച്ച ശേഷം വെള്ളം കൊണ്ട് വായ കഴുകുക, ബ്രഷ് ചെയ്യാൻ അൽപ്പം കാത്തിരിക്കുക.', hi: 'उल्टी के बाद पानी से कुल्ला करें और ब्रश करने से पहले थोड़ा रुकें।' } },
  { when: (d) => d.tobacco === 'yes',
    t: { en: 'Ask your ASHA or doctor for help to stop tobacco.', ml: 'പുകയില നിർത്താൻ ആശാ പ്രവർത്തകയുടെയോ ഡോക്ടറുടെയോ സഹായം തേടുക.', hi: 'तंबाकू छोड़ने के लिए आशा या डॉक्टर से मदद लें।' } },
];
export const dentalTips = (d: DentalRecord) => TIPS.filter((r) => r.when(d)).map((r) => r.t);

/** Mother's dental history: one screen of quick taps, saved on the phone. */
export default function DentalHistoryScreen() {
  const tx = useTx();
  const x = useX();
  const [saved, setSaved] = usePersisted<DentalRecord>('dentalHistory', EMPTY);
  const [form, setForm] = useState<DentalRecord | null>(null);
  const d = form ?? saved;
  const set = <K extends keyof DentalRecord>(k: K, v: DentalRecord[K]) => setForm({ ...d, [k]: v });
  const toggle = (k: 'symptoms' | 'past', id: string) => set(k, d[k].includes(id) ? d[k].filter((s) => s !== id) : [...d[k], id]);

  const pick = (k: 'lastCheckup' | 'dentistInformed' | 'brushing' | 'flossing' | 'tobacco' | 'sugar', opts: Opt[]) => (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
      {opts.map((o) => <Chip key={o.id} label={tx(o.t)} active={d[k] === o.id} color={C.teal} onPress={() => set(k, d[k] === o.id ? null : o.id)} />)}
    </View>
  );
  const multi = (k: 'symptoms' | 'past', opts: Opt[]) => (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
      {opts.map((o) => <Chip key={o.id} label={tx(o.t)} active={d[k].includes(o.id)} color={C.teal} onPress={() => toggle(k, o.id)} />)}
    </View>
  );
  const label = (s: string) => <P style={{ color: C.ink, fontWeight: '600', marginTop: 4 }}>{s}</P>;

  const tips = dentalTips(saved);
  const summary = () => {
    const one = (opts: Opt[], id: string | null) => tx(opts.find((o) => o.id === id)?.t ?? { en: '–', ml: '–', hi: '–' });
    const many = (opts: Opt[], ids: string[]) => ids.length ? opts.filter((o) => ids.includes(o.id)).map((o) => tx(o.t)).join(', ') : tx(L.none);
    return [
      tx(L.title) + (saved.updatedAt ? ` (${saved.updatedAt})` : ''),
      `${tx(L.lastCheckup)}: ${one(LAST, saved.lastCheckup)}`,
      `${tx(L.dentistInformed)}: ${one(YES_NO, saved.dentistInformed)}`,
      `${tx(L.symptoms)}: ${many(SYMPTOMS, saved.symptoms)}`,
      `${tx(L.past)}: ${many(PAST, saved.past)}`,
      `${tx(L.brushing)}: ${one(BRUSH, saved.brushing)} · ${tx(L.flossing)}: ${one(FLOSS, saved.flossing)}`,
      `${tx(L.tobacco)}: ${one(YES_NO, saved.tobacco)} · ${tx(L.sugar)}: ${one(SUGAR, saved.sugar)}`,
      saved.plannedTreatment ? `${tx(L.planned)}: ${saved.plannedTreatment}` : '',
      saved.notes ? `${tx(L.notes)}: ${saved.notes}` : '',
    ].filter(Boolean).join('\n');
  };

  return (
    <View>
      <LayerTag label={x.layers.promotion} color={LAYER.promotion} />
      <H1>{tx(L.title)}</H1>
      <P style={{ marginBottom: 8 }}>{tx(L.intro)}</P>

      {tips.length > 0 && !form && (
        <Card style={{ backgroundColor: C.primarySoft, borderColor: C.primarySoft }}>
          <H2>{tx(L.tips)}</H2>
          {tips.map((t, i) => <P key={i}>• {tx(t)}</P>)}
        </Card>
      )}

      <Card>
        <H2>{tx(L.lastVisit)}</H2>
        {label(tx(L.lastCheckup))}{pick('lastCheckup', LAST)}
        {label(tx(L.dentistInformed))}{pick('dentistInformed', YES_NO)}
      </Card>
      <Card>
        <H2>{tx(L.symptoms)}</H2>
        {multi('symptoms', SYMPTOMS)}
      </Card>
      <Card>
        <H2>{tx(L.past)}</H2>
        {multi('past', PAST)}
      </Card>
      <Card>
        <H2>{tx(L.habits)}</H2>
        {label(tx(L.brushing))}{pick('brushing', BRUSH)}
        {label(tx(L.flossing))}{pick('flossing', FLOSS)}
        {label(tx(L.tobacco))}{pick('tobacco', YES_NO)}
        {label(tx(L.sugar))}{pick('sugar', SUGAR)}
      </Card>
      <Card>
        <Field label={tx(L.planned)} value={d.plannedTreatment} onChangeText={(v) => set('plannedTreatment', v)} />
        <Field label={tx(L.notes)} value={d.notes} onChangeText={(v) => set('notes', v)} multiline />
        <Button label={tx(L.save)} onPress={() => { setSaved({ ...d, updatedAt: todayKey() }); setForm(null); }} />
        {!form && saved.updatedAt && <P style={{ marginTop: 6 }}>{fill(tx(L.saved), { date: saved.updatedAt })}</P>}
        {saved.updatedAt && <Button label={tx(L.share)} kind="ghost" onPress={() => { Share.share({ message: summary() }).catch(() => {}); }} />}
      </Card>
    </View>
  );
}
