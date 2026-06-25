const CATEGORY_STYLES = {
  'Deep Tech & AI': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  'Defense & Cyber Intel': 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  'India & Tamil Nadu': 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  'London & UK': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  'Lifestyle & Wellness': 'bg-rose-500/20 text-rose-300 border-rose-500/30',
};

export default function CategoryTag({ category }) {
  const style = CATEGORY_STYLES[category] || 'bg-zinc-500/20 text-zinc-300 border-zinc-500/30';

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase border backdrop-blur-sm ${style}`}
    >
      {category}
    </span>
  );
}
