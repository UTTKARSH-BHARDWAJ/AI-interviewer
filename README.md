# 🎤 AI Interviewer

An interactive AI-powered interview practice application that conducts real-time interviews with voice interaction and intelligent feedback.

## Features

- **Dynamic Question Generation** — AI generates domain-specific questions adapted to your performance
- **Voice Interaction** — Speak your answers using the microphone (Speech-to-Text)
- **AI Text-to-Speech** — Questions are read aloud automatically
- **Real-time Feedback** — Get instant scoring and constructive feedback on each answer
- **Follow-up Questions** — Contextual follow-ups based on your previous answers
- **Interview Summary** — Comprehensive scorecard with strengths, weaknesses, and suggestions
- **Multiple Domains** — DSA, Web Dev, ML, System Design, HR, and more
- **Difficulty Levels** — Easy, Medium, Hard
- **Timer** — Per-question countdown timer

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, TailwindCSS |
| Backend | Node.js, Express |
| AI | Google Gemini (gemini-1.5-flash) |
| Voice | Web Speech API (browser-native) |

## Quick Start

### Prerequisites

- Node.js 18+
- Gemini API key ([get one here](https://aistudio.google.com/app/apikey))
- Chrome or Edge browser (for voice features)

### 1. Clone & Setup

```bash
cd Interviewer
```

### 2. Backend Setup

```bash
cd server
npm install
```

Edit `.env` and add your Gemini API key:

```
GEMINI_API_KEY=your-gemini-key-here
```

Start the backend:

```bash
npm start
```

### 3. Frontend Setup

In a new terminal:

```bash
cd client
npm install
npm run dev
```

### 4. Open the App

Navigate to **http://localhost:5173** in Chrome.

## Usage

1. **Select a domain** (e.g., "Data Structures") and difficulty level
2. **Click "Start Interview"** — the AI will ask your first question
3. **Answer using your microphone** or type in the text box
4. **Receive feedback** and a score, then the next question follows
5. **Click "End Interview"** when done to see your full scorecard

## Project Structure

```
Interviewer/
├── client/                # React frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── pages/         # Page components
│   │   ├── utils/         # API utilities
│   │   └── App.jsx        # Root component
│   └── ...
├── server/                # Express backend
│   ├── routes/            # API route handlers
│   ├── services/          # OpenAI integration
│   └── index.js           # Server entry point
└── README.md
```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/interview/start` | POST | Start a new interview |
| `/api/interview/answer` | POST | Submit answer, get feedback |
| `/api/interview/summary` | POST | Get final scorecard |
| `/api/health` | GET | Health check |

## Browser Support

Voice features require **Chrome** or **Edge**. The app works in all modern browsers for text-only mode.

## License

MIT
# AI-interview-system
# AI-interviewer
# AI-interviewer
