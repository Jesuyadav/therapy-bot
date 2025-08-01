import os
from dotenv import load_dotenv
from typing import Dict, Any, Optional

# Load environment variables from .env file
load_dotenv()

class Config:
    """Configuration class for the application"""
    
    @staticmethod
    def get_openai_api_key() -> str:
        """Get the OpenAI API key from environment variables"""
        api_key = os.getenv("OPENAI_API_KEY")
        if not api_key:
            raise ValueError("OPENAI_API_KEY environment variable is not set")
        return api_key
    
    @staticmethod
    def get_openai_model() -> str:
        """Get the OpenAI model to use"""
        return os.getenv("OPENAI_MODEL", "gpt-4")
    
    @staticmethod
    def get_emotion_model_path() -> Optional[str]:
        """Get the path to the emotion detection model"""
        return os.getenv("EMOTION_MODEL_PATH")
    
    @staticmethod
    def get_cors_origins() -> list:
        """Get the allowed CORS origins"""
        origins_str = os.getenv("CORS_ORIGINS", "http://localhost:3000")
        return origins_str.split(",")
    
    @staticmethod
    def get_log_level() -> str:
        """Get the logging level"""
        return os.getenv("LOG_LEVEL", "INFO")
    
    @staticmethod
    def get_app_settings() -> Dict[str, Any]:
        """Get all application settings"""
        return {
            "app_name": "Companion.AI",
            "version": "0.1.0",
            "description": "An empathetic therapy bot for mental health support",
            "openai_model": Config.get_openai_model(),
            "max_tokens": int(os.getenv("MAX_TOKENS", "500")),
            "temperature": float(os.getenv("TEMPERATURE", "0.7")),
            "log_level": Config.get_log_level(),
        }