import pytest
from services.emotion_service import EmotionService

@pytest.fixture
def emotion_service():
    return EmotionService(use_model=False)  # Use rule-based for testing

def test_detect_emotion_rule_based(emotion_service):
    # Test happy text
    happy_text = "I'm feeling great today! Everything is wonderful!"
    emotion = emotion_service.detect_emotion(happy_text)
    assert emotion in ["joy", "optimism"]
    
    # Test sad text
    sad_text = "I'm feeling really down and depressed today."
    emotion = emotion_service.detect_emotion(sad_text)
    assert emotion in ["sadness", "pessimism"]
    
    # Test angry text
    angry_text = "I'm so frustrated and angry about this situation!"
    emotion = emotion_service.detect_emotion(angry_text)
    assert emotion in ["anger", "annoyance"]
    
    # Test anxious text
    anxious_text = "I'm really worried and anxious about my upcoming exam."
    emotion = emotion_service.detect_emotion(anxious_text)
    assert emotion in ["fear", "anxiety"]
    
    # Test neutral text
    neutral_text = "The weather is cloudy today."
    emotion = emotion_service.detect_emotion(neutral_text)
    assert emotion == "neutral"

def test_get_response_tone(emotion_service):
    # Test response tone for different emotions
    assert "supportive" in emotion_service.get_response_tone("sadness")
    assert "calm" in emotion_service.get_response_tone("anger")
    assert "reassuring" in emotion_service.get_response_tone("fear")
    assert "positive" in emotion_service.get_response_tone("joy")
    assert "balanced" in emotion_service.get_response_tone("neutral")