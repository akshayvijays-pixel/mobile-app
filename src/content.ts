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
  { id: 'jawed2025', cite: 'Jawed STM et al. Understanding the link between hormonal changes and gingival health in women: a review. Cureus. 2025;17(6):e85270.', doi: '10.7759/cureus.85270' },
];

export type Tip = { title: string; body: string; sources: string[] };

export const TRIMESTERS: { n: 1 | 2 | 3; label: string; weeks: string; focus: string; tips: Tip[] }[] = [
  {
    n: 1, label: 'First trimester', weeks: 'Weeks 1–13',
    focus: 'Tell your dentist you are pregnant and protect your teeth from morning sickness.',
    tips: [
      { title: 'Book a check-up now', body: 'Routine dental care is safe and recommended at any stage of pregnancy. Let your dentist know you are pregnant and which medicines or vitamins you take.', sources: ['steinberg2013'] },
      { title: 'After vomiting, rinse first', body: 'Stomach acid softens enamel. Rinse with water, or a teaspoon of baking soda in a cup of water, and wait about 30 minutes before brushing.', sources: ['steinberg2013'] },
      { title: 'If brushing makes you gag', body: 'Try a small-headed soft brush, a mild-flavoured fluoride toothpaste, and brushing slowly with your head tilted forward.', sources: ['steinberg2013'] },
      { title: 'Expect gums to react', body: 'Rising oestrogen and progesterone make gums react more strongly to plaque, so bleeding when brushing is common. Keep brushing gently — do not stop.', sources: ['wu2015', 'jawed2025'] },
    ],
  },
  {
    n: 2, label: 'Second trimester', weeks: 'Weeks 14–27',
    focus: 'Usually the most comfortable time for cleanings and any treatment you need.',
    tips: [
      { title: 'Good time for treatment', body: 'Cleanings, fillings and other needed treatment are commonly scheduled now, when nausea has often eased and lying back is still comfortable.', sources: ['steinberg2013'] },
      { title: 'Gum inflammation rises', body: 'Studies find bleeding gums become more common as pregnancy goes on. Brush twice a day with fluoride toothpaste and clean between teeth daily.', sources: ['chen2022', 'wu2015'] },
      { title: 'A lump on the gum?', body: 'Some women develop a red, soft swelling on the gum ("pregnancy epulis"). It is usually harmless and often shrinks after birth, but show it to your dentist.', sources: ['jawed2025'] },
      { title: 'Snack smart', body: 'Frequent sugary snacks and drinks feed decay. Choose water, milk, yoghurt, cheese, fruit and vegetables between meals.', sources: ['steinberg2013'] },
    ],
  },
  {
    n: 3, label: 'Third trimester', weeks: 'Weeks 28–40',
    focus: 'Keep gums healthy and plan your own and your baby\'s oral care after birth.',
    tips: [
      { title: 'Keep flossing', body: 'Gum bleeding is often at its peak now. Daily cleaning between teeth helps calm it.', sources: ['chen2022'] },
      { title: 'Comfort in the chair', body: 'Ask for short appointments, a more upright position, and a small pillow under your right hip if lying back makes you dizzy.', sources: ['steinberg2013'] },
      { title: 'Treatment can still go ahead', body: 'Needed or urgent dental treatment should not be put off because of pregnancy. Untreated infection carries its own risks.', sources: ['steinberg2013', 'aliabadi2022'] },
      { title: 'Plan after birth', body: 'Book a check-up for yourself a few months after delivery. Your own healthy mouth helps protect your baby from decay-causing germs.', sources: ['steinberg2013'] },
    ],
  },
];

export type Faq = { q: string; a: string; myth?: boolean; sources: string[] };

export const FAQ: Faq[] = [
  { q: 'Is it safe to see the dentist while pregnant?', a: 'Yes. A US national consensus statement says routine dental care is safe and important throughout pregnancy. Delaying needed care can be riskier than treatment.', sources: ['steinberg2013'] },
  { q: 'Is a numbing injection (local anaesthetic) safe?', a: 'Evidence is reassuring. A cohort study of 210 pregnancies exposed to dental local anaesthetics, half in the first trimester, found no increase in birth defects, miscarriage or low birth weight.', sources: ['hagai2015'] },
  { q: 'Can I have dental X-rays?', a: 'Yes, when your dentist needs them to diagnose a problem. Dental X-rays use a very small dose aimed at the mouth, and a lead apron and thyroid collar add protection.', sources: ['steinberg2013', 'hagai2015'] },
  { q: 'Are antibiotics for a tooth infection OK?', a: 'Many commonly used dental antibiotics can be used in pregnancy. Some, such as tetracyclines, are avoided. Your dentist or doctor will choose a suitable one.', sources: ['aliabadi2022'] },
  { q: '"The baby takes calcium from my teeth."', myth: true, a: 'Myth. Your teeth do not lose calcium to the baby. Changes in your mouth come from hormones, diet, and acid from vomiting — all manageable.', sources: ['kamalabadi2023'] },
  { q: '"You lose a tooth for every baby."', myth: true, a: 'Myth. With brushing, cleaning between teeth and dental visits, pregnancy does not have to cost you a tooth.', sources: ['kamalabadi2023'] },
  { q: 'Does gum disease cause preterm birth?', a: 'The evidence is mixed. Gum treatment in pregnancy is safe and improves your gum health, but high-quality trials have not shown that it prevents preterm birth or low birth weight.', sources: ['montoya2024', 'xu2025'] },
  { q: 'Why do my gums bleed more now?', a: 'Pregnancy hormones increase blood flow and make gums react more strongly to plaque. Gentle, thorough brushing and daily flossing usually help.', sources: ['wu2015', 'chen2022'] },
];

export const RED_FLAGS = [
  'Swelling of the face, jaw or under the tongue',
  'Tooth pain with fever',
  'Severe pain that stops you eating or sleeping',
  'Gum bleeding that will not stop',
  'Difficulty swallowing or breathing — call emergency services',
];

export const VISIT_PLAN = [
  { when: 'As soon as you know you are pregnant', what: 'Check-up and cleaning; tell the dentist your due date and medicines.' },
  { when: 'Second trimester', what: 'Ideal window for fillings or other planned treatment.' },
  { when: 'Third trimester', what: 'Short visit if needed; urgent care should never wait.' },
  { when: 'A few months after birth', what: 'Your postpartum check-up.' },
];

export const DENTIST_QUESTIONS = [
  'Are my gums healthy, or is there any gum disease?',
  'Do I need any treatment, and when is the best time?',
  'Which toothpaste and mouthwash should I use?',
  'How should I protect my teeth if I am vomiting?',
  'When should my baby first see a dentist?',
];

export const sourceById = (id: string) => SOURCES.find((s) => s.id === id);
