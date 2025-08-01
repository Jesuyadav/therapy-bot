#!/bin/bash

# Script to run both frontend and backend servers

echo "Starting Companion.AI application..."

# Function to check if a command exists
command_exists() {
    command -v "$1" &> /dev/null
}

# Check for required tools
if ! command_exists python3; then
    echo "Error: Python 3 is not installed. Please install Python 3 to run the backend."
    exit 1
fi

if ! command_exists node; then
    echo "Error: Node.js is not installed. Please install Node.js to run the frontend."
    exit 1
fi

if ! command_exists npm; then
    echo "Error: npm is not installed. Please install npm to run the frontend."
    exit 1
fi

# Check if tmux is installed for running both servers simultaneously
if ! command_exists tmux; then
    echo "Warning: tmux is not installed. Will start servers in sequence instead of parallel."
    echo "Install tmux for better experience: brew install tmux (macOS) or apt-get install tmux (Linux)"
    
    # Start backend
    echo "Starting backend server..."
    cd "/Users/jesica/Desktop/therpy bot/backend" && ./run.sh &
    BACKEND_PID=$!
    
    # Wait a bit for backend to start
    sleep 3
    
    # Start frontend
    echo "Starting frontend server..."
    cd "/Users/jesica/Desktop/therpy bot/frontend" && ./run.sh
    
    # When frontend is closed, kill backend
    kill $BACKEND_PID
else
    # Use tmux to run both servers in split panes
    echo "Starting servers with tmux..."
    
    # Create a new tmux session
    tmux new-session -d -s companion_ai
    
    # Split the window horizontally
    tmux split-window -h -t companion_ai
    
    # Run backend in the left pane
    tmux send-keys -t companion_ai:0.0 "cd \"/Users/jesica/Desktop/therpy bot/backend\" && ./run.sh" C-m
    
    # Run frontend in the right pane
    tmux send-keys -t companion_ai:0.1 "cd \"/Users/jesica/Desktop/therpy bot/frontend\" && ./run.sh" C-m
    
    # Attach to the session
    tmux attach-session -t companion_ai
fi