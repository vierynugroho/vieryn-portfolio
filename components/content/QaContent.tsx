'use client';

import TestCaseGrid from './TestCaseGrid';
import { useLanguage } from '../i18n/LanguageContext';
import ExternalLink from '../ui/ExternalLink';
import AnimationContainer from '../utils/AnimationContainer';
import { qaLearning, qaSkills } from '../utils/mySkills';
import ShowSkills from '../utils/ShowSkills';
import LearningChips from './LearningChips';

const articleUrl =
  'https://proceeding.unpkediri.ac.id/index.php/stains/article/view/6695';

const findings = [
  {
    en: 'Development scores missing from the recap',
    id: 'Nilai perkembangan tidak muncul di rekap',
    fixEn: 'Wrong variable referenced, matched to the backend data.',
    fixId: 'Variabel keliru, disesuaikan dengan data backend.'
  },
  {
    en: 'Student data failed to update',
    id: 'Data siswa gagal diperbarui',
    fixEn: 'Form payload aligned with the endpoint.',
    fixId: 'Format kiriman form disamakan dengan endpoint.'
  },
  {
    en: 'Add teacher button did nothing',
    id: 'Tombol tambah guru tidak berfungsi',
    fixEn: 'Typo in a function name, call corrected.',
    fixId: 'Salah tulis nama fungsi, pemanggilan diperbaiki.'
  },
  {
    en: 'Tables overflowed on phones',
    id: 'Tabel melebihi layar ponsel',
    fixEn: 'Tables made horizontally scrollable.',
    fixId: 'Tabel dibuat bisa digeser horizontal.'
  }
];

const Heading = ({ children }: { children: React.ReactNode }) => (
  <h3 className="mb-5 text-xl font-bold tracking-tight text-white">
    {children}
  </h3>
);

const QaContent = () => {
  const { t } = useLanguage();

  const studies = [
    {
      type: t('Published paper · Jan 2025', 'Artikel ilmiah · Jan 2025'),
      title: t(
        'Blackbox testing of a preschool e-report app',
        'Blackbox testing pada e-Rapor PAUD'
      ),
      score: t('86.67%', '86,67%'),
      caption: t('13 of 15 test cases valid', '13 dari 15 kasus uji valid'),
      valid: 13,
      invalid: 2,
      link: articleUrl
    },
    {
      type: t('Thesis · 2025', 'Skripsi · 2025'),
      title: t(
        'All-pair testing, expert validation, and UAT',
        'All-pair testing, validasi ahli, dan UAT'
      ),
      score: t('96.77%', '96,77%'),
      caption: t('60 of 62 test cases valid', '60 dari 62 kasus uji valid'),
      valid: 60,
      invalid: 2
    }
  ];

  const approaches = [
    {
      title: t('Manual testing', 'Testing manual'),
      status: t('Hands-on', 'Sudah dijalankan'),
      big: '363',
      des: t(
        'Manual E2E test cases for a QR management dashboard at Shieldtag.',
        'Kasus uji E2E manual untuk dashboard manajemen QR di Shieldtag.'
      )
    },
    {
      title: 'UAT',
      status: t('Applied in my thesis', 'Diterapkan di skripsi'),
      big: '31/31',
      des: t(
        'Task attempts passed by 5 end users (principal and teachers).',
        'Percobaan tugas berhasil oleh 5 pengguna akhir (kepala sekolah dan guru).'
      )
    },
    {
      title: t('Test automation', 'Otomasi pengujian'),
      status: t('Currently learning', 'Sedang dipelajari'),
      big: 'MySkill',
      des: t(
        'Software Quality Assurance course, covering manual and automation testing.',
        'Kursus Software Quality Assurance, mencakup testing manual dan otomasi pengujian.'
      )
    }
  ];

  return (
    <>
      <AnimationContainer customClassName="w-full mb-12">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {approaches.map(({ title, status, big, des }) => (
            <div
              key={title}
              className="p-4 rounded border border-gray-800 bg-[#080809]"
            >
              <p className="text-sm font-semibold text-white">{title}</p>
              <p className="mb-3 text-xs text-emerald-400">{status}</p>
              <p className="mb-2 text-3xl font-bold text-white">{big}</p>
              <p className="text-sm text-gray-400">{des}</p>
            </div>
          ))}
        </div>
      </AnimationContainer>

      <AnimationContainer customClassName="w-full mb-12">
        <Heading>{t('Testing research', 'Penelitian pengujian')}</Heading>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {studies.map((study) => (
            <article key={study.valid} className="min-w-0">
              <p className="mb-1 text-xs text-gray-500">{study.type}</p>
              <p className="mb-3 font-semibold text-white">{study.title}</p>
              <p className="mb-3 text-sm text-gray-400">
                <span className="mr-2 text-3xl font-bold text-emerald-400">
                  {study.score}
                </span>
                {study.caption}
              </p>
              <TestCaseGrid
                valid={study.valid}
                invalid={study.invalid}
                label={study.caption}
              />
              {study.link && (
                <ExternalLink
                  href={study.link}
                  customClassName="inline-block mt-3 text-sm font-semibold text-white underline underline-offset-4 hover:text-emerald-400 transition ease"
                >
                  {t('Read the paper', 'Baca artikelnya')}
                </ExternalLink>
              )}
            </article>
          ))}
        </div>
      </AnimationContainer>

      <AnimationContainer customClassName="w-full mb-12">
        <Heading>
          {t('Bugs found and fixed', 'Bug yang ditemukan dan diperbaiki')}
        </Heading>

        <ul className="grid grid-cols-1 gap-3 p-0 m-0 list-none sm:grid-cols-2">
          {findings.map((finding) => (
            <li
              key={finding.en}
              className="p-4 border-l-2 border-emerald-500/60 bg-[#080809]"
            >
              <p className="text-sm font-semibold text-white">
                {t(finding.en, finding.id)}
              </p>
              <p className="text-sm text-gray-400">
                {t(finding.fixEn, finding.fixId)}
              </p>
            </li>
          ))}
        </ul>
      </AnimationContainer>

      <AnimationContainer customClassName="w-full mb-8">
        <Heading>{t('QA toolkit', 'Tools dan teknik QA')}</Heading>
        <div className="flex flex-wrap gap-3 mb-6">
          <ShowSkills skills={qaSkills} />
        </div>

        <div className="mb-8">
          <LearningChips
            label={t(
              'Currently learning at MySkill',
              'Sedang dipelajari di MySkill'
            )}
            items={qaLearning.map(({ en, id }) => t(en, id))}
            accent="emerald"
          />
        </div>
      </AnimationContainer>
    </>
  );
};

export default QaContent;
