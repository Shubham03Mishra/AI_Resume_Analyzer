# AI Resume Analyzer

AI-powered web application that analyzes a resume against a job description and returns a match score, missing keywords, strengths, weaknesses, and improved resume bullets.

## Features
- Upload PDF resume
- Paste job description
- Resume summary
- Match score
- Missing keywords
- Strengths and weaknesses
- Improved bullet suggestions

## Tech Stack
- Frontend: Next.js, React, TypeScript, Tailwind CSS
- Backend: FastAPI, Python
- AI: OpenAI API or mock mode
- PDF Parsing: PyMuPDF

## Run Locally

### Backend
```bash
cd backend
python -m uvicorn app.main:app --reload
