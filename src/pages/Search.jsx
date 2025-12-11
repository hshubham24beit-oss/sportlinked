import { useEffect, useState } from "react";
import * as api from "../services/api.js";
import { samplePosts, sampleTournaments, suggestedPlayers } from "../data/mockData.js";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState({ players: suggestedPlayers, tournaments: sampleTournaments });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) return;
    const run = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await api.search({ q: query });
        setResults({
          players: res.players?.length ? res.players : suggestedPlayers,
          tournaments: res.tournaments?.length ? res.tournaments : sampleTournaments,
          posts: res.posts || samplePosts
        });
      } catch (err) {
        setResults({ players: suggestedPlayers, tournaments: sampleTournaments, posts: samplePosts });
      } finally {
        setLoading(false);
      }
    }, 300);
    return () => clearTimeout(run);
  }, [query]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-surface-border bg-surface p-5 shadow-card">
        <p className="text-xs uppercase tracking-wide text-brand-light">Search</p>
        <h1 className="text-2xl font-bold text-white">Find players, tournaments, teams</h1>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type a player, tournament or team..."
          className="mt-3 w-full rounded-xl border border-surface-border bg-surface-subtle px-4 py-3 text-sm text-gray-100 placeholder-gray-500 focus:border-brand focus:outline-none"
        />
        {loading && <p className="mt-2 text-sm text-gray-400">Searching...</p>}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <ResultCard title="Players" items={results.players} render={(p) => (
          <div className="flex items-center justify-between rounded-xl bg-surface-subtle px-3 py-2">
            <div>
              <p className="font-semibold text-white">{p.name}</p>
              <p className="text-xs text-gray-400">{p.role}</p>
            </div>
            <button className="rounded-full border border-surface-border px-3 py-1 text-xs font-semibold text-gray-200 hover:border-brand hover:text-brand">
              Connect
            </button>
          </div>
        )} />

        <ResultCard title="Tournaments" items={results.tournaments} render={(t) => (
          <div className="rounded-xl border border-surface-border bg-surface-subtle px-3 py-2">
            <p className="font-semibold text-white">{t.name}</p>
            <p className="text-xs text-gray-400">{t.location} · {t.startDate}</p>
            <p className="text-xs text-brand mt-1">{t.status}</p>
          </div>
        )} />

        <ResultCard title="Posts" items={results.posts || samplePosts} render={(p) => (
          <div className="rounded-xl bg-surface-subtle px-3 py-2">
            <p className="font-semibold text-white">{p.title}</p>
            <p className="text-xs text-gray-400">{p.authorRole}</p>
          </div>
        )} />
      </div>
    </div>
  );
}

function ResultCard({ title, items = [], render }) {
  return (
    <div className="rounded-2xl border border-surface-border bg-surface shadow-card">
      <div className="border-b border-surface-border px-4 py-3 text-sm font-semibold text-white">
        {title}
      </div>
      <div className="space-y-2 p-4">{items.map((item) => render(item))}</div>
    </div>
  );
}

