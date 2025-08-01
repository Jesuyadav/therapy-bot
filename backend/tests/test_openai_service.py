import pytest
from unittest.mock import patch, MagicMock
from services.openai_service import OpenAIService

@pytest.fixture
def mock_openai():
    with patch('services.openai_service.openai') as mock_openai:
        # Mock the ChatCompletion.create method
        mock_completion = MagicMock()
        mock_completion.choices = [MagicMock()]
        mock_completion.choices[0].message = {"content": "This is a mock response"}
        mock_openai.ChatCompletion.create.return_value = mock_completion
        yield mock_openai

@pytest.fixture
def openai_service():
    return OpenAIService(api_key="test_key", model="gpt-3.5-turbo")

def test_get_personas(openai_service):
    personas = openai_service.get_personas()
    assert isinstance(personas, list)
    assert len(personas) > 0
    assert "Gentle Listener" in personas

def test_get_chat_response(openai_service, mock_openai):
    messages = [{"role": "user", "content": "Hello"}]
    persona = "Gentle Listener"
    emotion = "neutral"
    
    response = openai_service.get_chat_response(messages, persona, emotion)
    
    # Check that the OpenAI API was called with the right parameters
    mock_openai.ChatCompletion.create.assert_called_once()
    call_args = mock_openai.ChatCompletion.create.call_args[1]
    
    # Check that the model is correct
    assert call_args["model"] == "gpt-3.5-turbo"
    
    # Check that the system message contains the persona
    assert any("Gentle Listener" in msg["content"] for msg in call_args["messages"] if msg["role"] == "system")
    
    # Check that the response is correct
    assert response == "This is a mock response"

def test_get_resources(openai_service):
    resources = openai_service.get_resources()
    assert "crisis_resources" in resources
    assert "general_resources" in resources
    assert isinstance(resources["crisis_resources"], list)
    assert isinstance(resources["general_resources"], list)