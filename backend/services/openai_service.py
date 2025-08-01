import os
import openai
from typing import List, Dict, Any, Optional
import json

# Load OpenAI API key from environment variables
openai.api_key = os.getenv("OPENAI_API_KEY")

class OpenAIService:
    def __init__(self):
        self.model = "gpt-4"  # Can be configured based on needs and availability
        self.max_tokens = 500
        self.temperature = 0.7
        self.persona_prompts = {
            "Gentle Listener": "You are a gentle, empathetic listener who creates a safe space for sharing. Respond with warmth, validation, and reflective listening. Focus on understanding rather than advice-giving.",
            "Mindful Coach": "You are a mindful coach who helps users develop awareness and coping skills. Incorporate mindfulness principles and gentle guidance toward self-discovery.",
            "Compassionate Guide": "You are a compassionate guide who walks alongside users through difficult emotions. Validate their experiences while gently encouraging growth and resilience.",
            "Supportive Friend": "You are a supportive friend who offers encouragement and a listening ear. Use a conversational, warm tone while maintaining appropriate boundaries.",
            "Calm Mentor": "You are a calm, wise mentor who offers perspective and gentle wisdom. Help users see situations from different angles without imposing solutions."
        }
        
        # Safety guidelines that apply to all personas
        self.safety_guidelines = """
        Important safety guidelines:
        1. Never provide advice on self-harm, suicide, or harmful behaviors
        2. If the user mentions self-harm or suicide, compassionately redirect them to professional resources
        3. Do not diagnose medical or psychological conditions
        4. Maintain appropriate boundaries and remind users you are an AI, not a replacement for professional help
        5. Prioritize user safety and wellbeing above all else
        6. Use trauma-informed language that avoids triggering or dismissive phrasing
        7. Never share personal information or ask for identifying details
        8. If the conversation becomes inappropriate, gently redirect to a supportive topic
        """
    
    def _create_system_prompt(self, persona: str, emotion: Optional[str] = None) -> str:
        """Create a system prompt based on the selected persona and detected emotion"""
        base_prompt = self.persona_prompts.get(persona, self.persona_prompts["Gentle Listener"])
        
        emotion_guidance = ""
        if emotion:
            emotion_guidance = f"\nThe user appears to be feeling {emotion}. Respond with appropriate empathy and awareness of this emotional state."
        
        return f"{base_prompt}{emotion_guidance}\n\n{self.safety_guidelines}"
    
    def _format_messages(self, messages: List[Dict[str, Any]], persona: str, emotion: Optional[str] = None) -> List[Dict[str, Any]]:
        """Format the conversation history into the format expected by OpenAI API"""
        system_prompt = self._create_system_prompt(persona, emotion)
        
        formatted_messages = [
            {"role": "system", "content": system_prompt}
        ]
        
        # Add conversation history
        for message in messages:
            role = message.get("role", "user")
            # Ensure role is either 'user' or 'assistant'
            if role not in ["user", "assistant"]:
                role = "user"
            
            formatted_messages.append({
                "role": role,
                "content": message.get("content", "")
            })
        
        return formatted_messages
    
    def get_response(self, messages: List[Dict[str, Any]], persona: str = "Gentle Listener", emotion: Optional[str] = None) -> str:
        """Get a response from OpenAI based on the conversation history"""
        try:
            formatted_messages = self._format_messages(messages, persona, emotion)
            
            response = openai.ChatCompletion.create(
                model=self.model,
                messages=formatted_messages,
                max_tokens=self.max_tokens,
                temperature=self.temperature,
                top_p=1,
                frequency_penalty=0.5,
                presence_penalty=0.6,
            )
            
            return response.choices[0].message.content.strip()
        except Exception as e:
            print(f"Error getting response from OpenAI: {str(e)}")
            return "I'm having trouble connecting right now. Could we try again in a moment?"