'use client';

// Pembungkus bagian besar di homepage (Fullstack, QA) dengan judul yang jelas
const PathSection = ({
  id,
  eyebrow,
  title,
  des,
  accent,
  children
}: {
  id: string;
  eyebrow: string;
  title: string;
  des: string;
  accent: 'indigo' | 'emerald';
  children: React.ReactNode;
}) => (
  <section
    id={id}
    className="w-full pt-10 mb-8 border-t scroll-mt-24 border-neutral-800"
  >
    <p
      className={`mb-2 text-xs font-semibold tracking-widest uppercase ${
        accent === 'indigo' ? 'text-indigo-400' : 'text-emerald-400'
      }`}
    >
      {eyebrow}
    </p>
    <h2 className="mb-3 text-3xl font-bold tracking-tight text-white lg:text-4xl">
      {title}
    </h2>
    <p className="mb-12 text-base text-gray-400">{des}</p>
    {children}
  </section>
);

export default PathSection;
