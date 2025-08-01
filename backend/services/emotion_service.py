from transformers import pipeline, AutoTokenizer, AutoModelForSequenceClassification
import torch
from typing import Dict, List, Optional, Union
import os

class EmotionService:
    def __init__(self):
        # Initialize with a simple approach first, can be upgraded to a more sophisticated model later
        self.use_local_model = False
        
        try:
            # Try to load a pre-trained emotion detection model
            # Using a smaller model for efficiency, can be replaced with EmotionBERT or similar
            model_name = "j-hartmann/emotion-english-distilroberta-base"
            
            # Check if we should use a local model or download it
            if self.use_local_model and os.path.exists("models/emotion_model"):
                self.tokenizer = AutoTokenizer.from_pretrained("models/emotion_model")
                self.model = AutoModelForSequenceClassification.from_pretrained("models/emotion_model")
                self.emotion_classifier = pipeline("text-classification", model=self.model, tokenizer=self.tokenizer)
            else:
                # Download and use the model directly
                self.emotion_classifier = pipeline("text-classification", model=model_name, return_all_scores=True)
            
            self.model_loaded = True
            print("Emotion detection model loaded successfully")
        except Exception as e:
            # Fallback to rule-based approach if model loading fails
            print(f"Error loading emotion detection model: {str(e)}")
            print("Falling back to rule-based emotion detection")
            self.model_loaded = False
            self.emotion_keywords = self._initialize_emotion_keywords()
    
    def _initialize_emotion_keywords(self) -> Dict[str, List[str]]:
        """Initialize a dictionary of emotion keywords for rule-based fallback"""
        return {
            "joy": ["happy", "excited", "glad", "pleased", "delighted", "content", "thrilled", "joy", "joyful", "happiness"],
            "sadness": ["sad", "unhappy", "depressed", "down", "blue", "upset", "miserable", "grief", "sorrow", "heartbroken"],
            "anger": ["angry", "mad", "furious", "irritated", "annoyed", "frustrated", "enraged", "outraged", "hostile"],
            "fear": ["afraid", "scared", "frightened", "terrified", "anxious", "worried", "nervous", "panic", "dread", "fearful"],
            "surprise": ["surprised", "shocked", "astonished", "amazed", "stunned", "unexpected", "startled"],
            "disgust": ["disgusted", "repulsed", "revolted", "sickened", "appalled", "horrified"],
            "neutral": ["okay", "fine", "alright", "neutral", "indifferent"]
        }
    
    def _rule_based_emotion_detection(self, text: str) -> str:
        """Fallback rule-based emotion detection"""
        text = text.lower()
        emotion_scores = {emotion: 0 for emotion in self.emotion_keywords.keys()}
        
        # Count occurrences of emotion keywords
        for emotion, keywords in self.emotion_keywords.items():
            for keyword in keywords:
                if keyword in text.split():
                    emotion_scores[emotion] += 1
        
        # Return the emotion with the highest score, or neutral if no emotions detected
        max_emotion = max(emotion_scores.items(), key=lambda x: x[1])
        if max_emotion[1] > 0:
            return max_emotion[0]
        return "neutral"
    
    def detect_emotion(self, text: str) -> str:
        """Detect the primary emotion in the given text"""
        if not text or len(text.strip()) == 0:
            return "neutral"
        
        try:
            if self.model_loaded:
                # Use the transformer model for emotion detection
                result = self.emotion_classifier(text)
                
                # Extract the emotion with the highest score
                if isinstance(result[0], list):
                    # When return_all_scores=True
                    emotions = result[0]
                    top_emotion = max(emotions, key=lambda x: x['score'])
                    return top_emotion['label']
                else:
                    # When return_all_scores=False
                    return result[0]['label']
            else:
                # Fallback to rule-based approach
                return self._rule_based_emotion_detection(text)
        except Exception as e:
            print(f"Error detecting emotion: {str(e)}")
            return "neutral"  # Default to neutral on error