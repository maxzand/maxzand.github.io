// Site-wide content. Edit this file to update your profile, experience and education.
//
// The site has two versions built from the same data:
//   main  ->  /       (after leaving the PhD program)
//   phd   ->  /phd/   (current PhD student version, hidden from search engines)

export const profile = {
  name: 'Maxime Zand',
  description: 'Portfolio of Maxime Zand.',
  email: 'mailmaxzand@gmail.com',
  github: 'https://github.com/maxzand',
  resume: '/uploads/resume.pdf',
};

export const disciplines = {
  RB: 'Robotics',
  ME: 'Mechanical engineering',
  SD: 'Software development',
} as const;

export type Entry = {
  title: string;
  org: string;
  asu?: boolean; // shows the ASU logo
  monogram?: string; // letters shown in the timeline tile when there's no logo
  location: string;
  start: string; // YYYY-MM-DD
  end?: string; // leave out for "Present"
  bullets?: string[];
};

const experiencePhd: Entry[] = [
  {
    title: 'Graduate Research Associate',
    org: 'Arizona State University',
    asu: true,
    location: 'Arizona',
    start: '2026-01-01',
  },
  {
    title: 'R&D Control Systems Engineer Co-op',
    org: 'SharkNinja',
    monogram: 'SN',
    location: 'Massachusetts',
    start: '2025-01-01',
    end: '2025-07-01',
  },
  {
    title: 'Physical Simulator Development and AV-TEP',
    org: 'Battery Electric and Intelligent Vehicle Lab, Arizona State University',
    asu: true,
    location: 'Arizona',
    start: '2024-05-01',
    end: '2024-12-01',
    bullets: [
      'Designing a physical simulation platform to evaluate human interaction and intervention in autonomous driving algorithms aiding in 2 research projects.',
      'Utilizing Linux and Windows platforms to engineer a physical simulator operating 4 devices including a motion platform to replicate the accelerations and operational dynamics of autonomous vehicles within a virtual environment.',
    ],
  },
  {
    title: 'Research Aide',
    org: 'Center for Bio-mediated and Bio-inspired Geotechnics, Arizona State University',
    asu: true,
    location: 'Arizona',
    start: '2023-08-01',
    end: '2023-12-31',
    bullets: [
      'Brainstormed new designs for development of bio-inspired self-burrowing robots using SolidWorks.',
      'Shadowed senior researchers with mechanical design in SolidWorks and programming along with literature reviews.',
    ],
  },
  {
    title: 'Python Control Software for Projection Micro-Stereolithography 3D Printers',
    org: 'Advanced Manufacturing and Functional Devices Lab, Arizona State University',
    asu: true,
    location: 'Arizona',
    start: '2023-05-01',
    end: '2023-08-01',
    bullets: [
      'Collaborating with graduate researchers on development of projection micro-stereolithography 3-D printers.',
      'Converting existing control system software to Python for faster development cycles. (C++, Python, Control Systems).',
      'Leveraging PyQT and Python to re-conceptualize existing user interface and to render bitmap components of print into UV patterns on Digital Micromirror Device (DMD).',
    ],
  },
];

const educationPhd: Entry[] = [
  {
    title: 'PhD Electrical Engineering',
    org: 'Arizona State University',
    asu: true,
    location: 'Arizona',
    start: '2026-01-01',
  },
  {
    title: 'MS Robotics and Autonomous Systems',
    org: 'Arizona State University',
    asu: true,
    location: 'Arizona',
    start: '2024-01-01',
    end: '2025-12-01',
    bullets: [
      'GPA: 4.0 / 4.0',
      'Relevant course work: Modeling and Control of Robots, Perception in Robotics, Computer Control Systems, Reinforcement Learning in Robotics, Advanced System Modeling & Dynamics & Control, Multi-Robot Systems',
    ],
  },
  {
    title: 'BSE Mechanical Engineering',
    org: 'Arizona State University',
    asu: true,
    location: 'Arizona',
    start: '2020-08-01',
    end: '2023-12-01',
  },
];

const gradResearchMain: Entry = { ...experiencePhd[0], end: '2026-12-01' };

export const versions = {
  main: {
    base: '/',
    intro: "Welcome to my portfolio! I'm Maxime, a robotics and machine learning engineer with an MS from Arizona State University 🔱.",
    bio: 'Maxime Zand is a robotics and machine learning engineer with an MS in Robotics and Autonomous Systems from Arizona State University. His research interests include robotic planning and perception, autonomous vehicles, and machine learning applications in robotics.',
    experience: [gradResearchMain, ...experiencePhd.slice(1)],
    education: educationPhd.filter((e) => !e.title.startsWith('PhD')),
    noindex: false,
  },
  phd: {
    base: '/phd/',
    intro: "Welcome to my portfolio! I'm Maxime, a PhD student in Electrical Engineering at Arizona State University 🔱.",
    bio: 'Maxime Zand is a PhD student in Electrical Engineering at Arizona State University. His research interests include robotic planning and perception, autonomous vehicles, and machine learning applications in robotics.',
    experience: experiencePhd,
    education: educationPhd,
    noindex: true,
  },
};

export type Version = keyof typeof versions;

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function monthYear(value: string | Date): string {
  const d = typeof value === 'string' ? new Date(value + 'T12:00:00Z') : value;
  return `${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export function linkCta(label?: string): string {
  switch (label) {
    case 'GitHub':
      return 'View on GitHub';
    case 'Paper (PDF)':
      return 'Read the paper';
    case 'Poster':
      return 'View the poster';
    default:
      return 'Open link';
  }
}
