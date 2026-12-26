'use client';
import Image from 'next/image';
import {
  DocumentIcon,
  FolderIcon,
  LinkedinIcon,
  UpworkIcon
} from '../icons/BrandIcons';
import AnimationContainer from '../utils/AnimationContainer';
import { calculateDuration } from './CurrentTimeLineExp';
import { useLanguage } from '../i18n/LanguageContext';

const buttonBase =
  'inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg border px-3 text-sm font-semibold transition ease sm:px-5';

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

  const actions = [
    {
      href: 'https://drive.google.com/drive/folders/1f1TBrdYjTWhYcreHDA0HHVst0QS3urY9?usp=sharing',
      label: 'Curriculum Vitae',
      className: 'bg-white text-black border-white hover:bg-slate-200',
      icon: <DocumentIcon />
    },
    {
      href: 'https://drive.google.com/drive/folders/1oK13y7E4_nUVvKGe_Fy-qiFrCFN3R-KH?usp=sharing',
      label: t('Portfolio', 'Portofolio'),
      className:
        'bg-transparent text-white border-gray-600 hover:border-white hover:bg-white/10',
      icon: <FolderIcon />
    },
    {
      href: 'https://www.linkedin.com/in/viery-nugroho/',
      label: 'LinkedIn',
      className: 'bg-[#0a66c2] text-white border-[#0a66c2] hover:bg-[#08539e]',
      icon: <LinkedinIcon />
    },
    {
      href: 'https://www.upwork.com/freelancers/~0142c77e936c28e30a?mp_source=share',
      label: 'Upwork',
      className: 'bg-[#14a800] text-white border-[#14a800] hover:bg-[#108a00]',
      icon: <UpworkIcon />
    }
  ];

  return (
    <div className="flex flex-col-reverse items-center justify-between w-full mb-16 lg:flex-row">
      <AnimationContainer customClassName="flex flex-col items-center justify-between lg:items-start p-0 lg:pr-8">
        <h1 className="mx-auto mb-3 text-3xl font-bold tracking-tight text-center text-white lg:text-5xl lg:text-start lg:mx-0">
          Viery Nugroho
        </h1>

        <h2 className="mx-auto mb-3 text-lg font-semibold text-center text-gray-200 lg:mx-0 lg:text-start">
          {t(
            'Fullstack Web Developer, Backend Specialist',
            'Fullstack Web Developer, Spesialis Backend'
          )}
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
        <div className="grid w-full max-w-md grid-cols-1 gap-3 mx-auto mb-4 sm:grid-cols-2 lg:mx-0">
          {actions.map(({ href, label, className, icon }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonBase} ${className}`}
            >
              {icon}
              {label}
            </a>
          ))}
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
