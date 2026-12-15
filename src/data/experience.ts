/**
 * Work experience, shared by the home page, the resume page and the
 * Work with me page. Taken from Chinmay's own resume; keep it in step
 * with that document and don't add claims it doesn't make.
 */

export type ExperienceItem = {
  role: string;
  org: string;
  orgHref?: string;
  mode?: string;
  dates: string;
  summary: string;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: 'Co-founder & Founding Engineer',
    org: 'Sticky',
    orgHref: '/projects/sticky',
    dates: 'Nov 2026 · Archived',
    summary: 'A desktop learning companion: point at any text, PDF, code or part of the screen, and an animated character explains it in short visual steps.',
    points: [
      'Built the guided reading mode with in-lesson questions, the learner memory that adapts depth per subject, and the Mac app experience.',
    ],
  },
  {
    role: 'Software Engineering Intern',
    org: 'QTech India',
    mode: 'Remote',
    dates: 'May 2026 – Jul 2026',
    summary: 'Data ingestion and ETL for an enterprise broadcasting client, in a three-person team.',
    points: [
      'Built a Python, FastAPI and PostgreSQL ingestion and ETL pipeline on AWS (EC2, S3, Lambda) supporting live-feed clipping and editorial timestamp workflows.',
      'Monitored production jobs in AWS CloudWatch and diagnosed pipeline and data failures to keep processing reliable.',
    ],
  },
  {
    role: 'Freelance Software Developer',
    org: 'Self-employed',
    orgHref: '/work-with-me',
    mode: 'Remote',
    dates: 'Feb 2024 – Present',
    summary: 'Web, mobile and cloud projects for small businesses, from first build to deployment.',
    points: [
      'Delivered 5+ web, mobile and cloud projects from development through deployment; cut cloud costs by about 30% through CDN and storage optimisation.',
      'Built a WhatsApp Cloud API integration for a dietitian practice, including Meta Business verification and client onboarding.',
    ],
  },
];

export const achievements: string[] = [
  'Regional Robo Wars Champion, as Technical Lead of the RADAR Robotics Club at MIT Manipal (robot design, firmware, testing and competition strategy).',
  'Top 10 finalist out of 100 shortlisted teams at Rakuten India Rakathon 2024.',
];

/** Availability line used in the hero and on the Work with me page. */
export const availability = 'Open to remote roles, internships from January 2027, and freelance projects';
