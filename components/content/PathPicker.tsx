'use client';

import { useLanguage } from '../i18n/LanguageContext';
import AnimationContainer from '../utils/AnimationContainer';
import LearningChips from './LearningChips';

// Dua kartu pintasan ke bagian Fullstack dan QA di homepage
const PathPicker = () => {
  const { t } = useLanguage();

  const paths = [
    {
      href: '#fullstack',
      no: '01',
      title: 'Fullstack Web Developer',
      des: t(
        'SaaS products, APIs, and client apps, specializing in backend.',
        'Produk SaaS, API, dan aplikasi klien, dengan spesialisasi backend.'
      ),
      stats: [
        { value: '20+', label: t('projects', 'proyek') },
        {
          value: '110',
          label: t('API endpoints in one SaaS', 'endpoint API di satu SaaS')
        }
      ],
      learning: [t('Go', 'Go'), t('Security', 'Keamanan aplikasi')],
      accent2: 'indigo' as const,
      card: 'border-indigo-500/30 from-indigo-500/15 hover:border-indigo-400 hover:shadow-indigo-500/10',
      accent: 'text-indigo-300',
      arrow:
        'bg-indigo-500/15 text-indigo-200 group-hover:bg-indigo-500 group-hover:text-white'
    },
    {
      href: '#qa',
      no: '02',
      title: 'Quality Assurance',
      des: t(
        'Test design, UAT, and bug tracing down to the code.',
        'Perancangan kasus uji, UAT, dan penelusuran bug hingga ke kode.'
      ),
      stats: [
        {
          value: '363',
          label: t('manual E2E test cases', 'kasus uji E2E manual')
        },
        {
          value: t('96.77%', '96,77%'),
          label: t('thesis test cases valid', 'kasus uji skripsi valid')
        }
      ],
      learning: [
        t('Manual testing', 'Testing manual'),
        t('Test automation', 'Otomasi pengujian')
      ],
      accent2: 'emerald' as const,
      card: 'border-emerald-500/30 from-emerald-500/15 hover:border-emerald-400 hover:shadow-emerald-500/10',
      accent: 'text-emerald-300',
      arrow:
        'bg-emerald-500/15 text-emerald-200 group-hover:bg-emerald-500 group-hover:text-white'
    }
  ];

  return (
    <AnimationContainer customClassName="w-full mb-16">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {paths.map(
          ({
            href,
            no,
            title,
            des,
            stats,
            learning,
            accent2,
            card,
            accent,
            arrow
          }) => (
            <a
              key={href}
              href={href}
              className={`group relative flex flex-col gap-4 p-5 overflow-hidden rounded-xl border bg-gradient-to-br to-transparent transition duration-300 ease hover:-translate-y-1 hover:shadow-2xl ${card}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p
                    className={`mb-1 text-xs font-semibold tracking-widest ${accent}`}
                  >
                    {no}
                  </p>
                  <h3 className="text-lg font-bold leading-snug text-white">
                    {title}
                  </h3>
                </div>

                <span
                  className={`flex items-center justify-center w-9 h-9 rounded-full shrink-0 transition duration-300 ease group-hover:translate-y-1 ${arrow}`}
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-4 h-4"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 3a.75.75 0 01.75.75v10.638l3.96-4.158a.75.75 0 111.08 1.04l-5.25 5.5a.75.75 0 01-1.08 0l-5.25-5.5a.75.75 0 111.08-1.04l3.96 4.158V3.75A.75.75 0 0110 3z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
              </div>

              <p className="text-sm text-gray-400">{des}</p>

              <dl className="flex gap-6 pt-4 mt-auto border-t border-white/10">
                {stats.map(({ value, label }) => (
                  <div key={label}>
                    <dd className="m-0 text-xl font-bold text-white">
                      {value}
                    </dd>
                    <dt className="text-xs text-gray-500">{label}</dt>
                  </div>
                ))}
              </dl>

              <LearningChips
                size="sm"
                label={t('Learning', 'Dipelajari')}
                items={learning}
                accent={accent2}
              />
            </a>
          )
        )}
      </div>
    </AnimationContainer>
  );
};

export default PathPicker;
