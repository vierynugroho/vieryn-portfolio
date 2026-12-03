'use client';

import { useLanguage } from '../i18n/LanguageContext';
import AnimationContainer from '../utils/AnimationContainer';
import { calculateDuration } from './CurrentTimeLineExp';

const AboutMe = () => {
  const { t } = useLanguage();
  return (
    <AnimationContainer customClassName="w-full mb-16">
      <h2 className="mb-8 text-2xl font-bold tracking-tight text-center text-white lg:text-start">
        {t('About me', 'Tentang saya')}
      </h2>

      <p className="text-base text-gray-400">
        {t(
          <>
            A web developer and IT enthusiast with over +
            {calculateDuration('2022-01-01', undefined, false, 'en')} of
            experience as a Web Developer (JavaScript/TypeScript and PERN Stack
            Developer, also working with Go, Rust, and PHP/Laravel) with
            satisfying results. Also experienced as a Tech Lead in a full-stack
            web project for the final program of Kampus Merdeka Batch 6 at Binar
            Academy and as a Backend Developer in Kampus Merdeka Batch 7 at
            Binar Academy. Additionally, I have experience as a teaching
            assistant and practicum instructor for programming courses, covering
            full-stack and back-end development. Several projects have been
            successfully completed, including a campus library system, a flight
            ticket booking system, a stock management REST API, and many more.
            Feel free to check out my project section or visit my GitHub profile
            for more details. Proficient in web development technologies such as
            PERN (PostgreSQL, Express, React, Node) and experienced in Next.js,
            Nest.js, Go, and Laravel.
          </>,
          <>
            Web developer dan pegiat IT dengan pengalaman lebih dari{' '}
            {calculateDuration('2022-01-01', undefined, false, 'id')} sebagai
            Web Developer (JavaScript/TypeScript dan PERN Stack Developer, serta
            menggunakan Go, Rust, dan PHP/Laravel) dengan hasil yang memuaskan.
            Pernah menjadi Tech Lead pada proyek web full-stack untuk program
            akhir Kampus Merdeka Batch 6 di Binar Academy, serta Backend
            Developer pada Kampus Merdeka Batch 7 di Binar Academy. Selain itu,
            saya berpengalaman sebagai asisten dosen dan instruktur praktikum
            mata kuliah pemrograman, mencakup pengembangan full-stack dan
            back-end. Beberapa proyek telah berhasil diselesaikan, di antaranya
            sistem perpustakaan kampus, sistem pemesanan tiket pesawat, REST API
            manajemen stok, dan masih banyak lagi. Silakan lihat bagian proyek
            atau kunjungi profil GitHub saya untuk detailnya. Terbiasa dengan
            teknologi web seperti PERN (PostgreSQL, Express, React, Node) dan
            berpengalaman dengan Next.js, Nest.js, Go, serta Laravel.
          </>
        )}
      </p>

      <p className="mt-4 text-base text-gray-400">
        {t(
          <>
            I also use AI as a supporting tool in my daily workflow, such as
            Claude Code with MCP integrations, to explore codebases, plan tasks,
            debug, review code, and write documentation. I still verify the
            results and own the technical decisions. Currently, I am learning
            Rust.
          </>,
          <>
            Saya juga memanfaatkan AI sebagai tools pendukung dalam pekerjaan
            sehari-hari, seperti Claude Code dengan integrasi MCP, untuk
            menelusuri codebase, merencanakan task, debugging, code review, dan
            menulis dokumentasi. Hasilnya tetap saya verifikasi, dan keputusan
            teknis tetap di tangan saya. Saat ini saya sedang mempelajari Rust.
          </>
        )}
      </p>
    </AnimationContainer>
  );
};

export default AboutMe;
