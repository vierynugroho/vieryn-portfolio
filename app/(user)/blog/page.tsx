'use client';

import { useLanguage } from '@/components/i18n/LanguageContext';
import SectionContainer from '@/components/utils/SectionContainer';
import TitleSectionPageContainer from '@/components/utils/TitleSectionPageContainer';

const Blog = () => {
  const { t } = useLanguage();

  return (
    <SectionContainer>
      <div
        className="w-full flex flex-col items-center gap-6"
        style={{ height: '100vh' }}
      >
        <TitleSectionPageContainer
          title={t('Coming soon...', 'Segera hadir...')}
        />
      </div>
    </SectionContainer>
  );
};

export default Blog;
