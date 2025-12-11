import React from "react";
import ReactionBar from "./ReactionBar";

export default function BrandPostCard({ avatar, name, sport, title, brandName, brandImage }) {
  return (
    <article className="bg-white rounded-xl border shadow-sm overflow-hidden">
      <div className="p-5">
        <div className="flex items-start gap-4">
          <img src={avatar} alt={name} className="w-12 h-12 rounded-full" />
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-gray-800">{name}</div>
                <div className="text-sm text-gray-500">{sport} • 8 hours ago</div>
              </div>
            </div>

            <h3 className="mt-4 font-semibold text-gray-900">{title}</h3>
            <p className="mt-2 text-gray-600 text-sm">Excited to announce my partnership with {brandName}!</p>

            <div className="mt-4 p-3 inline-flex items-center gap-4 border rounded-lg bg-gray-50">
              <img src={brandImage} alt={brandName} className="w-12 h-12 rounded-md" />
              <div>
                <div className="text-xs text-gray-500">Brand Partner</div>
                <div className="font-semibold text-gray-800">{brandName}</div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <ReactionBar />
    </article>
  );
}
