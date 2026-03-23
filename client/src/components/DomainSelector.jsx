/**
 * DomainSelector Component
 * Allows users to pick a preset domain or type a custom one,
 * and select interview difficulty.
 */

import React, { useState } from "react";

const PRESET_DOMAINS = [
  { label: "Data Structures & Algorithms", icon: "🧮", value: "Data Structures and Algorithms" },
  { label: "Web Development", icon: "🌐", value: "Web Development (HTML, CSS, JavaScript, React)" },
  { label: "Machine Learning", icon: "🤖", value: "Machine Learning and Deep Learning" },
  { label: "System Design", icon: "🏗️", value: "System Design" },
  { label: "Operating Systems", icon: "⚙️", value: "Operating Systems" },
  { label: "Database & SQL", icon: "🗃️", value: "Databases and SQL" },
  { label: "Python Programming", icon: "🐍", value: "Python Programming" },
  { label: "Java Programming", icon: "☕", value: "Java Programming" },
  { label: "DevOps & Cloud", icon: "☁️", value: "DevOps and Cloud Computing" },
  { label: "HR / Behavioral", icon: "🤝", value: "HR and Behavioral Interview" },
  { label: "Computer Networks", icon: "📡", value: "Computer Networks" },
  { label: "Cybersecurity", icon: "🔒", value: "Cybersecurity" },
];

const DIFFICULTIES = [
  { label: "Easy", value: "easy", color: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10", desc: "Fundamentals & basics" },
  { label: "Medium", value: "medium", color: "text-amber-400 border-amber-500/30 bg-amber-500/10", desc: "Applied concepts" },
  { label: "Hard", value: "hard", color: "text-red-400 border-red-500/30 bg-red-500/10", desc: "Advanced & tricky" },
];

export default function DomainSelector({ onStart }) {
  const [selectedDomain, setSelectedDomain] = useState("");
  const [customDomain, setCustomDomain] = useState("");
  const [difficulty, setDifficulty] = useState("medium");

  const finalDomain = customDomain.trim() || selectedDomain;
  const canStart = finalDomain.length > 0;

  const handleStart = () => {
    if (canStart) onStart(finalDomain, difficulty);
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-8 animate-fade-in">
      {/* Domain Selection */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
          <span className="text-2xl">📋</span> Choose Interview Domain
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {PRESET_DOMAINS.map((d) => (
            <button
              key={d.value}
              onClick={() => {
                setSelectedDomain(d.value);
                setCustomDomain("");
              }}
              className={`glass-card-light p-3 text-left transition-smooth hover:scale-[1.03] hover:border-primary-500/40 ${
                selectedDomain === d.value
                  ? "!border-primary-500/60 !bg-primary-500/15 ring-1 ring-primary-500/30"
                  : ""
              }`}
            >
              <div className="text-2xl mb-1">{d.icon}</div>
              <div className="text-xs font-medium text-slate-200 leading-tight">{d.label}</div>
            </button>
          ))}
        </div>

        <div className="relative">
          <input
            type="text"
            value={customDomain}
            onChange={(e) => {
              setCustomDomain(e.target.value);
              setSelectedDomain("");
            }}
            placeholder="Or type a custom domain..."
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/30 transition-smooth"
          />
          {customDomain && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-primary-400 font-medium">
              Custom ✨
            </div>
          )}
        </div>
      </div>

      {/* Difficulty Selection */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
          <span className="text-2xl">🎯</span> Difficulty Level
        </h2>

        <div className="grid grid-cols-3 gap-3">
          {DIFFICULTIES.map((d) => (
            <button
              key={d.value}
              onClick={() => setDifficulty(d.value)}
              className={`glass-card-light p-4 text-center transition-smooth hover:scale-[1.03] ${
                difficulty === d.value
                  ? `${d.color} ring-1`
                  : "hover:border-white/20"
              }`}
            >
              <div className={`text-lg font-bold ${difficulty === d.value ? "" : "text-slate-300"}`}>
                {d.label}
              </div>
              <div className="text-xs text-slate-400 mt-1">{d.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Start Button */}
      <button
        onClick={handleStart}
        disabled={!canStart}
        className={`w-full py-4 rounded-xl text-lg font-bold transition-smooth ${
          canStart
            ? "bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 text-white shadow-xl shadow-primary-500/25 hover:shadow-primary-500/40 hover:scale-[1.02] active:scale-[0.98]"
            : "bg-slate-800 text-slate-500 cursor-not-allowed"
        }`}
      >
        {canStart ? "🎤 Start Interview" : "Select a domain to begin"}
      </button>
    </div>
  );
}
