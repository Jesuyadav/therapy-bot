import pytest
import os
from unittest.mock import patch
from utils.config import get_openai_api_key, get_openai_model, get_emotion_model_path, get_cors_origins, get_log_level, get_all_settings

@pytest.fixture
def mock_env_vars():
    with patch.dict(os.environ, {
        "OPENAI_API_KEY": "test_api_key",
        "OPENAI_MODEL": "test_model",
        "EMOTION_MODEL_PATH": "test_model_path",
        "CORS_ORIGINS": "http://localhost:3000,https://example.com",
        "LOG_LEVEL": "DEBUG"
    }):
        yield

def test_get_openai_api_key(mock_env_vars):
    assert get_openai_api_key() == "test_api_key"

def test_get_openai_model(mock_env_vars):
    assert get_openai_model() == "test_model"
    
    # Test default value
    with patch.dict(os.environ, {}, clear=True):
        assert get_openai_model() == "gpt-4"

def test_get_emotion_model_path(mock_env_vars):
    assert get_emotion_model_path() == "test_model_path"
    
    # Test default value
    with patch.dict(os.environ, {}, clear=True):
        assert get_emotion_model_path() == "j-hartmann/emotion-english-distilroberta-base"

def test_get_cors_origins(mock_env_vars):
    origins = get_cors_origins()
    assert isinstance(origins, list)
    assert "http://localhost:3000" in origins
    assert "https://example.com" in origins
    
    # Test default value
    with patch.dict(os.environ, {}, clear=True):
        assert get_cors_origins() == ["http://localhost:3000"]

def test_get_log_level(mock_env_vars):
    assert get_log_level() == "DEBUG"
    
    # Test default value
    with patch.dict(os.environ, {}, clear=True):
        assert get_log_level() == "INFO"

def test_get_all_settings(mock_env_vars):
    settings = get_all_settings()
    assert settings["openai_api_key"] == "test_api_key"
    assert settings["openai_model"] == "test_model"
    assert settings["emotion_model_path"] == "test_model_path"
    assert "http://localhost:3000" in settings["cors_origins"]
    assert settings["log_level"] == "DEBUG"