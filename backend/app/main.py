from fastapi import FastAPI, HTTPException, Depends, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import os
import json
from datetime import datetime
import uuid

# Import services
from services.openai_service import OpenAIService
from services.emotion_service import EmotionService

# Load environment variables
from dotenv import load_dotenv
load_dotenv()

app = FastAPI(title="Companion.AI API", description="API for the Companion.AI therapy bot")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
openai_service = OpenAIService()
emotion_service = EmotionService()

# Models
class Message(BaseModel):
    content: str
    role: str = "user"  # "user" or "assistant"
    timestamp: Optional[str] = None

class Conversation(BaseModel):
    messages: List[Message]
    persona: str = "Gentle Listener"  # Default persona

class ChatResponse(BaseModel):
    response: str
    emotion: Optional[str] = None

# Routes
@app.get("/")
async def read_root():
    return {"message": "Welcome to Companion.AI API"}

@app.post("/chat", response_model=ChatResponse)
async def chat(conversation: Conversation):
    try:
        # Extract the latest user message
        user_message = conversation.messages[-1].content
        
        # Detect emotion in user message
        emotion = emotion_service.detect_emotion(user_message)
        
        # Get response from OpenAI based on conversation history, emotion, and selected persona
        response = openai_service.get_response(
            conversation.messages, 
            emotion=emotion,
            persona=conversation.persona
        )
        
        return ChatResponse(response=response, emotion=emotion)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/personas")
async def get_personas():
    """Return available persona options"""
    return {
        "personas": [
            "Gentle Listener",
            "Mindful Coach",
            "Compassionate Guide",
            "Supportive Friend",
            "Calm Mentor"
        ]
    }

@app.get("/resources")
async def get_resources():
    """Return mental health resources and hotlines"""
    return {
        "crisis_resources": [
            {
                "name": "National Suicide Prevention Lifeline",
                "phone": "1-800-273-8255",
                "website": "https://suicidepreventionlifeline.org/"
            },
            {
                "name": "Crisis Text Line",
                "phone": "Text HOME to 741741",
                "website": "https://www.crisistextline.org/"
            },
            {
                "name": "SAMHSA's National Helpline",
                "phone": "1-800-662-4357",
                "website": "https://www.samhsa.gov/find-help/national-helpline"
            }
        ],
        "general_resources": [
            {
                "name": "National Alliance on Mental Illness",
                "website": "https://www.nami.org/"
            },
            {
                "name": "Mental Health America",
                "website": "https://www.mhanational.org/"
            }
        ]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)