'use client';

import { useLanguage } from '../i18n/LanguageContext';
import CurrentTimeLineExp from '../content/CurrentTimeLineExp';
import SectionContainer from '../utils/SectionContainer';
import TitleSectionPageContainer from '../utils/TitleSectionPageContainer';
import ProcessWork from '../content/ProcessWork';
import AboutMe from '../content/AboutMe';
import SkillsShowcase from '../content/SkillsShowcase';

const AboutSection = () => {
  const { t } = useLanguage();
  return (
    <SectionContainer>
      <div className="flex flex-col w-full gap-6">
        <TitleSectionPageContainer title={t('About me', 'Tentang saya')} />

        <AboutMe showHeading={false} />

        <CurrentTimeLineExp />

        <SkillsShowcase />

        <ProcessWork />
      </div>
    </SectionContainer>
  );
};

export default AboutSection;
