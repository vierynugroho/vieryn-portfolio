'use client';

import { useLanguage } from '../i18n/LanguageContext';
import CurrentTimeLineExp from '../content/CurrentTimeLineExp';
import AnimationContainer from '../utils/AnimationContainer';
import SectionContainer from '../utils/SectionContainer';
import ShowSkills from '../utils/ShowSkills';
import TitleSectionPageContainer from '../utils/TitleSectionPageContainer';
import ProcessWork from '../content/ProcessWork';
import AboutMe from '../content/AboutMe';
import { skills } from '../utils/mySkills';

const AboutSection = () => {
  const { t } = useLanguage();
  return (
    <SectionContainer>
      <div className="flex flex-col w-full gap-6">
        <TitleSectionPageContainer title={t('About me', 'Tentang saya')} />

        <AboutMe showHeading={false} />

        <CurrentTimeLineExp />

        <AnimationContainer customClassName="w-full flex flex-col gap-5 mb-8">
          <h2 className="mb-2 text-2xl font-bold tracking-tight text-white md:text-2xl text-start">
            {t('Skills', 'Keahlian')}
          </h2>

          <p className="text-base text-gray-400">
            {t(
              'Languages, libraries, and tools I work with, mostly on the backend.',
              'Bahasa, library, dan tools yang saya gunakan, terutama di sisi backend.'
            )}
          </p>

          <div className="flex flex-col items-start gap-3 mt-3">
            {skills.map(({ title, titleId, techs }) => (
              <div key={title}>
                <h3 className="mb-5 font-bold tracking-tight text-white text-1xl md:text-1xl text-start">
                  {t(title, titleId)}
                </h3>

                <AnimationContainer customClassName="flex items-center flex-wrap gap-3 mb-5">
                  <ShowSkills skills={techs} />
                </AnimationContainer>
              </div>
            ))}
          </div>
        </AnimationContainer>

        <ProcessWork />
      </div>
    </SectionContainer>
  );
};

export default AboutSection;
