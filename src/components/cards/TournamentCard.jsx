import InteractionBar from "../common/InteractionBar.jsx";

export default function TournamentCard({ tournament, onConnect }) {
  return (
    <article className="rounded-2xl border border-surface-border bg-surface-subtle p-4 shadow-card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-gray-500">Tournament</p>
          <h3 className="text-lg font-semibold text-white">{tournament.name}</h3>
          <p className="text-sm text-gray-300">
            {tournament.location} · {tournament.startDate}
          </p>
        </div>
        <span className="rounded-full bg-brand/15 px-3 py-1 text-xs font-semibold text-brand">
          {tournament.status}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {tournament.tags?.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-surface px-3 py-1 text-xs text-gray-400"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl border border-surface-border bg-surface px-4 py-3">
        <div>
          <p className="text-xs text-gray-500">Prize pool</p>
          <p className="text-lg font-semibold text-brand">{tournament.prize}</p>
        </div>
        <button
          onClick={() => onConnect?.(tournament.id)}
          className="rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-surface hover:bg-brand-light"
        >
          Apply / Connect
        </button>
      </div>
    </article>
  );
}

