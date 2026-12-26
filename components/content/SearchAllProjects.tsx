'use client';

import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import CardProject from './CardProject';
import { CardProjectProps } from '@/types';
import AnimationContainer from '../utils/AnimationContainer';

const allProjectsInfo: (CardProjectProps & { desId: string })[] = [
  {
    id: '104',
    title: 'SaaS Stock Management',
    featured: true,
    des: "Subscription-based SaaS for multi-brand store operations, built at Janji Ngoding: orders, quick POS, multi-warehouse stock with history, supplier purchases, profit reports, and restock suggestions. Access is resolved from the role in the active brand and the brand's plan, across 110 API endpoints in a single Next.js app.",
    desId:
      'SaaS berlangganan untuk operasional toko multi-brand, dibangun di Janji Ngoding: pesanan, kasir cepat, stok multi gudang beserta riwayatnya, pembelian ke supplier, laporan laba, dan saran restok. Hak akses dihitung dari role di brand aktif dan paket langganan brand, pada 110 endpoint API dalam satu aplikasi Next.js.',
    category:
      'typescript - NextJS - postgreSQL - prisma - multi tenant - SaaS - janji ngoding',
    repo: '',
    link: '',
    image: '/projects/stock-management.jpg'
  },
  {
    id: '111',
    title: 'CV Generator - Photo & ATS Templates',
    des: 'Browser-based CV builder with live A4 preview and two templates, one with a photo and one ATS-friendly. Upload an existing CV (PDF, DOCX, or a scan read with OCR) to fill the form automatically, create an Indonesian or English version, then save as PDF. All CV data is processed and kept in the browser.',
    desId:
      'Pembuat CV di browser dengan pratinjau A4 langsung dan dua template, yaitu dengan foto dan ramah ATS. Unggah CV lama (PDF, DOCX, atau hasil scan yang dibaca dengan OCR) untuk mengisi form otomatis, buat versi Indonesia atau Inggris, lalu simpan sebagai PDF. Semua data CV diproses dan disimpan di browser.',
    category: 'javascript - HTML - CSS - PDF.js - tesseract.js - OCR - PDF',
    repo: 'https://github.com/vierynugroho/cv-generator',
    link: 'https://cv-generator-one-roan.vercel.app',
    image: '/projects/cv-generator.jpg'
  },
  {
    id: '110',
    title: 'UNO No Mercy - Multiplayer Card Game',
    des: 'Real-time multiplayer card game for 2 to 10 players built at Janji Ngoding: create or join rooms with a code, play against bots, and use No Mercy rules. Game logic runs on the server, and each player only receives their own hand.',
    desId:
      'Game kartu multiplayer real-time untuk 2 sampai 10 pemain yang dibangun di Janji Ngoding: buat atau gabung room dengan kode, lawan bot, dan aturan No Mercy. Logika permainan berjalan di server, dan tiap pemain hanya menerima kartunya sendiri.',
    category:
      'typescript - NextJS - socket.io - zustand - vitest - game - janji ngoding',
    repo: 'https://github.com/vierynugroho/uno',
    link: 'https://uno-pi-hazel.vercel.app',
    image: '/projects/uno.jpg'
  },
  {
    id: '109',
    title: 'Ruang CPNS - Exam Study App',
    des: 'Study app for the Indonesian civil service exam (CPNS) built at Janji Ngoding: SKD and SKB material with practice questions and explanations, plus study link shelves protected by an access key. Keys are stored hashed, with HttpOnly sessions and rate limiting.',
    desId:
      'Aplikasi belajar persiapan CPNS yang dibangun di Janji Ngoding: materi SKD dan SKB beserta soal dan pembahasan, serta rak link belajar yang dilindungi key akses. Key disimpan dalam bentuk hash, dengan sesi HttpOnly dan rate limit.',
    category: 'typescript - NextJS - mongoDB - PDF - education - janji ngoding',
    repo: '',
    link: 'https://ruang-cpns-xi.vercel.app',
    image: '/projects/ruang-cpns.jpg'
  },
  {
    id: '108',
    title: 'Company Profile - Sanggar Seni Budaya Telabang Samarinda',
    des: 'Company profile website for a traditional Kalimantan dance studio active since 1990, built at Janji Ngoding: about, organization structure, works gallery, achievements, practice schedule, and FAQ, optimized for SEO.',
    desId:
      'Website company profile untuk sanggar tari tradisional Kalimantan yang aktif sejak 1990, dibangun di Janji Ngoding: tentang sanggar, struktur organisasi, galeri karya, prestasi, jadwal latihan, dan FAQ, dioptimalkan untuk SEO.',
    category:
      'typescript - NextJS - tailwind - material tailwind - SEO - janji ngoding',
    repo: '',
    link: '',
    image: '/projects/sanggar-telabang.jpg'
  },
  {
    id: '107',
    title: 'vdraw - Online Whiteboard & PDF Annotator',
    des: 'Free hand-drawn style whiteboard with workspaces and multiple pages: open PDFs, highlight and annotate them, then save back to PDF with the original text intact. Search across all pages, stylus mode, installable and works offline, with all data kept in the browser.',
    desId:
      'Whiteboard online gratis bergaya gambar tangan dengan workspace dan banyak page: buka PDF, highlight dan coret, lalu simpan kembali ke PDF dengan teks asli tetap utuh. Pencarian di semua page, mode stylus, bisa di-install dan dipakai offline, semua data tersimpan di browser.',
    category: 'typescript - NextJS - PWA - IndexedDB - PDF - whiteboard',
    repo: 'https://github.com/vierynugroho/vdraw',
    link: 'https://vdraw-jet.vercel.app',
    image: '/projects/vdraw.jpg'
  },
  {
    id: '106',
    title: 'Motorcycle Rental Platform',
    des: 'Motorcycle rental platform with a customer website, admin dashboard, and backend API: bookings and extensions, motorbike units across multiple garages, renter document verification, payments, discounts, and notifications.',
    desId:
      'Platform sewa motor dengan website pelanggan, dashboard admin, dan API backend: pemesanan dan perpanjangan sewa, unit motor di banyak garasi, verifikasi dokumen penyewa, pembayaran, diskon, dan notifikasi.',
    category: 'typescript - expressJS - NextJS - prisma - bullMQ - rental',
    repo: '',
    link: ''
  },
  {
    id: '105',
    title: 'Catering Ordering System',
    des: 'Catering web application with a Next.js frontend and an Express API: menu and category management, orders with a daily quota per date, shipping, WhatsApp notifications, PDF invoices, and report export.',
    desId:
      'Aplikasi web katering dengan frontend Next.js dan API Express: pengelolaan menu dan kategori, pesanan dengan kuota harian per tanggal, pengiriman, notifikasi WhatsApp, invoice PDF, dan ekspor laporan.',
    category:
      'javascript - expressJS - NextJS - prisma - postgreSQL - catering - janji ngoding',
    repo: '',
    link: ''
  },
  {
    id: '103',
    title: 'SaaS School Scheduling',
    des: 'Multi-school SaaS for building teaching schedules: manage teachers, subjects, and classes, set flexible lesson hours, detect teacher conflicts while editing, print or export to PDF, and back up data per school.',
    desId:
      'SaaS multi-sekolah untuk menyusun jadwal mengajar: kelola guru, mata pelajaran, dan kelas, atur jam pelajaran yang fleksibel, deteksi bentrok guru saat menyusun, cetak atau simpan PDF, serta backup data per sekolah.',
    category: 'typescript - NextJS - mongoDB - multi tenant - SaaS',
    repo: '',
    link: ''
  },
  {
    id: '102',
    title: 'Shieldtag - Product Authentication (Work)',
    des: 'Contributing to a product authentication platform that uses QR codes, working on backend APIs, web dashboards, and integrations. Company project, so the source code is private.',
    desId:
      'Berkontribusi pada platform autentikasi produk berbasis QR code, mengerjakan API backend, dashboard web, dan integrasi. Proyek perusahaan sehingga source code bersifat privat.',
    category: 'typescript - expressJS - NextJS - mySQL - redis - work',
    repo: '',
    link: ''
  },
  {
    id: '101',
    title: 'QR Code Image Service (Work)',
    des: 'Backend service that generates and exports QR code images, processing jobs through a message broker. Company project, so the source code is private.',
    desId:
      'Layanan backend untuk membuat dan mengekspor gambar QR code, dengan pemrosesan job melalui message broker. Proyek perusahaan sehingga source code bersifat privat.',
    category: 'golang - rust - rabbitMQ - mySQL - backend - work',
    repo: '',
    link: ''
  },
  {
    id: '99',
    title: 'E-Rapor Kurikulum Merdeka',
    desId:
      'E-Rapor Kurikulum Merdeka adalah sistem e-rapor berbasis web yang dibangun dengan Next.js untuk mendukung proses penilaian siswa PAUD dalam kerangka Kurikulum Merdeka. Guru dapat mencatat, mengelola, dan mengevaluasi perkembangan anak secara efisien.',
    des: "E-Rapor Kurikulum Merdeka is a web-based e-rapor system built with Next.js to support the assessment process of early childhood education (PAUD) students under the Kurikulum Merdeka framework. This application enables teachers to record, manage, and evaluate children's development efficiently.",
    category: 'typescript - NextJS - backend - api - frontend - postgreSQL',
    repo: 'https://github.com/vierynugroho/e-Rapor-Kurikulum-Merdeka',
    link: 'https://e-rapor-kurikulum-merdeka.vercel.app/',
    image: '/projects/e-rapor.jpg'
  },
  {
    id: '1',
    title: 'Backend - Flight Ticketing',
    desId:
      'API backend untuk sistem pemesanan tiket pesawat: pencarian penerbangan, reservasi tiket, pembayaran, serta pengelolaan data penumpang dan maskapai.',
    des: 'Backend API for flight ticket booking system. Provides flight search, ticket reservation, payment, and passenger and airline data management features.',
    category:
      'javascript - expressJS - backend - api - expressJS - payment gateway - postgreSQL',
    repo: 'https://github.com/vierynugroho/airfly-backend',
    link: 'https://github.com/vierynugroho/airfly-backend'
  },
  {
    id: '2',
    title: 'Backend - Simple Banking System',
    desId:
      'API backend sederhana untuk sistem perbankan yang mendukung pengelolaan akun, transaksi, dan pencatatan saldo pengguna dengan aman.',
    des: 'Simple API backend for banking systems that supports account management, transactions, and user balance recording with optimal security.',
    category: 'javascript - expressJS - api - backend',
    repo: 'https://github.com/vierynugroho/banking-system',
    link: 'https://github.com/vierynugroho/banking-system'
  },
  {
    id: '3',
    title: 'Classic Cryptography',
    desId:
      'Package NPM untuk enkripsi dan dekripsi menggunakan algoritma Caesar Cipher dan metode exhaustive key search. Berguna untuk edukasi dan eksperimen keamanan data.',
    des: 'NPM package for encryption and decryption using Caesar Cipher algorithm and exhaustive key search method. Useful for data security education and experimentation.',
    category:
      'javascript - npm - package - caesar cipher - exhaustive key search',
    repo: 'https://github.com/vierynugroho/classic-criptography',
    link: 'https://www.npmjs.com/package/classic-cryptography'
  },
  {
    id: '4',
    title: 'Puzzle Games',
    desId:
      'Kumpulan game puzzle interaktif berbasis web dengan beragam tantangan logika dan strategi.',
    des: 'A collection of interactive web-based puzzle games. Offering a variety of logic and strategy challenges with engaging gameplay.',
    category: 'javascript - html - css',
    repo: 'https://github.com/vierynugroho/multimedia-puzzle-games',
    link: 'https://sigma-puzzle.vercel.app/',
    image: '/projects/puzzle.jpg'
  },
  {
    id: '5',
    title: 'Base RESTful API',
    desId:
      'Template dasar RESTful API dengan fitur autentikasi, CRUD, dan dokumentasi API menggunakan Swagger. Cocok sebagai boilerplate backend berbasis Node.js.',
    des: 'Basic RESTful API template with authentication, CRUD, and API documentation features using Swagger. Suitable as a boilerplate for Node.js based backend development.',
    category: 'typescript - auth - nestJS - backend',
    repo: 'https://github.com/vierynugroho/nest-rest',
    link: 'https://github.com/vierynugroho/nest-rest'
  },
  {
    id: '6',
    title: 'Backend PPDB Online',
    desId:
      'API backend untuk sistem Penerimaan Peserta Didik Baru (PPDB) online. Dibangun dengan ExpressJS dengan fitur pendaftaran, seleksi, dan verifikasi data siswa.',
    des: 'Backend API for the online New Student Admissions (PPDB) system. Built with ExpressJS and provides registration, selection, and student data verification features.',
    category: 'javascript - expressJS - google drive api - api - backend',
    repo: 'https://github.com/vierynugroho/Be-ppdb_online_update',
    link: 'https://github.com/vierynugroho/Be-ppdb_online_update'
  },
  {
    id: '7',
    title: 'GIS - temporary housing location',
    desId:
      'Aplikasi GIS berbasis Leaflet untuk memetakan lokasi hunian sementara. Pengguna dapat melihat informasi lokasi, titik koordinat, dan fasilitas di sekitarnya.',
    des: 'Leaflet-based GIS application for mapping temporary housing locations. Allows users to view location information, coordinate points, and details of facilities around the area.',
    category: 'typescript - react - leaflet',
    repo: 'https://github.com/vierynugroho/geography-information-system-lanang-6B',
    link: 'https://geography-information-system-lanang-6-b.vercel.app/',
    image: '/projects/gis.jpg'
  },
  {
    id: '8',
    title: 'Backend - internet service provider',
    desId:
      'API backend Sistem Pendukung Keputusan dengan metode AHP (Analytical Hierarchy Process) pada studi kasus penghitungan prioritas pekerjaan layanan jaringan internet.',
    des: 'Backend API - Decision Support System using the AHP (analytical hierarchy process) method in a case study of calculating job priorities in internet network services',
    category: 'decision support system - nodeJS - expressJS - postgreSQL - AHP',
    repo: 'https://github.com/vierynugroho/SPK-internet-service-provider',
    link: 'https://team-a-spk-internet-service-provider.vercel.app'
  },
  {
    id: '9',
    title: 'Edge Detection',
    desId:
      'Proyek pengolahan citra dengan Python untuk mendeteksi tepi objek pada gambar menggunakan algoritma seperti Canny, Sobel, atau Laplacian.',
    des: 'Image processing project using Python to detect object edges in images. Using algorithms like Canny, Sobel, or Laplacian for more accurate image analysis.',
    category: 'python - cnn - canny',
    repo: 'https://github.com/vierynugroho/edge-detection',
    link: 'https://github.com/vierynugroho/edge-detection'
  },
  {
    id: '10',
    title: 'Face Recognition',
    desId:
      'Sistem pengenalan wajah berbasis Python menggunakan OpenCV dan machine learning, untuk autentikasi, identifikasi individu, atau deteksi wajah real-time.',
    des: 'Python based facial recognition system using OpenCV and machine learning. Can be used for authentication, individual identification, or real-time face detection.',
    category: 'python',
    repo: 'https://github.com/vierynugroho/face_recognition',
    link: 'https://github.com/vierynugroho/face_recognition'
  },
  {
    id: '11',
    title: 'Backend - Stock Management',
    desId:
      'API backend manajemen inventaris dengan ExpressJS: CRUD produk, pengelolaan stok, serta pelacakan barang masuk dan keluar.',
    des: 'Backend API for inventory management using ExpressJS. Provides product CRUD features, inventory management, and tracking of incoming and outgoing goods.',
    category: 'javascript - nodeJS - express - postgreSQL - backend - api',
    repo: 'https://github.com/vierynugroho/restapi-stock-management',
    link: 'https://github.com/vierynugroho/restapi-stock-management'
  },
  {
    id: '12',
    title: 'Teacher Performance Assessment',
    desId:
      'Aplikasi web penilaian kinerja guru berbasis analisis penilaian 360 derajat di IGRA Kota Blitar.',
    des: 'Web Application for Teacher Performance Assessment based on 360 degree analysis assessment at IGRA Blitar City',
    category: 'php - bootstrap - mySQL',
    repo: 'https://github.com/vierynugroho/PKG_IGRAKOTABLITAR',
    link: 'https://github.com/vierynugroho/PKG_IGRAKOTABLITAR'
  },
  {
    id: '13',
    title: 'Personal Notes App',
    desId:
      'Website catatan pribadi berbasis single page application dengan ReactJS.',
    des: 'Personal notes website based on single page application with reactJS',
    category: 'javascript - react - SPA',
    repo: 'https://github.com/vierynugroho/SPA-ReactJS_personal-notes-app',
    link: 'https://github.com/vierynugroho/SPA-ReactJS_personal-notes-app'
  },
  {
    id: '14',
    title: 'Simple E-Commerce',
    desId: 'Implementasi algoritma Brute Force.',
    des: 'Brute Force ALgorithm Implementation',
    category: 'javascript - html - css',
    repo: 'https://github.com/vierynugroho/E-Commerce-Brute-Force',
    link: 'https://github.com/vierynugroho/E-Commerce-Brute-Force'
  },
  {
    id: '15',
    title: 'e-perpus - Online Library',
    desId:
      'E-Perpus adalah website untuk memudahkan administrasi perpustakaan dalam mengelola data peminjam buku, mencegah race condition, dan lainnya.',
    des: 'E - Perpus is a website built with the aim of facilitating library administration in managing book borrower data, preventing race conditions, etc.',
    category: 'Laravel - PHP - mySQL - bootstrap',
    repo: 'https://github.com/vierynugroho/E-Perpus-UAS-Project',
    link: 'https://github.com/vierynugroho/E-Perpus-UAS-Project'
  },
  {
    id: '16',
    title: 'Certainty Factor for Data Validation',
    desId:
      'Validasi data pernikahan berbasis website menggunakan konsep certainty factor.',
    des: 'Validation of marriage data using the concept of certainty factor based on the website',
    category: 'PHP - Certainty Factor - AI',
    repo: 'https://github.com/vierynugroho/Validasi-Data-KUA_Certainty-Factor',
    link: 'https://github.com/vierynugroho/Validasi-Data-KUA_Certainty-Factor'
  },
  {
    id: '17',
    title: 'Laravel Ecommerce',
    desId:
      'Website e-commerce dengan fitur lengkap seperti katalog produk, keranjang belanja, manajemen pesanan, dan autentikasi pengguna.',
    des: 'An e-commerce website that provides complete features such as product catalogs, shopping carts, order management, and user authentication.',
    category: 'laravel - php - vue - mysql - bootstrap - payment gateway',
    repo: 'https://github.com/vierynugroho/vstore-laravel',
    link: 'https://github.com/vierynugroho/vstore-laravel'
  },
  {
    id: '18',
    title: 'VArchiver - Simple File Manager',
    desId: 'File manager sederhana berbasis shell.',
    des: 'simple shell based file manager',
    category: 'shell',
    repo: 'https://github.com/vierynugroho/UAS-praktikum_SistemOperasi',
    link: 'https://github.com/vierynugroho/UAS-praktikum_SistemOperasi'
  },
  {
    id: '19',
    title: 'Office Tutorial',
    desId: 'Website pelatihan dan tutorial Microsoft Office.',
    des: 'office tutorials: microsoft office training and tutorial website',
    category: 'php - mySQL - bootstrap - css',
    repo: 'https://github.com/vierynugroho/officetutorials/tree/main/officetutorial',
    link: 'https://github.com/vierynugroho/officetutorials/tree/main/officetutorial'
  }
];

const SearchAllProjects = () => {
  const { t } = useLanguage();
  const [projectSearch, setProjectSearch] = useState<string>('');

  const resultSearch = allProjectsInfo.filter((project) =>
    project.category.toLowerCase().includes(projectSearch.toLowerCase())
  );

  return (
    <>
      <AnimationContainer customClassName="w-full group flex flex-col justify-center items-center mb-8">
        <div className="w-full flex items-center lg:w-3/6 h-12 rounded shadow-lg bg-black border border-gray-800 group-hover:border-gray-500 transition-all ease">
          <div className="grid place-items-center h-full w-12 text-gray-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          <input
            className="peer h-full w-full outline-none rounded text-sm text-white bg-black px-2 group-hover:border-gray-500 transition-all ease"
            type="text"
            id="search"
            placeholder={t(
              'Languages, frameworks, libraries, etc...',
              'Bahasa, framework, library, dll...'
            )}
            onChange={(e) => setProjectSearch(e.target.value)}
          />
        </div>
      </AnimationContainer>

      <article className="w-full flex justify-center items-center content-center flex-wrap gap-6 mx-auto">
        {resultSearch.map(
          ({
            id,
            title,
            des,
            desId,
            category,
            repo,
            link,
            image,
            featured
          }) => (
            <CardProject
              key={id}
              title={title}
              des={t(des, desId)}
              category={category}
              repo={repo}
              link={link}
              image={image}
              featured={featured}
            />
          )
        )}
      </article>
    </>
  );
};

export default SearchAllProjects;
