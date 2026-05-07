# BRIDGIFY
**"Because every generation deserves subtitles."**

Bridgify is a fully functional, production-ready AI SaaS web app that translates communication between Gen Z and Millennials in real-time. Designed to look like a premium, Silicon Valley AI startup demo.

## Features
- **Real-Time Translation**: Convert "brainrot" into boardroom English, or corporate jargon into TikTok slang.
- **AI Translation Engine**: Connects to OpenAI's GPT-4 (or falls back to built-in offline mocks for immediate demoing).
- **Brainrot Meter & Corporate Trauma Meter**: Analyzes your input to determine just how chronically online or corporate you are.
- **Attention Span Mode**: Automatically engages a subway surfers gameplay simulation if your input is too long (TL;DR protection).
- **Premium UI**: Built with Framer Motion, Tailwind CSS, Glassmorphism, and neon gradients.

## Tech Stack
### Frontend
- React 18 + Vite
- TypeScript
- Tailwind CSS v3
- Framer Motion
- Lucide React

### Backend
- Python FastAPI
- Uvicorn
- OpenAI SDK

## Deployment Instructions

### Deploying the Frontend (Vercel)
1. Push this repository to GitHub.
2. Go to [Vercel](https://vercel.com/) and import the repository.
3. Set the Root Directory to `frontend`.
4. Vercel will automatically detect Vite and use the `vercel.json` configuration.
5. Deploy!

### Deploying the Backend (Render or Railway)
**Render**:
1. Connect your GitHub repository to [Render](https://render.com/).
2. Create a new "Blueprint Instance" or Web Service.
3. If creating manually, set the Root Directory to `backend`.
4. Build Command: `pip install -r requirements.txt`
5. Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
6. Add `OPENAI_API_KEY` to your environment variables.

*(The included `render.yaml` will automate this process on Render.)*

## Local Setup
If you wish to run it locally (Node.js and Python required):

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```
