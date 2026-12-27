import { skills } from './mySkills';

type Tech = { name: string; icon: string; color: string };

// Teknologi yang dipakai di proyek tetapi tidak ditampilkan di daftar keahlian
const extraTechs: Tech[] = [
  { name: 'Bootstrap', icon: 'bootstrap', color: '#9461FB' },
  { name: 'npm', icon: 'npm', color: '#E0454A' },
  { name: 'Leaflet', icon: 'leaflet', color: '#7CB342' },
  { name: 'HTML', icon: 'html5', color: '#E34F26' },
  { name: 'CSS', icon: 'css3', color: '#3C9CD7' },
  { name: 'Shell', icon: 'gnubash', color: '#4EAA25' }
];

const techByName = new Map<string, Tech>(
  [...skills.flatMap(({ techs }) => techs), ...extraTechs].map((tech) => [
    tech.name.toLowerCase(),
    tech
  ])
);

const aliases: Record<string, string> = {
  nextjs: 'next.js',
  expressjs: 'express',
  nodejs: 'node.js',
  golang: 'go',
  tailwind: 'tailwind css'
};

const TechTags = ({ techs, max }: { techs: string[]; max?: number }) => {
  const unique = new Map<string, { label: string; tech?: Tech }>();
  techs.forEach((raw) => {
    const key = raw.trim().toLowerCase();
    const name = aliases[key] ?? key;
    const tech = techByName.get(name);
    if (!unique.has(name)) {
      unique.set(name, { label: tech?.name ?? raw.trim(), tech });
    }
  });

  // Yang punya logo didahulukan supaya tidak terpotong oleh batas max
  const all = Array.from(unique.values()).sort(
    (a, b) => Number(Boolean(b.tech)) - Number(Boolean(a.tech))
  );
  const shown = max ? all.slice(0, max) : all;
  const rest = all.slice(shown.length);

  return (
    <ul className="flex flex-wrap gap-1.5 p-0 m-0 list-none">
      {shown.map(({ label, tech }) => (
        <li
          key={label}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-xs font-medium text-gray-300"
        >
          {tech && (
            <svg
              aria-hidden="true"
              fill="currentColor"
              className="w-3.5 h-3.5 shrink-0"
              style={{ color: tech.color }}
            >
              <use href={`/skills.svg#${tech.icon}`} />
            </svg>
          )}
          {label}
        </li>
      ))}
      {rest.length > 0 && (
        <li
          title={rest.map(({ label }) => label).join(', ')}
          className="px-1 py-1 text-xs font-medium text-gray-400"
        >
          +{rest.length}
        </li>
      )}
    </ul>
  );
};

export default TechTags;
