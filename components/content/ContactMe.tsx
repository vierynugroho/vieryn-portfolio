'use client';

import { FormEvent } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import AnimationContainer from '../utils/AnimationContainer';

const EMAIL = 'viery15102002@gmail.com';

const inputClassName =
  'box-border w-full p-3 text-base text-white transition bg-black border border-gray-900 rounded outline-none focus:border-gray-800 ease';

const ContactMe = () => {
  const { t } = useLanguage();

  // Membuka aplikasi email pengunjung dengan subjek dan isi yang sudah terisi
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const name = String(data.get('name')).trim();
    const message = String(data.get('message')).trim();
    const subject = t(
      `Message from ${name} via portfolio`,
      `Pesan dari ${name} via portofolio`
    );

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(`${message}\n\n- ${name}`)}`;
  };

  return (
    <AnimationContainer customClassName="w-full">
      <h2
        className="mb-8 text-2xl font-bold tracking-tight text-center text-white md:text-2xl lg:text-start"
        id="contact"
      >
        {t('Contact me', 'Hubungi saya')}
      </h2>

      <div className="flex flex-col items-center justify-between w-full max-w-screen-xl mx-auto">
        <div className="box-border w-full mb-10 rounded border border-gray-800 hover:border-gray-900 bg-[#080809] p-4 shadow-sm hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] sm:p-6 transition ease">
          <h6 className="font-bold tracking-tight text-white text-1xl text-start">
            Email
          </h6>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-block mt-2 text-base text-gray-400 transition hover:text-white hover:underline ease"
          >
            {EMAIL}
          </a>
        </div>

        <form onSubmit={handleSubmit} className="w-full space-y-4">
          <div>
            <label className="sr-only" htmlFor="name">
              {t('Name', 'Nama')}
            </label>
            <input
              className={inputClassName}
              placeholder={t('Name', 'Nama')}
              type="text"
              id="name"
              name="name"
              required
            />
          </div>

          <div>
            <label className="sr-only" htmlFor="message">
              {t('Message', 'Pesan')}
            </label>
            <textarea
              className={`h-32 ${inputClassName}`}
              placeholder={t('Message', 'Pesan')}
              id="message"
              name="message"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="flex items-center justify-center px-5 py-3 mx-auto text-white transition bg-gray-600 rounded shadow-sm hover:bg-gray-900 ease"
          >
            <span className="text-base font-medium">
              {t('Send via email', 'Kirim lewat email')}
            </span>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 ml-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </button>
        </form>
      </div>
    </AnimationContainer>
  );
};

export default ContactMe;
