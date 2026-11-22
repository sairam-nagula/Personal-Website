export const experience = [
  {
    role: 'Digital Product Owner',
    org: 'Margaritaville at Sea',
    place: 'Orlando, FL',
    dates: 'Mar 2025 – Present',
    points: [
      'Built a daily Python/SQL ETL job that moves 20k+ rows/day of sales data from the ships’ Oracle-based systems into the revenue-management team’s pricing models.',
      'Run booking-engine inventory releases end to end (sailings, pricing, taxes, add-ons, deposit logic) and lead weekly meetings with the offshore dev team.',
      'Automated two afternoon-long manual jobs down to minutes, saving ~15 hours a week.',
    ],
  },
  {
    role: 'AI Systems Engineer Intern',
    org: 'Northrop Grumman',
    place: 'Orlando, FL',
    dates: 'Aug 2024 – Apr 2025',
    points: [
      'Built an in-house LLM system (Llama 3.1 70B on vLLM, NVIDIA A100s) with RAG over manuals, SOPs and maintenance history, which became the base of an agentic IoT platform for lab operations.',
      'Integrated 12 sensors and a LangGraph anomaly-detection layer (isolation forest + LSTM autoencoder) to flag failing equipment and schedule maintenance.',
      'Cut manual analysis time by ~50% and caught three silent sensor dropouts in the first month.',
    ],
  },
  {
    role: 'Software Development Intern',
    org: 'ChaTeck, Inc.',
    place: 'Tampa, FL',
    dates: 'Apr 2024 – Jun 2024',
    points: [
      'Automated validation of large transactional datasets with Python and SQL, cutting manual review by 30%.',
      'Designed and shipped client-facing B2B REST APIs with documentation and demos.',
    ],
  },
  {
    role: 'Co-Founder & Tech Lead',
    org: 'Engineering Without Borders',
    place: '',
    dates: 'Nov 2024 – Present',
    points: ['Designed a website that increased outreach by 50% and improved communications for 40+ members.'],
  },
  {
    role: 'Trainer & Barista',
    org: 'Starbucks Coffee Company',
    place: '',
    dates: 'Mar 2022 – Jan 2024',
    points: ['Trained new hires and kept service fast and friendly in a high-volume store.'],
  },
];

export const projects = [
  {
    title: 'AI Call Receptionist',
    year: '2026',
    text: 'Voice agent over Twilio Media Streams that answers in ~460 ms, books meetings through tool calls and texts confirmations. Barge-in support cuts off speech the moment a caller talks.',
    stack: ['Twilio', 'Deepgram', 'GPT-4.1-mini', 'ElevenLabs', 'FastAPI'],
    link: 'https://github.com/sairam-nagula',
  },
  {
    title: 'Alpaca Momentum Trading Bot',
    year: '2025 – Present',
    text: 'Intraday bot on 15-second candles with shared backtest/production signal code, running strategy combinations across three paper accounts with Slack recaps.',
    stack: ['Python', 'Alpaca API', 'WebSockets', 'pandas', 'SQLite'],
    link: 'https://github.com/sairam-nagula',
  },
  {
    title: 'FitAI',
    year: 'Mobile app',
    text: 'Fitness app with personalized workout recommendations and an AI chat coach.',
    stack: ['React Native', 'Firebase', 'OpenAI API'],
    link: 'https://github.com/sairam-nagula/FitAI',
  },
  {
    title: 'Three-Tier Distributed Website',
    year: 'Web',
    text: 'Marketplace simulation with secure authentication, deployed on Tomcat.',
    stack: ['Java', 'JSP', 'MySQL'],
    link: 'https://github.com/sairam-nagula',
  },
  {
    title: 'Multi-Threaded Bank Simulation',
    year: 'Systems',
    text: 'Real-time deposits, withdrawals and audits across multiple agents using synchronized threads.',
    stack: ['Java'],
    link: 'https://github.com/sairam-nagula/Simulator-with-Synchronized-Multi-Threaded-Operation-',
  },
  {
    title: 'E-Store Java GUI',
    year: 'Desktop',
    text: 'Store front with inventory management and real-time transaction handling.',
    stack: ['Java'],
    link: 'https://github.com/sairam-nagula/E-Store-Java-GUI',
  },
];

export const skills = [
  { group: 'Languages', items: ['Python', 'SQL', 'TypeScript', 'JavaScript', 'C++', 'Java', 'Bash'] },
  { group: 'AI & LLMs', items: ['LangGraph', 'LangChain', 'RAG', 'MCP', 'PyTorch', 'vLLM', 'Tool calling'] },
  { group: 'Data & Cloud', items: ['BigQuery', 'dbt', 'Airflow', 'PostgreSQL', 'Oracle', 'GCP', 'Docker'] },
  { group: 'Web', items: ['React', 'Tailwind CSS', 'Node.js', 'FastAPI', 'Vercel', 'REST APIs'] },
  { group: 'Tools', items: ['Git', 'GitHub Actions', 'Linux', 'Twilio', 'Postman'] },
];

export const education = [
  { school: 'Georgia Institute of Technology', degree: 'M.S. Computer Science, Machine Learning', dates: 'Aug 2026 – Dec 2028 (expected)' },
  { school: 'University of Central Florida', degree: 'B.S. Computer Science', dates: '2021 – 2025' },
];
