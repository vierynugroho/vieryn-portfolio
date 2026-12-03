'use client';

import { useLanguage } from '../i18n/LanguageContext';
import Link from 'next/link';

const LinksMenu = [
  {
    name: 'Home',
    nameId: 'Beranda',
    path: '/',
    delay: '150ms'
  },
  {
    name: 'About',
    nameId: 'Tentang',
    path: '/about',
    delay: '175ms'
  },
  {
    name: 'Projects',
    nameId: 'Proyek',
    path: '/projects',
    delay: '200ms'
  }
  // {
  //   name: 'Blog',
  //   path: '/blog',
  //   delay: '225ms'
  // },
];

const LinksMenuNav = () => {
  const { t } = useLanguage();
  return (
    <>
      {LinksMenu.map(({ name, nameId, path, delay }) => (
        <li
          key={name}
          className="border-gray-700 text-gray-100 text-sm font-semibold"
          style={{ transitionDelay: delay }}
        >
          <Link href={path} className="pb-4">
            {t(name, nameId)}
          </Link>
        </li>
      ))}
    </>
  );
};

export default LinksMenuNav;
