/**
 * InterviewPage
 * Main interview screen — shows chat transcript, current question,
 * mic controls, timer, and action buttons.
 */

import React, { useState, useEffect, useRef, useCallback } from "react";
import ChatBubble from "../components/ChatBubble";
import MicButton from "../components/MicButton";
import QuestionCard from "../components/QuestionCard";
import Timer from "../components/Timer";
import useSpeechRecognition from "../hooks/useSpeechRecognition";
import useTextToSpeech from "../hooks/useTextToSpeech";

export default function InterviewPage({
  messages,
  currentQuestion,
  questionCount,
  status,
  domain,
  onAnswer,
  onFinish,
  onSkip,
}) {
  const {
    isListening,
    transcript,
    interimTranscript,
    error: speechError,
    isSupported: sttSupported,
    startListening,
    stopListening,
    resetTranscript,
  } = useSpeechRecognition();

  const {
    isSpeaking,
    speak,
    cancel: cancelSpeech,
    isSupported: ttsSupported,
  } = useTextToSpeech();

  const [textInput, setTextInput] = useState("");
  const chatEndRef = useRef(null);
  const isProcessing = status === "loading";

  // Auto-scroll chat to bottom when new messages arrive
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, interimTranscript]);

  // Auto-speak new questions
  useEffect(() => {
    if (currentQuestion?.question && ttsSupported && status === "active") {
      // Small delay to let the UI render first
      const timer = setTimeout(() => speak(currentQuestion.question), 500);
      return () => clearTimeout(timer);
    }
  }, [currentQuestion?.question, status]);

  /** Toggle microphone on/off */
  const handleMicToggle = useCallback(() => {
    if (isListening) {
      stopListening();
    } else {
      cancelSpeech(); // Stop TTS if it's speaking
      resetTranscript();
      startListening();
    }
  }, [isListening, stopListening, cancelSpeech, resetTranscript, startListening]);

  /** Submit the captured transcript or typed text */
  const handleSubmit = useCallback(() => {
    const answer = transcript || textInput;
    if (!answer.trim() || isProcessing) return;

    stopListening();
    cancelSpeech();
    onAnswer(answer.trim());
    setTextInput("");
    resetTranscript();
  }, [transcript, textInput, isProcessing, stopListening, cancelSpeech, onAnswer, resetTranscript]);

  /** Handle TTS for the current question */
  const handleSpeak = useCallback(() => {
    if (isSpeaking) {
      cancelSpeech();
    } else if (currentQuestion?.question) {
      speak(currentQuestion.question);
    }
  }, [isSpeaking, cancelSpeech, currentQuestion, speak]);

  /** Handle keyboard submit */
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const currentTranscript = transcript || textInput;
  const displayTranscript = isListening
    ? (transcript + " " + interimTranscript).trim()
    : currentTranscript;

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-400">Domain:</span>
          <span className="text-sm font-semibold text-primary-300">{domain}</span>
        </div>

        <div className="flex items-center gap-4">
          <Timer
            duration={120}
            isActive={status === "active" && !isProcessing}
            onReset={questionCount}
            onTimeout={() => {
              if (displayTranscript.trim()) {
                handleSubmit();
              }
            }}
          />

          <button
            onClick={onFinish}
            className="px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium hover:bg-red-500/20 transition-smooth"
          >
            End Interview
          </button>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        {messages.map((msg) => (
          <ChatBubble key={msg.id} message={msg} />
        ))}

        {/* Loading indicator */}
        {isProcessing && (
          <div className="flex gap-3 animate-fade-in">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-sm">
              🤖
            </div>
            <div className="glass-card-light p-4 flex items-center gap-2">
              <div className="typing-dot w-2 h-2 rounded-full bg-primary-400" />
              <div className="typing-dot w-2 h-2 rounded-full bg-primary-400" />
              <div className="typing-dot w-2 h-2 rounded-full bg-primary-400" />
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-white/5 px-4 py-4 bg-surface-900/80 backdrop-blur-lg">
        {/* Live Transcript Preview */}
        {(isListening || displayTranscript) && (
          <div className="mb-3 p-3 rounded-xl bg-white/5 border border-white/10 animate-fade-in">
            <div className="flex items-center gap-2 mb-1">
              {isListening && (
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                  <span className="text-xs text-red-400 font-medium">Recording</span>
                </div>
              )}
            </div>
            <p className="text-sm text-slate-300">
              {transcript}
              {interimTranscript && (
                <span className="text-slate-500 italic"> {interimTranscript}</span>
              )}
            </p>
          </div>
        )}

        {/* Speech error notice */}
        {speechError && (
          <div className="mb-3 p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-xs text-red-400">
            {speechError}
          </div>
        )}

        <div className="flex items-end gap-3">
          {/* Mic Button */}
          <MicButton
            isListening={isListening}
            isProcessing={isProcessing}
            onClick={handleMicToggle}
            disabled={isProcessing}
          />

          {/* Text Input */}
          <div className="flex-1 relative">
            <textarea
              value={isListening ? displayTranscript : textInput}
              onChange={(e) => !isListening && setTextInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={sttSupported ? "Tap mic to speak, or type here..." : "Type your answer here..."}
              rows={2}
              disabled={isProcessing}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/30 transition-smooth resize-none text-sm disabled:opacity-50"
            />
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={!displayTranscript.trim() || isProcessing}
            className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-smooth ${
              displayTranscript.trim() && !isProcessing
                ? "bg-primary-500 text-white hover:bg-primary-400 shadow-lg shadow-primary-500/25 hover:scale-105 active:scale-95"
                : "bg-slate-800 text-slate-600 cursor-not-allowed"
            }`}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          </button>
        </div>

        {/* Quick hint */}
        {!sttSupported && (
          <p className="text-xs text-amber-400 mt-2">⚠️ Speech recognition not available. Use Chrome for voice input.</p>
        )}
      </div>
    </div>
  );
}
