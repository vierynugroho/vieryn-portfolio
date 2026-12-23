'use client';

import Link from 'next/link';
import { useLanguage } from '../i18n/LanguageContext';
import AnimationContainer from '../utils/AnimationContainer';

// Ringkasan untuk homepage; timeline lengkap ada di halaman About
const ExperienceHighlights = () => {
  const { t } = useLanguage();

  const items = [
    {
      company: 'Shieldtag',
      role: 'Backend Developer',
      date: t('Aug 2025 – Dec 2026', 'Agu 2025 – Des 2026'),
      des: t(
        'Product authentication APIs, QR dashboards, and QR image services in Go and Rust.',
        'API autentikasi produk, dashboard QR, dan layanan gambar QR dengan Go dan Rust.'
      )
    },
    {
      company: 'Janji Ngoding',
      role: 'Founder & Fullstack Developer',
      date: t('Apr 2025 – now', 'Apr 2025 – sekarang'),
      des: t(
        'Lead a small team building SaaS products and client websites.',
        'Memimpin tim kecil membangun produk SaaS dan website klien.'
      )
    },
    {
      company: 'Intechgrasi.id',
      role: 'Backend Developer',
      date: t('Mar 2025 – Jul 2026', 'Mar 2025 – Jul 2026'),
      des: t(
        'APIs for a motorcycle rental platform and a geotechnical field data system.',
        'API untuk platform sewa motor dan sistem data lapangan geoteknik.'
      )
    },
    {
      company: '80&Company, Japan',
      role: 'Fullstack Web Developer',
      date: t('Mar 2025 – May 2025', 'Mar 2025 – Mei 2025'),
      des: t(
        'Next.js apps with AWS services and the Dify API.',
        'Aplikasi Next.js dengan layanan AWS dan Dify API.'
      )
    },
    {
      company: 'Universitas Islam Balitar',
      role: t('Lecturer Assistant', 'Asisten Dosen'),
      date: '2023, 2024 – 2025',
      des: t(
        'Taught API and web programming, and supervised 12 final projects.',
        'Mengajar pemrograman API dan web, serta mendampingi 12 proyek akhir.'
      )
    }
  ];

  return (
    <AnimationContainer customClassName="w-full mb-16">
      <h2 className="mb-6 text-2xl font-bold tracking-tight text-center text-white lg:text-start">
        {t('Experience', 'Pengalaman')}
      </h2>

      <ul className="p-0 m-0 list-none">
        {items.map(({ company, role, date, des }) => (
          <li
            key={company}
            className="grid grid-cols-1 gap-1 py-4 border-t border-neutral-800 sm:grid-cols-[200px_1fr] sm:gap-6"
          >
            <div>
              <p className="font-semibold text-white">{company}</p>
              <p className="text-sm text-gray-500">{date}</p>
            </div>
            <div>
              <p className="text-gray-300">{role}</p>
              <p className="text-sm text-gray-400">{des}</p>
            </div>
          </li>
        ))}
      </ul>

      <Link
        href="/about"
        className="inline-flex items-center gap-1 mt-4 text-sm font-semibold text-white transition ease hover:text-gray-300"
      >
        {t('See full experience', 'Lihat pengalaman lengkap')} →
      </Link>
    </AnimationContainer>
  );
};

export default ExperienceHighlights;
