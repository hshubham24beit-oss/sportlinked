import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { sampleUser } from "../../data/mockData.js";

export default function LeftSidebar() {
  const { user } = useAuth();
  const profile = user || sampleUser;

  return (
    <aside className="sticky top-24 h-fit w-full max-w-xs rounded-2xl border border-surface-border bg-surface-subtle/70 p-4 shadow-card">
      <div className="flex items-center gap-3">
        <img
          src={profile.avatar}
          alt={profile.name}
          className="h-12 w-12 rounded-full object-cover ring-2 ring-brand/40"
        />
        <div>
          <p className="text-sm text-gray-400">Profile preview</p>
          <p className="text-lg font-semibold text-white">{profile.name}</p>
          <p className="text-xs text-gray-400">
            {profile.sport} · {profile.position}
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 text-center">
        <Stat title="Matches" value={profile.stats.matches} />
        <Stat title="Goals" value={profile.stats.goals} />
        <Stat title="Assists" value={profile.stats.assists} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {profile.achievements.slice(0, 3).map((ach) => (
          <span
            key={ach}
            className="rounded-full bg-surface border border-surface-border px-3 py-1 text-xs text-gray-300"
          >
            {ach}
          </span>
        ))}
      </div>

      <div className="mt-5 flex flex-col gap-2">
        <Link
          to="/create"
          className="flex items-center justify-center rounded-xl bg-brand px-3 py-2 text-sm font-semibold text-surface hover:bg-brand-light"
        >
          Create post
        </Link>
        <Link
          to="/profile"
          className="flex items-center justify-center rounded-xl border border-surface-border px-3 py-2 text-sm font-semibold text-gray-200 hover:border-brand hover:text-brand"
        >
          View profile
        </Link>
      </div>
    </aside>
  );
}

function Stat({ title, value }) {
  return (
    <div className="rounded-xl bg-surface/60 p-3">
      <p className="text-xs uppercase tracking-wide text-gray-500">{title}</p>
      <p className="text-xl font-bold text-white">{value}</p>
    </div>
  );
}

