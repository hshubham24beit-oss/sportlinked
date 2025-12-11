import React from "react";

export default function Navbar() {
  return (
    <header className="bg-white border-b">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-md bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center text-white font-bold">
              SL
            </div>
            <span className="font-semibold text-gray-800 text-lg">SportLinked</span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-gray-600">
            <button className="flex items-center gap-2 px-3 py-1 rounded-md bg-gray-50 text-gray-800 shadow-sm">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M3 11.5h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M7 7.5h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M7 15.5h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              Home
            </button>
            <button className="hover:text-gray-900">Explore</button>
            <button className="hover:text-gray-900">Tournaments</button>
            <button className="hover:text-gray-900">Scouts</button>
            <button className="hover:text-gray-900">Messages</button>
            <button className="hover:text-gray-900">Profile</button>
          </nav>
        </div>
      </div>
    </header>
  );
}
