import React from "react";

export default function RightSidebar() {
  return (
    <aside className="w-80">
      <div className="sticky top-20 space-y-6">
        <div className="bg-white border rounded-xl p-4 shadow-sm">
          <h4 className="font-semibold text-gray-800">Trending Players</h4>
          <ul className="mt-3 space-y-2 text-gray-600 text-sm">
            <li>🏏 Player A</li>
            <li>🏀 Player B</li>
            <li>⚽ Player C</li>
          </ul>
        </div>

        <div className="bg-white border rounded-xl p-4 shadow-sm">
          <h4 className="font-semibold text-gray-800">Upcoming Tournaments</h4>
          <ul className="mt-3 space-y-2 text-gray-600 text-sm">
            <li>🏆 Tournament 1 — Dec 10</li>
            <li>🏆 Tournament 2 — Jan 5</li>
          </ul>
        </div>
      </div>
    </aside>
  );
}
