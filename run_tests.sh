#!/bin/bash

# Script to run tests for both frontend and backend

echo "Running Companion.AI tests..."

# Function to check if a command exists
command_exists() {
    command -v "$1" &> /dev/null
}

# Check for required tools
if ! command_exists python3; then
    echo "Error: Python 3 is not installed. Please install Python 3 to run backend tests."
    exit 1
fi

if ! command_exists npm; then
    echo "Error: npm is not installed. Please install npm to run frontend tests."
    exit 1
fi

# Run backend tests
echo "\n===== Running Backend Tests =====\n"
cd backend

# Check if virtual environment exists, if not create it
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate

# Check if dependencies are installed
if ! python -c "import pytest" &> /dev/null; then
    echo "Installing dependencies..."
    pip install -r requirements.txt
fi

# Run pytest
pytest -v

# Store backend test result
BACKEND_RESULT=$?

# Deactivate virtual environment
deactivate

# Run frontend tests
echo "\n===== Running Frontend Tests =====\n"
cd ../frontend

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi

# Run tests
npm test -- --watchAll=false

# Store frontend test result
FRONTEND_RESULT=$?

# Return to root directory
cd ..

# Print summary
echo "\n===== Test Summary =====\n"
if [ $BACKEND_RESULT -eq 0 ]; then
    echo "Backend tests: PASSED"
else
    echo "Backend tests: FAILED"
fi

if [ $FRONTEND_RESULT -eq 0 ]; then
    echo "Frontend tests: PASSED"
else
    echo "Frontend tests: FAILED"
fi

# Exit with error if any tests failed
if [ $BACKEND_RESULT -ne 0 ] || [ $FRONTEND_RESULT -ne 0 ]; then
    echo "\nSome tests failed. Please check the logs above for details."
    exit 1
else
    echo "\nAll tests passed successfully!"
    exit 0
fi