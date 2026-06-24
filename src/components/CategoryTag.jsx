const categoryStyles = {
  'AI & Machine Learning': {
    bg: 'bg-purple-500/15',
    text: 'text-purple-300 border-purple-500/20',
  },
  'Finance & Markets': {
    bg: 'bg-amber-500/15',
    text: 'text-amber-300 border-amber-500/20',
  },
  'Geopolitics & World Affairs': {
    bg: 'bg-teal-500/15',
    text: 'text-teal-300 border-teal-500/20',
  },
  'Science & Space': {
    bg: 'bg-blue-500/15',
    text: 'text-blue-300 border-blue-500/20',
  },
  'Cyber Security & Privacy': {
    bg: 'bg-emerald-500/15',
    text: 'text-emerald-300 border-emerald-500/20',
  },
  'Engineering & Dev Tools': {
    bg: 'bg-cyan-500/15',
    text: 'text-cyan-300 border-cyan-500/20',
  },
  'Health & Biotech': {
    bg: 'bg-pink-500/15',
    text: 'text-pink-300 border-pink-500/20',
  },
  'Energy & Climate': {
    bg: 'bg-lime-500/15',
    text: 'text-lime-300 border-lime-500/20',
  },
};

export default function CategoryTag({ category }) {
  const style = categoryStyles[category] || {
    bg: 'bg-zinc-500/15',
    text: 'text-zinc-300',
    border: 'border-zinc-500/20',
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase border ${style.bg} ${style.text} ${style.border || ''}`}
    >
      {category}
    </span>
  );
}
