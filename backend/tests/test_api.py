import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_read_root():
    response = client.get("/")
    assert response.status_code == 200
    assert "message" in response.json()

def test_get_personas():
    response = client.get("/personas")
    assert response.status_code == 200
    assert "personas" in response.json()
    assert isinstance(response.json()["personas"], list)
    assert len(response.json()["personas"]) > 0

def test_get_resources():
    response = client.get("/resources")
    assert response.status_code == 200
    assert "crisis_resources" in response.json()
    assert "general_resources" in response.json()
    assert isinstance(response.json()["crisis_resources"], list)
    assert isinstance(response.json()["general_resources"], list)

def test_chat_endpoint_validation():
    # Test with empty messages
    response = client.post(
        "/chat",
        json={"messages": [], "persona": "Gentle Listener"}
    )
    assert response.status_code == 422  # Validation error
    
    # Test with invalid persona
    response = client.post(
        "/chat",
        json={
            "messages": [{"content": "Hello", "role": "user"}],
            "persona": "Invalid Persona"
        }
    )
    # This should still work as we default to "Gentle Listener" if persona is invalid
    assert response.status_code == 200
    assert "response" in response.json()