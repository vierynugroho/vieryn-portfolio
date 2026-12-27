'use client';

import { useState } from 'react';
import CardProject from './CardProject';
import { useLanguage } from '../i18n/LanguageContext';
import { projects, type Project } from '../utils/projects';

const filters = [
  { label: 'Next.js', tags: ['nextjs'] },
  { label: 'Express', tags: ['expressjs', 'express'] },
  { label: 'NestJS', tags: ['nestjs'] },
  { label: 'Go & Rust', tags: ['golang', 'rust'] },
  { label: 'PHP & Laravel', tags: ['php', 'laravel'] },
  { label: 'Python', tags: ['python'] }
];

// Proyek tanpa screenshot yang tampil sebelum tombol "lihat semua" ditekan
const INITIAL_OTHERS = 6;

const normalize = (text: string) => text.toLowerCase().replace(/[.\s-]/g, '');

const SearchAllProjects = () => {
  const { t } = useLanguage();
  const [keyword, setKeyword] = useState('');
  const [filter, setFilter] = useState('');
  const [showAll, setShowAll] = useState(false);

  const activeTags = filters.find(({ label }) => label === filter)?.tags;
  const query = normalize(keyword);

  const results = projects.filter(({ title, des, desId, category }) => {
    const tags = category.toLowerCase().split(' - ');
    const matchFilter =
      !activeTags || activeTags.some((tag) => tags.includes(tag));
    const matchKeyword = [title, des, desId, category].some((text) =>
      normalize(text).includes(query)
    );
    return matchFilter && matchKeyword;
  });

  const others = results.filter(({ image }) => !image);
  const collapsed =
    !showAll && !query && !filter && others.length > INITIAL_OTHERS;

  const groups: { title: string; items: Project[] }[] = [
    {
      title: t('Highlights', 'Sorotan'),
      items: results.filter(({ image }) => image)
    },
    {
      title: t('More projects', 'Proyek lainnya'),
      items: collapsed ? others.slice(0, INITIAL_OTHERS) : others
    }
  ];

  const reset = () => {
    setKeyword('');
    setFilter('');
  };

  const chipClass = (active: boolean) =>
    `h-9 rounded-full border px-4 text-sm font-medium transition ease ${
      active
        ? 'border-white bg-white text-black'
        : 'border-white/10 bg-white/[0.04] text-gray-300 hover:border-white/40 hover:text-white'
    }`;

  return (
    <div className="w-full mb-12">
      <label htmlFor="search" className="sr-only">
        {t('Search projects', 'Cari proyek')}
      </label>
      <input
        id="search"
        type="search"
        value={keyword}
        onChange={(event) => setKeyword(event.target.value)}
        placeholder={t(
          'Search by name or technology',
          'Cari nama atau teknologi'
        )}
        className="box-border w-full h-12 px-4 mb-4 text-base text-white transition border rounded-xl outline-none appearance-none border-white/10 bg-white/[0.04] placeholder:text-gray-300 ease hover:border-white/30 focus:border-indigo-400"
      />

      <div
        role="group"
        aria-label={t('Filter by technology', 'Saring berdasarkan teknologi')}
        className="flex flex-wrap gap-2 mb-6"
      >
        <button
          type="button"
          aria-pressed={!filter}
          onClick={() => setFilter('')}
          className={chipClass(!filter)}
        >
          {t('All', 'Semua')}
        </button>
        {filters.map(({ label }) => (
          <button
            key={label}
            type="button"
            aria-pressed={filter === label}
            onClick={() => setFilter(label)}
            className={chipClass(filter === label)}
          >
            {label}
          </button>
        ))}
      </div>

      <p role="status" className="mb-8 text-sm text-gray-400">
        {t(
          `${results.length} ${results.length === 1 ? 'project' : 'projects'}`,
          `${results.length} proyek`
        )}
      </p>

      {results.length === 0 && (
        <div className="p-8 text-center border border-dashed rounded-xl border-white/20">
          <p className="mb-4 text-gray-300">
            {t(
              'No projects match your search.',
              'Tidak ada proyek yang cocok dengan pencarianmu.'
            )}
          </p>
          <button type="button" onClick={reset} className={chipClass(false)}>
            {t('Clear search', 'Hapus pencarian')}
          </button>
        </div>
      )}

      {groups.map(
        ({ title, items }) =>
          items.length > 0 && (
            <section key={title} className="mb-12">
              <h2 className="mb-4 text-xl font-bold tracking-tight text-white">
                {title}
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 [&:has([aria-expanded=true])]:items-start">
                {items.map((project) => (
                  <CardProject key={project.id} project={project} />
                ))}
              </div>
            </section>
          )
      )}

      {collapsed && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="box-border w-full px-5 -mt-6 text-sm font-semibold text-white transition border border-gray-700 rounded-lg h-11 sm:w-auto ease hover:border-white hover:bg-white/10"
        >
          {t(
            `Show ${others.length - INITIAL_OTHERS} more projects`,
            `Tampilkan ${others.length - INITIAL_OTHERS} proyek lagi`
          )}
        </button>
      )}
    </div>
  );
};

export default SearchAllProjects;
