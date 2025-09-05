from fastapi import APIRouter, HTTPException, Header
from app.schemas.chat_schema import ChatRequest, ChatResponse
from app.services.chatbot_service import generate_response

router = APIRouter(prefix="/chat", tags=["chat"])

@router.post("/", response_model=ChatResponse)
async def chat_endpoint(req: ChatRequest, x_user_id: int | None = Header(default=None, alias="X-User-Id")):
    try:
        reply = generate_response(req.message, max_length=req.max_length, user_id=x_user_id)
        return ChatResponse(reply=reply)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
