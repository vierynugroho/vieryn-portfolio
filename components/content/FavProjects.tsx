'use client';

import Link from 'next/link';
import CardProject from './CardProject';
import { useLanguage } from '../i18n/LanguageContext';
import AnimationContainer from '../utils/AnimationContainer';
import { homeProjects, projects } from '../utils/projects';

const FavProjects = () => {
  const { t } = useLanguage();

  return (
    <AnimationContainer customClassName="w-full mb-16">
      <h2 className="mb-6 text-2xl font-bold tracking-tight text-white">
        {t('Projects', 'Proyek')}
      </h2>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 [&:has([aria-expanded=true])]:items-start">
        {homeProjects.map((project, index) => (
          <div
            key={project.id}
            className={index > 3 ? 'hidden sm:flex' : 'flex'}
          >
            <CardProject project={project} />
          </div>
        ))}
      </div>

      <Link
        href="/projects"
        className="box-border inline-flex items-center justify-center w-full h-11 px-5 mt-6 text-sm font-semibold text-white transition border border-gray-700 rounded-lg sm:w-auto ease hover:border-white hover:bg-white/10"
      >
        {t(
          `View all ${projects.length} projects`,
          `Lihat semua ${projects.length} proyek`
        )}
      </Link>
    </AnimationContainer>
  );
};

export default FavProjects;
