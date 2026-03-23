/**
 * MicButton Component
 * Animated microphone button with status indicator.
 * States: idle, listening, processing
 */

import React from "react";

export default function MicButton({ isListening, isProcessing, onClick, disabled }) {
  const getStatus = () => {
    if (isProcessing) return { label: "Processing...", color: "text-amber-400" };
    if (isListening) return { label: "Listening...", color: "text-red-400" };
    return { label: "Tap to speak", color: "text-slate-400" };
  };

  const status = getStatus();

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        onClick={onClick}
        disabled={disabled || isProcessing}
        className={`relative w-16 h-16 rounded-full flex items-center justify-center transition-smooth ${
          isListening
            ? "bg-red-500 text-white mic-pulse shadow-xl shadow-red-500/30"
            : isProcessing
            ? "bg-amber-500/20 text-amber-400 cursor-wait"
            : disabled
            ? "bg-slate-800 text-slate-600 cursor-not-allowed"
            : "bg-white/10 text-white hover:bg-primary-500/30 hover:text-primary-300 hover:scale-110 active:scale-95"
        }`}
      >
        {isProcessing ? (
          /* Spinner */
          <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        ) : (
          /* Microphone Icon */
          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
            <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
          </svg>
        )}
      </button>

      <span className={`text-xs font-medium ${status.color} transition-smooth`}>
        {status.label}
      </span>
    </div>
  );
}
