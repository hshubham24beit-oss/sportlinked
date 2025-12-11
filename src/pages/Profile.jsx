import { useMemo } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { sampleUser } from "../data/mockData.js";

export default function Profile() {
  const { user } = useAuth();
  const profile = useMemo(() => user || sampleUser, [user]);

  return (
    <div className="space-y-6">
      <header className="overflow-hidden rounded-2xl border border-surface-border bg-gradient-to-br from-brand-dark/25 via-surface-subtle to-surface p-6 shadow-card">
        <div className="flex items-center gap-4">
          <img
            src={profile.avatar}
            alt={profile.name}
            className="h-20 w-20 rounded-full object-cover ring-4 ring-brand/30"
          />
          <div>
            <p className="text-sm uppercase tracking-wide text-brand-light">Profile</p>
            <h1 className="text-2xl font-bold text-white">{profile.name}</h1>
            <p className="text-sm text-gray-300">
              {profile.sport} · {profile.position}
            </p>
            <p className="mt-2 max-w-2xl text-sm text-gray-300">{profile.bio}</p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button className="rounded-xl border border-surface-border px-4 py-2 text-sm font-semibold text-gray-200 hover:border-brand hover:text-brand">
              Share profile
            </button>
            <button className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-surface hover:bg-brand-light">
              Connect
            </button>
          </div>
        </div>
      </header>

      <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {Object.entries(profile.stats).map(([key, value]) => (
          <div
            key={key}
            className="rounded-xl border border-surface-border bg-surface-subtle p-4 text-center shadow-card"
          >
            <p className="text-xs uppercase tracking-wide text-gray-500">{key}</p>
            <p className="text-2xl font-bold text-white">{value}</p>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-surface-border bg-surface shadow-card">
          <div className="border-b border-surface-border px-4 py-3 text-sm font-semibold text-white">
            Achievements
          </div>
          <div className="space-y-2 p-4">
            {profile.achievements.map((ach) => (
              <div key={ach} className="rounded-lg bg-surface-subtle px-3 py-2 text-sm text-gray-200">
                {ach}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-surface-border bg-surface shadow-card">
          <div className="border-b border-surface-border px-4 py-3 text-sm font-semibold text-white">
            Reels uploaded
          </div>
          <div className="space-y-3 p-4">
            {profile.reels.map((reel) => (
              <div key={reel.id} className="overflow-hidden rounded-xl border border-surface-border">
                <video
                  src={reel.videoUrl}
                  muted
                  loop
                  playsInline
                  autoPlay
                  className="max-h-[220px] w-full object-cover"
                />
                <div className="px-3 py-2 text-sm text-gray-200">{reel.caption}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-surface-border bg-surface shadow-card">
          <div className="border-b border-surface-border px-4 py-3 text-sm font-semibold text-white">
            Match history
          </div>
          <div className="p-4 space-y-2">
            {profile.matchHistory.map((m) => (
              <div
                key={m.opponent + m.date}
                className="flex items-center justify-between rounded-xl bg-surface-subtle px-3 py-2"
              >
                <div>
                  <p className="font-semibold text-white">{m.opponent}</p>
                  <p className="text-xs text-gray-400">{m.date}</p>
                </div>
                <span className="rounded-full bg-brand/15 px-3 py-1 text-xs font-semibold text-brand">
                  {m.result}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

