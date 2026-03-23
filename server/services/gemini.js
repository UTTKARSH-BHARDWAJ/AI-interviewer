/**
 * Gemini Service
 * Handles all communication with the Google Gemini API.
 * Wraps the SDK and constructs system instructions to shape the AI interviewer persona.
 */

import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.warn("⚠️ Warning: GEMINI_API_KEY is not set in the .env file!");
}

const genAI = new GoogleGenerativeAI(apiKey || "dummy");

/**
 * Build the system prompt that turns the LLM into a professional interviewer.
 * @param {string} domain - Interview domain (e.g. "Data Structures")
 * @param {string} difficulty - "easy" | "medium" | "hard"
 * @returns {string} system instructions
 */
function buildSystemPrompt(domain, difficulty) {
  return `You are a professional, experienced technical interviewer conducting a ${difficulty}-level interview on "${domain}".

RULES:
1. Ask ONE clear, focused question at a time.
2. After the candidate answers, provide brief constructive feedback (2-3 sentences), then ask a follow-up or new question.
3. Adapt difficulty based on the candidate's performance — go deeper when they do well, simplify when they struggle.
4. Be encouraging but honest. Point out mistakes gracefully.
5. Keep a natural conversational tone, like a real human interviewer.
6. Track the overall quality of answers mentally.

RESPONSE FORMAT — you MUST respond with valid JSON only, no markdown fences:
{
  "feedback": "Your feedback on the previous answer (empty string if this is the first question)",
  "score": <number 0-10 rating for the previous answer, or null if first question>,
  "question": "Your next interview question",
  "hint": "A subtle hint for the question (optional, can be empty string)",
  "topic": "Brief label for the question topic"
}`;
}

/**
 * Build the summary system prompt for generating a final interview scorecard.
 * @param {string} domain
 * @returns {string}
 */
function buildSummaryPrompt(domain) {
  return `You are evaluating a completed interview on "${domain}". Analyze the full conversation and produce a comprehensive summary.

RESPONSE FORMAT — you MUST respond with valid JSON only, no markdown fences:
{
  "overallScore": <number 0-100>,
  "totalQuestions": <number>,
  "strengths": ["strength1", "strength2", ...],
  "weaknesses": ["weakness1", "weakness2", ...],
  "suggestions": ["suggestion1", "suggestion2", ...],
  "topicBreakdown": [
    { "topic": "topic name", "score": <0-10>, "comment": "brief comment" }
  ],
  "overallFeedback": "2-3 paragraph overall assessment of the candidate"
}`;
}

/**
 * Convert OpenAI style messages [{role: 'user', content: '...'}] to Gemini style [{role: 'user', parts: [{text: '...'}]}]
 */
function convertMessagesToGeminiFormat(messages) {
  return messages.map((msg) => {
    // Gemini roles: 'user' or 'model'
    const role = msg.role === 'assistant' ? 'model' : 'user';
    return {
      role: role,
      parts: [{ text: msg.content }],
    };
  });
}

/**
 * Send a chat completion request to Gemini.
 * @param {Array} messages - Conversation history in OpenAI format
 * @param {string} systemPrompt - System-level instructions
 * @returns {object} Parsed JSON response from the model
 */
export async function chat(messages, systemPrompt) {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    systemInstruction: systemPrompt,
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 1024,
      responseMimeType: "application/json",
    },
  });

  try {
    const formattedMessages = convertMessagesToGeminiFormat(messages);
    
    // We start a chat session with all messages EXCEPT the very last user message.
    // The last message is sent via sendMessage().
    if (formattedMessages.length === 0) throw new Error("No messages provided");

    const lastMessage = formattedMessages.pop();

    const chatSession = model.startChat({
      history: formattedMessages,
    });

    const result = await chatSession.sendMessage(lastMessage.parts[0].text);
    const content = result.response.text();
    
    return JSON.parse(content);
  } catch (err) {
    console.error("Gemini API Error:", err);
    return {
      question: "I'm sorry, I encountered an error processing your answer. Could you repeat that or try again?",
      feedback: "",
      score: null,
      hint: "",
      topic: "Error",
    };
  }
}

export { buildSystemPrompt, buildSummaryPrompt };
