/**
 * App.jsx
 * Root component — manages the top-level state machine:
 *   landing → interview → summary
 */

import React, { useCallback } from "react";
import Header from "./components/Header";
import LandingPage from "./pages/LandingPage";
import InterviewPage from "./pages/InterviewPage";
import SummaryPage from "./pages/SummaryPage";
import useInterview from "./hooks/useInterview";

export default function App() {
  const {
    domain,
    difficulty,
    status,
    currentQuestion,
    messages,
    summary,
    error,
    questionCount,
    start,
    answer,
    finish,
    reset,
  } = useInterview();

  /** Start a new interview */
  const handleStart = useCallback(
    async (selectedDomain, selectedDifficulty) => {
      try {
        await start(selectedDomain, selectedDifficulty);
      } catch (err) {
        console.error("Failed to start interview:", err);
      }
    },
    [start]
  );

  /** Submit an answer */
  const handleAnswer = useCallback(
    async (userAnswer) => {
      try {
        await answer(userAnswer);
      } catch (err) {
        console.error("Failed to submit answer:", err);
      }
    },
    [answer]
  );

  /** End the interview and show summary */
  const handleFinish = useCallback(async () => {
    try {
      await finish();
    } catch (err) {
      console.error("Failed to generate summary:", err);
    }
  }, [finish]);

  /** Determine which page to show */
  const getPage = () => {
    if (status === "done" || status === "finishing") {
      return (
        <SummaryPage
          summary={summary}
          domain={domain}
          questionCount={questionCount}
          onRestart={reset}
        />
      );
    }

    if (status === "active" || status === "loading") {
      return (
        <InterviewPage
          messages={messages}
          currentQuestion={currentQuestion}
          questionCount={questionCount}
          status={status}
          domain={domain}
          onAnswer={handleAnswer}
          onFinish={handleFinish}
        />
      );
    }

    // idle or error → show landing
    return <LandingPage onStart={handleStart} />;
  };

  return (
    <div className="min-h-screen bg-gradient-animated flex flex-col">
      <Header status={status} questionCount={questionCount} />

      {/* Error Banner */}
      {error && (
        <div className="mx-4 mt-3 p-3 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2">
            <span className="text-red-400">⚠️</span>
            <span className="text-sm text-red-300">{error}</span>
          </div>
          <button
            onClick={reset}
            className="text-xs text-red-400 hover:text-red-300 underline"
          >
            Reset
          </button>
        </div>
      )}

      {getPage()}
    </div>
  );
}
