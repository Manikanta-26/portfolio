// Everything about you lives here. The pages read from this file.
import { assetPath } from '../app/lib/asset'

export const site = {
  name: 'Appasi Manikanta',
  role: 'Data analyst and Python fullstack developer',
  location: 'Hyderabad',
  timezone: 'Asia/Kolkata',
  email: 'manikanta54000@gmail.com',
  phone: '+91 75694 74259',
  available: true,
  availability: 'Open to Python fullstack, data and electrical roles, pan India',
  roles: ['Python fullstack + GenAI', 'Data analyst', 'Electrical systems'],
  openTo: 'Pan India',
  intro: 'Electrical engineering graduate working in data, now building with Python fullstack and GenAI. I clean messy datasets, query them in SQL and Python, ship small apps, and build dashboards that answer a question on one screen.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/Manikanta-26' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/manikanta-appasi' },
    { label: 'Email', href: 'mailto:manikanta54000@gmail.com' },
  ],
  marquee: ['SQL', 'Python', 'FastAPI', 'React', 'GenAI', 'Power BI', 'Tableau', 'Data cleaning'],
}

export interface Project {
  slug: string
  title: string
  client: string
  category: string
  year: string
  cover: string
  tint: string
  summary: string
  role: string[]
  deliverables: string[]
  link?: string
  body: string[]
  size: 'large' | 'small'
}

export const projects: Project[] = [
  {
    slug: 'household-electricity',
    title: 'Household electricity',
    client: 'Self-initiated',
    category: 'Data analysis',
    year: '2026',
    cover: assetPath('/images/electricity.jpg'),
    tint: '#e7e3d8',
    summary: 'An end-to-end analysis of a public household electricity dataset: cleaning the raw readings, querying usage patterns in SQL, and putting the findings on one Power BI page.',
    role: ['Data cleaning', 'SQL analysis', 'Dashboard'],
    deliverables: ['Python (Pandas)', 'SQL', 'Power BI'],
    body: [
      'A public household electricity dataset from the UCI repository, several years of minute-level readings, and one question: when is electricity actually being used?',
      'I cleaned it in Python first. Missing readings were handled deliberately rather than dropped by accident, timestamps parsed, and consumption columns given the right types so the sums meant something. Then SQL over the clean table to compare hours of the day, weekdays against weekends and months against each other, with the outliers kept visible instead of quietly filtered out.',
      'The Power BI report puts those comparisons on one page: where consumption concentrates through the day, how weekends differ, and the spikes that do not fit the pattern. It is the project that taught me how much of analysis is deciding what to leave out.',
    ],
    size: 'large',
  },
  {
    slug: 'transmission-line-faults',
    title: 'Transmission line faults',
    client: 'Academic project',
    category: 'Sensor data',
    year: '2025',
    cover: assetPath('/images/faults.jpg'),
    tint: '#e2e4ee',
    summary: 'A monitoring rig that reads sensors on a transmission line, flags fault conditions on an Arduino, and streams live readings to a computer over UART to be checked in Python.',
    role: ['Firmware in C', 'Sensor testing', 'Python validation'],
    deliverables: ['Arduino', 'C', 'Python', 'UART'],
    body: [
      'Faults on a transmission line show up as changes in voltage and current before anyone sees them. The job here was to catch those changes on cheap hardware and get the readings off the board intact.',
      'Sensors fed an Arduino running firmware in C, which compared readings against fault conditions and reported status over UART serial. On the computer side a small Python script read the stream, logged it, and compared what the board reported against what the readings should have produced.',
      'Most of the work was unglamorous: thresholds that drifted, serial frames that arrived garbled, and test cases where the board was right and my expected values were wrong. Checking the output against an independent calculation is the habit I kept.',
    ],
    size: 'small',
  },
  {
    slug: 'library-management',
    title: 'Library management',
    client: 'Academic project',
    category: 'Python and SQL',
    year: '2025',
    cover: assetPath('/images/library.jpg'),
    tint: '#e9e2d7',
    summary: 'A command-line tool built to practise the parts of Python that show up in real work: classes, a schema, queries that answer a question, and tests that catch the awkward cases.',
    role: ['Data model', 'SQL queries', 'Unit tests'],
    deliverables: ['Python', 'SQLite', 'SQL'],
    body: [
      'Book, Member and Transaction classes sit over a SQLite database. Issuing and returning a book writes a transaction record, so availability is derived from history rather than a counter that can drift.',
      'The reports are SQL, not loops over lists: what is on the shelf, what is out, and what a member has borrowed before. Writing them as queries meant thinking about the schema first, which is where most of the design work happened.',
      'Unit tests cover issue, return and search, including the cases I would have skipped without them: returning a book twice, issuing to a member who does not exist, searching on a partial title. Writing the tests first was slower and better.',
    ],
    size: 'small',
  },
  {
    slug: 'ev-motor-drive',
    title: 'EV motor drive',
    client: 'Final year project',
    category: 'Simulation',
    year: '2026',
    cover: assetPath('/images/inverter.jpg'),
    tint: '#dde3ea',
    summary: 'A three-level NPC inverter driving an electric-vehicle motor under indirect field-oriented control, modelled in MATLAB/Simulink with total harmonic distortion brought down to 5.58%.',
    role: ['Modelling', 'Control (IFOC)', 'Analysis'],
    deliverables: ['MATLAB', 'Simulink', 'Simscape'],
    body: [
      'A three-level neutral-point-clamped inverter driving an electric-vehicle motor, with indirect field-oriented control, modelled and tested entirely in simulation.',
      'Built in MATLAB and Simulink with Simscape for the power stage. The control loop needed tuning before the output was usable; once it settled, total harmonic distortion came out at 5.58%, which is the number that made the design worth writing up. Regenerative braking was simulated too, feeding energy back instead of burning it off in a resistor.',
      'It is the project that pushed me towards data. The simulation produced more output than I could read by eye, and the useful work was in the measurements, the comparisons and the plots that showed where the model and the theory disagreed.',
    ],
    size: 'large',
  },
]

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)

export const services = [
  {
    title: 'Clean the data',
    body: 'SQL and Python (Pandas) for the unglamorous part: missing values, wrong types, duplicate rows. I would rather fix the source than patch the chart.',
  },
  {
    title: 'Query and analyse it',
    body: 'Filtering, joining, aggregating and grouping in SQL; exploratory work and repeatable cleaning scripts in Python. The answer checked two ways before it goes in a report.',
  },
  {
    title: 'Build the dashboard',
    body: 'Power BI and Tableau reports that answer one question on one screen, with the detail behind them for anyone who wants to check the number.',
  },
  {
    title: 'Ship the app',
    body: 'Python fullstack: FastAPI services, React interfaces and a database behind them. Small applications that turn an analysis into something a team can actually use.',
  },
  {
    title: 'Add the AI layer',
    body: 'GenAI where it earns its place: LLM APIs, retrieval over your own documents, and prompts designed to produce something you can check rather than something that merely sounds right.',
  },
]

export const certifications = [
  { name: 'Google Data Analytics', issuer: 'Professional Certificate' },
  { name: 'Power BI Data Analyst Associate', issuer: 'Microsoft Certified' },
  { name: 'Tableau Desktop Specialist', issuer: 'Tableau' },
  { name: 'Excel', issuer: 'Microsoft' },
  { name: 'Microsoft 365 Fundamentals', issuer: 'Microsoft' },
  { name: 'Deloitte Data Analytics Job Simulation', issuer: 'Forage' },
  { name: 'Introduction to Internet of Things', issuer: 'NPTEL' },
]

export const toolkit = [
  { group: 'Data and analysis', items: ['SQL', 'Python', 'Pandas', 'Excel', 'Data cleaning'] },
  { group: 'Python fullstack', items: ['FastAPI', 'Flask', 'REST APIs', 'React', 'PostgreSQL'] },
  { group: 'GenAI', items: ['LLM APIs', 'Prompt design', 'RAG', 'LangChain'] },
  { group: 'Tools', items: ['Power BI', 'Tableau', 'Git', 'MATLAB'] },
]

export const experience = [
  {
    period: '2022 to 2026',
    title: 'B.E. Electrical and Electronics Engineering',
    detail: 'Vasavi College of Engineering (Osmania University), Hyderabad. CGPA 6.46, no backlogs.',
  },
  {
    period: 'Certification',
    title: 'Google Data Analytics',
    detail: 'The full analysis process end to end, from framing the question to sharing the findings.',
  },
  {
    period: 'Certification',
    title: 'Power BI Data Analyst Associate',
    detail: 'Microsoft Certified: modelling data and building reports in Power BI.',
  },
  {
    period: 'Certification',
    title: 'Tableau Desktop Specialist',
    detail: 'Tableau Desktop, from connecting data to publishing the dashboard.',
  },
  {
    period: 'Simulation',
    title: 'Deloitte Data Analytics Job Simulation',
    detail: 'Practical analysis and reporting tasks on Forage, modelled on client work.',
  },
]
