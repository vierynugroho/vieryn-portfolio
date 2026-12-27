export const qaSkills = [
  'Manual Testing',
  'Blackbox Testing',
  'All-Pair Testing',
  'Test Case Design',
  'UAT / Beta Testing',
  'System Usability Scale (SUS)',
  'Postman',
  'Apidog',
  'Jira',
  'ClickUp'
];

export const qaLearning = [
  { en: 'Manual testing', id: 'Testing manual' },
  { en: 'Test automation', id: 'Otomasi pengujian' }
];

// main = stack andalan, selalu ditaruh paling depan di kelompoknya
export type SkillLabel = 'main' | 'basic' | 'intermediate' | 'advanced';

interface Skill {
  name: string;
  icon: string;
  color: string;
  label?: SkillLabel;
}

// icon = id simbol di public/skills.svg (sumber: simple-icons)
export const skills: { title: string; titleId: string; techs: Skill[] }[] = [
  {
    title: 'Backend',
    titleId: 'Backend',
    techs: [
      { name: 'Node.js', icon: 'nodedotjs', color: '#5FA04E', label: 'main' },
      { name: 'Express', icon: 'express', color: '#FFFFFF', label: 'main' },
      { name: 'Prisma', icon: 'prisma', color: '#FFFFFF', label: 'main' },
      { name: 'NestJS', icon: 'nestjs', color: '#E0234E' },
      { name: 'Laravel', icon: 'laravel', color: '#FF2D20' },
      { name: 'Echo', icon: 'go', color: '#00ADD8' },
      { name: 'Axum', icon: 'rust', color: '#DEA584' },
      { name: 'TypeORM', icon: 'typeorm', color: '#FE4B45' },
      { name: 'Sequelize', icon: 'sequelize', color: '#52B0E7' },
      { name: 'RabbitMQ', icon: 'rabbitmq', color: '#FF6600' },
      { name: 'Socket.IO', icon: 'socketdotio', color: '#FFFFFF' }
    ]
  },
  {
    title: 'Languages',
    titleId: 'Bahasa pemrograman',
    techs: [
      {
        name: 'TypeScript',
        icon: 'typescript',
        color: '#3178C6',
        label: 'advanced'
      },
      {
        name: 'JavaScript',
        icon: 'javascript',
        color: '#F7DF1E',
        label: 'advanced'
      },
      {
        name: 'Go',
        icon: 'go',
        color: '#00ADD8',
        label: 'intermediate'
      },
      {
        name: 'PHP',
        icon: 'php',
        color: '#8993BE',
        label: 'intermediate'
      },
      {
        name: 'Rust',
        icon: 'rust',
        color: '#DEA584',
        label: 'basic'
      },
      {
        name: 'Python',
        icon: 'python',
        color: '#4B8BBE',
        label: 'basic'
      },
      {
        name: 'Java',
        icon: 'openjdk',
        color: '#ED8B00',
        label: 'basic'
      }
    ]
  },
  {
    title: 'Databases',
    titleId: 'Database',
    techs: [
      { name: 'PostgreSQL', icon: 'postgresql', color: '#6B8AF0' },
      { name: 'MySQL', icon: 'mysql', color: '#5B9BD0' },
      { name: 'MongoDB', icon: 'mongodb', color: '#47A248' },
      { name: 'Redis', icon: 'redis', color: '#FF4438' },
      { name: 'Supabase', icon: 'supabase', color: '#3FCF8E' },
      { name: 'Firebase', icon: 'firebase', color: '#FFA000' }
    ]
  },
  {
    title: 'Frontend',
    titleId: 'Frontend',
    techs: [
      { name: 'React', icon: 'react', color: '#61DAFB', label: 'main' },
      { name: 'Next.js', icon: 'nextdotjs', color: '#FFFFFF', label: 'main' },
      {
        name: 'Tailwind CSS',
        icon: 'tailwindcss',
        color: '#06B6D4',
        label: 'main'
      },
      { name: 'Vue', icon: 'vuedotjs', color: '#4FC08D' },
      { name: 'TanStack Query', icon: 'reactquery', color: '#FF4154' },
      { name: 'shadcn/ui', icon: 'shadcnui', color: '#FFFFFF' }
    ]
  },
  {
    title: 'Cloud and DevOps',
    titleId: 'Cloud dan DevOps',
    techs: [
      { name: 'Docker', icon: 'docker', color: '#2496ED' },
      { name: 'AWS', icon: 'amazonwebservices', color: '#FF9900' },
      { name: 'Google Cloud', icon: 'googlecloud', color: '#4285F4' },
      { name: 'GitHub Actions', icon: 'githubactions', color: '#2088FF' },
      { name: 'Sentry', icon: 'sentry', color: '#A78BFA' }
    ]
  },
  {
    title: 'Testing and tools',
    titleId: 'Testing dan tools',
    techs: [
      { name: 'Jest', icon: 'jest', color: '#E0455A' },
      { name: 'Vitest', icon: 'vitest', color: '#8BC34A' },
      { name: 'Postman', icon: 'postman', color: '#FF6C37' },
      { name: 'Jira', icon: 'jira', color: '#2684FF' },
      { name: 'ClickUp', icon: 'clickup', color: '#7B68EE' },
      { name: 'Claude Code', icon: 'claude', color: '#D97757' }
    ]
  }
];
