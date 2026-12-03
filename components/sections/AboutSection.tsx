'use client';

import { useLanguage } from '../i18n/LanguageContext';
import CurrentTimeLineExp, {
  calculateDuration
} from '../content/CurrentTimeLineExp';
import AnimationContainer from '../utils/AnimationContainer';
import SectionContainer from '../utils/SectionContainer';
import ShowSkills from '../utils/ShowSkills';
import TitleSectionPageContainer from '../utils/TitleSectionPageContainer';
import ProcessWork from '../content/ProcessWork';
import { skills } from '../utils/mySkills';

const AboutSection = () => {
  const { t } = useLanguage();
  return (
    <SectionContainer>
      <div className="flex flex-col w-full gap-6">
        <TitleSectionPageContainer title={t('About me', 'Tentang saya')} />

        <AnimationContainer customClassName="w-full flex flex-col gap-5 mb-8">
          <p className="text-base text-gray-400">
            {t(
              <>
                A web developer and IT enthusiast with over +
                {calculateDuration('2022-01-01', undefined, false, 'en')} of
                experience as a Web Developer (JavaScript/TypeScript and PERN
                Stack Developer, also working with Go, Rust, and PHP/Laravel)
                with satisfying results. Also experienced as a Tech Lead in a
                full-stack web project for the final program of Kampus Merdeka
                Batch 6 at Binar Academy and as a Backend Developer in Kampus
                Merdeka Batch 7 at Binar Academy. Additionally, I have
                experience as a teaching assistant and practicum instructor for
                programming courses, covering full-stack and back-end
                development. Several projects have been successfully completed,
                including a campus library system, a flight ticket booking
                system, a stock management REST API, and many more. Feel free to
                check out my project section or visit my GitHub profile for more
                details. Proficient in web development technologies such as PERN
                (PostgreSQL, Express, React, Node) and experienced in Next.js,
                Nest.js, Go, and Laravel.
              </>,
              <>
                Web developer dan pegiat IT dengan pengalaman lebih dari{' '}
                {calculateDuration('2022-01-01', undefined, false, 'id')}{' '}
                sebagai Web Developer (JavaScript/TypeScript dan PERN Stack
                Developer, serta menggunakan Go, Rust, dan PHP/Laravel) dengan
                hasil yang memuaskan. Pernah menjadi Tech Lead pada proyek web
                full-stack untuk program akhir Kampus Merdeka Batch 6 di Binar
                Academy, serta Backend Developer pada Kampus Merdeka Batch 7 di
                Binar Academy. Selain itu, saya berpengalaman sebagai asisten
                dosen dan instruktur praktikum mata kuliah pemrograman, mencakup
                pengembangan full-stack dan back-end. Beberapa proyek telah
                berhasil diselesaikan, di antaranya sistem perpustakaan kampus,
                sistem pemesanan tiket pesawat, REST API manajemen stok, dan
                masih banyak lagi. Silakan lihat bagian proyek atau kunjungi
                profil GitHub saya untuk detailnya. Terbiasa dengan teknologi
                web seperti PERN (PostgreSQL, Express, React, Node) dan
                berpengalaman dengan Next.js, Nest.js, Go, serta Laravel.
              </>
            )}
          </p>

          <p className="text-base text-gray-400">
            {t(
              <>
                I also use AI as a supporting tool in my daily workflow, such as
                Claude Code with MCP integrations, to explore codebases, plan
                tasks, debug, review code, and write documentation. I still
                verify the results and own the technical decisions. Currently, I
                am learning Rust.
              </>,
              <>
                Saya juga memanfaatkan AI sebagai tools pendukung dalam
                pekerjaan sehari-hari, seperti Claude Code dengan integrasi MCP,
                untuk menelusuri codebase, merencanakan task, debugging, code
                review, dan menulis dokumentasi. Hasilnya tetap saya verifikasi,
                dan keputusan teknis tetap di tangan saya. Saat ini saya sedang
                mempelajari Rust.
              </>
            )}
          </p>

          <p className="text-base text-gray-400">
            {t(
              <>
                I have a solid experience in web, mobile, and desktop Frontend
                development, using frameworks and technologies such as "React,
                Next.js, Nest, Vue, and Laravel". I also have skills in Backend
                development with "Node", Express and PostgreSQL. UX design with
                "Figma" always following the best practices of prototyping and
                coding, clean architecture, "SOLID" principles, GitFlow, and
                agile methodologies.
              </>,
              <>
                Saya memiliki pengalaman yang solid dalam pengembangan frontend
                web, mobile, dan desktop menggunakan framework dan teknologi
                seperti React, Next.js, Nest, Vue, dan Laravel. Saya juga
                memiliki kemampuan backend dengan Node, Express, dan PostgreSQL,
                serta desain UX dengan Figma, dengan selalu mengikuti praktik
                terbaik prototyping dan coding, clean architecture, prinsip
                SOLID, GitFlow, dan metodologi agile.
              </>
            )}
          </p>

          <p className="text-base text-gray-400">
            {t(
              <>
                In addition to my regular work, I also work on my own projects,
                creating useful software or products from design and development
                to deployment in AWS that contribute and help to solve problems
                or try to solve them or give inspiration to the user connecting
                the AI to an API and using the "Actions" of OpenAI or others, to
                give commands and interact with the API and, finally, provide a
                result to the user.
              </>,
              <>
                Di luar pekerjaan utama, saya juga mengerjakan proyek pribadi:
                membuat software atau produk yang bermanfaat, mulai dari desain
                dan pengembangan hingga deployment di AWS. Tujuannya membantu
                menyelesaikan masalah atau memberi inspirasi bagi pengguna,
                misalnya dengan menghubungkan AI ke sebuah API memakai "Actions"
                dari OpenAI atau lainnya, untuk memberi perintah, berinteraksi
                dengan API, lalu menyajikan hasilnya kepada pengguna.
              </>
            )}
          </p>
        </AnimationContainer>

        <CurrentTimeLineExp />

        <AnimationContainer customClassName="w-full flex flex-col gap-5 mb-8">
          <h2 className="mb-2 text-2xl font-bold tracking-tight text-white md:text-2xl text-start">
            {t('Skills', 'Keahlian')}
          </h2>

          <p className="text-base text-gray-400">
            {t(
              <>
                A look at all the programming languages, libraries, and tools
                I've worked with, I started programming about +{' '}
                {calculateDuration('2021-10-20', undefined, false, 'en')} ago. I
                have tried a few programming languages and technology stack,
                both Backend and Frontend.
              </>,
              <>
                Berikut bahasa pemrograman, library, dan tools yang pernah saya
                gunakan. Saya mulai belajar pemrograman sekitar{' '}
                {calculateDuration('2021-10-20', undefined, false, 'id')} yang
                lalu, dan sudah mencoba beberapa bahasa pemrograman serta stack
                teknologi, baik backend maupun frontend.
              </>
            )}
          </p>

          <p className="text-base text-gray-400">
            {t(
              <>
                Even though the scope of web development is wide, I was very
                interested and focused on Backend development.
              </>,
              <>
                Meskipun cakupan web development sangat luas, saya sangat
                tertarik dan fokus pada pengembangan backend.
              </>
            )}
          </p>

          <div className="flex flex-col items-start gap-3 mt-3">
            {skills.map(({ title, titleId, techs }) => (
              <div key={title}>
                <h3 className="mb-5 font-bold tracking-tight text-white text-1xl md:text-1xl text-start">
                  {t(title, titleId)}
                </h3>

                <AnimationContainer customClassName="flex items-center flex-wrap gap-3 mb-5">
                  <ShowSkills skills={techs} />
                </AnimationContainer>
              </div>
            ))}
          </div>
        </AnimationContainer>

        <ProcessWork />
      </div>
    </SectionContainer>
  );
};

export default AboutSection;
