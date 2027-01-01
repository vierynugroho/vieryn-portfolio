// Data SEO bersama: metadata halaman, sitemap, dan structured data
export const SITE_URL = 'https://vierynugroho.vercel.app';
export const SITE_NAME = 'Viery Nugroho';

export const SITE_TITLE =
  'Viery Nugroho · Fullstack Web Developer & Backend Developer';

/** Lama pengalaman, disamakan dengan CV ("lebih dari tiga tahun") */
export const EXPERIENCE_YEARS = 3;

export const SITE_DESCRIPTION =
  `Viery Nugroho is a Fullstack Web Developer and Backend Developer from Indonesia with ${EXPERIENCE_YEARS}+ years of experience building APIs and web apps with Go, Node.js, TypeScript, Next.js, and PostgreSQL. Open to work: full-time, contract, and freelance, remote or on-site.`;

export const SITE_KEYWORDS = [
  'Viery Nugroho',
  'vnonymous',
  'Fullstack Web Developer',
  'Full Stack Developer',
  'Backend Developer',
  'Back-end Engineer',
  'Software Engineer',
  'Web Developer Indonesia',
  'Backend Developer Indonesia',
  'Remote Developer',
  'Freelance Web Developer',
  'Open to work',
  'Hire developer',
  'Go Developer',
  'Golang',
  'Node.js Developer',
  'TypeScript',
  'Next.js Developer',
  'React',
  'NestJS',
  'Express',
  'PostgreSQL',
  'REST API',
  'SaaS',
  'Quality Assurance',
  'QA Tester',
  'Manual Testing',
  'Test Automation',
  'Portfolio'
];

export const SOCIAL_LINKS = [
  'https://github.com/vierynugroho',
  'https://www.linkedin.com/in/viery-nugroho/',
  'https://www.upwork.com/freelancers/~0142c77e936c28e30a'
];

export const personJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: SITE_NAME,
      alternateName: 'vnonymous',
      url: SITE_URL,
      image: `${SITE_URL}/vieryn.png`,
      jobTitle: 'Fullstack Web Developer & Backend Developer',
      description: SITE_DESCRIPTION,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Blitar',
        addressRegion: 'Jawa Timur',
        addressCountry: 'ID'
      },
      knowsAbout: [
        'Fullstack web development',
        'Backend development',
        'REST API design',
        'Go',
        'Node.js',
        'TypeScript',
        'Next.js',
        'PostgreSQL',
        'Software quality assurance'
      ],
      sameAs: SOCIAL_LINKS
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: ['en', 'id'],
      publisher: { '@id': `${SITE_URL}/#person` }
    }
  ]
};
