'use client';

import type { CSSProperties } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import AnimationContainer from '../utils/AnimationContainer';
import { skills, type SkillLabel } from '../utils/mySkills';

const labels: Record<
  SkillLabel,
  { en: string; id: string; className: string }
> = {
  main: {
    en: 'Main stack',
    id: 'Andalan',
    className: 'bg-amber-300 text-amber-950'
  },
  advanced: {
    en: 'Advanced',
    id: 'Mahir',
    className: 'bg-emerald-400 text-emerald-950'
  },
  intermediate: {
    en: 'Intermediate',
    id: 'Menengah',
    className: 'bg-indigo-300 text-indigo-950'
  },
  basic: {
    en: 'Basic',
    id: 'Dasar',
    className: 'bg-neutral-300 text-neutral-900'
  }
};

// Pita dengan ujung bercabang yang melintang di bagian bawah kotak
const SkillRibbon = ({ label }: { label: SkillLabel }) => {
  const { t } = useLanguage();
  const { en, id, className } = labels[label];
  return (
    <span
      className={`absolute -bottom-2 -inset-x-1 py-0.5 text-center text-[11px] font-bold leading-4 [clip-path:polygon(0_0,100%_0,calc(100%_-_6px)_50%,100%_100%,0_100%,6px_50%)] ${className}`}
    >
      {t(en, id)}
    </span>
  );
};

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

            <ul
              className={`grid grid-cols-3 p-0 m-0 list-none sm:grid-cols-4 md:grid-cols-7 ${
                techs.some(({ label }) => label)
                  ? 'gap-x-3 gap-y-5 pb-2'
                  : 'gap-2 sm:gap-3'
              }`}
            >
              {techs.map(({ name, icon, color, label }) => (
                <li
                  key={name}
                  style={{ '--brand': color } as CSSProperties}
                  className="relative group flex flex-col items-center justify-center gap-2.5 px-0.5 py-4 rounded-xl border border-white/10 bg-white/[0.03] transition duration-200 hover:border-[color:var(--brand)] hover:bg-white/[0.06] motion-safe:hover:-translate-y-1"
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
                  {label && <SkillRibbon label={label} />}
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
