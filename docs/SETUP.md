# Argus — Setup Guide

This guide covers both the recommended Docker-based setup and the manual fallback for local development.

---

## Prerequisites

| Requirement | Docker Setup | Manual Setup |
|---|---|---|
| [Docker Desktop](https://docs.docker.com/get-docker/) | ✅ Required | ❌ Not needed |
| [Python 3.11+](https://www.python.org/downloads/) | ❌ Not needed | ✅ Required |
| [Node.js 20+](https://nodejs.org/) | ❌ Not needed | ✅ Required |
| [Git](https://git-scm.com/) | ✅ Required | ✅ Required |
| Supabase project | ✅ Required | ✅ Required |
| Qdrant Cloud cluster | ✅ Required | ✅ Required |

---

## 🐳 Quick Start with Docker (Recommended)

This Docker setup bundles the frontend, backend, and sandbox in a single container.

### 1. Set up the project

```bash
cd argus
```

### 2. Configure environment variables

```bash
cp .env.example .env
# Edit .env with your actual API keys (Supabase, Qdrant, Jina, Groq, Gemini, OpenRouter)
```

### 3. Run

**Build and run locally** *(use this to run the containerized stack)*
```bash
docker compose up --build
```

Docker Desktop will show **3 separate containers**:

| Container | URL |
|---|---|
| `argus-backend` | [http://localhost:8005/docs](http://localhost:8005/docs) |
| `argus-sandbox` | [http://localhost:8001/docs](http://localhost:8001/docs) |
| `argus-frontend` | [http://localhost:5173](http://localhost:5173) |

### 4. Individual service control

```bash
# Start only one service
docker compose up backend
docker compose up sandbox
docker compose up frontend

# Restart a single service
docker compose restart backend

# View logs for one service
docker compose logs -f backend

# Stop everything
docker compose down
```

### 5. Run individual services

You can target a specific tier by setting the `SERVICE` environment variable:

```bash
# Backend only
docker compose up --build backend

# Sandbox only
docker compose up --build sandbox

# Frontend only
docker compose up --build frontend
```

---

## 🛠️ Manual Setup (Alternative Fallback)

Use this if you prefer running services directly on your host for debugging.

### 1. Database & Infrastructure

Ensure your `.env` (in the project root) contains valid credentials for:
- **Supabase** — PostgreSQL connection + service role key
- **Qdrant Cloud** — cluster URL + API key

Initialise the Supabase schema using `database/schema.sql`.

### 2. Sandbox (Port 8001)

```bash
cd sandbox
python3.11 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8001 --reload
```

### 3. Backend (Port 8005)

```bash
cd backend
python3.11 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
# Ensure SANDBOX_URL=http://localhost:8001 is set in your .env
uvicorn api.main:app --host 0.0.0.0 --port 8005 --reload
```

### 4. Frontend (Port 5173)

```bash
cd frontend
npm install
npm run dev
```

Access the UI at [http://localhost:5173](http://localhost:5173).

---

## Environment Variables Reference

| Variable | Required | Description |
|---|---|---|
| `SUPABASE_URL` | ✅ | Your Supabase project URL |
| `SUPABASE_SERVICE_KEY` | ✅ | Service role key (bypasses RLS) |
| `QDRANT_URL` | ✅ | Qdrant Cloud cluster endpoint |
| `QDRANT_API_KEY` | ✅ | Qdrant API key |
| `QDRANT_COLLECTION_NAME` | ✅ | Vector collection (default: `resolved_tickets`) |
| `JINA_API_KEY` | ✅ | Jina AI embeddings key |
| `OPENROUTER_API_KEY` | ✅ | Primary LLM provider |
| `GROQ_API_KEY` | ⚠️ Fallback | Secondary LLM provider |
| `GOOGLE_GEMINI_API_KEY` | ⚠️ Fallback | Tertiary LLM provider |
| `SANDBOX_URL` | ✅ | `http://localhost:8001` (local) or Render URL (production) |
| `DEFAULT_THRESHOLD_A` | Optional | Semantic similarity threshold (default: `0.85`) |
| `DEFAULT_THRESHOLD_B` | Optional | Resolution consistency threshold (default: `0.60`) |
| `DEFAULT_THRESHOLD_C` | Optional | Category accuracy threshold (default: `0.70`) |
