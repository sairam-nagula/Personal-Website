// One place to edit contact info, prices and availability.
export const site = {
  name: 'Sai Nagula',
  url: 'https://sairamnagula.com',
  email: 'sairamnagulaharshit@gmail.com',
  phone: '(210) 619-9349',
  phoneHref: '+12106199349',
  location: 'Orlando, FL',
  serviceArea: 'Sanford, Lake Mary & all of Central Florida',
  availability: 'Taking 2 new local projects this month',
  replyTime: 'within 24 hours',
  linkedin: 'https://www.linkedin.com/in/sairamnagula',
  github: 'https://github.com/sairam-nagula',
  // Optional: paste a Formspree (or similar) endpoint to receive form posts by email.
  // Leave empty and the form opens the visitor's email app instead.
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || '',
};

export const credentials = [
  { label: 'AI Systems Engineer', org: 'Northrop Grumman' },
  { label: 'Digital Product Analyst', org: 'a Florida cruise line' },
  { label: 'B.S. Computer Science', org: 'UCF' },
  { label: 'M.S. Computer Science (ML)', org: 'Georgia Tech, in progress' },
];

export const services = [
  {
    id: 'websites',
    color: 'coral',
    title: 'Websites',
    price: 'From $1,000',
    priceNote: 'one-time',
    pitch: 'A fast, custom site that makes your phone ring, not a template that looks like everyone else’s.',
    points: [
      'Custom design, built for phones first',
      'Fast: 90+ Google speed score',
      'Google-ready: SEO basics + Business Profile setup',
      'Contact and booking forms straight to your inbox',
    ],
    addon: 'Care plan $75/mo: hosting, backups, updates and small edits',
  },
  {
    id: 'ads',
    color: 'lilac',
    title: 'Google & Facebook Ads',
    price: 'From $400/mo',
    priceNote: '+ your ad budget',
    pitch: 'Ads that bring in calls and bookings, with every lead tracked so you know what your money did.',
    points: [
      'Campaign setup and call/form tracking',
      'Landing pages built to turn clicks into customers',
      'Monthly report in plain English',
      'Month-to-month, cancel anytime',
    ],
    addon: 'Start small, then scale only what works',
  },
  {
    id: 'automations',
    color: 'mint',
    title: 'Custom Tools & Automations',
    price: 'From $500',
    priceNote: 'per project',
    pitch: 'Cut the busywork. Let software handle the repetitive stuff so you can run your business.',
    points: [
      'Branded invoices, quotes and emails that fill themselves in',
      'Booking reminders and customer follow-ups',
      'AI phone receptionist for missed and after-hours calls',
      'Connect the apps you already use',
    ],
    addon: 'Built by an engineer, not stitched together with plugins',
  },
];

export const builds = [
  {
    tag: 'AI · Phone',
    title: 'AI phone receptionist',
    result: '~0.46s response time',
    text: 'Answers calls, books appointments on Google Calendar and texts confirmations. Trained on a plumbing company’s own playbook for after-hours calls.',
    stack: ['Twilio', 'GPT', 'ElevenLabs', 'FastAPI'],
  },
  {
    tag: 'Automation',
    title: 'Busywork → minutes',
    result: '~15 hrs/week saved',
    text: 'Replaced two afternoon-long manual jobs (product setup and voyage creation) with automations for a cruise line team.',
    stack: ['Python', 'APIs', 'SQL'],
  },
  {
    tag: 'Data',
    title: 'Daily sales pipeline',
    result: '20k+ rows a day',
    text: 'A daily pipeline that feeds onboard sales data into pricing models, with error alerts and reports managers actually use.',
    stack: ['Python', 'SQL', 'Oracle', 'BigQuery'],
  },
];

export const promises = [
  { title: 'You own everything', text: 'Your domain, code, accounts and content are in your name. If we stop working together, you keep it all.' },
  { title: 'Fixed prices', text: 'You get a clear quote before any work starts. No surprise bills, no hourly meter running.' },
  { title: '30 days of free fixes', text: 'After launch, anything that isn’t right gets fixed. No extra charge.' },
  { title: 'No long contracts', text: 'Ads and care plans are month-to-month. Stay because it works, not because you have to.' },
  { title: 'Plain English', text: 'No jargon. You’ll always know what I’m doing, why, and what it costs.' },
  { title: 'You talk to me', text: 'No account managers, no outsourcing. I reply within 24 hours.' },
];

export const steps = [
  { title: 'Free 15-min call', text: 'Tell me about your business and goals. I’ll tell you honestly if I can help.' },
  { title: 'Plan & fixed quote', text: 'Within 2 days you get a simple plan, a fixed price and a timeline.' },
  { title: 'Design & build', text: 'You see progress every week and give feedback. Most sites launch in 2–3 weeks.' },
  { title: 'Launch & grow', text: 'I set up Google, tracking and analytics, then keep improving what brings in customers.' },
];

export const faqs = [
  {
    q: 'How much does a website cost?',
    a: 'Most small-business sites land between $1,000 and $2,500 depending on pages and features. You get a fixed quote before anything starts.',
  },
  { q: 'How long does it take?', a: 'Most sites launch in 2–3 weeks. Ads can be live within a week of our first call.' },
  {
    q: 'Do I own my website?',
    a: 'Yes. Your domain, code, accounts and content are all in your name. No lock-in, ever.',
  },
  {
    q: 'I already have a Wix or Squarespace site. Can you help?',
    a: 'Yes. Sometimes a few fixes are enough; sometimes moving to something faster pays off. I’ll tell you honestly which one makes sense.',
  },
  {
    q: 'How much should I spend on ads?',
    a: 'Many local businesses start with a few hundred dollars a month. We start small, track every call and form, and only scale what works.',
  },
  {
    q: 'Do you only work in Orlando?',
    a: 'I’m based in Orlando and happy to meet in person anywhere in Central Florida. I also work remotely with businesses across Florida.',
  },
  {
    q: 'What does the care plan include?',
    a: 'Hosting, security updates, backups and small content edits each month, so your site stays fast and up to date.',
  },
];
