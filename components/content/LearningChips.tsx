'use client';

// Daftar hal yang sedang dipelajari, ditampilkan sebagai chip bergaris putus-putus
const accents = {
  indigo: 'border-indigo-400/50 text-indigo-200 bg-indigo-500/10',
  emerald: 'border-emerald-400/50 text-emerald-200 bg-emerald-500/10'
};

const dots = { indigo: 'bg-indigo-400', emerald: 'bg-emerald-400' };

const LearningChips = ({
  label,
  items,
  accent,
  size = 'md'
}: {
  label: string;
  items: string[];
  accent: 'indigo' | 'emerald';
  size?: 'sm' | 'md';
}) => (
  <div className="flex flex-wrap items-center gap-2">
    <span
      className={`inline-flex items-center gap-2 font-medium text-gray-400 ${
        size === 'sm' ? 'text-xs' : 'text-sm'
      }`}
    >
      <span className="relative flex w-2 h-2">
        <span
          className={`absolute inline-flex w-full h-full rounded-full opacity-75 animate-ping ${dots[accent]}`}
        />
        <span
          className={`relative inline-flex w-2 h-2 rounded-full ${dots[accent]}`}
        />
      </span>
      {label}
    </span>
    {items.map((item) => (
      <span
        key={item}
        className={`rounded-full border border-dashed font-semibold ${
          size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm'
        } ${accents[accent]}`}
      >
        {item}
      </span>
    ))}
  </div>
);

export default LearningChips;
