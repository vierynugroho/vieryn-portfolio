'use client';

import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import AboutMe from '../content/AboutMe';
import ContactMe from '../content/ContactMe';
import CurrentFavTech from '../content/CurrentFavTech';
import LearningChips from '../content/LearningChips';
import ExperienceHighlights from '../content/ExperienceHighlights';
import FavProjects from '../content/FavProjects';
import Hero from '../content/Hero';
import QaContent from '../content/QaContent';
import PathSection from '../content/PathSection';
import PathPicker from '../content/PathPicker';
import AnimationContainer from '../utils/AnimationContainer';
import { skills } from '../utils/mySkills';
import SectionContainer from '../utils/SectionContainer';
import ShowSkills from '../utils/ShowSkills';

const HomeSection = () => {
  const { t } = useLanguage();
  const [showAllSkills, setShowAllSkills] = useState(false);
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

          <CurrentFavTech />
          <div className="mb-16">
            <LearningChips
              label={t('Currently learning', 'Sedang dipelajari')}
              items={[t('Go', 'Go'), t('Security', 'Keamanan aplikasi')]}
              accent="indigo"
            />
          </div>

          <AnimationContainer customClassName="w-full flex flex-col gap-5 mb-8">
            <h2 className="mb-0 text-2xl font-bold tracking-tight text-white md:text-2xl text-start">
              {t('Skills', 'Keahlian')}
            </h2>

            <p className="text-base text-gray-400">
              {t(
                'Languages, libraries, and tools I work with, mostly on the backend.',
                'Bahasa, library, dan tools yang saya gunakan, terutama di sisi backend.'
              )}
            </p>

            <div className="flex flex-col items-start gap-3 mt-3">
              {(showAllSkills ? skills : skills.slice(0, 4)).map(
                ({ title, titleId, techs }) => (
                  <div key={title}>
                    <h3 className="mb-5 font-bold tracking-tight text-white text-1xl md:text-1xl text-start">
                      {t(title, titleId)}
                    </h3>

                    <AnimationContainer customClassName="flex items-center flex-wrap gap-3 mb-5">
                      <ShowSkills skills={techs} />
                    </AnimationContainer>
                  </div>
                )
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowAllSkills((v) => !v)}
              className="inline-flex items-center self-start h-10 gap-2 px-4 text-sm font-semibold text-white transition border border-gray-700 rounded-lg ease hover:border-white hover:bg-white/10"
            >
              {showAllSkills
                ? t('Show fewer skills', 'Tampilkan lebih sedikit')
                : t(
                    `Show all skills (${skills.length} groups)`,
                    `Tampilkan semua keahlian (${skills.length} kelompok)`
                  )}
            </button>
          </AnimationContainer>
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
