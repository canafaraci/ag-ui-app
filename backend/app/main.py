from fastapi import FastAPI
from pydantic import BaseModel
from app.llm_agent import agent  # import the global agent

app = FastAPI()

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    reply: str

@app.post("/chat", response_model=ChatResponse)
async def chat(req: ChatRequest):
    # IMPORTANT: use the async method inside your server, don't use asyncio.run here
    reply = await agent.apredict(req.message, markdown=True)
    return ChatResponse(reply=reply)

