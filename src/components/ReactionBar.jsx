import React from "react";

export default function ReactionBar({ showScouts = true }) {
  return (
    <div className="flex items-center justify-between text-gray-500 text-sm px-4 py-3 border-t">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M12 21s-6-4.35-8.5-6.5A6.5 6.5 0 1118.5 4.5C16 6.65 12 11 12 11" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/></svg>324</div>
        <div className="flex items-center gap-2"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M20 12a8 8 0 10-16 0 8 8 0 0016 0z" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/></svg>1205</div>
        <div className="flex items-center gap-2"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M10 14l6-6" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/><path d="M8 12h.01" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/></svg>89</div>
      </div>

      <div className="text-gray-400">
        {showScouts ? <span className="flex items-center gap-2"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M3 12h18" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/></svg> Scouts</span> : null}
      </div>
    </div>
  );
}
