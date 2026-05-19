# 🎯 India Exam AI Solver

AI-powered question solver for all major Indian competitive exams.

## Features
- **40+ exams** — School (6–12), JEE, NEET, UPSC, RRB, SBI/IBPS, SSC, CAT, CLAT, NDA & more
- **Image upload** — photograph your textbook or question paper
- **Web search** — Claude searches the web for the latest resources & PYQs
- **5 modes** — Explain, Step-by-step, MCQ Solve, Formula Sheet, Exam Tips
- **PYQs** — previous year questions on the same topic (clickable to solve)
- **Resources** — links to videos, notes, practice tests from BYJU'S, PW, Testbook etc.

## Setup

```bash
npm install
npm run dev
```

Opens at http://localhost:5173

## Tech Stack
- React 18 + Vite
- Anthropic Claude API (claude-sonnet-4-20250514)
- Web search tool enabled
- CSS Modules — no external UI library
- Zero backend — API called directly from browser

## Project Structure
```
src/
  App.jsx              # Main app shell, state management
  App.module.css       # App styles
  ResultCard.jsx       # Answer, formulas, steps, PYQs, resources
  ResultCard.module.css
  data.js              # All 40+ exams, subjects, example questions
  api.js               # Anthropic API call with image + web search
  index.css            # Global design tokens
  main.jsx             # React entry point
```
