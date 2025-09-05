from pydantic import BaseModel

class ChatRequest(BaseModel):
    message: str
    max_length: int = 300

class ChatResponse(BaseModel):
    reply: str
