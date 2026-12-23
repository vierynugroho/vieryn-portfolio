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
                Client work, company projects, and products of my own. Search by
                technology below, or see everything on{' '}
                <a
                  href={myGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white transition-all hover:underline ease"
                >
                  GitHub
                </a>
                .
              </>,
              <>
                Proyek klien, perusahaan, dan produk sendiri. Cari berdasarkan
                teknologi di bawah, atau lihat semuanya di{' '}
                <a
                  href={myGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white transition-all hover:underline ease"
                >
                  GitHub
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
