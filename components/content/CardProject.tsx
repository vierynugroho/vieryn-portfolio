import Image from 'next/image';
import ExternalLink from '../ui/ExternalLink';
import AnimationContainer from '../utils/AnimationContainer';
import ShowSkills from '../utils/ShowSkills';
import { useLanguage } from '../i18n/LanguageContext';
import { CardProjectProps } from '@/types';

const githubPath =
  'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z';
const webPath =
  'M12 0c6.623 0 12 5.377 12 12s-5.377 12-12 12-12-5.377-12-12 5.377-12 12-12m2.557 16h-5.115c.546 2.46 1.441 4.114 2.558 5.744 1.194-1.741 2.041-3.41 2.557-5.744m-7.157 0h-4.567c1.236 2.825 3.704 4.972 6.755 5.716-1.048-1.733-1.783-3.658-2.188-5.716m13.767 0h-4.567c-.391 1.988-1.095 3.887-2.175 5.694 3.012-.763 5.517-2.895 6.742-5.694m-14.005-6h-4.962c-.267 1.313-.267 2.685 0 4h4.915c-.119-1.329-.101-2.672.047-4m7.661 0h-5.647c-.165 1.326-.185 2.672-.053 4h5.753c.133-1.328.111-2.673-.053-4m6.977 0h-4.963c.148 1.328.166 2.671.048 4h4.915c.26-1.285.273-2.648 0-4m-12.156-7.729c-3.077.732-5.567 2.886-6.811 5.729h4.653c.435-2.042 1.178-3.985 2.158-5.729m2.355-.048c-1.089 1.77-1.91 3.453-2.463 5.777h4.927c-.534-2.246-1.337-3.948-2.464-5.777m2.368.069c1.013 1.812 1.733 3.76 2.146 5.708h4.654c-1.232-2.816-3.762-4.958-6.8-5.708';

const linkClass =
  'inline-flex h-9 items-center gap-2 rounded-lg border border-gray-800 bg-black px-3 text-sm font-medium text-gray-200 transition-all ease hover:border-gray-600 hover:text-white';

// Kartu tanpa screenshot tetap punya visual: inisial judul di atas gradien
const placeholderBackgrounds = [
  'linear-gradient(135deg, #1e3a8a 0%, #0b0b0d 75%)',
  'linear-gradient(135deg, #065f46 0%, #0b0b0d 75%)',
  'linear-gradient(135deg, #7c2d12 0%, #0b0b0d 75%)',
  'linear-gradient(135deg, #581c87 0%, #0b0b0d 75%)'
];

const placeholderFor = (title: string) =>
  placeholderBackgrounds[
    title.split('').reduce((sum, c) => sum + c.charCodeAt(0), 0) %
      placeholderBackgrounds.length
  ];

export const ProjectThumb = ({
  title,
  image,
  sizes = '(min-width: 768px) 280px, 100vw'
}: {
  title: string;
  image?: string;
  sizes?: string;
}) => (
  <div className="relative w-full overflow-hidden rounded-md border border-gray-800 aspect-[16/10]">
    {image ? (
      <Image
        src={image}
        alt={title}
        fill
        sizes={sizes}
        className="object-cover object-top"
      />
    ) : (
      <div
        className="flex items-center justify-center w-full h-full"
        style={{ backgroundImage: placeholderFor(title) }}
      >
        <span className="px-4 text-xl font-semibold text-center text-white/80">
          {title.split(' - ')[0]}
        </span>
      </div>
    )}
  </div>
);

const CardProject = ({
  title,
  des,
  category,
  repo,
  link,
  image,
  featured
}: CardProjectProps) => {
  const { t } = useLanguage();

  return (
    <AnimationContainer
      customClassName={`w-full rounded border bg-[#080809] p-4 shadow-sm transition-all ease hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] ${
        featured
          ? 'border-indigo-500/60 hover:border-indigo-400'
          : 'border-gray-800 hover:border-gray-700'
      }`}
    >
      <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-[280px_minmax(0,1fr)]">
        <ProjectThumb title={title} image={image} />

        <div className="flex flex-col items-start w-full min-w-0 gap-4">
          {featured && (
            <span className="rounded bg-indigo-600 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-white">
              {t('Featured project', 'Proyek unggulan')}
            </span>
          )}

          <h3 className="text-2xl font-medium text-white">{title}</h3>

          <p className="text-base text-gray-400">{des}</p>

          <div className="flex flex-wrap items-center gap-3">
            <ShowSkills skills={category.split(' - ')} />
          </div>

          {(repo || link) && (
            <div className="flex flex-wrap items-center gap-3 mt-auto">
              {link && link !== repo && (
                <ExternalLink href={link} customClassName={linkClass}>
                  <svg
                    fill="currentColor"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path d={webPath} />
                  </svg>
                  {link.includes('npmjs.com')
                    ? 'npm package'
                    : t('Live demo', 'Lihat demo')}
                </ExternalLink>
              )}

              {repo && (
                <ExternalLink href={repo} customClassName={linkClass}>
                  <svg
                    fill="currentColor"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path d={githubPath} />
                  </svg>
                  {t('Source code', 'Source code')}
                </ExternalLink>
              )}
            </div>
          )}
        </div>
      </div>
    </AnimationContainer>
  );
};

export default CardProject;
