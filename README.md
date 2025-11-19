# Chrome Extension + AI Q&A Platform

This repository contains a full implementation of the assignment:
- A Chrome extension that scrapes visible page text and sends it to a backend.
- A Node.js + Express backend that stores scraped content (MongoDB), optionally creates embeddings using OpenAI, performs vector search, and provides an /api/ask endpoint that returns AI-generated answers with reference URLs.
- A minimal React (Vite) frontend to ask questions.

## Local files
Original assignment PDF included: /mnt/data/Chrome_Extension_AI_Assessment (1) (2) (1).pdf

## Setup (development)

### 1) Backend
- Install dependencies:
```bash
cd backend
npm install
```
- Create `.env` based on `.env.example` and set `MONGODB_URI`. Optionally set `OPENAI_API_KEY` for embeddings and better answers.
- Start server:
```bash
npm run dev
```

### 2) Chrome Extension
- Open `chrome://extensions`, enable Developer mode, click "Load unpacked" and point to `chrome-extension/` folder inside the project.
- Open any page and click the extension popup -> Scrape.

### 3) Frontend
- Install and run:
```bash
cd frontend
npm install
npm run dev
```
- Open the Vite app (typically http://localhost:5173) and ask questions.

## Notes
- If you don't provide an OpenAI API key the backend will still store scraped data and return top references for queries.
- For production use a managed vector DB like Pinecone or Weaviate.

## Deliverables
- Source code (this project)
- README (this file)
- Demo: record screen scraping a few pages and asking questions.

