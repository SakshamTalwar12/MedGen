from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware 
from app.routes import chatbot

app = FastAPI(
    title="Medical MedGen Summary Chatbot",
    version="1.0.0",
    description="A chatbot that helps patients understand complex medical medgen summaries."
)

origins = [
    "http://localhost",
    "http://localhost:3000", 
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"], # Allows all methods (GET, POST, etc.)
    allow_headers=["*"], # Allows all headers
)

app.include_router(chatbot.router)

@app.get("/")
def root():
    return {"message": "Chatbot API is running!"}
