import React from "react";
import ReactionBar from "./ReactionBar";

export default function PlayerPostCard({ avatar, name, sport, title, description, stats }) {
  return (
    <article className="bg-white rounded-xl border shadow-sm overflow-hidden">
      <div className="p-5">
        <div className="flex items-start gap-4">
          <img src={avatar} alt={name} className="w-12 h-12 rounded-full" />
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-gray-800">{name}</div>
                <div className="text-sm text-gray-500">{sport} • 2 hours ago</div>
              </div>
              <div className="text-xs text-purple-600 rounded-full bg-purple-50 px-3 py-1">Boosted</div>
            </div>

            <h3 className="mt-4 font-semibold text-gray-900">{title}</h3>
            <p className="mt-2 text-gray-600 text-sm">{description}</p>

            {/* Stats row */}
            <div className="mt-5 grid grid-cols-4 gap-4 text-center text-sm">
              {stats.map((s, idx) => (
                <div key={idx} className="py-3 border rounded-lg bg-gray-50">
                  <div className="text-xs text-gray-500">{s.label}</div>
                  <div className="mt-1 font-semibold text-gray-900">{s.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ReactionBar />
    </article>
  );
}
