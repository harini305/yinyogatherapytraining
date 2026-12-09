// Structured content for the site. Text comes verbatim from the source site (docs/source-audit/content),
// via the generated site.json. Only arrangement and trimming happen here.
import site from './site.json';

const txt = (b) => Object.values(b)[0];
const paras = (blocks) => blocks.filter((b) => b.p).map((b) => b.p);

export const CONTACT = {
  org: 'The Body-Mind-Soul Centre',
  email: 'yinyogatherapytraining@gmail.com',
  whatsapp: '+91 77980 51519',
  whatsappLink: 'https://wa.me/917798051519',
  facebook: 'https://www.facebook.com/yinyogatherapytraining/',
  instagram: 'https://www.instagram.com/yinyogatherapy/',
  youtube: 'https://www.youtube.com/channel/UCXwI6lOc3XJbbRcA96DCjSA',
  yogaAlliance: 'https://www.yogaalliance.org/SchoolPublicProfile?sid=14619&lid=17919',
};

export const NAV = [
  { href: '/trainings', label: 'Trainings' },
  { href: '/about', label: 'About' },
  { href: '/venues', label: 'Venues' },
  { href: '/contact', label: 'Contact' },
];

/* ---------------- venues ---------------- */
const V = site.venues;
const vp = (slug, idx) => idx.map((i) => paras(V[slug])[i]).filter(Boolean);

export const VENUES = [
  {
    key: 'nalanda', name: 'Nalanda Retreat Goa India', short: 'Nalanda Retreat', place: 'Mandrem, Goa, India',
    image: 'venue-nalanda', video: { id: '4IFYw9_15Jk', title: 'Nalanda Retreat Center, Mandrem, Goa' },
    text: vp('nalanda-retreat-goa-india', [0, 3, 5]), travel: vp('nalanda-retreat-goa-india', [7])[0],
    gallery: ['hero-goa', 'venue-nalanda', ...[3, 4, 5, 6, 7, 8].map((n) => `g-nalanda-${n}`)],
  },
  {
    key: 'garden-villas', name: 'Garden Villas Bali', short: 'Garden Villas', place: 'Central Bali, Indonesia',
    image: 'venue-garden-villas', video: { id: 'O8h3EnG1N1o', title: 'Love and Peace' },
    text: vp('garden-villas-bali', [0, 5, 6]), travel: vp('garden-villas-bali', [7])[0],
    gallery: [...[1, 2, 3, 4, 5, 6, 7].map((n) => `g-garden-${n}`), 'venue-garden-villas'],
  },
  {
    key: 'amrtasiddhi', name: 'Amrtasiddhi Ayurveda Hub Ubud Bali', short: 'Amrtasiddhi Ayurveda Hub', place: 'Ubud, Bali, Indonesia',
    image: 'venue-amrtasiddhi', video: { id: 'qQ-pLdRZtq0', title: 'Authentic Ayurveda in Bali - A Short Tour' },
    text: vp('amrtasiddhi-ayurveda-hub-ubud-bali', [0, 4, 5]), travel: vp('amrtasiddhi-ayurveda-hub-ubud-bali', [6])[0],
    gallery: [...[1, 2, 3, 4, 5, 6, 7].map((n) => `g-amrta-${n}`), 'focus-ayurveda'],
  },
  {
    key: 'sanctuary', name: 'The Sanctuary Koh Phangan Island Thailand', short: 'The Sanctuary', place: 'Haad Tien Beach, Koh Phangan, Thailand',
    image: 'venue-sanctuary', video: { id: 'u8UfleGO2Ew', title: 'There is magic in the rhythm' },
    text: vp('the-sanctuary-koh-phangan-island-thailand', [0, 2, 5]), travel: vp('the-sanctuary-koh-phangan-island-thailand', [8])[0],
    gallery: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `g-sanctuary-${n}`),
  },
  {
    key: 'ksl', name: 'KSL Resort - Kommune Sri Lanka', short: 'KSL Resort', place: 'Kalpitiya, Sri Lanka',
    image: 'venue-ksl', video: { id: 'Qkw6dbve4wk', title: 'Kalpitiya – Sri Lanka’s Hidden Coastal Paradise' },
    text: vp('ksl-resort-kommune-sri-lanka', [0, 3, 5]), travel: vp('ksl-resort-kommune-sri-lanka', [8])[0],
    gallery: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `g-ksl-${n}`),
  },
];
export const venueBy = Object.fromEntries(VENUES.map((v) => [v.key, v]));

/* ---------------- focus areas ---------------- */
const H3 = site.yytH3;
const firstP = (h) => paras(H3[h] || [])[0] || '';
export const FOCUS = [
  { key: 'therapy', label: 'Yin Therapy Immersion', short: 'Yin Yoga Therapy', image: 'focus-therapy', text: firstP('Yin Therapy Immersion') },
  { key: 'acuyin', filter: 'therapy', label: 'AcuYin & Traditional Chinese Medicine', short: 'AcuYin', image: 'focus-acuyin', text: firstP('AcuYin & Traditional Chinese Medicine') },
  { key: 'aromayin', label: 'AromaYin & Essential Oils', short: 'AromaYin', image: 'focus-aromayin', text: firstP('AromaYin & Essential Oils') },
  { key: 'nidra', label: 'Yin, Yoga Nidra & Nervous System Rewire', short: 'Yoga Nidra', image: 'focus-nidra', text: firstP('Yin, Yoga Nidra & Nervous System Rewire') },
  { key: 'sound', label: 'Yin & Sound Healing & Ceremony Facilitation', short: 'Sound & Cacao', image: 'focus-sound', text: firstP('Yin & Sound Healing & Ceremony Facilitation') },
  { key: 'meditation', label: 'Yin & Meditation', short: 'Meditation', image: 'focus-meditation', text: firstP('Yin & Meditation') },
  { key: 'ayurveda', label: 'Yin & Ayurveda', short: 'Ayurveda', image: 'focus-ayurveda', text: firstP('Yin & Ayurveda') },
  { key: 'breathwork', label: 'Yin & Breathwork', short: 'Breathwork', image: 'focus-breathwork', text: firstP('Yin & Breathwork') },
  { key: 'bodywork', label: 'Yin & Touch / Bodywork', short: 'Bodywork', image: 'focus-bodywork', text: firstP('Yin & Touch / Bodywork') },
];
export const FILTER_FOCUS = FOCUS.filter((f) => !f.filter); // focus areas that have dates

/* ---------------- programs ---------------- */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function dateRange(start, end) {
  const [sy, sm, sd] = start.split('-').map(Number);
  const [ey, em, ed] = end.split('-').map(Number);
  const s = `${MONTHS[sm - 1]} ${sd}`;
  return sy === ey ? `${s} – ${MONTHS[em - 1]} ${ed}, ${ey}` : `${s}, ${sy} – ${MONTHS[em - 1]} ${ed}, ${ey}`;
}
const FOCUS_IMG = Object.fromEntries(FOCUS.map((f) => [f.key, f.image]));
export const PROGRAMS = site.programs.map((p) => ({
  ...p,
  range: dateRange(p.start, p.end),
  length: `${p.hours} hour / ${p.weeks} week${p.weeks > 1 ? 's' : ''}`,
  venueName: venueBy[p.venue].name,
  image: FOCUS_IMG[p.focus],
}));
export const LENGTHS = [
  { key: 65, label: '65 hours, 1 week' },
  { key: 100, label: '100 hours, 2 weeks' },
  { key: 200, label: '200 hours, 3 weeks' },
];
export const BUILD_DATE = '2026-12-09';
export const upcoming = (today = BUILD_DATE) => PROGRAMS.filter((p) => p.end >= today);

export const CURRICULUM = site.curriculum.map((c, i) => ({
  ...c,
  image: ['teacher-kneeling', 'deck-practice', 'teacher-board', 'candle-room', 'sea-meditation', 'circle-seated', 'bodywork-assist', 'forest-class'][i],
}));
export const ONLINE = site.online;

/* ---------------- method / about ---------------- */
export const PILLARS = Object.entries(H3)
  .filter(([h]) => /^\d\. /.test(h))
  .map(([h, body], i) => ({
    title: h.replace(/^\d\. /, ''),
    text: paras(body).join(' '),
    image: ['teacher-kneeling', 'forest-class', 'shore-sunset', 'candle-room', 'sea-meditation', 'circle-seated', 'focus-ayurveda', 'deck-circle'][i],
  }));
// Pillar 8's heading block also holds the next section's text; keep only its own first paragraph.
PILLARS[7].text = paras(H3['8. Heart, Connection & Community'])[0];
PILLARS[6].text = paras(H3['7. Complementary Healing Arts']).slice(0, 2).join(' ');

export const YYT = site.yyt;
export const HOME = site.home;
export const ABOUT = site.about;

const TEAM_ORDER = [
  ['alexandra-denkinger-m-d-acu', 'Alexandra Denkinger', 'team-alexandra'],
  ['jenny-stark', 'Jenny Stark', 'team-jenny'],
  ['manuela-sauter', 'Manuela Sauter', 'team-manuela'],
  ['tina-bartle', 'Tina Bärtle', 'team-tina'],
  ['wendy-stoelman-2', 'Wendy Stoelman', 'team-wendy'],
  ['anneliese-piers', 'Anneliese Piers', 'team-anneliese'],
  ['dr-renuka-yadav', 'Dr. Renuka Yadav', 'team-renuka'],
  ['dr-sujatha-kekada', 'Dr. Sujatha Kekada', 'team-sujatha'],
  ['lidwina-santosa', 'Lidwina Santosa', 'team-lidwina'],
  ['jay-aman-sethi', 'Jay Aman Sethi', 'team-jay'],
];
export const TEAM = TEAM_ORDER.map(([slug, name, image]) => {
  const blocks = site.team[slug].map(txt);
  const bio = blocks.slice(3).filter((t) => t.length > 60);
  return { slug, name, image, role: site.teamRoles[name] || blocks[2], bio };
});

export const VALUES_QUOTE = paras(ABOUT['Our Core Values'] || [])[0];
export const VALUES_NOTE = paras(ABOUT['Our Core Values'] || []).find((t) => t.startsWith('We have embedded'));
export const VALUES = paras(ABOUT['Our Core Values'] || [])
  .flatMap((t) => t.split('\n'))
  .map((t) => t.trim())
  .filter((t) => t.includes(' – ') && t === t.toUpperCase())
  .map((t) => {
    const [name, line] = t.split(' – ');
    const cap = (s) => s.charAt(0) + s.slice(1).toLowerCase();
    return { name: name.split(' ').map((w) => (w === '&' ? '&' : cap(w))).join(' '), line: cap(line).replace(/\bi\b/g, 'I') };
  });

/* ---------------- reviews ---------------- */
const REVIEW_LIMIT = { 'Christian Kearns': 1 };
export const REVIEWS = site.reviews
  .filter((r) => r.name !== 'Julia Bosold') // German-language review; the site is English only
  .map((r) => ({
    name: r.name.replace('Μaria', 'Maria'),
    // emoji are dropped from display (decorative only); the wording stays verbatim
    text: r.text.slice(0, REVIEW_LIMIT[r.name] || r.text.length).map((t) => t.replace(/[☀-➿\u{1F000}-\u{1FAFF}️]/gu, '').replace(/ +([.,!])/g, '$1').trim()),
  }));

export const TESTIMONIAL_VIDEOS = [
  ['uoMgrNSJKr4', 'Bodywork & Yin Review'],
  ['7N8xYOlLcRY', 'Yin Yoga & Sound Healing Experience'],
  ['rHPSb2JC3iM', 'Sharing the love for Yin'],
  ['Vr-dXmApx3w', 'Laerke about her 200-hrs course in Bali'],
  ['A1-ie2LzGlY', 'Yin Yoga Love from Josie'],
  ['g-aMfFxqHLQ', 'Chris on Mandrem Beach, Goa, India'],
  ['n_QKsmrQfrs', 'Laura about her Yinspiration'],
  ['pxZvD0ojq7g', 'Nikki about her training experience'],
  ['5Pv1mfz-h3s', 'Much love to Abby in Bali'],
  ['ZK5r-nuktRY', 'Much love to Joanne for her inspiring words'],
  ['5nLI3fz_SC4', 'Yin & Sound in Goa'],
  ['GOY0CTuNrC0', 'A hello from Max in Bali'],
].map(([id, title]) => ({ id, title }));

/* ---------------- FAQ ---------------- */
const FAQ_GROUPS = [
  ['The training', ['For who is our program?', 'What to expect?', 'What not to expect', 'How experienced do I need to be to start the training?', 'Which program is right for you?', 'What is the difference between the 100-hour and 200-hour Yin Yoga Therapy concept?', 'I’d like to join the longer 3-week version of a program, but I am not interested in the Yoga Alliance RYT 200 credential and online modules.', 'Will I be able to teach classes after my teacher training?', 'Our trauma-aware approach in Yin Yoga', 'About “Therapy”']],
  ['Travel & daily life', ['How does a typical day look like?', 'First & last day timings for your travel planning', 'Managing your tropical travel expectations', 'What do I need to bring to my teacher training?', 'Booking a shared room', 'I have special dietary needs (gluten-free, vegan, vegetarian, allergy)', 'Vegan meal choices and the concept of Ahimsa', 'Visa regulations', 'About bringing your own yoga mat']],
  ['Certification & payment', ['300-hour Yoga Alliance program', 'The 700-hour Yin Yoga Therapy™ Professional Diploma', 'How can I pay part of the training fee now and the other part later?', 'What is your payment policy?', 'Book recommendation / Manual / To prepare for your training beforehand', 'Important note about your study material']],
];
const faqBy = Object.fromEntries(site.faq.map((f) => [f.q, f.a]));
export const FAQ = FAQ_GROUPS.map(([group, qs]) => ({
  group,
  items: qs.filter((q) => faqBy[q]).map((q) => ({ q, a: faqBy[q].filter((b) => !(b.p && /^Read more about/.test(b.p))) })),
}));
export const TRAVEL_NOTE = faqBy['Managing your tropical travel expectations'].map(txt);

/* ---------------- policies ---------------- */
export const POLICIES = [
  ['privacy', 'Privacy', 'privacy-policy'],
  ['terms', 'Terms & Conditions', 'terms-conditions'],
  ['refund', 'Tuition & Refund', 'tuition-and-refund-policy'],
  ['attendance', 'Attendance', 'attendance-policy'],
  ['conduct', 'Code of Conduct', 'code-of-conduct'],
  ['harassment', 'Anti-Harassment', 'anti-harassment-policy'],
  ['cookies', 'Cookies', 'cookie-policy-eu'],
].map(([key, label, src]) => ({ key, label, blocks: site.policies[src].slice(1) }));
