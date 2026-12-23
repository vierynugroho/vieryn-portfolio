import ProjectsSection from '@/components/sections/ProjectsSection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Projects by Viery Nugroho: SaaS stock management, APIs, Next.js web apps, and open source packages, built as a Fullstack and Backend Developer.',
  alternates: { canonical: '/projects' },
  openGraph: { url: '/projects' }
};

const Projects = () => <ProjectsSection />;

export default Projects;
