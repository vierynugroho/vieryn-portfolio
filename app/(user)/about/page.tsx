import AboutSection from '@/components/sections/AboutSection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Viery Nugroho, Fullstack Web Developer with a backend focus: experience, skills, and education. Open to full-time, contract, and freelance work.',
  alternates: { canonical: '/about' },
  openGraph: { url: '/about' }
};

const About = () => <AboutSection />;

export default About;
