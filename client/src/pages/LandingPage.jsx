/**
 * LandingPage
 * Entry screen of the app — shows welcome message and domain selector.
 */

import React from "react";
import DomainSelector from "../components/DomainSelector";

export default function LandingPage({ onStart }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
      {/* Hero Section */}
      <div className="text-center mb-10 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6">
          <div className="w-2 h-2 rounded-full bg-primary-400 animate-pulse" />
          <span className="text-sm font-medium text-primary-300">AI-Powered Interview Practice</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4">
          <span className="bg-gradient-to-r from-white via-primary-200 to-primary-400 bg-clip-text text-transparent">
            Ace Your Next
          </span>
          <br />
          <span className="bg-gradient-to-r from-primary-400 to-purple-400 bg-clip-text text-transparent">
            Interview
          </span>
        </h1>

        <p className="text-lg text-slate-400 max-w-xl mx-auto leading-relaxed">
          Practice with an AI interviewer that asks dynamic questions,
          listens to your voice answers, and gives{" "}
          <span className="text-primary-300 font-medium">real-time feedback</span>.
        </p>
      </div>

      {/* Feature Pills */}
      <div className="flex flex-wrap justify-center gap-3 mb-10 animate-fade-in">
        {[
          { icon: "🎙️", text: "Voice Input" },
          { icon: "🧠", text: "AI Feedback" },
          { icon: "📊", text: "Scoring" },
          { icon: "🔄", text: "Follow-ups" },
          { icon: "⏱️", text: "Timed" },
        ].map((f) => (
          <div
            key={f.text}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-card-light text-sm text-slate-300"
          >
            <span>{f.icon}</span>
            <span>{f.text}</span>
          </div>
        ))}
      </div>

      {/* Domain Selector */}
      <DomainSelector onStart={onStart} />
    </div>
  );
}
