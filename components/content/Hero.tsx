'use client';
import Image from 'next/image';
import AnimationContainer from '../utils/AnimationContainer';
import { calculateDuration } from './CurrentTimeLineExp';
import { useLanguage } from '../i18n/LanguageContext';

const Hero = () => {
  const { t } = useLanguage();
  const years = parseInt(calculateDuration('2022-01-01'), 10);

  const highlights = [
    { value: `${years}+`, label: t('Years of experience', 'Tahun pengalaman') },
    { value: '20+', label: t('Projects built', 'Proyek dikerjakan') },
    {
      value: '5+',
      label: t('Companies and clients', 'Perusahaan dan klien')
    }
  ];

  return (
    <div className="flex flex-col-reverse items-center justify-between w-full mb-16 lg:flex-row">
      <AnimationContainer customClassName="flex flex-col items-center justify-between lg:items-start p-0 lg:pr-8">
        <h1 className="mx-auto mb-3 text-3xl font-bold tracking-tight text-center text-white lg:text-5xl lg:text-start lg:mx-0">
          Viery Nugroho
        </h1>

        <h2 className="mx-auto mb-3 text-lg font-semibold text-center text-gray-200 lg:mx-0 lg:text-start">
          Software Developer
        </h2>

        <p className="mb-6 text-base text-center text-gray-400 lg:text-start">
          {t(
            `${years}+ years of experience building and maintaining web applications for companies and clients, from development to deployment, including leading a team and assisting in university classes.`,
            `Berpengalaman ${years}+ tahun membangun dan memelihara aplikasi web untuk perusahaan dan klien, mulai dari pengembangan hingga deployment, termasuk memimpin tim dan menjadi asisten dosen.`
          )}
        </p>

        <dl className="flex justify-center w-full gap-8 mb-8 lg:justify-start">
          {highlights.map(({ value, label }) => (
            <div
              key={label}
              className="flex flex-col-reverse items-center lg:items-start"
            >
              <dt className="text-sm text-center text-gray-500 lg:text-start">
                {label}
              </dt>
              <dd className="m-0 text-3xl font-bold text-white">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-row flex-wrap justify-center items-center gap-4 lg:justify-start lg:items-start mb-4">
          <a
            href="https://drive.google.com/drive/folders/1f1TBrdYjTWhYcreHDA0HHVst0QS3urY9?usp=sharing"
            target="_blank"
            download="Viery_Nugroho_CV.pdf"
            className="flex items-center gap-2 px-4 py-2 font-bold transition bg-white rounded-lg text-dark hover:bg-slate-200"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-5 h-5"
            >
              <path
                fillRule="evenodd"
                d="M5 10a.75.75 0 01.75-.75h2.5V4a.75.75 0 011.5 0v5.25h2.5a.75.75 0 01.53 1.28l-3.5 3.5a.75.75 0 01-1.06 0l-3.5-3.5A.75.75 0 015 10zm-2 5.25a.75.75 0 01.75-.75h10.5a.75.75 0 110 1.5H3.75a.75.75 0 01-.75-.75z"
                clipRule="evenodd"
              />
            </svg>
            {t('Download CV', 'Unduh CV')}
          </a>
          <a
            href="https://www.linkedin.com/in/viery-nugroho/"
            target="_blank"
            className="flex items-center gap-2 px-4 py-2 font-bold transition bg-blue-600 rounded-lg text-white hover:bg-blue-700"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className="w-5 h-5"
            >
              <circle cx="12" cy="8" r="4" stroke="currentColor" />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8h3m-1.5-1.5v3"
              />
            </svg>
            {t('Connect', 'Hubungi')}
          </a>
          <a
            href="https://www.upwork.com/freelancers/~0142c77e936c28e30a?mp_source=share"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-4 py-2 font-bold transition bg-green-700 rounded-lg text-white hover:bg-green-800"
          >
            Upwork
          </a>
        </div>
      </AnimationContainer>

      <AnimationContainer customClassName="w-[80px] sm:w-[176px] shrink-0 relative mb-6 lg:mb-0">
        <Image
          alt="Viery Nugroho"
          height={176}
          width={176}
          src="/viery.jpg"
          sizes="30vw"
          priority
          className="rounded-[8px] filter grayscale hover:grayscale-0 transition ease"
        />
      </AnimationContainer>
    </div>
  );
};

export default Hero;
