'use client';

import { useLanguage } from '../i18n/LanguageContext';
import AnimationContainer from '../utils/AnimationContainer';

const myWorkProcess = [
  {
    id: '1',
    title: 'Meeting',
    titleId: 'Rapat',
    desId:
      'Langkah pertama adalah mengadakan rapat untuk memahami ekspektasi, tujuan, dan kebutuhan proyek. Penting untuk membahas ruang lingkup, sumber daya yang dibutuhkan, dan jadwal penyelesaian proyek.',
    des: 'The first step is to hold a meeting to learn about your expectations, objectives and project requirements. It is important to discuss the scope of the project, the resources required and the project delivery schedule.',
    delay: 0.3
  },
  {
    id: '2',
    title: 'Prototyping',
    titleId: 'Prototyping',
    desId:
      'Setelah rencana ditetapkan, desain web mulai dibuat. Mockup disajikan lewat Figma sehingga Anda punya gambaran website dengan warna dan font pilihan, adaptif di semua perangkat, dan mengutamakan kemudahan penggunaan.',
    des: 'With the action plan already defined, the web designs are made. Through Figma, mockups will be presented so that you have an image of what will be your website with the chosen colors and fonts, adapted for all devices and prioritizing usability.',
    delay: 0.4
  },
  {
    id: '3',
    title: 'SEO and content',
    titleId: 'SEO dan konten',
    desId:
      'Langkah berikutnya adalah menerapkan strategi SEO dan konten untuk meningkatkan visibilitas website di mesin pencari, sehingga trafik dan kualitas pengunjung meningkat. Strategi konten yang terstruktur juga membantu hasil yang lebih baik dan tahan lama.',
    des: 'The next step is to implement an SEO and content strategy to help improve a website´s visibility in search engine results, which can generate more traffic and improve the quality of visitors.In addition, a well- structured content strategy can also contribute to better and longer - lasting results.',
    delay: 0.5
  },
  {
    id: '4',
    title: 'Development phase',
    titleId: 'Tahap pengembangan',
    desId:
      'Setelah desain disetujui, layout dibangun di lingkungan pengujian dan seluruh fungsionalitas diimplementasikan hingga website terbentuk. Jika paket mencakup SEO dan konten, keduanya juga diterapkan di tahap ini.',
    des: 'Once the design has been approved, the layout will be designed in the test environment and all the functionalities will be implemented so that the website takes shape. In the case that a website with SEO and content has been contracted, they will also be applied in this phase.',
    delay: 0.6
  },
  {
    id: '5',
    title: 'Test phase',
    titleId: 'Tahap pengujian',
    desId:
      'Website yang bagus juga harus berjalan dengan sempurna, sehingga di tahap ini dilakukan berbagai pengujian untuk memastikannya cepat, aksesibel, intuitif, aman, dan responsif.',
    des: 'You want a beautiful website, but you also want it to work perfectly, so in this phase we do all kinds of tests to make sure it´s fast, accessible, intuitive, secure, with a good responsive design, etc.',
    delay: 0.7
  },
  {
    id: '6',
    title: 'Migration',
    titleId: 'Migrasi',
    desId:
      'Selesai. Selamat, Anda sudah memiliki website buatan saya. Tersedia juga layanan pemeliharaan web agar website selalu diperbarui dan siap digunakan.',
    des: 'You are done. Congratulations, you have a website created by me. You will also have the option to hire my web maintenance service, so that it is always updated and ready.',
    delay: 0.8
  }
];

const ProcessWork = () => {
  const { t } = useLanguage();
  return (
    <AnimationContainer customClassName="w-full mb-4">
      <h2 className="font-bold text-2xl md:text-2xl tracking-tight mb-12 text-white text-start">
        {t('My work process', 'Alur kerja saya')}
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 mx-auto">
        {myWorkProcess.map(({ id, title, titleId, des, desId, delay }) => (
          <AnimationContainer
            key={id}
            customClassName="rounded border border-gray-800 hover:border-gray-900 bg-[#080809] p-4 shadow-sm hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] sm:p-6 transition ease"
            customDelay={delay}
          >
            <h3 className="font-bold text-1xl tracking-tight text-white text-start">
              {t(title, titleId)}
            </h3>

            <p className="mt-2 text-base text-gray-400">{t(des, desId)}</p>
          </AnimationContainer>
        ))}
      </div>
    </AnimationContainer>
  );
};

export default ProcessWork;
