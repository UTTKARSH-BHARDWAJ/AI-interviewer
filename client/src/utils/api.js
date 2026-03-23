/**
 * API Utility
 * Centralized fetch wrapper for all backend API calls.
 * Uses the Vite proxy so we just call /api/... paths directly.
 */

const API_BASE = "/api/interview";

/**
 * Generic POST helper
 */
async function post(endpoint, body) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: "Request failed" }));
    throw new Error(error.error || "Request failed");
  }

  return res.json();
}

/**
 * Start a new interview session.
 * @param {string} domain
 * @param {string} difficulty
 */
export async function startInterview(domain, difficulty) {
  return post("/start", { domain, difficulty });
}

/**
 * Submit an answer and get feedback + next question.
 * @param {string} domain
 * @param {string} difficulty
 * @param {Array} conversationHistory
 * @param {string} answer
 */
export async function submitAnswer(domain, difficulty, conversationHistory, answer) {
  return post("/answer", { domain, difficulty, conversationHistory, answer });
}

/**
 * Get the final interview summary/scorecard.
 * @param {string} domain
 * @param {Array} conversationHistory
 */
export async function getInterviewSummary(domain, conversationHistory) {
  return post("/summary", { domain, conversationHistory });
}
