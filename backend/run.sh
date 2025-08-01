#!/bin/bash

# Script to run the Python FastAPI backend server

echo "Starting Companion.AI backend server..."

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "Error: Python 3 is not installed. Please install Python 3 to run the backend."
    exit 1
fi

# Check if virtual environment exists, if not create it
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate

# Check if dependencies are installed
if ! python -c "import fastapi" &> /dev/null; then
    echo "Installing dependencies..."
    # Upgrade pip first
    pip install --upgrade pip
    # Install dependencies with pre-built wheels when available
    pip install --prefer-binary -r requirements.txt
fi

# Check if .env file exists, if not create it from example
if [ ! -f ".env" ]; then
    echo "Creating .env file from .env.example..."
    cp .env.example .env
    echo "Please edit the .env file to add your OpenAI API key."
fi

# Run the server
echo "Starting server..."
python run.py