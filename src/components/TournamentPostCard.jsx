import React from "react";
import ReactionBar from "./ReactionBar";

export default function TournamentPostCard({ avatar, name, sport, title, federation, result }) {
  return (
    <article className="bg-white rounded-xl border shadow-sm overflow-hidden">
      <div className="p-5">
        <div className="flex items-start gap-4">
          <img src={avatar} alt={name} className="w-12 h-12 rounded-full" />
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-gray-800">{name}</div>
                <div className="text-sm text-gray-500">{sport} • 6 hours ago</div>
              </div>
            </div>

            <h3 className="mt-4 font-semibold text-gray-900">{title}</h3>

            <div className="mt-4 p-4 border rounded-lg bg-white">
              <div className="text-xs text-gray-500">World Chess Federation</div>
              <div className="mt-2 font-semibold text-indigo-700">{result}</div>
            </div>
          </div>
        </div>
      </div>

      <ReactionBar />
    </article>
  );
}
