/**
 * QuestionCard Component
 * Glassmorphism card showing the current question with TTS play button.
 */

import React from "react";

export default function QuestionCard({ question, topic, hint, isSpeaking, onSpeak }) {
  if (!question) return null;

  return (
    <div className="glass-card p-5 space-y-3 animate-slide-up">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          {topic && (
            <span className="inline-block px-2.5 py-1 rounded-lg bg-primary-500/15 border border-primary-500/20 text-xs font-semibold text-primary-300 mb-2">
              {topic}
            </span>
          )}
          <p className="text-white text-lg leading-relaxed font-medium">{question}</p>
        </div>

        {/* TTS Play/Stop Button */}
        <button
          onClick={onSpeak}
          className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-smooth ${
            isSpeaking
              ? "bg-primary-500 text-white shadow-lg shadow-primary-500/30"
              : "bg-white/5 text-slate-400 hover:bg-primary-500/20 hover:text-primary-300"
          }`}
          title={isSpeaking ? "Stop speaking" : "Read aloud"}
        >
          {isSpeaking ? (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
            </svg>
          )}
        </button>
      </div>

      {hint && (
        <div className="flex items-center gap-2 pt-1 border-t border-white/5">
          <span className="text-sm">💡</span>
          <p className="text-xs text-slate-500 italic">{hint}</p>
        </div>
      )}
    </div>
  );
}
