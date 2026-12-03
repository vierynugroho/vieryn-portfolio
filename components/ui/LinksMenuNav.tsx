'use client';

import Link from 'next/link';
import clsx from 'clsx';
import { usePathname } from 'next/navigation';
import { useLanguage } from '../i18n/LanguageContext';
import { navItems } from './LinksNav';

const LinksMenuNav = ({ onNavigate }: { onNavigate: () => void }) => {
  const pathname = usePathname() as string;
  const { t } = useLanguage();

  return (
    <>
      {navItems.map(({ path, en, id }) => (
        <li key={path}>
          <Link
            href={path}
            onClick={onNavigate}
            className={clsx(
              'block rounded-md px-3 py-2 text-sm font-semibold capitalize transition ease',
              {
                'bg-neutral-800 text-white': path === pathname,
                'text-neutral-400 hover:text-white': path !== pathname
              }
            )}
          >
            {t(en, id)}
          </Link>
        </li>
      ))}
    </>
  );
};

export default LinksMenuNav;
