import { suggestedPlayers, sampleTournaments, sampleUser } from "../../data/mockData.js";
import { useAuth } from "../../context/AuthContext.jsx";

export default function RightSidebar() {
  const { user } = useAuth();
  const notifications = (user || sampleUser).notifications || [];

  return (
    <aside className="sticky top-24 flex h-fit w-full max-w-xs flex-col gap-4">
      <Card title="Trending players">
        <div className="flex flex-col gap-3">
          {suggestedPlayers.map((p) => (
            <div
              key={p.id}
              className="flex items-center justify-between rounded-xl bg-surface-subtle/60 px-3 py-2"
            >
              <div>
                <p className="font-semibold text-white">{p.name}</p>
                <p className="text-xs text-gray-400">{p.role}</p>
              </div>
              <span className="rounded-full bg-brand/15 px-3 py-1 text-xs font-semibold text-brand">
                {p.score}
              </span>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Upcoming tournaments">
        <div className="flex flex-col gap-3">
          {sampleTournaments.map((t) => (
            <div
              key={t.id}
              className="rounded-xl border border-surface-border bg-surface-subtle/50 px-3 py-2"
            >
              <p className="font-semibold text-white">{t.name}</p>
              <p className="text-xs text-gray-400">
                {t.location} · {t.startDate}
              </p>
              <div className="mt-1 flex items-center justify-between text-xs text-gray-300">
                <span>{t.status}</span>
                <span className="rounded-full bg-brand/15 px-2 py-1 font-semibold text-brand">
                  {t.prize}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Notifications">
        <div className="flex flex-col gap-2">
          {notifications.length === 0 && (
            <p className="text-sm text-gray-400">No notifications yet.</p>
          )}
          {notifications.slice(0, 4).map((n) => (
            <div
              key={n.id}
              className="rounded-lg border border-surface-border bg-surface-subtle/60 px-3 py-2 text-sm text-gray-200"
            >
              {n.message}
            </div>
          ))}
        </div>
      </Card>

      <Card title="Ads / Suggestions">
        <div className="rounded-xl bg-gradient-to-br from-surface-subtle via-surface to-surface-subtle p-4">
          <p className="text-sm text-gray-300">
            Boost your profile visibility with Pro. Unlock analytics, recruiter
            access and scheduled reels.
          </p>
          <button className="mt-3 w-full rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-surface hover:bg-brand-light">
            Upgrade to Pro
          </button>
        </div>
      </Card>
    </aside>
  );
}

function Card({ title, children }) {
  return (
    <div className="rounded-2xl border border-surface-border bg-surface shadow-card">
      <div className="border-b border-surface-border px-4 py-3 text-sm font-semibold text-white">
        {title}
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

