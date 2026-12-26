import Image from 'next/image';
import Link from 'next/link';
import HeaderAnimation from '../utils/HeaderAnimation';
import MobileMenuNav from './MobileMenuNav';
import LinksNav from './LinksNav';
import LanguageSwitcher from './LanguageSwitcher';

const Header = () => {
  return (
    <HeaderAnimation>
      <nav className="relative flex flex-row items-center justify-between w-10/12 gap-5 py-8 text-gray-100 border-gray-700 lg:max-w-screen-md sm:pb-8 bg-opacity-60 lg:gap-0">
        <div>
          <h1>
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo.png" alt="" width={32} height={32} priority />
              <strong className="whitespace-nowrap">&lt; VieryN &#47;&gt;</strong>
            </Link>
          </h1>
        </div>

        <div className="flex items-center gap-1">
          <LanguageSwitcher />

          <MobileMenuNav />

          <LinksNav />
        </div>
      </nav>
    </HeaderAnimation>
  );
};

export default Header;
