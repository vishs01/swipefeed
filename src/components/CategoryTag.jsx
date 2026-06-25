// Apple News-style section "kicker": a small, bold, uppercase, color-coded
// category label. Plain colored text by default (sits on a photo scrim); pass
// `pill` for a subtle glass chip when it needs to read over a bright image.
const CATEGORY_COLORS = {
  'Deep Tech & AI': 'text-purple-400',
  'Defense & Cyber Intel': 'text-emerald-400',
  'India & Tamil Nadu': 'text-amber-400',
  'London & UK': 'text-blue-400',
  'Lifestyle & Wellness': 'text-rose-400',
};

export default function CategoryTag({ category, pill = false }) {
  const color = CATEGORY_COLORS[category] || 'text-zinc-300';

  if (pill) {
    return (
      <span
        className={`kicker inline-flex items-center px-2.5 py-1 rounded-md bg-black/40 backdrop-blur-md ${color}`}
      >
        {category}
      </span>
    );
  }

  return (
    <span
      className={`kicker ${color}`}
      style={{ textShadow: '0 1px 3px rgba(0,0,0,0.55)' }}
    >
      {category}
    </span>
  );
}
