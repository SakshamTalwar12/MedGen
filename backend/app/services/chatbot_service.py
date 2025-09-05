from app.models.model_loader import generate_medical_text
from typing import Optional
from app.utils.db import log_chat_interaction

def generate_response(prompt: str, max_length: int = 512, stop_tokens: Optional[list] = None, user_id: Optional[int] = None) -> str:
    """
    Generates a response using the fine-tuned medical model.
    This directly calls generate_medical_text() for consistent results.
    """
    reply = generate_medical_text(prompt, max_new_tokens=max_length)
    # Best-effort logging
    try:
        log_chat_interaction(user_id, prompt, reply)
    except Exception:
        print("Chat logging failed for this interaction.")
    return reply
