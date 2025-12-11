import { useEffect, useState } from "react";
import LeftSidebar from "../components/layout/LeftSidebar.jsx";
import RightSidebar from "../components/layout/RightSidebar.jsx";
import PostCard from "../components/cards/PostCard.jsx";
import ReelCard from "../components/cards/ReelCard.jsx";
import TournamentCard from "../components/cards/TournamentCard.jsx";
import BrandCard from "../components/cards/BrandCard.jsx";
import {
  samplePosts,
  sampleReels,
  sampleTournaments,
  suggestedPlayers
} from "../data/mockData.js";
import * as api from "../services/api.js";

export default function Home() {
  const [posts, setPosts] = useState(samplePosts);
  const [reels, setReels] = useState(sampleReels);
  const [tournaments, setTournaments] = useState(sampleTournaments);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await api.fetchFeed();
        if (data?.posts) setPosts(data.posts);
        if (data?.reels) setReels(data.reels);
        if (data?.tournaments) setTournaments(data.tournaments);
      } catch (err) {
        setError("Running on mock data until backend responds.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const withToast = async (fn) => {
    try {
      await fn();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-[280px,1fr,280px]">
      <div className="hidden md:block">
        <LeftSidebar />
      </div>

      <section className="flex flex-col gap-4">
        <Hero />
        {loading && (
          <div className="rounded-2xl border border-surface-border bg-surface-subtle p-4 text-sm text-gray-400">
            Loading live feed...
          </div>
        )}
        {error && (
          <div className="rounded-2xl border border-brand/30 bg-brand/10 px-4 py-3 text-sm text-brand">
            {error}
          </div>
        )}

        {posts.map((post) => (
          <PostCard
            key={post.id || post._id}
            post={post}
            onBoost={(id) =>
              withToast(() => api.boostPost(id).catch(() => null))
            }
            onComment={(id) => withToast(() => api.commentOnPost(id, "Nice!"))}
            onConnect={() => alert("Connect request sent")}
            onShare={(id) => withToast(() => api.sharePost(id))}
          />
        ))}

        {reels.map((reel) => (
          <ReelCard
            key={reel.id || reel._id}
            reel={reel}
            onBoost={(id) => withToast(() => api.boostPost(id))}
            onComment={(id) => withToast(() => api.commentOnPost(id, "🔥🔥"))}
            onConnect={() => alert("Connect request sent")}
            onShare={(id) => withToast(() => api.sharePost(id))}
          />
        ))}

        {tournaments.map((t) => (
          <TournamentCard key={t.id || t._id} tournament={t} onConnect={() => {}} />
        ))}

        <BrandCard
          brand={{
            id: "brand-1",
            name: "Hydra Nutrition",
            message:
              "Fuel for 90-minute dominance. Save 20% on recovery stacks with code SL20.",
            tags: ["#sponsorship", "#nutrition"],
            boosts: 6,
            comments: 2,
            shares: 1
          }}
        />
      </section>

      <div className="hidden md:block">
        <RightSidebar />
        <SuggestedPlayers />
      </div>
    </div>
  );
}

function Hero() {
  return (
    <div className="overflow-hidden rounded-2xl border border-surface-border bg-gradient-to-br from-brand-dark/20 via-surface to-surface-subtle p-6 shadow-card">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-wide text-brand-light">New</p>
          <h2 className="text-2xl font-bold text-white">Sports LinkedIn-style feed</h2>
          <p className="mt-1 max-w-2xl text-sm text-gray-300">
            Watch silent autoplay reels, track tournament results, and earn boosts from
            scouts and sponsors in a single dark-mode workspace.
          </p>
        </div>
        <div className="flex gap-2">
          <button className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-surface hover:bg-brand-light">
            Share highlight
          </button>
          <button className="rounded-xl border border-surface-border px-4 py-2 text-sm font-semibold text-gray-200 hover:border-brand hover:text-brand">
            Upload reel
          </button>
        </div>
      </div>
    </div>
  );
}

function SuggestedPlayers() {
  return (
    <div className="mt-4 rounded-2xl border border-surface-border bg-surface shadow-card">
      <div className="border-b border-surface-border px-4 py-3 text-sm font-semibold text-white">
        Suggested players
      </div>
      <div className="p-4 space-y-3">
        {suggestedPlayers.map((p) => (
          <div
            key={p.id}
            className="flex items-center justify-between rounded-xl bg-surface-subtle px-3 py-2"
          >
            <div>
              <p className="font-semibold text-white">{p.name}</p>
              <p className="text-xs text-gray-400">{p.role}</p>
            </div>
            <button className="rounded-full border border-surface-border px-3 py-1 text-xs font-semibold text-gray-200 hover:border-brand hover:text-brand">
              Connect
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
