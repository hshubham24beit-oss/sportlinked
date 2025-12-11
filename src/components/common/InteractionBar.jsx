export default function InteractionBar({ stats = {}, onComment, onBoost, onConnect, onShare }) {
  const { boosts = 0, comments = 0, shares = 0 } = stats;
  return (
    <div className="mt-4 grid grid-cols-4 gap-2 text-sm">
      <Action onClick={onComment} label="Comment">
        💬 <span className="text-gray-400">{comments}</span>
      </Action>
      <Action onClick={onBoost} label="Boost">
        🔥 <span className="text-gray-400">{boosts}</span>
      </Action>
      <Action onClick={onConnect} label="Connect">
        🤝
      </Action>
      <Action onClick={onShare} label="Share">
        📤 <span className="text-gray-400">{shares}</span>
      </Action>
    </div>
  );
}

function Action({ children, onClick, label }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center gap-2 rounded-xl border border-surface-border bg-surface-subtle px-3 py-2 text-gray-200 transition hover:border-brand hover:text-brand"
    >
      {children}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}

