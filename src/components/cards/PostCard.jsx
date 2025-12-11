import InteractionBar from "../common/InteractionBar.jsx";

export default function PostCard({ post, onBoost, onComment, onConnect, onShare }) {
  const id = post._id || post.id;
  return (
    <article className="rounded-2xl border border-surface-border bg-surface-subtle shadow-card">
      <div className="flex items-center gap-3 px-4 py-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand/15 text-base font-semibold text-brand">
          {post.author?.[0]}
        </div>
        <div>
          <p className="font-semibold text-white">{post.author}</p>
          <p className="text-xs text-gray-400">{post.authorRole}</p>
        </div>
        <span className="ml-auto rounded-full bg-brand/15 px-3 py-1 text-xs font-semibold text-brand">
          Highlight
        </span>
      </div>

      {post.media && (
        <img
          src={post.media}
          alt={post.title}
          className="max-h-[360px] w-full rounded-xl object-cover px-4"
        />
      )}

      <div className="px-4 py-4">
        <h3 className="text-lg font-semibold text-white">{post.title}</h3>
        <p className="mt-1 text-sm text-gray-300">{post.description}</p>

        <div className="mt-3 flex flex-wrap gap-2">
          {post.tags?.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-surface px-3 py-1 text-xs text-gray-400"
            >
              {tag}
            </span>
          ))}
        </div>

        <InteractionBar
          stats={{
            boosts: post.boosts,
            comments: post.comments,
            shares: post.shares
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

