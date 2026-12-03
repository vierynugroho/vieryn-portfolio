'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { useLanguage } from '../i18n/LanguageContext';

export const navItems = [
  { path: '/', en: 'home', id: 'beranda' },
  { path: '/about', en: 'about', id: 'tentang' },
  { path: '/projects', en: 'projects', id: 'proyek' }
  // { path: '/blog', en: 'blog', id: 'blog' }
];

const LinksNav = () => {
  const pathname = usePathname() as string;
  const { t } = useLanguage();

  return (
    <>
      {navItems.map(({ path, en, id }) => {
        const isActive = path === pathname;

        return (
          <Link
            key={path}
            href={path}
            className={clsx(
              'relative hidden lg:inline-block transition ease hover:text-neutral-200 py-[2px] px-[10px]',
              {
                'text-neutral-500': !isActive,
                'font-bold': isActive
              }
            )}
          >
            {isActive && (
              <motion.span
                layoutId="nav-highlight"
                className="absolute -inset-y-1 inset-x-0 rounded-md bg-neutral-800 -z-10"
                transition={{ type: 'spring', stiffness: 350, damping: 30 }}
              />
            )}
            {t(en, id)}
          </Link>
        );
      })}
    </>
  );
};

export default LinksNav;
