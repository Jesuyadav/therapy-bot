# Companion.AI - Empathetic Therapy Bot

An AI companion that offers emotionally intelligent, trauma-aware conversations for mental health support.

## Features

- **GPT-Powered Conversations**: Warm, validating, and non-judgmental replies
- **Emotion Detection**: Tailored tone based on user's text emotion
- **Persona Modes**: Choose styles like "Gentle Listener" or "Mindful Coach"
- **Safety & Boundaries**: No advice on self-harm; redirect to real services
- **Anonymity**: No account needed; local chat logs only

## Tech Stack

- **Frontend**: React.js with Material UI and Framer Motion
- **Backend**: Python + FastAPI
- **AI/NLP**: OpenAI GPT-4, EmotionBERT or similar classifiers

## Project Structure

```
/
├── frontend/           # React frontend
│   ├── public/         # Static files
│   └── src/            # Source files
│       ├── components/ # Reusable components
│       ├── pages/      # Page components
│       ├── styles/     # CSS and styling
│       ├── utils/      # Utility functions
│       ├── assets/     # Images and assets
│       └── context/    # React context
└── backend/            # Python FastAPI backend
    ├── app/            # Main application
    ├── models/         # Data models
    ├── services/       # Business logic
    ├── utils/          # Utility functions
    └── tests/          # Unit tests
```

## Setup Instructions

### Frontend

```bash
cd frontend
npm install
npm start
```

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## Environment Variables

Create a `.env` file in the backend directory with the following variables:

```
OPENAI_API_KEY=your_openai_api_key
```

## Learning Roadmap

- Week 1: Trauma-Informed Design Research
- Week 2: GPT API Setup and Safe Prompting
- Week 3: Emotion Detection using Transformers
- Week 4: React Interface + Persona Switching Logic
- Week 5: Ethical Handling, Boundaries, Hotlines API
- Week 6: Testing, Privacy, & UI Polish