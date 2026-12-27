'use client';

import { useState } from 'react';
import Image from 'next/image';
import ExternalLink from '../ui/ExternalLink';
import TechTags from '../utils/TechTags';
import { useLanguage } from '../i18n/LanguageContext';
import type { Project } from '../utils/projects';

const githubPath =
  'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z';
const webPath =
  'M12 0c6.623 0 12 5.377 12 12s-5.377 12-12 12-12-5.377-12-12 5.377-12 12-12m2.557 16h-5.115c.546 2.46 1.441 4.114 2.558 5.744 1.194-1.741 2.041-3.41 2.557-5.744m-7.157 0h-4.567c1.236 2.825 3.704 4.972 6.755 5.716-1.048-1.733-1.783-3.658-2.188-5.716m13.767 0h-4.567c-.391 1.988-1.095 3.887-2.175 5.694 3.012-.763 5.517-2.895 6.742-5.694m-14.005-6h-4.962c-.267 1.313-.267 2.685 0 4h4.915c-.119-1.329-.101-2.672.047-4m7.661 0h-5.647c-.165 1.326-.185 2.672-.053 4h5.753c.133-1.328.111-2.673-.053-4m6.977 0h-4.963c.148 1.328.166 2.671.048 4h4.915c.26-1.285.273-2.648 0-4m-12.156-7.729c-3.077.732-5.567 2.886-6.811 5.729h4.653c.435-2.042 1.178-3.985 2.158-5.729m2.355-.048c-1.089 1.77-1.91 3.453-2.463 5.777h4.927c-.534-2.246-1.337-3.948-2.464-5.777m2.368.069c1.013 1.812 1.733 3.76 2.146 5.708h4.654c-1.232-2.816-3.762-4.958-6.8-5.708';

const linkClass =
  'inline-flex items-center gap-1.5 py-1.5 text-xs font-semibold text-gray-200 underline-offset-4 transition ease hover:text-white hover:underline';

// Kata kunci umum hanya dipakai untuk pencarian, tidak ditampilkan sebagai tag
const hiddenTags = new Set([
  'janji ngoding',
  'work',
  'api',
  'backend',
  'frontend',
  'package',
  'game',
  'rental',
  'catering',
  'education',
  'whiteboard'
]);

const LinkIcon = ({ path }: { path: string }) => (
  <svg
    aria-hidden="true"
    fill="currentColor"
    width="14"
    height="14"
    viewBox="0 0 24 24"
  >
    <path d={path} />
  </svg>
);

const CardProject = ({ project }: { project: Project }) => {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);

  const { title, category, repo, link, image, featured } = project;
  const des = t(project.des, project.desId);
  const tags = category.split(' - ');
  const demo = link && link !== repo ? link : '';
  const isLong = des.length > 70;

  const origin = tags.includes('janji ngoding')
    ? 'Janji Ngoding'
    : tags.includes('work')
    ? t('Company project', 'Proyek perusahaan')
    : '';

  return (
    <article
      className={`box-border flex flex-col w-full h-full min-w-0 overflow-hidden rounded-xl border bg-[#0c0c0e] transition duration-200 ease motion-safe:hover:-translate-y-1 ${
        featured
          ? 'border-indigo-500/60 hover:border-indigo-400'
          : 'border-white/10 hover:border-white/30'
      }`}
    >
      {image && (
        <div className="relative w-full border-b border-white/10 aspect-[2/1] sm:aspect-[16/9]">
          <Image
            src={image}
            alt={t(`Screenshot of ${title}`, `Tampilan ${title}`)}
            fill
            sizes="(min-width: 768px) 245px, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top"
          />
        </div>
      )}

      <div className="flex flex-col flex-1 gap-2.5 p-3.5 text-start">
        <div>
          {(featured || origin) && (
            <p className="mb-1 text-xs font-medium text-indigo-300">
              {[featured && t('Featured', 'Unggulan'), origin]
                .filter(Boolean)
                .join(' · ')}
            </p>
          )}
          <h3 className="text-base font-semibold leading-snug text-white">
            {title}
          </h3>
        </div>

        <div>
          <p
            className={`text-[13px] leading-5 text-gray-400 ${
              isLong && !expanded ? 'line-clamp-2' : ''
            }`}
          >
            {des}
          </p>
          {isLong && (
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((value) => !value)}
              className="py-1 text-xs font-medium text-gray-300 underline-offset-4 hover:underline"
            >
              {expanded
                ? t('Show less', 'Tutup')
                : t('Read more', 'Selengkapnya')}
            </button>
          )}
        </div>

        <TechTags
          techs={tags.filter((tag) => !hiddenTags.has(tag.toLowerCase()))}
          max={4}
        />

        {(demo || repo) && (
          <div className="flex flex-wrap gap-x-4 pt-1 mt-auto">
            {demo && (
              <ExternalLink href={demo} customClassName={linkClass}>
                <LinkIcon path={webPath} />
                {demo.includes('npmjs.com')
                  ? t('npm package', 'Paket npm')
                  : t('Live demo', 'Lihat demo')}
              </ExternalLink>
            )}
            {repo && (
              <ExternalLink href={repo} customClassName={linkClass}>
                <LinkIcon path={githubPath} />
                {t('Source code', 'Kode sumber')}
              </ExternalLink>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

export default CardProject;
