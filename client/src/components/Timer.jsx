/**
 * Timer Component
 * Countdown timer displayed per question.
 * Calls onTimeout when time expires.
 */

import React, { useState, useEffect, useRef } from "react";

export default function Timer({ duration = 120, isActive, onTimeout, onReset }) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const intervalRef = useRef(null);

  // Reset timer when onReset changes (new question)
  useEffect(() => {
    setTimeLeft(duration);
  }, [onReset, duration]);

  // Countdown logic
  useEffect(() => {
    if (isActive && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            onTimeout?.();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(intervalRef.current);
  }, [isActive, timeLeft > 0]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const percentage = (timeLeft / duration) * 100;

  const getColor = () => {
    if (percentage > 50) return "text-emerald-400";
    if (percentage > 20) return "text-amber-400";
    return "text-red-400";
  };

  const getTrackColor = () => {
    if (percentage > 50) return "stroke-emerald-400";
    if (percentage > 20) return "stroke-amber-400";
    return "stroke-red-400";
  };

  return (
    <div className="flex items-center gap-2">
      {/* Circular progress indicator */}
      <div className="relative w-10 h-10">
        <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
          <circle
            cx="18"
            cy="18"
            r="15"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-white/5"
          />
          <circle
            cx="18"
            cy="18"
            r="15"
            fill="none"
            strokeWidth="2"
            strokeDasharray={`${percentage * 0.942} 100`}
            strokeLinecap="round"
            className={`${getTrackColor()} transition-all duration-1000`}
          />
        </svg>
      </div>

      <span className={`text-sm font-mono font-semibold ${getColor()} tabular-nums`}>
        {minutes}:{seconds.toString().padStart(2, "0")}
      </span>
    </div>
  );
}
