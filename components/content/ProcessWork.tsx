'use client';

import type { CSSProperties } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import AnimationContainer from '../utils/AnimationContainer';

// Di layar lebar, langkah 1-3 ke kanan lalu 4-6 kembali ke kiri,
// sehingga langkah 6 tersambung lagi ke langkah 1 sebagai satu siklus
const right =
  'md:top-1/2 md:left-full md:-translate-y-1/2 md:translate-x-0 md:rotate-0';
const down = 'top-full left-1/2 -translate-x-1/2 rotate-90';
const left =
  'md:top-1/2 md:left-auto md:right-full md:-translate-y-1/2 md:translate-x-0 md:rotate-180';
const up = 'hidden md:block bottom-full left-1/2 -translate-x-1/2 -rotate-90';

const steps = [
  {
    title: 'Discover',
    titleId: 'Analisis kebutuhan',
    des: 'Meet with you to agree on goals, users, scope, and constraints.',
    desId:
      'Diskusi untuk menyepakati tujuan, pengguna, ruang lingkup, dan batasan.',
    icon: 'M4 5h16v11H9l-5 4zM8 9h8M8 12h5',
    order: 'md:order-1',
    arrow: `${down} ${right}`
  },
  {
    title: 'Plan',
    titleId: 'Perencanaan',
    des: 'Break the work into a prioritized backlog and short sprints.',
    desId: 'Memecah pekerjaan menjadi backlog berprioritas dan sprint pendek.',
    icon: 'M10 6h10M10 12h10M10 18h10M3.5 6l1.5 1.5L7.5 5M3.5 12l1.5 1.5 2.5-2.5M3.5 18l1.5 1.5 2.5-2.5',
    order: 'md:order-2',
    arrow: `${down} ${right}`
  },
  {
    title: 'Prototype',
    titleId: 'Prototipe',
    des: 'Turn ideas into screens and an API design you can review early.',
    desId:
      'Mengubah ide menjadi tampilan dan rancangan API yang bisa ditinjau lebih awal.',
    icon: 'M4 4h16v16H4zM4 9h16M10 9v11',
    order: 'md:order-3',
    arrow: down
  },
  {
    title: 'Develop',
    titleId: 'Pengembangan',
    des: 'Build the backend and interface in small, reviewable changes.',
    desId:
      'Membangun backend dan antarmuka lewat perubahan kecil yang mudah ditinjau.',
    icon: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
    order: 'md:order-6',
    arrow: `${down} ${left}`
  },
  {
    title: 'Test',
    titleId: 'Pengujian',
    des: 'Run test cases and UAT, then trace and fix the bugs found.',
    desId: 'Menjalankan kasus uji dan UAT, lalu melacak dan memperbaiki bug.',
    icon: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5',
    order: 'md:order-5',
    arrow: `${down} ${left}`
  },
  {
    title: 'Release and review',
    titleId: 'Rilis dan evaluasi',
    des: 'Deploy, monitor, and collect feedback for the next sprint.',
    desId: 'Deploy, pantau, dan kumpulkan masukan untuk sprint berikutnya.',
    icon: 'M12 15V4M7 9l5-5 5 5M4 15v5h16v-5',
    order: 'md:order-4',
    arrow: up
  }
];

const ProcessWork = () => {
  const { t } = useLanguage();

  return (
    <AnimationContainer customClassName="w-full mb-12">
      <h2 className="mb-3 text-2xl font-bold tracking-tight text-white">
        {t('My work process', 'Alur kerja saya')}
      </h2>
      <p className="mb-8 text-base text-gray-400">
        {t(
          'An agile cycle: each release brings feedback that shapes the next sprint.',
          'Siklus agile: setiap rilis menghasilkan masukan untuk sprint berikutnya.'
        )}
      </p>

      <ol className="grid grid-cols-1 gap-10 p-0 m-0 list-none md:grid-cols-3">
        {steps.map(
          ({ title, titleId, des, desId, icon, order, arrow }, index) => (
            <li
              key={title}
              style={{ '--step': index } as CSSProperties}
              className={`process-step relative box-border rounded-xl border border-white/10 bg-[#0c0c0e] p-4 ${order}`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="flex items-center justify-center w-10 h-10 text-indigo-200 rounded-lg process-icon shrink-0 bg-indigo-500/20">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5"
                  >
                    <path d={icon} pathLength={1} />
                  </svg>
                </span>
                <h3 className="text-base font-semibold leading-snug text-white">
                  {index + 1}. {t(title, titleId)}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-gray-400">
                {t(des, desId)}
              </p>

              <svg
                aria-hidden="true"
                viewBox="0 0 40 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`process-arrow absolute w-10 h-10 text-indigo-300 ${arrow}`}
              >
                <path d="M6 20h26" className="process-flow" />
                <path d="M27 14l6 6-6 6" />
              </svg>
            </li>
          )
        )}
      </ol>

      <p className="flex items-center justify-center gap-2 mt-6 text-sm font-medium text-indigo-200 md:hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-4 h-4"
        >
          <path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5" />
        </svg>
        {t(
          'Back to step 1 for the next sprint',
          'Kembali ke langkah 1 untuk sprint berikutnya'
        )}
      </p>
    </AnimationContainer>
  );
};

export default ProcessWork;
