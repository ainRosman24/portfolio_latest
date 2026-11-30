// Edit this file to update the site. Save, push to GitHub, and Vercel redeploys.
export const person = {
  name: 'Sharul Ain Rosman',
  title: 'PHP Developer',
  intro:
    'I have spent over ten years building MVC web applications, REST APIs and MySQL-driven systems in PHP, across enterprise, e-commerce and fintech.',
  recent: 'Most recently: led the PHP 7.2 to 8.0 migration of 8 legacy applications at Experian Malaysia.',
  email: 'shainrosman@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sharul-ain-rosman/',
  github: 'https://github.com/ainRosman24',
  resume: '/resume.pdf',
}

export const experience = [
  {
    title: 'Career break and self-employed',
    company: 'Independent',
    when: 'Mar 2025 – now',
    points: [
      'Ran an online store on Shopee and Etsy: product listings, orders, customer enquiries and product videos for affiliate marketing.',
      'Upskilled in Vue.js, Firebase and Python through portfolio projects.',
    ],
  },
  {
    title: 'Product Engineer',
    company: 'Experian Information Services (Malaysia) Sdn. Bhd.',
    when: 'Sep 2018 – Mar 2025',
    points: [
      'Developed, enhanced and maintained enterprise applications (CrediTrack, MyCreditInfo, CreditInfo, SpeKar and CRDB) using CodeIgniter, PHP and MySQL.',
      'Led the PHP 7.2 to 8.0 migration of 8 legacy applications, coordinating 3 teams (12 developers).',
      'Planned timelines, allocated tasks, coordinated user acceptance testing, and prepared hourly deployment schedules and rollback plans.',
      'Integrated a biometric API and hardware for MyCreditInfo registration and onboarding.',
      'Integrated SSM APIs to automate company information retrieval and reduce manual data entry.',
      'Maintained the CreditInfo CMS (WordPress and CodeIgniter) and wrote scripts for data extraction and reporting.',
      'Investigated and resolved production issues involving login, data access and reporting.',
      'Volunteered as the IT team’s internal auditor for ISO 27001 and audited the operation and HR teams.',
    ],
  },
  {
    title: 'Programmer',
    company: 'Zeta Integrated Solution Sdn. Bhd.',
    when: 'Sep 2017 – Aug 2018',
    points: [
      'Developed modules for the DBKL Revenue System (DREAMS) using Laravel and Oracle Database, including the Sewaan Hartanah (property rental) module.',
      'Built an external portal front end with Bootstrap 4.',
      'Took part in user requirement specification work, turning business needs into system and database requirements.',
    ],
  },
  {
    title: 'Web Developer',
    company: 'Globaltium Sdn. Bhd.',
    when: 'Mar 2014 – Aug 2017',
    points: [
      'Built responsive, cross-browser websites for more than 10 brands with PHP, HTML, CSS, JavaScript and Bootstrap.',
      'Developed the Xenopay and Mbooster e-commerce and fintech platforms using Yii2, PHP, REST APIs and MySQL.',
      'Wrote backend modules for automated invoicing, reporting, charts and order history, and integrated the iPay88 payment gateway.',
      'Built hybrid mobile WebView interfaces for Android and iOS apps, and a web scraper for currency exchange rates.',
    ],
  },
  {
    title: 'Graphic Designer (Internship)',
    company: 'Jobmarket Sdn Bhd',
    when: 'Sep 2013 – Dec 2013',
    points: ['Designed website banners, logos and product packaging in Photoshop and Illustrator.'],
  },
]

export const projects = [
  {
    title: 'PHP 7.2 to 8.0 migration',
    role: 'Project lead',
    stack: 'PHP, CodeIgniter',
    summary: 'Migrated 8 legacy applications to improve performance and maintainability.',
    points: [
      'Three teams and 12 developers, with tasks assigned by application ownership. I also handled 3 applications myself.',
      'Rolled out from the smallest application to the biggest, and tested each in UAT first.',
      'Main issue: undeclared variables and null values that PHP 7.2 tolerated broke on the new version.',
      'Planned deployment with the Network and Database teams, rehearsed on a dummy server, and deployed outside office hours in the BNM scheduled downtime window with hourly schedules and rollback plans.',
      'Users tested each application after deployment, and I monitored for one week after go-live.',
    ],
  },
  {
    title: 'SSM report integration',
    role: 'Developer',
    stack: 'PHP, CodeIgniter, REST API',
    summary: 'Replaced slow manual data entry with reports generated automatically after purchase.',
    points: [
      'Calls the SSM API for JSON data and the PDF report.',
      'Reuses a report purchased the same day, so the company never pays for it twice.',
      'Added a rerun API for data discrepancies, SSM downtime and wrong data returned.',
    ],
  },
  {
    title: 'DBKL Revenue System (DREAMS)',
    role: 'Programmer',
    stack: 'Laravel, Oracle, Bootstrap 4',
    summary: 'Government revenue system built at Zeta Integrated Solution.',
    points: [
      'Developed modules, including Sewaan Hartanah (property rental), with application and database work.',
      'Built the external portal front end.',
    ],
  },
  {
    title: 'Xenopay and Mbooster',
    role: 'Developer',
    stack: 'Yii2, PHP, REST API, MySQL',
    summary: 'E-commerce and fintech platforms built at Globaltium.',
    points: [
      'Automated invoicing, reporting, charts and order history.',
      'Integrated the iPay88 payment gateway for online transactions.',
    ],
  },
  {
    title: 'Math quiz in English',
    role: 'Developer',
    stack: 'Vue.js, Firebase, Tailwind CSS',
    summary: 'A simple interactive math quiz, built while learning Vue.js.',
    points: [],
    links: [
      { label: 'Live site', url: 'https://myfirstmathinenglishportal.web.app/' },
      { label: 'Code', url: 'https://github.com/ainRosman24/myfirstmathinenglish' },
    ],
  },
  {
    title: 'Graphic design',
    role: 'Freelance',
    stack: 'Canva',
    summary: 'Logos, banners, flyers and Shopee and Etsy product images.',
    points: [],
    links: [{ label: 'View designs', url: 'https://ainrosman.my.canva.site/design-portfolio' }],
  },
]

export const skills = [
  { group: 'Backend', items: ['PHP', 'MVC and OOP', 'Laravel', 'CodeIgniter', 'Yii2', 'WordPress', 'REST APIs', 'MySQL', 'Oracle'] },
  { group: 'Front-end', items: ['HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'JavaScript', 'AJAX', 'Vue.js'] },
  { group: 'Practice', items: ['Troubleshooting', 'Incident management', 'Root cause analysis', 'Deployment coordination', 'Agile'] },
  { group: 'Tools', items: ['Git and GitHub', 'Jira', 'ServiceNow', 'Firebase', 'Photoshop', 'Illustrator', 'Canva'] },
  { group: 'Learning', items: ['Python'] },
]