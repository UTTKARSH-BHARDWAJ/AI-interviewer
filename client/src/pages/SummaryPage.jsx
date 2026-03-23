/**
 * SummaryPage
 * Final interview scorecard — shows overall score, per-topic breakdown,
 * strengths, weaknesses, suggestions, and option to restart.
 */

import React from "react";

export default function SummaryPage({ summary, domain, questionCount, onRestart }) {
  if (!summary) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-primary-500/20 flex items-center justify-center mx-auto mb-4">
            <svg className="animate-spin h-8 w-8 text-primary-400" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          </div>
          <p className="text-slate-400">Generating your interview scorecard...</p>
        </div>
      </div>
    );
  }

  const scoreColor =
    summary.overallScore >= 70
      ? "from-emerald-400 to-emerald-600"
      : summary.overallScore >= 40
      ? "from-amber-400 to-amber-600"
      : "from-red-400 to-red-600";

  const scoreTextColor =
    summary.overallScore >= 70
      ? "text-emerald-400"
      : summary.overallScore >= 40
      ? "text-amber-400"
      : "text-red-400";

  return (
    <div className="flex-1 overflow-y-auto px-4 py-8">
      <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-2">Interview Complete 🎉</h2>
          <p className="text-slate-400">
            {domain} • {questionCount} questions answered
          </p>
        </div>

        {/* Score Circle */}
        <div className="flex justify-center">
          <div
            className="w-40 h-40 score-circle p-1"
            style={{ "--score": summary.overallScore }}
          >
            <div className="score-circle-inner w-full h-full flex-col gap-1">
              <span className={`text-4xl font-extrabold bg-gradient-to-b ${scoreColor} bg-clip-text text-transparent`}>
                {summary.overallScore}
              </span>
              <span className="text-xs text-slate-500 font-medium">/ 100</span>
            </div>
          </div>
        </div>

        {/* Strengths & Weaknesses */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Strengths */}
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold text-emerald-400 flex items-center gap-2 mb-3">
              <span>💪</span> Strengths
            </h3>
            <ul className="space-y-2">
              {(summary.strengths || []).map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                  <span className="text-emerald-400 mt-0.5">✓</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Weaknesses */}
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold text-amber-400 flex items-center gap-2 mb-3">
              <span>🔧</span> Areas to Improve
            </h3>
            <ul className="space-y-2">
              {(summary.weaknesses || []).map((w, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                  <span className="text-amber-400 mt-0.5">→</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Topic Breakdown */}
        {summary.topicBreakdown && summary.topicBreakdown.length > 0 && (
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold text-primary-300 flex items-center gap-2 mb-4">
              <span>📊</span> Topic Breakdown
            </h3>
            <div className="space-y-3">
              {summary.topicBreakdown.map((t, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-slate-300 font-medium">{t.topic}</span>
                      <span
                        className={`text-sm font-bold ${
                          t.score >= 7
                            ? "text-emerald-400"
                            : t.score >= 4
                            ? "text-amber-400"
                            : "text-red-400"
                        }`}
                      >
                        {t.score}/10
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ${
                          t.score >= 7
                            ? "bg-emerald-400"
                            : t.score >= 4
                            ? "bg-amber-400"
                            : "bg-red-400"
                        }`}
                        style={{ width: `${t.score * 10}%` }}
                      />
                    </div>
                    {t.comment && (
                      <p className="text-xs text-slate-500 mt-1">{t.comment}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Suggestions */}
        {summary.suggestions && summary.suggestions.length > 0 && (
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold text-blue-400 flex items-center gap-2 mb-3">
              <span>💡</span> Suggestions
            </h3>
            <ul className="space-y-2">
              {summary.suggestions.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                  <span className="text-blue-400 mt-0.5">{i + 1}.</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Overall Feedback */}
        {summary.overallFeedback && (
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold text-purple-400 flex items-center gap-2 mb-3">
              <span>📝</span> Overall Feedback
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
              {summary.overallFeedback}
            </p>
          </div>
        )}

        {/* Restart Button */}
        <div className="flex justify-center pt-4 pb-8">
          <button
            onClick={onRestart}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 text-white font-bold text-lg shadow-xl shadow-primary-500/25 hover:shadow-primary-500/40 hover:scale-[1.03] active:scale-[0.97] transition-smooth"
          >
            🔄 Start New Interview
          </button>
        </div>
      </div>
    </div>
  );
}
