import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from openai import AsyncOpenAI

load_dotenv()

app = FastAPI(title="Bridgify API", description="Translate brainrot into boardroom English")

# Configure CORS for production (Vercel) and development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Optional OpenAI client setup
api_key = os.getenv("OPENAI_API_KEY")
client = AsyncOpenAI(api_key=api_key) if api_key else None

class TranslationRequest(BaseModel):
    text: str
    mode: str # 'z2m' or 'm2z'

class TranslationResponse(BaseModel):
    translated_text: str

@app.get("/")
async def root():
    return {"status": "online", "message": "Bridgify API is running. Because every generation deserves subtitles."}

@app.post("/translate", response_model=TranslationResponse)
async def translate(req: TranslationRequest):
    if not req.text.strip():
        raise HTTPException(status_code=400, detail="Text cannot be empty")
        
    if req.mode not in ["z2m", "m2z"]:
        raise HTTPException(status_code=400, detail="Invalid mode")

    if not client:
        # Fallback Mock if no API key is provided
        # This ensures the app is instantly deployable and testable
        if req.mode == 'z2m':
            return TranslationResponse(translated_text="I understand your perspective, however, we must prioritize our strategic objectives moving forward.")
        else:
            return TranslationResponse(translated_text="nah bro that's actually wild 💀 ain't no way we doing all that rn")

    # Real LLM Call
    system_prompt = ""
    if req.mode == "z2m":
        system_prompt = "You are a professional corporate translator. Translate the given Gen Z slang, brainrot, and informal text into highly professional, structured, corporate Millennial HR-safe language. Keep it polite, somewhat dry, and extremely formal."
    else:
        system_prompt = "You are a Gen Z translator. Translate the given professional corporate text into highly informal, meme-aware, chaotic Gen Z slang and TikTok language. Use emojis like 💀, 😭, 🙏, and words like 'bro', 'cooked', 'ate', 'bet'."

    try:
        response = await client.chat.completions.create(
            model="gpt-4-turbo-preview",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": req.text}
            ],
            max_tokens=150,
            temperature=0.8
        )
        result = response.choices[0].message.content.strip()
        return TranslationResponse(translated_text=result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Translation failed: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
