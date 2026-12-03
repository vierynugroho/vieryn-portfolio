'use client';

import { useLanguage } from '../i18n/LanguageContext';
import SearchAllProjects from '../content/SearchAllProjects';
import AnimationContainer from '../utils/AnimationContainer';
import SectionContainer from '../utils/SectionContainer';
import TitleSectionPageContainer from '../utils/TitleSectionPageContainer';

const myGithub = 'https://github.com/vierynugroho';

const ProjectsSection = () => {
  const { t } = useLanguage();
  return (
    <SectionContainer>
      <div className="flex flex-col w-full gap-6">
        <TitleSectionPageContainer title={t('Projects', 'Proyek')} />

        <AnimationContainer customClassName="w-full flex flex-col gap-5 mb-8">
          <p className="w-full text-base text-gray-400">
            {t(
              <>
                These are most of the projects I've done since I started
                programming, some of them are personal projects, freelance,
                work, practice or for other situation. If you want to see
                absolutely all my projects go to my{' '}
                <a
                  href={myGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-all hover:text-white hover:underline ease"
                >
                  github.com/vierynugroho
                </a>
                .
              </>,
              <>
                Ini sebagian besar proyek yang saya kerjakan sejak mulai belajar
                pemrograman, baik proyek pribadi, freelance, pekerjaan, latihan,
                maupun lainnya. Untuk melihat seluruh proyek saya, kunjungi{' '}
                <a
                  href={myGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-all hover:text-white hover:underline ease"
                >
                  github.com/vierynugroho
                </a>
                .
              </>
            )}
          </p>
        </AnimationContainer>

        <SearchAllProjects />
      </div>
    </SectionContainer>
  );
};

export default ProjectsSection;
