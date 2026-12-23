'use client';

import { Language, useLanguage } from '../i18n/LanguageContext';
import { Timeline, TimelineEvent } from './TimeLineExp';

export function calculateDuration(
  startDate: string,
  endDate?: string,
  showMonths: boolean = false,
  lang: Language = 'en'
): string {
  const start: Date = new Date(startDate);
  const now: Date = new Date();
  // Tanpa endDate, atau endDate masih di masa depan, hitung sampai sekarang
  const end: Date =
    endDate && new Date(endDate) < now ? new Date(endDate) : now;
  const diffTime: number = end.getTime() - start.getTime();

  // Konversi selisih waktu ke tahun dan bulan
  const totalMonths: number = Math.floor(
    diffTime / (1000 * 60 * 60 * 24 * 30.44)
  ); // Approximate months in a year
  const years: number = Math.floor(totalMonths / 12);
  const months: number = totalMonths % 12;

  const plural = (value: number, unit: 'year' | 'month') => {
    if (lang === 'id') return `${value} ${unit === 'year' ? 'tahun' : 'bulan'}`;
    return `${value} ${unit}${value === 1 ? '' : 's'}`;
  };

  if (!showMonths || (years > 0 && months === 0)) {
    return plural(years, 'year');
  } else if (years === 0) {
    return plural(months, 'month');
  } else {
    return `${plural(years, 'year')} ${plural(months, 'month')}`;
  }
}

const SHIELDTAG_END_DATE = '2026-12-31T23:59:59+07:00';

const CurrentTimeLineExp = () => {
  const { lang, t } = useLanguage();
  const isAtShieldtag = new Date() <= new Date(SHIELDTAG_END_DATE);

  return (
    <Timeline>
      {/* Shieldtag.co */}
      <TimelineEvent active={isAtShieldtag}>
        <TimelineEvent.Header
          title={t(
            'Fullstack Developer (especially backend developer)',
            'Fullstack Developer (khususnya backend developer)'
          )}
          date={t(
            'August 2025 - December 2026',
            'Agustus 2025 - Desember 2026'
          )}
        ></TimelineEvent.Header>

        <TimelineEvent.SubTitle>
          Shieldtag.co -{' '}
          {calculateDuration('2025-08-15', SHIELDTAG_END_DATE, true, lang)}
        </TimelineEvent.SubTitle>

        <TimelineEvent.Description>
          {t(
            <>
              Responsible for fixing bugs and implementing trunk-based
              development to ensure stable releases. Focused on data security
              with strict encryption practices and robust MySQL database
              management. Developed and maintained RESTful APIs using
              Express.js, integrating third-party services such as payment
              systems, authentication, and cloud storage. Built QR code image
              services with Go and Rust. Enhanced backend performance with Redis
              caching and message brokers (RabbitMQ, BullMQ) for scalable
              event-driven systems. Managed deployments using Docker, GitHub
              Actions and cloud platforms (AWS, GCP), monitored errors with
              Sentry, and utilized SSH and Git for secure server access and
              version control. On the frontend, implemented APIs into Next.js
              and TypeScript-based designs, ensuring seamless integration and
              responsive user experiences. Used AI tools to support code
              exploration, debugging, code review, and documentation.
            </>,
            'Bertanggung jawab memperbaiki bug dan menerapkan trunk-based development agar rilis tetap stabil. Berfokus pada keamanan data dengan praktik enkripsi yang ketat dan pengelolaan database MySQL yang andal. Mengembangkan dan memelihara RESTful API dengan Express.js serta mengintegrasikan layanan pihak ketiga seperti sistem pembayaran, autentikasi, dan cloud storage. Membangun layanan gambar QR code dengan Go dan Rust. Meningkatkan performa backend dengan caching Redis dan message broker (RabbitMQ, BullMQ) untuk sistem event-driven yang skalabel. Mengelola deployment dengan Docker, GitHub Actions, dan platform cloud (AWS, GCP), memantau error dengan Sentry, serta menggunakan SSH dan Git untuk akses server yang aman dan version control. Di sisi frontend, mengintegrasikan API ke desain berbasis Next.js dan TypeScript dengan pengalaman pengguna yang responsif. Memanfaatkan AI sebagai tools pendukung untuk eksplorasi kode, debugging, code review, dan dokumentasi.'
          )}
        </TimelineEvent.Description>
      </TimelineEvent>

      {/* Janji Ngoding */}
      <TimelineEvent active>
        <TimelineEvent.Header
          title={t(
            'Founder & Fullstack Developer',
            'Founder & Fullstack Developer'
          )}
          date={t('April 2025 - now', 'April 2025 - sekarang')}
        ></TimelineEvent.Header>

        <TimelineEvent.SubTitle>
          Janji Ngoding -{' '}
          {calculateDuration('2025-04-01', undefined, true, lang)}
        </TimelineEvent.SubTitle>

        <TimelineEvent.Description>
          {t(
            <>
              As the founder and a full-stack developer at Janji Ngoding, I am
              responsible for overseeing the development and strategic direction
              of the company. I lead a team of developers in creating innovative
              web applications, ensuring that our products meet high standards
              of quality and performance. My role involves not only coding and
              technical leadership but also business development, client
              relations, and overall company management. I am committed to
              fostering a collaborative and productive work environment while
              driving the company's growth and success in the competitive tech
              industry.
              {/* tech stack PERN/Next */}
              And as a full-stack developer, I am proficient in both frontend
              and backend technologies, including the PERN stack (PostgreSQL,
              Express.js, React, Node.js), Next.js and other frameworks and
              databases. I am dedicated to delivering high-quality software
              solutions that meet the needs of our clients and users.
            </>,
            'Sebagai founder sekaligus full-stack developer di Janji Ngoding, saya bertanggung jawab mengawasi pengembangan dan arah strategis perusahaan. Saya memimpin tim developer membangun aplikasi web inovatif dan memastikan produk memenuhi standar kualitas serta performa yang tinggi. Peran saya mencakup coding dan kepemimpinan teknis, pengembangan bisnis, hubungan klien, hingga manajemen perusahaan. Sebagai full-stack developer, saya menguasai teknologi frontend dan backend, termasuk PERN stack (PostgreSQL, Express.js, React, Node.js), Next.js, serta framework dan database lainnya. Saya berkomitmen menghadirkan solusi software berkualitas yang memenuhi kebutuhan klien dan pengguna.'
          )}
        </TimelineEvent.Description>
      </TimelineEvent>

      {/* Intechgrasi.id */}
      <TimelineEvent>
        <TimelineEvent.Header
          title={t('Backend Developer', 'Backend Developer')}
          date={t('March 2025 - July 2026', 'Maret 2025 - Juli 2026')}
        ></TimelineEvent.Header>

        <TimelineEvent.SubTitle>
          Intechgrasi.id -{' '}
          {calculateDuration('2025-03-01', '2026-08-01', true, lang)}
        </TimelineEvent.SubTitle>

        <TimelineEvent.Description>
          {t(
            <>
              Designed and developed RESTful APIs using Node.js (Express.js,
              NestJS, or other frameworks). Integrated third-party services such
              as payment systems, authentication, and cloud storage. Managed SQL
              databases (PostgreSQL, MySQL) or NoSQL databases (MongoDB,
              Firebase). Implemented microservices architecture and event-driven
              systems for scalability. Utilized containerization with Docker and
              deployed applications on AWS, GCP, or other cloud servers.
              Enhanced API security using authentication methods such as JWT,
              OAuth, or other techniques. Optimized backend performance and
              managed caching using Redis or similar technologies. Performed
              debugging, logging, and system monitoring to ensure application
              stability. Also informally took on the QA role for one client
              project.
            </>,
            'Merancang dan mengembangkan RESTful API dengan Node.js (Express.js, NestJS, atau framework lain). Mengintegrasikan layanan pihak ketiga seperti sistem pembayaran, autentikasi, dan cloud storage. Mengelola database SQL (PostgreSQL, MySQL) maupun NoSQL (MongoDB, Firebase). Menerapkan arsitektur microservices dan sistem event-driven untuk skalabilitas. Menggunakan Docker untuk containerization dan melakukan deployment di AWS, GCP, atau server cloud lain. Memperkuat keamanan API dengan JWT, OAuth, dan teknik autentikasi lain. Mengoptimalkan performa backend dan caching dengan Redis atau teknologi sejenis. Melakukan debugging, logging, dan monitoring sistem untuk menjaga stabilitas aplikasi. Juga ikut menjalankan peran QA secara tidak langsung di satu proyek klien.'
          )}
        </TimelineEvent.Description>
      </TimelineEvent>

      {/* Dafi Catering */}
      <TimelineEvent>
        <TimelineEvent.Header
          title={t('Web Developer', 'Web Developer')}
          date={t('October 2024 - October 2025', 'Oktober 2024 - Oktober 2025')}
        ></TimelineEvent.Header>

        <TimelineEvent.SubTitle>
          Dafi Catering -{' '}
          {calculateDuration('2024-10-10', '2025-10-10', true, lang)}
        </TimelineEvent.SubTitle>

        <TimelineEvent.Description>
          {t(
            <>
              I have experience in developing websites to showcase catering
              services, manage orders, and publish blog content. I regularly
              perform website backups, handle deployment, and optimize SEO to
              improve visibility. Additionally, I analyze website performance
              using Google Analytics to track user engagement and make
              data-driven improvements. I also ensure that website content stays
              fresh and relevant by updating posts regularly.
            </>,
            'Mengembangkan website untuk menampilkan layanan katering, mengelola pesanan, dan menerbitkan konten blog. Rutin melakukan backup website, menangani deployment, dan mengoptimalkan SEO untuk meningkatkan visibilitas. Menganalisis performa website dengan Google Analytics untuk melacak keterlibatan pengguna dan melakukan perbaikan berbasis data, serta memperbarui konten secara berkala.'
          )}
        </TimelineEvent.Description>
      </TimelineEvent>

      {/* Mahasiswa */}
      <TimelineEvent>
        <TimelineEvent.Header
          title={t(
            'Informatic Engineering Student',
            'Mahasiswa Teknik Informatika'
          )}
          date={t(
            'October 2021 - November 2025',
            'Oktober 2021 - November 2025'
          )}
        ></TimelineEvent.Header>
        <TimelineEvent.SubTitle>
          {t('Islamic University of Balitar', 'Universitas Islam Balitar')} -{' '}
          {calculateDuration('2021-10-20', '2025-11-25', true, lang)}
        </TimelineEvent.SubTitle>

        <TimelineEvent.Description>
          {t(
            <>
              A passionate web developer and a 2021 Computer Science graduate
              from Universitas Islam Balitar, I have been actively involved in
              various academic and extracurricular activities. Beyond my
              coursework in web development, mobile development, and networking,
              I have taken on leadership roles in community service projects and
              served as a teaching assistant. My dedication to continuous
              learning is evident in my pursuit of scholarships and training
              programs specifically focused on web development.
            </>,
            'Web developer yang bersemangat dan mahasiswa Teknik Informatika angkatan 2021 Universitas Islam Balitar, aktif dalam berbagai kegiatan akademik dan ekstrakurikuler. Selain perkuliahan web development, mobile development, dan jaringan, saya mengambil peran kepemimpinan dalam proyek pengabdian masyarakat dan menjadi asisten dosen. Dedikasi untuk terus belajar saya wujudkan dengan mengejar beasiswa dan program pelatihan yang berfokus pada web development.'
          )}
        </TimelineEvent.Description>
      </TimelineEvent>

      {/* 80&Company */}
      <TimelineEvent>
        <TimelineEvent.Header
          title={t('Fullstack Web Developer', 'Fullstack Web Developer')}
          date={t('March 2025 - May 2025', 'Maret 2025 - Mei 2025')}
        ></TimelineEvent.Header>

        <TimelineEvent.SubTitle>
          80&Company -{' '}
          {calculateDuration('2025-03-01', '2025-05-01', true, lang)}
        </TimelineEvent.SubTitle>

        <TimelineEvent.Description>
          {t(
            <>
              Developed a full-stack website using Next.js with integration of
              various AWS services, Dify API, and a database to support
              application performance and scalability. The project also involved
              implementing Docker for efficient and standardized deployment
              processes. The main focus of development was on creating an
              intuitive and user-friendly UI/UX. In addition to technical
              aspects, the project emphasized effective time management to
              ensure each development phase proceeded according to schedule.
            </>,
            'Mengembangkan website full-stack dengan Next.js yang terintegrasi dengan berbagai layanan AWS, Dify API, dan database untuk mendukung performa dan skalabilitas aplikasi. Proyek ini juga menerapkan Docker agar deployment efisien dan terstandar. Fokus utamanya membuat UI/UX yang intuitif dan ramah pengguna, dengan penekanan pada manajemen waktu agar setiap tahap pengembangan berjalan sesuai jadwal.'
          )}
        </TimelineEvent.Description>
      </TimelineEvent>

      {/* Asisten Praktikum Pemrograman Web */}
      <TimelineEvent>
        <TimelineEvent.Header
          title={t(
            'Lab Assistant Web Programming',
            'Asisten Praktikum Pemrograman Web'
          )}
          date={t(
            'January 2025 - February 2025',
            'Januari 2025 - Februari 2025'
          )}
        ></TimelineEvent.Header>
        <TimelineEvent.SubTitle>
          {t('Islamic University of Balitar', 'Universitas Islam Balitar')} -{' '}
          {calculateDuration('2025-01-01', '2025-02-15', true, lang)}
        </TimelineEvent.SubTitle>

        <TimelineEvent.Description>
          {t(
            <>
              I have experience in classroom management, including delivering
              learning materials, assigning and evaluating tasks, and managing
              attendance. I also teach programming, focusing on PHP, MySQL,
              HTML, and CSS, helping students understand both fundamental
              concepts and practical implementation.
            </>,
            'Berpengalaman mengelola kelas, mulai dari menyampaikan materi, memberikan dan menilai tugas, hingga mengelola presensi. Mengajar pemrograman dengan fokus pada PHP, MySQL, HTML, dan CSS, serta membantu mahasiswa memahami konsep dasar dan penerapan praktisnya.'
          )}
        </TimelineEvent.Description>
      </TimelineEvent>

      {/* Asisten Dosen Pemrograman API */}
      <TimelineEvent>
        <TimelineEvent.Header
          title={t(
            'Lecturer Assistant API Programming',
            'Asisten Dosen Pemrograman API'
          )}
          date={t('October 2024 - January 2025', 'Oktober 2024 - Januari 2025')}
        ></TimelineEvent.Header>
        <TimelineEvent.SubTitle>
          {t('Islamic University of Balitar', 'Universitas Islam Balitar')} -{' '}
          {calculateDuration('2024-10-01', '2025-01-15', true, lang)}
        </TimelineEvent.SubTitle>

        <TimelineEvent.Description>
          {t(
            <>
              I have experience in managing classes, including delivering
              learning materials, assigning and evaluating tasks, and ensuring
              an effective learning process. I also developed a full-stack
              website using NextJS as a demo platform for learning, providing
              hands-on experience for students. Additionally, I teach essential
              web development topics such as HTTP, REST API, Security,
              Authentication, Authorization, and Payment Gateway, helping
              students understand both theoretical concepts and real-world
              applications.
            </>,
            'Berpengalaman mengelola kelas, termasuk menyampaikan materi, memberikan dan menilai tugas, serta memastikan proses belajar berjalan efektif. Mengembangkan website full-stack dengan NextJS sebagai platform demo pembelajaran, dan mengajar topik penting web development seperti HTTP, REST API, keamanan, autentikasi, otorisasi, dan payment gateway.'
          )}
        </TimelineEvent.Description>
      </TimelineEvent>

      {/* Backend MSIB */}
      <TimelineEvent>
        <TimelineEvent.Header
          title={t(
            'Backend Javascript with AI Literacy',
            'Backend JavaScript dengan Literasi AI'
          )}
          date={t(
            'September 2024 - January 2025',
            'September 2024 - Januari 2025'
          )}
        ></TimelineEvent.Header>
        <TimelineEvent.SubTitle>
          {t('Islamic University of Balitar', 'Universitas Islam Balitar')} -{' '}
          {calculateDuration('2024-09-01', '2025-02-01', true, lang)}
        </TimelineEvent.SubTitle>

        <TimelineEvent.Description>
          {t(
            <>
              As a 5-month intern in the "MSIB Kampus Merdeka Batch 7" program
              at Binar Academy, the participant successfully transitioned into a
              backend developer. By following the Back End JavaScript course -
              with AI Literacy & Global Certification Learn about: Programming
              Algorithm, Error Handling, Asynchronous Process, Object Oriented
              Javascript, Version Control with Git and GitHub, Basic concepts,
              how it works, and AI applications, Back End Developer competencies
              in developing AI-based digital products, Using AI-based tools,
              Database, DBMS (Database Management System), Query Language,
              Database Indexing and Query Optimization, RDBMS, Node.JS and
              Package Management, Web Development with Express.JS, ORM with
              Prisma, API Documentation, Authentication, Authorization, and
              Security, Deployment. This project was successfully completed with
              highly satisfactory results.
            </>,
            'Magang selama 5 bulan dalam program MSIB Kampus Merdeka Batch 7 di Binar Academy dan berhasil bertransisi menjadi backend developer. Mengikuti kursus Back End JavaScript dengan Literasi AI dan Sertifikasi Global, mencakup algoritma pemrograman, error handling, proses asynchronous, JavaScript berorientasi objek, Git dan GitHub, konsep serta penerapan AI, kompetensi backend dalam pengembangan produk digital berbasis AI, penggunaan tools berbasis AI, database dan DBMS, query language, indexing dan optimasi query, RDBMS, Node.js dan package management, Express.js, ORM dengan Prisma, dokumentasi API, autentikasi, otorisasi, keamanan, dan deployment. Program diselesaikan dengan hasil yang sangat memuaskan.'
          )}
        </TimelineEvent.Description>
      </TimelineEvent>

      {/* Fullstack MSIB */}
      <TimelineEvent>
        <TimelineEvent.Header
          title={t('Fullstack Web Development', 'Fullstack Web Development')}
          date={t('February 2024 - June 2024', 'Februari 2024 - Juni 2024')}
        ></TimelineEvent.Header>
        <TimelineEvent.SubTitle>
          {t('Islamic University of Balitar', 'Universitas Islam Balitar')} -{' '}
          {calculateDuration('2024-02-01', '2024-07-01', true, lang)}
        </TimelineEvent.SubTitle>

        <TimelineEvent.Description>
          {t(
            <>
              As a 5-month intern in the "MSIB Kampus Merdeka Batch 6" program
              at Binar Academy, the participant successfully transitioned into a
              full-stack web developer. Throughout the program, they actively
              learned and built various websites utilizing the PERN stack
              (PostgreSQL, Express, React, Node.js) and additional technologies
              to enhance application performance and reliability. The intern has
              successfully completed numerous projects both independently and
              collaboratively within a team. A notable achievement includes the
              development of a Restful API and an airline ticket booking
              website, complete with booking and payment features integrated
              with a payment gateway. This project was successfully completed
              with highly satisfactory results.
            </>,
            'Magang selama 5 bulan dalam program MSIB Kampus Merdeka Batch 6 di Binar Academy dan berhasil bertransisi menjadi full-stack web developer. Aktif belajar dan membangun berbagai website dengan PERN stack (PostgreSQL, Express, React, Node.js) serta teknologi tambahan untuk meningkatkan performa dan keandalan aplikasi. Menyelesaikan banyak proyek secara mandiri maupun tim, di antaranya RESTful API dan website pemesanan tiket pesawat dengan fitur booking dan pembayaran yang terintegrasi payment gateway. Program diselesaikan dengan hasil yang sangat memuaskan.'
          )}
        </TimelineEvent.Description>
      </TimelineEvent>

      {/* Web Dev - IGRA Kota Blitar */}
      <TimelineEvent>
        <TimelineEvent.Header
          title={t('Web Developer', 'Web Developer')}
          date={t('March 2023 - September 2023', 'Maret 2023 - September 2023')}
        ></TimelineEvent.Header>
        <TimelineEvent.SubTitle>
          {t('Islamic University of Balitar', 'Universitas Islam Balitar')} -{' '}
          {calculateDuration('2023-03-01', '2023-09-01', true, lang)}
        </TimelineEvent.SubTitle>

        <TimelineEvent.Description>
          {t(
            <>
              As a freelance web developer contracted by IGRA Kota Blitar, I am
              tasked with developing a comprehensive teacher performance
              evaluation system. This system will employ a 360-degree feedback
              approach to gather assessments from various stakeholders,
              including peers, supervisors, and subordinates. By leveraging PHP,
              MySQL, and Chart.js, I will build a robust and user-friendly
              platform that can efficiently collect, analyze, and visualize
              performance data. The goal is to provide a reliable and accurate
              evaluation tool that supports data-driven decision-making in the
              educational context.
            </>,
            'Sebagai web developer freelance yang dikontrak IGRA Kota Blitar, bertugas mengembangkan sistem evaluasi kinerja guru yang komprehensif dengan pendekatan umpan balik 360 derajat untuk mengumpulkan penilaian dari rekan sejawat, atasan, dan bawahan. Dibangun dengan PHP, MySQL, dan Chart.js agar data kinerja dapat dikumpulkan, dianalisis, dan divisualisasikan secara efisien untuk mendukung pengambilan keputusan berbasis data.'
          )}
        </TimelineEvent.Description>
      </TimelineEvent>

      {/* Asisten Dosen Jaringan Komputer */}
      <TimelineEvent last>
        <TimelineEvent.Header
          title={t(
            'Lecturer Assistant Network Engineering',
            'Asisten Dosen Jaringan Komputer'
          )}
          date={t('March 2023 - September 2023', 'Maret 2023 - September 2023')}
        ></TimelineEvent.Header>
        <TimelineEvent.SubTitle>
          {t('Islamic University of Balitar', 'Universitas Islam Balitar')} -{' '}
          {calculateDuration('2023-03-01', '2023-09-01', true, lang)}
        </TimelineEvent.SubTitle>

        <TimelineEvent.Description>
          {t(
            <>
              As a teaching assistant for Computer Networking and its Practical,
              I assist in managing the course, including preparing materials,
              assignments, and assessments. My responsibilities involve guiding
              students in practical exercises on topics such as Mikrotik
              configuration, hotspot setup, LAN cabling, routing protocols,
              VLANs, and user management.
            </>,
            'Sebagai asisten dosen mata kuliah Jaringan Komputer beserta praktikumnya, membantu mengelola perkuliahan, termasuk menyiapkan materi, tugas, dan penilaian. Membimbing mahasiswa dalam praktik seperti konfigurasi Mikrotik, setup hotspot, pengkabelan LAN, routing protocol, VLAN, dan manajemen pengguna.'
          )}
        </TimelineEvent.Description>
      </TimelineEvent>
    </Timeline>
  );
};

export default CurrentTimeLineExp;
