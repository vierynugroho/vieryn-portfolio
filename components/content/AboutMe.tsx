'use client';

import { useLanguage } from '../i18n/LanguageContext';
import AnimationContainer from '../utils/AnimationContainer';
import { calculateDuration } from './CurrentTimeLineExp';

const AboutMe = ({
  showHeading = true,
  showFocus = true
}: {
  showHeading?: boolean;
  showFocus?: boolean;
}) => {
  const { t } = useLanguage();
  const years = parseInt(calculateDuration('2022-01-01'), 10);

  const facts = [
    {
      label: t('Current role', 'Peran saat ini'),
      value: t(
        'Fullstack Web Developer, Backend Specialist',
        'Fullstack Web Developer, Spesialis Backend'
      )
    },
    {
      label: t('Experience', 'Pengalaman'),
      value: t(
        `${years}+ years building web applications`,
        `${years}+ tahun membangun aplikasi web`
      )
    },
    {
      label: t('Open to', 'Terbuka untuk'),
      value: t(
        'Full-time, contract, and freelance',
        'Full-time, kontrak, dan freelance'
      )
    },
    {
      label: t('Location', 'Lokasi'),
      value: t(
        'Blitar, Indonesia (UTC+7), remote or on-site',
        'Blitar, Indonesia (WIB), remote atau on-site'
      )
    }
  ];

  const focus = [
    {
      title: t('Backend & API', 'Backend & API'),
      des: t(
        'REST APIs, queues, caching, and databases that stay reliable as they grow.',
        'REST API, antrean, caching, dan database yang tetap andal saat sistem berkembang.'
      )
    },
    {
      title: t('Fullstack products', 'Produk fullstack'),
      des: t(
        'SaaS and client apps with Next.js, from data design to deployment.',
        'SaaS dan aplikasi klien dengan Next.js, dari desain data hingga deployment.'
      )
    },
    {
      title: t('Quality assurance', 'Quality assurance'),
      des: t(
        'Test design, UAT, and automated tests so releases stay stable.',
        'Perancangan kasus uji, UAT, dan tes otomatis agar rilis tetap stabil.'
      )
    }
  ];

  return (
    <AnimationContainer customClassName="w-full mb-16">
      {showHeading && (
        <h2 className="mb-6 text-2xl font-bold tracking-tight text-center text-white lg:text-start">
          {t('About me', 'Tentang saya')}
        </h2>
      )}

      <a
        href="/#contact"
        className="inline-flex items-center gap-2 px-3 py-1 mb-5 text-sm font-medium transition border rounded-full text-emerald-300 border-emerald-500/40 bg-emerald-500/10 hover:border-emerald-400 ease"
      >
        <span className="relative flex w-2 h-2">
          <span className="absolute inline-flex w-full h-full rounded-full opacity-75 animate-ping bg-emerald-400" />
          <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-400" />
        </span>
        {t('Open to new opportunities', 'Terbuka untuk peluang baru')}
      </a>

      <p className="text-base text-gray-300">
        {t(
          `Fullstack web developer specializing in backend, with ${years}+ years of experience. I design APIs and data models, build the interfaces on top of them with Next.js, and take features all the way to production.`,
          `Fullstack web developer spesialis backend dengan pengalaman ${years}+ tahun. Saya merancang API dan struktur data, membangun antarmukanya dengan Next.js, lalu membawa fitur hingga ke production.`
        )}
      </p>

      <p className="mt-3 text-base text-gray-400">
        {t(
          'I work on company products, client projects, and my own SaaS at Janji Ngoding, where I lead a small team. I am also deepening my QA skills through the MySkill Software Quality Assurance course.',
          'Saya mengerjakan produk perusahaan, proyek klien, dan SaaS sendiri di Janji Ngoding, tempat saya memimpin tim kecil. Saat ini saya juga memperdalam QA melalui kursus Software Quality Assurance di MySkill.'
        )}
      </p>

      <dl className="grid grid-cols-1 gap-x-6 gap-y-3 mt-6 sm:grid-cols-2">
        {facts.map(({ label, value }) => (
          <div key={label} className="pl-3 border-l-2 border-gray-800">
            <dt className="text-xs tracking-wide text-gray-500 uppercase">
              {label}
            </dt>
            <dd className="m-0 text-sm text-white">{value}</dd>
          </div>
        ))}
      </dl>

      {showFocus && (
        <div className="grid grid-cols-1 gap-3 mt-6 sm:grid-cols-3">
          {focus.map(({ title, des }) => (
            <div
              key={title}
              className="p-4 rounded border border-gray-800 bg-[#080809] transition ease hover:border-gray-700"
            >
              <h3 className="mb-1 text-base font-semibold text-white">
                {title}
              </h3>
              <p className="text-sm text-gray-400">{des}</p>
            </div>
          ))}
        </div>
      )}
    </AnimationContainer>
  );
};

export default AboutMe;
