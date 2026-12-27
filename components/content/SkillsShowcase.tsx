'use client';

import type { CSSProperties } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import AnimationContainer from '../utils/AnimationContainer';
import { skills } from '../utils/mySkills';

const SkillsShowcase = () => {
  const { t } = useLanguage();

  return (
    <AnimationContainer customClassName="w-full mb-12">
      <h2 className="mb-3 text-2xl font-bold tracking-tight text-white">
        {t('Skills', 'Keahlian')}
      </h2>

      <p className="mb-8 text-base text-gray-400">
        {t(
          'The languages, frameworks, and tools I work with, mostly on the backend.',
          'Bahasa, framework, dan tools yang saya gunakan, terutama di sisi backend.'
        )}
      </p>

      <div className="flex flex-col gap-8">
        {skills.map(({ title, titleId, techs }) => (
          <div key={title}>
            <h3 className="mb-3 text-sm font-semibold text-gray-300">
              {t(title, titleId)}
            </h3>

            <ul className="grid grid-cols-3 gap-2 p-0 m-0 list-none sm:grid-cols-4 md:grid-cols-7 sm:gap-3">
              {techs.map(({ name, icon, color }) => (
                <li
                  key={name}
                  style={{ '--brand': color } as CSSProperties}
                  className="group flex flex-col items-center justify-center gap-2.5 px-0.5 py-4 rounded-xl border border-white/10 bg-white/[0.03] transition duration-200 hover:border-[color:var(--brand)] hover:bg-white/[0.06] motion-safe:hover:-translate-y-1"
                >
                  <svg
                    aria-hidden="true"
                    fill="currentColor"
                    className="w-8 h-8 text-[color:var(--brand)]"
                  >
                    <use href={`/skills.svg#${icon}`} />
                  </svg>
                  <span className="text-xs font-medium tracking-tight text-center text-gray-400 transition group-hover:text-white">
                    {name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </AnimationContainer>
  );
};

export default SkillsShowcase;
