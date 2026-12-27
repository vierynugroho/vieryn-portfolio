'use client';

import { useLanguage } from '../i18n/LanguageContext';
import AboutMe from '../content/AboutMe';
import ContactMe from '../content/ContactMe';
import LearningChips from '../content/LearningChips';
import ExperienceHighlights from '../content/ExperienceHighlights';
import FavProjects from '../content/FavProjects';
import Hero from '../content/Hero';
import QaContent from '../content/QaContent';
import PathSection from '../content/PathSection';
import PathPicker from '../content/PathPicker';
import SkillsShowcase from '../content/SkillsShowcase';
import SectionContainer from '../utils/SectionContainer';

const HomeSection = () => {
  const { t } = useLanguage();
  return (
    <SectionContainer>
      <Hero />

      <div className="flex flex-col items-start w-full">
        <AboutMe showFocus={false} />

        <PathPicker />

        <PathSection
          id="fullstack"
          eyebrow={t('Path 01', 'Bagian 01')}
          title="Fullstack Web Developer"
          des={t(
            'Products I have built, where I have worked, and the stack I use day to day.',
            'Produk yang saya bangun, tempat saya bekerja, dan stack yang saya pakai sehari-hari.'
          )}
          accent="indigo"
        >
          <FavProjects />

          <ExperienceHighlights />

          <div className="mb-16">
            <LearningChips
              label={t('Deepening', 'Sedang didalami')}
              items={[t('Go', 'Go'), t('Security', 'Keamanan aplikasi')]}
              accent="indigo"
            />
          </div>

          <SkillsShowcase />
        </PathSection>

        <PathSection
          id="qa"
          eyebrow={t('Path 02', 'Bagian 02')}
          title="Quality Assurance"
          des={t(
            'I design and run test cases, then trace each bug to its root cause in the code.',
            'Saya merancang dan menjalankan kasus uji, lalu menelusuri akar masalah setiap bug hingga ke kode.'
          )}
          accent="emerald"
        >
          <QaContent />
        </PathSection>

        <ContactMe />
      </div>
    </SectionContainer>
  );
};

export default HomeSection;
