/**
 * useInterview Hook
 * Core interview state manager.
 * Handles starting, answering, and ending interviews via the backend API.
 * Maintains the full conversation history for context.
 */

import { useState, useCallback } from "react";
import { startInterview, submitAnswer, getInterviewSummary } from "../utils/api";

export default function useInterview() {
  const [domain, setDomain] = useState("");
  const [difficulty, setDifficulty] = useState("medium");
  const [status, setStatus] = useState("idle"); // idle | loading | active | finishing | done | error
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [messages, setMessages] = useState([]); // UI chat messages
  const [conversationHistory, setConversationHistory] = useState([]); // OpenAI-format history
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState(null);
  const [questionCount, setQuestionCount] = useState(0);

  /**
   * Start a new interview with the given domain and difficulty.
   */
  const start = useCallback(async (selectedDomain, selectedDifficulty) => {
    try {
      setStatus("loading");
      setError(null);
      setDomain(selectedDomain);
      setDifficulty(selectedDifficulty);
      setMessages([]);
      setConversationHistory([]);
      setSummary(null);
      setQuestionCount(0);

      const res = await startInterview(selectedDomain, selectedDifficulty);
      const data = res.data;

      // Build the initial conversation history for context
      const initialHistory = [
        { role: "user", content: `Start the interview. Ask me the first question on ${selectedDomain}.` },
        { role: "assistant", content: JSON.stringify(data) },
      ];

      setConversationHistory(initialHistory);
      setCurrentQuestion(data);
      setQuestionCount(1);

      // Add AI message to chat
      setMessages([
        {
          id: Date.now(),
          role: "ai",
          question: data.question,
          topic: data.topic,
          hint: data.hint,
          feedback: null,
          score: null,
        },
      ]);

      setStatus("active");
      return data;
    } catch (err) {
      setError(err.message);
      setStatus("error");
      throw err;
    }
  }, []);

  /**
   * Submit the user's answer and receive feedback + next question.
   */
  const answer = useCallback(
    async (userAnswer) => {
      if (!userAnswer.trim()) return;

      try {
        setStatus("loading");
        setError(null);

        // Add user message to chat
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now(),
            role: "user",
            content: userAnswer,
          },
        ]);

        const res = await submitAnswer(domain, difficulty, conversationHistory, userAnswer);
        const data = res.data;

        // Update conversation history with this exchange
        setConversationHistory((prev) => [
          ...prev,
          { role: "user", content: userAnswer },
          { role: "assistant", content: JSON.stringify(data) },
        ]);

        setCurrentQuestion(data);
        setQuestionCount((prev) => prev + 1);

        // Add AI response to chat
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            role: "ai",
            question: data.question,
            topic: data.topic,
            hint: data.hint,
            feedback: data.feedback,
            score: data.score,
          },
        ]);

        setStatus("active");
        return data;
      } catch (err) {
        setError(err.message);
        setStatus("error");
        throw err;
      }
    },
    [domain, difficulty, conversationHistory]
  );

  /**
   * End the interview and request a summary scorecard.
   */
  const finish = useCallback(async () => {
    try {
      setStatus("finishing");
      setError(null);

      const res = await getInterviewSummary(domain, conversationHistory);
      setSummary(res.data);
      setStatus("done");
      return res.data;
    } catch (err) {
      setError(err.message);
      setStatus("error");
      throw err;
    }
  }, [domain, conversationHistory]);

  /**
   * Reset everything to start fresh.
   */
  const reset = useCallback(() => {
    setDomain("");
    setDifficulty("medium");
    setStatus("idle");
    setCurrentQuestion(null);
    setMessages([]);
    setConversationHistory([]);
    setSummary(null);
    setError(null);
    setQuestionCount(0);
  }, []);

  return {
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
  };
}
