import React from "react";

export default function PostInput() {
  return (
    <div className="bg-white rounded-xl border px-5 py-4 shadow-sm">
      <div className="flex gap-4 items-center">
        <img src="https://i.pravatar.cc/40?img=5" alt="avatar" className="w-10 h-10 rounded-full" />
        <input
          className="flex-1 bg-gray-50 placeholder-gray-400 rounded-lg px-4 py-2 outline-none"
          placeholder="Share your achievement..."
        />
        <div className="flex gap-3 items-center">
          <button className="px-3 py-1 rounded-md border bg-white text-gray-700">Cancel</button>
          <button className="px-4 py-1 rounded-md bg-gradient-to-r from-purple-600 to-pink-500 text-white">Post</button>
        </div>
      </div>
    </div>
  );
}
