import uvicorn
import os
from utils.config import Config

def main():
    """Run the FastAPI application using Uvicorn server."""
    log_level = Config.get_log_level().lower()
    
    print("Starting Companion.AI backend server...")
    print(f"Log level: {log_level}")
    
    # Run the server
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,  # Enable auto-reload during development
        log_level=log_level
    )

if __name__ == "__main__":
    main()