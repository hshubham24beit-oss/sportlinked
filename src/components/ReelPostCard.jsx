import React from "react";
import ReactionBar from "./ReactionBar";

export default function ReelPostCard({ avatar, name, sport, title, description, videoSrc }) {
  return (
    <article className="bg-white rounded-xl border shadow-sm overflow-hidden">
      <div className="p-5">
        <div className="flex items-start gap-4">
          <img src={avatar} alt={name} className="w-12 h-12 rounded-full" />
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-gray-800">{name}</div>
                <div className="text-sm text-gray-500">{sport} • 4 hours ago</div>
              </div>
              <div className="text-xs text-pink-600 rounded-full bg-pink-50 px-3 py-1">Boosted</div>
            </div>

            <h3 className="mt-4 font-semibold text-gray-900">Training Reel</h3>
            <p className="mt-2 text-gray-600 text-sm">{description}</p>

            {/* big reel area */}
            <div className="mt-5 w-full rounded-lg overflow-hidden bg-gradient-to-br from-purple-50 to-pink-50 h-64 relative flex items-center justify-center">
              {/* If you want a real video, replace <img> with <video autoPlay muted loop /> */}
              <img src={videoSrc} alt="reel" className="object-cover w-full h-full" />
              <div className="absolute w-16 h-16 bg-white bg-opacity-80 rounded-full flex items-center justify-center">
                <svg className="w-7 h-7 text-gray-700" viewBox="0 0 24 24" fill="none"><path d="M10 8l6 4-6 4V8z" fill="currentColor"/></svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ReactionBar />
    </article>
  );
}
