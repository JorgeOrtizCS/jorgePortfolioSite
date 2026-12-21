// Single source of truth for site content. Edit here, not in the page components.
// Kept in sync with the resume in public/Jorge-Ortiz-Resume.pdf.

export const site = {
  name: 'Jorge Ortiz',
  email: 'ortizjorgecs@gmail.com',
  location: 'Broward County, FL',
  url: 'https://jorgeortizcs.com',
  github: 'https://github.com/JorgeOrtizCS',
  linkedin: 'https://www.linkedin.com/in/jorgeortizcs',
  resume: '/Jorge-Ortiz-Resume.pdf',
} as const

export const hero = {
  label: 'Security \u00b7 Red & Blue Team',
  name: 'Jorge Ortiz',
  tagline: 'Blue team by trade, red team by curiosity.',
  lede: 'CS student at FAU with four years in enterprise IT, from help desk tickets to threat hunting in SentinelOne. Now I compete on both sides: pentesting at CPTC, and defending live boxes against red teams at Horse Plinko and CyberForce.',
  ask: 'Looking for security work: SOC, detection engineering, penetration testing, or incident response.',
  feature: {
    src: '/images/aperture-cover.svg',
    alt: 'Aperture title card: an orange and blue camera iris inside a detection box, with detection latency of about 17 ms against a 200 ms requirement',
    caption: 'Aperture: I built the camera detection that hides shared content when someone else is looking',
    href: '/projects',
  },
}

/** One line, near the top. Update this whenever it stops being true. */
export const current =
  'Wrapping up the semester, drilling for Network+, and running Active Directory attacks against a GOAD home lab.'

/** Track record strip on the home page. Lead with results, not ticket counts. */
export const numbers: { value: string; label: string }[] = [
  { value: '1st', label: 'Horse Plinko Cyber Challenge at UCF, blue team' },
  { value: '1st', label: 'SFISSA Hack the Flag, 82 of 83 flags' },
  { value: 'Top 5', label: 'CPTC Southeast Regional, pentest' },
  { value: '~17 ms', label: 'Aperture detection, against a 200 ms target' },
]

export type Competition = {
  name: string
  short: string
  result: string
  date: string // ISO, used to pick the latest one for the status panel
  when: string
  side: 'Red' | 'Blue' | 'CTF'
  detail: string
  href?: string
}

/** Newest first. The status panel shows the first entry. */
export const competitions: Competition[] = [
  {
    name: 'DOE CyberForce Competition',
    short: 'CyberForce',
    result: '32nd of ~100 teams',
    date: '2026-11-14',
    when: 'Nov 2026',
    side: 'Blue',
    detail:
      'Owned the Active Directory and HMI boxes in an ICS scenario. Hardened AD ahead of time; it was attacked and stayed up, and the HMI kept serving data.',
    href: '/blog/011-cyberforce-2026',
  },
  {
    name: 'CPTC Southeast Regional',
    short: 'CPTC SE',
    result: 'Top 5',
    date: '2026-11-07',
    when: 'Nov 2026',
    side: 'Red',
    detail:
      'Six-person pentest engagement against a fictional client at Augusta University, from testing through the final report.',
    href: '/blog/010-cptc-augusta',
  },
  {
    name: 'Horse Plinko Cyber Challenge',
    short: 'Horse Plinko',
    result: '1st place',
    date: '2026-10-17',
    when: 'Oct 2026',
    side: 'Blue',
    detail:
      'First blue team competition. Defended a Windows Server box (RDP and MariaDB) against a live red team that was already inside at minute zero.',
    href: '/blog/009-horse-plinko',
  },
  {
    name: 'SFISSA Hack the Flag 2026',
    short: 'SFISSA HTF',
    result: '1st place',
    date: '2026-09-19',
    when: 'Sept 2026',
    side: 'CTF',
    detail: 'OSINT, web exploitation, and secure coding. Our team captured 82 of 83 flags.',
  },
]

export const story = {
  heading: 'Why security',
  body: [
    'While I was at RCC Associates I watched a lateral movement incident unfold on our network. It got handled, but what stuck with me was how much of the evidence had been sitting in logs the whole time, waiting for someone to know what to look for.',
    'That is why I moved off the help desk and into security, and it is the reason I am building SentinelZero. It is also why I spend my own time in offensive labs. You cannot write a detection for a technique you have never run yourself.',
  ],
}

export const about = [
  'I support enterprise IT environments and study computer science at Florida Atlantic University. I have gone from Tier 1 tickets to supervising technicians, running hybrid Active Directory and Azure AD implementations, and threat hunting in SentinelOne.',
  'The part I keep coming back to is detection work: figuring out what normal looks like on a network so you can tell when it stops being normal. I am building toward defensive security roles focused on detection, incident response, and EDR operations.',
  'I also practice on the offensive side, and more and more that is where I want to end up. Understanding how an attacker actually moves is what makes a detection rule worth writing, so I spend my own time in BreachLab, Hack The Box, and an Active Directory home lab, and I compete on red and blue teams with the FAU Cybersecurity Club.',
]



export const skills: { title: string; items: string[] }[] = [
  {
    title: 'Security & Cloud',
    items: [
      'SentinelOne',
      'Microsoft Sentinel',
      'AgileBlue',
      'NodeWare',
      'MITRE ATT&CK',
      'Azure AD / Entra ID',
      'Active Directory',
      'TCP/IP Networking',
      'Nmap',
      'Windows Hardening',
      'Log Monitoring',
      'Linux',
      'AWS',
    ],
  },
  {
    title: 'Languages & Tools',
    items: [
      'Python',
      'Java',
      'C++',
      'JavaScript',
      'TypeScript',
      'PowerShell',
      'Docker',
      'React',
      'Node.js',
      'FastAPI',
      'Git / GitHub',
      'Figma',
    ],
  },
  {
    title: 'Forensics & Analysis',
    items: ['Autoruns', 'Process Explorer', 'Wireshark', 'Snort'],
  },
]

export const certifications: { name: string; status: string }[] = [
  { name: 'CompTIA Network+ (N10-009)', status: 'In progress' },
  { name: 'CompTIA Security+', status: 'Planned, 2027' },
]

export type Role = {
  start: string
  end: string
  title: string
  org: string
  place: string
  bullets: string[]
}

export const experience: Role[] = [
  {
    start: 'Mar 2026',
    end: 'Apr 2026',
    title: 'Cybersecurity Intern',
    org: 'SkyTek Solutions',
    place: 'Coral Springs, FL',
    bullets: [
      'Developed and ran remediation scripts across 300+ endpoints via NodeWare to patch tracked CVEs, reducing organizational exposure to known vulnerabilities.',
    ],
  },
  {
    start: 'Jul 2025',
    end: 'Dec 2025',
    title: 'IT Systems Admin',
    org: 'RCC Associates',
    place: 'Deerfield, FL',
    bullets: [
      'Resolved 15-20 tickets daily across hardware, networking, VoIP, and enterprise systems for 100+ employees.',
      'Led hybrid Active Directory and Azure AD implementation, improving centralized identity management and security posture.',
      'Conducted threat hunting and incident analysis via SentinelOne ThreatOps, applying EDR queries and MITRE ATT&CK techniques.',
    ],
  },
  {
    start: 'Aug 2024',
    end: 'Jul 2025',
    title: 'Help Desk Technician, Tier 2',
    org: 'Banyan Treatment Centers',
    place: 'Pompano Beach, FL',
    bullets: [
      'Resolved 15-20 support tickets daily, averaging under 20 minutes per ticket.',
      'Supervised 3 outsourced IT support technicians, coordinating daily tasks and service delivery across multiple centers.',
      'Administered the company-wide Infosec IQ security awareness program for 2,000+ employees, including monthly training, quizzes, and phishing simulations.',
      'Drove phishing simulation pass rates from 40% to 75-80% through targeted training campaigns and compliance dashboards reported to executive leadership.',
    ],
  },
  {
    start: 'Oct 2022',
    end: 'Aug 2023',
    title: 'Help Desk Technician, Tier 1',
    org: 'Banyan Treatment Centers',
    place: 'Pompano Beach, FL',
    bullets: [
      'Provided Tier 1 technical support and resolved service tickets across hardware, software, and account access, ensuring HIPAA-compliant handling of records.',
    ],
  },
]

export type Education = {
  school: string
  place: string
  date: string
  degree: string
  detail: string
}

export const education: Education[] = [
  {
    school: 'Florida Atlantic University',
    place: 'Boca Raton, FL',
    date: 'Expected Dec 2027',
    degree: 'B.S. Computer Science',
    detail: 'Minor in Cybersecurity and A.I. GPA 3.6.',
  },
  {
    school: 'Broward College',
    place: 'Coconut Creek, FL',
    date: 'Aug 2024',
    degree: 'A.A. Computer Science',
    detail: 'GPA 3.2. Completed before transferring to FAU.',
  },
]

export type Involvement = {
  org: string
  role: string
  when: string
  bullets: string[]
}

export const leadership: Involvement[] = [
  {
    org: 'FAU Cybersecurity Club',
    role: 'Infrastructure Officer',
    when: 'Fall 2026',
    bullets: [
      'Setting up and configuring lab server infrastructure (Proxmox) for club use.',
      'Networking lab machines to servers and building out practice environments for members and competition prep.',
    ],
  },
]

export type Shot = { src: string; alt: string; caption: string }

export type Project = {
  title: string
  status: string
  stack: string[]
  description: string
  href?: string
  hrefLabel?: string
  cover?: Shot
  shots?: Shot[]
}

export const projects: Project[] = [
  {
    title: 'Aperture',
    status: 'Shipped',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'Flutter', '.NET', 'MySQL'],
    description:
      'Privacy-preserving content sharing, built as my FAU capstone (EGN4950C) on Dr. Hari Kalva\u2019s patent for situational-awareness access control. Encrypted texts and PDFs open on desktop, Android, and iPhone behind a password, and the content hides itself if an extra person, a camera or phone, or a nearby phone signal shows up. I built the camera detection subsystem with OpenCV and MediaPipe, got it to about 17 ms per frame on PC against a 200 ms requirement, and helped integrate it into the apps.',
    href: '/blog/012-aperture-camera-detection',
    hrefLabel: 'Read the write-up',
    cover: {
      src: '/images/aperture-cover.svg',
      alt: 'Aperture title card with an orange and blue camera iris inside a detection box',
      caption: 'Aperture',
    },
  },
  {
    title: 'SentinelZero (LateralWatch)',
    status: 'In progress',
    stack: ['FastAPI', 'Python', 'SQLite', 'MITRE ATT&CK'],
    description:
      'A lateral movement detection backend that ingests authentication events and flags patterns mapped to MITRE ATT&CK T1021, T1075, and T1076. The FastAPI backend and detection logic are built and tested; a React dashboard on Vercel is next. The idea came from a phishing click at RCC that turned into lateral movement the EDR in place never caught.',
    href: 'https://github.com/JorgeOrtizCS/sentinelZero',
    hrefLabel: 'View on GitHub',
    cover: {
      src: '/images/sentinelzero-cover.jpg',
      alt: 'SentinelZero / LateralWatch title card with a network graph and MITRE technique tags',
      caption: 'SentinelZero / LateralWatch',
    },
    shots: [
      {
        src: '/images/sentinelzero-api.jpg',
        alt: 'SentinelZero API documentation listing events, detect, alerts, and health endpoints',
        caption: 'The API surface: event ingestion, detection runs, and alert retrieval.',
      },
      {
        src: '/images/sentinelzero-events.jpg',
        alt: 'Bulk event ingestion request and a 201 response creating seven login events',
        caption: 'Bulk ingesting RDP and SMB login events across hosts before a detection run.',
      },
    ],
  },
  {
    title: 'MGI Farms',
    status: 'Shipped',
    stack: ['React', 'Node.js', 'TypeScript'],
    description:
      'A full-stack site for a Michigan agriculture startup. Drone footage hero, Figma prototyping, and a build out across two states. I volunteered as their developer.',
    cover: {
      src: '/images/mgi-farms.jpg',
      alt: 'MGI Farms homepage with a drone footage hero and registration call to action',
      caption: 'MGI Farms',
    },
  },
  {
    title: 'Bunkerheadz',
    status: 'Archived',
    stack: ['Unity', 'C#', 'Pixel Art'],
    description:
      'An indie game dev group I founded and led. We built a Flappy Bird-style game from scratch with original pixel art, then moved the project into Unity 3D.',
  },
  {
    title: 'This Site',
    status: 'Live',
    stack: ['Next.js', 'TypeScript', 'MDX'],
    description:
      'The site you are on. Rebuilt from static HTML into a Next.js App Router project with an MDX-backed blog. It started as a CodePath Web 101 assignment.',
    href: 'https://github.com/JorgeOrtizCS/jorgePortfolioSite',
    hrefLabel: 'View source',
  },
]
