/**
 * ChatBubble Component
 * Renders a single message in the interview chat — either from the AI or the user.
 */

import React from "react";

export default function ChatBubble({ message }) {
  const isAI = message.role === "ai";

  if (isAI) {
    return (
      <div className="flex gap-3 animate-slide-up">
        {/* AI Avatar */}
        <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-sm shadow-md shadow-primary-500/20 mt-1">
          🤖
        </div>

        <div className="flex-1 space-y-2 min-w-0">
          {/* Feedback on previous answer */}
          {message.feedback && (
            <div className="glass-card-light p-3 space-y-1">
              {message.score !== null && message.score !== undefined && (
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium text-slate-400">Score:</span>
                  <div className="flex items-center gap-1">
                    <div
                      className={`text-sm font-bold ${
                        message.score >= 7
                          ? "text-emerald-400"
                          : message.score >= 4
                          ? "text-amber-400"
                          : "text-red-400"
                      }`}
                    >
                      {message.score}/10
                    </div>
                    <div className="w-16 h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          message.score >= 7
                            ? "bg-emerald-400"
                            : message.score >= 4
                            ? "bg-amber-400"
                            : "bg-red-400"
                        }`}
                        style={{ width: `${message.score * 10}%` }}
                      />
                    </div>
                  </div>
                </div>
              )}
              <p className="text-sm text-slate-300 leading-relaxed">{message.feedback}</p>
            </div>
          )}

          {/* Question */}
          <div className="glass-card p-4">
            {message.topic && (
              <div className="inline-block px-2 py-0.5 rounded-md bg-primary-500/15 border border-primary-500/20 text-xs font-medium text-primary-300 mb-2">
                {message.topic}
              </div>
            )}
            <p className="text-white leading-relaxed">{message.question}</p>
            {message.hint && (
              <p className="text-xs text-slate-500 mt-2 italic">💡 Hint: {message.hint}</p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // User message
  return (
    <div className="flex gap-3 justify-end animate-slide-up">
      <div className="max-w-[80%]">
        <div className="bg-primary-600/30 border border-primary-500/20 rounded-2xl rounded-br-md p-4">
          <p className="text-sm text-slate-200 leading-relaxed">{message.content}</p>
        </div>
      </div>
      <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center text-sm mt-1">
        👤
      </div>
    </div>
  );
}
