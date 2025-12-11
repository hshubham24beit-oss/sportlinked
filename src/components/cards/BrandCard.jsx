import InteractionBar from "../common/InteractionBar.jsx";

export default function BrandCard({ brand, onBoost, onComment, onConnect, onShare }) {
  return (
    <article className="rounded-2xl border border-surface-border bg-gradient-to-br from-surface-subtle to-surface p-4 shadow-card">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-surface font-bold">
          {brand.name?.[0]}
        </div>
        <div>
          <p className="text-sm font-semibold text-white">{brand.name}</p>
          <p className="text-xs text-gray-400">Sponsored message</p>
        </div>
        <span className="ml-auto rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-gray-200">
          Ad
        </span>
      </div>
      <p className="mt-3 text-sm text-gray-200">{brand.message}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {brand.tags?.map((tag) => (
          <span key={tag} className="rounded-full bg-surface px-3 py-1 text-xs text-gray-400">
            {tag}
          </span>
        ))}
      </div>
      <InteractionBar
        stats={{
          boosts: brand.boosts,
          comments: brand.comments,
          shares: brand.shares
        }}
        onBoost={() => onBoost?.(brand.id)}
        onComment={() => onComment?.(brand.id)}
        onConnect={() => onConnect?.(brand.id)}
        onShare={() => onShare?.(brand.id)}
      />
    </article>
  );
}

