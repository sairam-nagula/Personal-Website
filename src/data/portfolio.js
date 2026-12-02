// Employer names are left out on purpose. The page shows a blurred
// placeholder instead, so the names are not in the page source either.
// Only the student club keeps its name.
export const experience = [
  {
    role: 'Digital Product Analyst',
    place: 'Orlando, FL',
    dates: 'Mar 2025 – Present',
    points: [
      'Built a daily Python/SQL ETL job that moves 20k+ rows of ship sales data a day from Oracle-based systems into the revenue-management team’s pricing models, part of centralizing customer, sales and finance data for executive reporting.',
      'Run booking-engine inventory releases end to end (sailings, pricing, taxes, add-ons, deposit logic) and lead weekly meetings with the offshore dev team.',
      'Releases timed ahead of weekend marketing pushes average about $60K gross revenue per weekend; last-minute sales logic I added in the CRM raised gross revenue about 10% on targeted sailings.',
      'Automated two afternoon-long manual jobs (CRM product setup, new-voyage creation) down to minutes, saving about 15 hours a week.',
    ],
  },
  {
    role: 'AI Systems Engineer Intern',
    place: 'Orlando, FL',
    dates: 'Aug 2024 – Apr 2025',
    points: [
      'Built an NDA-protected LLM system fully in house (Llama 3.1 70B on vLLM, NVIDIA A100s) with RAG over machinery manuals, SOPs and maintenance history. Owned it from requirements and stakeholder demos to handoff; it became the foundation of an agentic IoT platform for lab operations.',
      'Integrated 12 sensors and a LangGraph anomaly-detection layer (isolation forest + LSTM autoencoder) to score failing equipment and schedule maintenance before further wear.',
      'Wrote the React operator dashboard with emergency overrides, plus drift and data-quality monitors that caught three silent sensor dropouts in the first month. Manual analysis time dropped an estimated 50%.',
    ],
  },
  {
    role: 'Software Development Intern',
    place: 'Tampa, FL',
    dates: 'Apr 2024 – Jun 2024',
    points: [
      'Automated validation of large transactional datasets for client financial reporting with Python and SQL, cutting manual review 30%.',
      'Designed and shipped client-facing B2B REST APIs (schemas, versioning, error handling) with documentation and demos.',
    ],
  },
  {
    role: 'Co-Founder & Tech Lead',
    org: 'Engineering Without Borders, UCF (student-run club)',
    place: '',
    dates: 'Nov 2024 – Dec 2025',
    points: ['Designed a website that increased outreach by 50% and improved communications for 40+ members.'],
  },
];

export const projects = [
  {
    title: 'AI Call Receptionist',
    year: '2026',
    text: 'Voice agent over Twilio Media Streams that answers in ~460 ms, books meetings on the owner’s calendar through an LLM tool call and texts confirmations to both sides. Barge-in cuts off its speech the moment a caller talks.',
    stack: ['Twilio', 'Deepgram', 'GPT-4.1-mini', 'ElevenLabs', 'FastAPI', 'Google Calendar'],
    link: 'https://github.com/sairam-nagula',
  },
  {
    title: 'Alpaca Momentum Trading Bot',
    year: '2025 – Present',
    text: 'Intraday bot on 15-second candles with shared backtest/production signal code and random-window backtests. Runs momentum, RSI and VWAP strategy combinations across three paper accounts, with an agent posting hourly and daily recaps to Slack.',
    stack: ['Python', 'Alpaca API', 'WebSockets', 'pandas', 'SQLite', 'Azure Pipelines', 'OpenClaw', 'Slack'],
    link: 'https://github.com/sairam-nagula',
  },
  {
    title: 'Twitter Options-Flow Trader',
    year: '2026',
    text: 'Reads unusual options-flow alerts off X, OCRs the flow card in each post, and paper-trades the ones that pass a conviction check and risk gate on Alpaca, with automatic exits. A shadow scorecard tests whether the account is worth following.',
    stack: ['Python', 'X API', 'Alpaca API', 'Apple Vision OCR', 'Tesseract', 'SQLite'],
    link: 'https://github.com/sairam-nagula/twitter-trader',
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
];

// Mirrors the Technical Skills section of the resume.
export const skills = [
  { group: 'Languages', items: ['Python', 'SQL', 'C++', 'TypeScript', 'Bash', 'Java'] },
  { group: 'LLM Systems', items: ['LangGraph', 'LangChain', 'RAG', 'Tool calling', 'Structured outputs', 'MCP'] },
  {
    group: 'Evaluation & Observability',
    items: ['RAGAS', 'LLM-as-judge', 'Golden datasets', 'CI regression gates', 'Langfuse', 'OpenTelemetry', 'Guardrails'],
  },
  {
    group: 'ML & Inference',
    items: ['PyTorch', 'vLLM', 'SGLang', 'TensorRT-LLM', 'Triton Inference Server', 'AWQ / GPTQ / FP8', 'CUDA graphs', 'Nsight Systems'],
  },
  {
    group: 'Data & Infrastructure',
    items: ['BigQuery', 'dbt', 'Airflow', 'PostgreSQL', 'Oracle', 'FastAPI', 'React', 'Docker', 'GCP', 'GitHub Actions', 'Linux', 'Git'],
  },
];

export const education = [
  {
    school: 'Georgia Institute of Technology',
    degree: 'M.S. Computer Science, Machine Learning',
    dates: 'Aug 2026 – Dec 2028 (expected)',
    logo: { src: '/img/edu/georgia-tech.svg', width: 250, height: 157 },
    coursework: 'ML for Algorithmic Trading, Computer Vision, Big Data Systems & Analytics',
  },
  {
    school: 'University of Central Florida',
    degree: 'B.S. Computer Science',
    dates: 'Aug 2021 – Dec 2025',
    logo: { src: '/img/edu/ucf.svg', width: 250, height: 201 },
  },
];
