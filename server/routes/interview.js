/**
 * Interview API Routes
 * 
 * POST /start   — Begin a new interview session
 * POST /answer  — Submit an answer and get feedback + next question
 * POST /summary — End interview and get a full scorecard
 */

import { Router } from "express";
import { chat, buildSystemPrompt, buildSummaryPrompt } from "../services/gemini.js";

const router = Router();

/**
 * POST /api/interview/start
 * Body: { domain: string, difficulty: "easy"|"medium"|"hard" }
 * Returns: { question, hint, topic }
 */
router.post("/start", async (req, res) => {
  try {
    const { domain, difficulty = "medium" } = req.body;

    if (!domain) {
      return res.status(400).json({ error: "Domain is required" });
    }

    const systemPrompt = buildSystemPrompt(domain, difficulty);

    // Initial message to kick off the interview
    const messages = [
      {
        role: "user",
        content: `Start the interview. Ask me the first question on ${domain}.`,
      },
    ];

    const result = await chat(messages, systemPrompt);

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("Error starting interview:", error);
    res.status(500).json({ error: "Failed to start interview" });
  }
});

/**
 * POST /api/interview/answer
 * Body: { domain, difficulty, conversationHistory: [{role, content}], answer: string }
 * Returns: { feedback, score, question, hint, topic }
 */
router.post("/answer", async (req, res) => {
  try {
    const { domain, difficulty = "medium", conversationHistory, answer } = req.body;

    if (!answer || !conversationHistory) {
      return res.status(400).json({ error: "Answer and conversation history are required" });
    }

    const systemPrompt = buildSystemPrompt(domain, difficulty);

    // Append the user's answer to the conversation
    const messages = [
      ...conversationHistory,
      { role: "user", content: answer },
    ];

    const result = await chat(messages, systemPrompt);

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("Error processing answer:", error);
    res.status(500).json({ error: "Failed to process answer" });
  }
});

/**
 * POST /api/interview/summary
 * Body: { domain, conversationHistory: [{role, content}] }
 * Returns: { overallScore, strengths, weaknesses, suggestions, topicBreakdown, overallFeedback }
 */
router.post("/summary", async (req, res) => {
  try {
    const { domain, conversationHistory } = req.body;

    if (!conversationHistory || conversationHistory.length === 0) {
      return res.status(400).json({ error: "Conversation history is required" });
    }

    const summaryPrompt = buildSummaryPrompt(domain);

    const messages = [
      ...conversationHistory,
      {
        role: "user",
        content: "The interview is now complete. Please provide a comprehensive summary and evaluation.",
      },
    ];

    const result = await chat(messages, summaryPrompt);

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("Error generating summary:", error);
    res.status(500).json({ error: "Failed to generate summary" });
  }
});

export default router;
