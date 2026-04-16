from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from ai_logic import summarize_text, analyze_sentiment, semantic_search, check_bias

app = FastAPI()

# Enable CORS so your React frontend can talk to this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"], # React Vite Port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/summarize")
async def api_summarize(data: dict):
    result = summarize_text(data['text'])
    return {"summary": result}

@app.post("/sentiment")
async def api_sentiment(data: dict):
    result = analyze_sentiment(data['text'])
    return result

@app.post("/search")
async def api_search(data: dict):
    result = semantic_search(data['query'])
    return {"results": result}

@app.post("/bias-check")
async def api_bias(data: dict):
    result = check_bias(data['prompt'])
    return {"bias_report": result}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)