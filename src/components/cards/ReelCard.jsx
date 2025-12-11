import InteractionBar from "../common/InteractionBar.jsx";

export default function ReelCard({ reel, onBoost, onComment, onConnect, onShare }) {
  const id = reel._id || reel.id;
  return (
    <article className="overflow-hidden rounded-2xl border border-surface-border bg-surface-subtle shadow-card">
      <video
        src={reel.videoUrl}
        className="max-h-[420px] w-full object-cover"
        muted
        loop
        playsInline
        autoPlay
        controls={false}
      />
      <div className="px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand/15 text-sm font-semibold text-brand">
            {reel.author?.[0]}
          </div>
          <div>
            <p className="font-semibold text-white">{reel.author}</p>
            <p className="text-xs text-gray-400">Training reel · silent autoplay</p>
          </div>
          <span className="ml-auto rounded-full bg-brand/15 px-2 py-1 text-xs font-semibold text-brand">
            Reel
          </span>
        </div>
        <p className="mt-3 text-sm text-gray-200">{reel.caption}</p>
        <InteractionBar
          stats={{
            boosts: reel.boosts,
            comments: reel.comments,
            shares: reel.shares
          }}
          onBoost={() => onBoost?.(id)}
          onComment={() => onComment?.(id)}
          onConnect={() => onConnect?.(id)}
          onShare={() => onShare?.(id)}
        />
      </div>
    </article>
  );
}

