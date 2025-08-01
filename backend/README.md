# Companion.AI Backend

This directory contains the Python FastAPI backend for the Companion.AI application, a supportive AI companion for mental wellness conversations.

## Features

- FastAPI framework for high-performance API endpoints
- OpenAI GPT integration for natural language understanding and generation
- Emotion detection using transformer models
- Configurable personas for different conversation styles
- Mental health resources API
- CORS support for frontend integration
- Environment-based configuration

## Directory Structure

```
backend/
├── app/                # Application package
│   ├── __init__.py     # Package initializer
│   └── main.py         # FastAPI application and routes
├── models/             # Data models
│   ├── __init__.py     # Package initializer
│   └── schemas.py      # Pydantic models for request/response
├── services/           # Business logic services
│   ├── __init__.py     # Package initializer
│   ├── emotion_service.py  # Emotion detection service
│   └── openai_service.py   # OpenAI integration service
├── tests/              # Test suite
│   ├── __init__.py     # Package initializer
│   ├── test_api.py     # API endpoint tests
│   ├── test_config.py  # Configuration tests
│   ├── test_emotion_service.py  # Emotion service tests
│   └── test_openai_service.py   # OpenAI service tests
├── utils/              # Utility functions
│   ├── __init__.py     # Package initializer
│   └── config.py       # Configuration utilities
├── .env.example        # Example environment variables
├── requirements.txt    # Python dependencies
├── run.py              # Server startup script
└── README.md           # This file
```

## Getting Started

### Prerequisites

- Python 3.8 or later
- pip (Python package manager)

### Installation

1. Create and activate a virtual environment:

```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:

```bash
pip install -r requirements.txt
```

3. Set up environment variables:

```bash
cp .env.example .env
```

Edit the `.env` file to add your OpenAI API key and other configuration options.

### Running the Server

Start the development server:

```bash
python run.py
```

The API will be available at http://localhost:8000.

### API Endpoints

- `GET /` - API health check
- `POST /chat` - Send a message and get a response
- `GET /personas` - Get available personas
- `GET /resources` - Get mental health resources

### Running Tests

Run the test suite:

```bash
pytest
```

## Environment Variables

- `OPENAI_API_KEY` - Your OpenAI API key (required)
- `OPENAI_MODEL` - OpenAI model to use (default: "gpt-4")
- `EMOTION_MODEL_PATH` - Path to emotion detection model (default: "j-hartmann/emotion-english-distilroberta-base")
- `CORS_ORIGINS` - Comma-separated list of allowed origins (default: "http://localhost:3000")
- `LOG_LEVEL` - Logging level (default: "INFO")

## Learn More

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [OpenAI API Documentation](https://platform.openai.com/docs/)