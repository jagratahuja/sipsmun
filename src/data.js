export const SITE_STAGE = 'A'; // 'A' | 'B' | 'C'

export const conference = {
  name: 'SIPS MUN 2026',
  theme: null,
  dates: '31 July 2026 – 1 August 2026',
  venue: 'Shah International School',
  instagram: 'https://instagram.com/sipsmun.2026_',
  instagramHandle: '@sipsmun.2026_',
  stats: [
    { value: 400, label: 'Expected Delegates', suffix: '+' },
    { value: 30,  label: 'Schools To Be Invited', suffix: '+' },
    { value: 5,   label: 'Committees',suffix: '' },
    { value: 2,   label: 'Days',      suffix: '' },
  ],
};

export const school = {
  name: 'Shah International School',
  website: 'https://shahinternationalschool.com/',
  address: 'Shah International School, Kanshi Ram Shah Marg, Paschim Marg, Next to Kendriya Vidyalaya, Ambica Vihar, Paschim Vihar, Delhi 110087',
  mapsUrl: 'https://maps.app.goo.gl/GoNZDtER55RnmSmg7',
};

export const partner = {
  name: 'Altior Group',
  website: 'https://altior.in',
  instagram: 'https://www.instagram.com/altiorgroup/',
};

export const conferenceContact = {
  email: null,
  phone: null,
};

export const privacyPolicy = [
  {
    title: 'Introduction',
    body: 'This Privacy Policy explains how SIPS MUN 2026 may collect, use, and protect information shared by delegates, schools, parents, faculty coordinators, and website visitors. The conference is hosted by Shah International School and powered by Altior Group.',
  },
  {
    title: 'Information Collection',
    body: 'The website may collect information that users voluntarily submit through future registration, enquiry, or brochure-related forms. This may include names, school details, contact information, delegate preferences, committee choices, and messages sent to the organising team. At this stage, official registration and form collection details are pending.',
  },
  {
    title: 'Information Usage',
    body: 'Information may be used to manage conference communication, registrations, delegate coordination, school outreach, event logistics, updates, and support requests. Information should only be used for SIPS MUN 2026 and directly related conference administration.',
  },
  {
    title: 'Third-Party Services',
    body: 'The website may link to third-party services such as Instagram, Google Maps, the Shah International School website, Altior Group links, Vercel Analytics, and Vercel Speed Insights. These services may process data according to their own privacy policies.',
  },
  {
    title: 'Data Security',
    body: 'Reasonable care should be taken to protect submitted conference information from unauthorised access, misuse, or disclosure. Final operational details for data storage, form handling, and registration management are still to be confirmed.',
  },
  {
    title: 'Contact Information',
    body: 'For privacy-related questions, visitors should use the official SIPS MUN contact details once published. Until then, conference updates are available through the official Instagram account and school channels.',
  },
  {
    title: 'Policy Updates',
    body: 'This policy may be updated as the brochure, registration process, contact information, and operational systems are finalised. The latest version will remain available on this page.',
  },
];

export const committees = [
  {
    id: 'unga',
    short: 'UNGA',
    full: 'United Nations General Assembly',
    classTag: null,
    audience: null,
    bilingual: false,
    agenda: null,
  },
  {
    id: 'uncsw',
    short: 'UNCSW',
    full: 'United Nations Commission on the Status of Women',
    classTag: null,
    audience: null,
    bilingual: false,
    agenda: null,
  },
  {
    id: 'aippm',
    short: 'AIPPM',
    full: 'All India Political Parties Meet',
    classTag: null,
    audience: null,
    bilingual: true,
    agenda: null,
  },
  {
    id: 'unep',
    short: 'UNEP',
    full: 'United Nations Environment Programme',
    classTag: null,
    audience: 'Class 6–8',
    bilingual: false,
    agenda: null,
  },
  {
    id: 'press',
    short: 'IP',
    full: 'International Press',
    classTag: null,
    audience: null,
    bilingual: false,
    agenda: null,
    categories: ['Journalism', 'Photography', 'Caricature'],
  },
];

export const secretariat = {
  core: [
    { initials: 'TS', name: 'Tathagat Singh',    title: 'Secretary General' },
    { initials: 'JA', name: 'Jagrat Ahuja',       title: 'Director General' },
    { initials: 'IK', name: 'Ishveen Kaur',       title: 'Deputy Secretary General' },
    { initials: 'SM', name: 'Siya Mittal',        title: 'Deputy Director General' },
    { initials: 'NK', name: 'Naitik Khandelwal',  title: 'Chief of Staff' },
  ],
  heads: [
    { initials: 'MB', name: 'Manasvi Banga',   title: 'Head of Executive Board Affairs' },
    { initials: 'HJ', name: 'Himanshi Jangid', title: 'Head of Delegate Affairs' },
    { initials: 'AP', name: 'Aarav Pahalwan',  title: 'Head of Logistics' },
    { initials: 'IS', name: 'Ishaan Shah',     title: 'Head of Social Media' },
    { initials: 'AG', name: 'Ayush Gulati',    title: 'Head of Organizing Committee' },
  ],
  usgs: [
    { initials: 'AG', name: 'Anaya Gulati',    title: 'USG of EB Affairs' },
    { initials: 'SV', name: 'S. Venkatraman',  title: 'USG of Delegate Affairs' },
    { initials: 'VS', name: 'Varsha Singh',    title: 'USG of Logistics' },
    { initials: 'AK', name: 'Asees Kaur',      title: 'USG of Social Media' },
    { initials: 'D',  name: 'Deepika',         title: 'USG of Organizing Committee' },
  ],
};

export const timeline = [
  { label: 'Brochure Release',   date: 'Coming Soon',    status: 'upcoming', accent: '#6E1D19' },
  { label: 'Applications Open',  date: 'Coming Soon',    status: 'upcoming', accent: '#8B2420' },
  { label: 'Conference Day 1',   date: '31 July 2026',  status: 'upcoming', accent: '#511E42' },
  { label: 'Conference Day 2',   date: '1 August 2026', status: 'upcoming', accent: '#F4AD12' },
];
