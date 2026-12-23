import '../../styles/globals.css';
import clsx from 'clsx';
import local from 'next/font/local';
import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import Head from '../head';
import FlareCursor from '@/components/ui/FlareCursor';
import { LanguageProvider } from '@/components/i18n/LanguageContext';

// Render ulang harian agar durasi dan status pekerjaan tetap akurat
export const revalidate = 86400;

const graphik = local({
  src: [
    {
      path: '../../public/fonts/Graphik-Regular.ttf',
      weight: '400',
      style: 'normal'
    },
    {
      path: '../../public/fonts/Graphik-Medium.ttf',
      weight: '600',
      style: 'bold'
    }
  ],
  variable: '--font-graphik',
  display: 'swap'
});

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html
      lang="en"
      className={clsx(
        'text-black bg-white dark:text-white dark:bg-[#111010]',
        graphik.variable
      )}
    >
      <Head />

      <body className="bg-transparent transition ease">
        <LanguageProvider>
          <Header />

          <main className="flex flex-col items-center justify-center mx-auto">
            <FlareCursor />

            {children}
          </main>

          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
};

export default RootLayout;
