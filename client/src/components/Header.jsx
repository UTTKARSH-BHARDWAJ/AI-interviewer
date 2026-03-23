/**
 * Header Component
 * Displays the app title and current interview status.
 */

import React from "react";

export default function Header({ status, questionCount }) {
  return (
    <header className="w-full px-6 py-4 flex items-center justify-between border-b border-white/5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-xl shadow-lg shadow-primary-500/20">
          🎤
        </div>
        <div>
          <h1 className="text-lg font-bold bg-gradient-to-r from-white to-primary-200 bg-clip-text text-transparent">
            AI Interviewer
          </h1>
          <p className="text-xs text-slate-400">Powered by GPT-4o</p>
        </div>
      </div>

      {status === "active" && (
        <div className="flex items-center gap-4 animate-fade-in">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-emerald-300">Live</span>
          </div>
          <div className="px-3 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20">
            <span className="text-xs font-medium text-primary-300">
              Q{questionCount}
            </span>
          </div>
        </div>
      )}
    </header>
  );
}
