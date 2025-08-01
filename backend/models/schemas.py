from pydantic import BaseModel, Field, validator
from typing import List, Optional, Dict, Any, Literal

class Message(BaseModel):
    """Represents a single message in a conversation."""
    role: Literal["user", "assistant", "system"] = Field(..., description="The role of the message sender")
    content: str = Field(..., description="The content of the message")
    
    @validator('content')
    def content_not_empty(cls, v):
        if not v.strip():
            raise ValueError('Message content cannot be empty')
        return v

class Conversation(BaseModel):
    """Represents a conversation with messages and a selected persona."""
    messages: List[Message] = Field(..., min_items=1, description="List of messages in the conversation")
    persona: str = Field(..., description="The selected persona for the conversation")

class ChatResponse(BaseModel):
    """Response model for the chat endpoint."""
    response: str = Field(..., description="The assistant's response")
    emotion: Optional[str] = Field(None, description="The detected emotion from the user's message")

class ResourcesResponse(BaseModel):
    """Response model for the resources endpoint."""
    crisis_resources: List[Dict[str, str]] = Field(..., description="List of crisis resources")
    general_resources: List[Dict[str, str]] = Field(..., description="List of general mental health resources")

class PersonasResponse(BaseModel):
    """Response model for the personas endpoint."""
    personas: List[str] = Field(..., description="List of available personas")