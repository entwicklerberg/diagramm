#!/bin/bash

# diagramm Documentation Server
# Quick start script to serve the documentation locally

echo "🚀 Starting diagramm Documentation Server..."
echo ""
echo "Available files:"
echo "  - index.html   : Main documentation (7 languages)"
echo "  - demo.html    : Interactive examples"
echo "  - README.md    : Setup instructions"
echo ""

# Check if Python 3 is available
if command -v python3 &> /dev/null; then
    PORT=${1:-8000}
    echo "📖 Opening http://localhost:$PORT in browser..."
    echo "Press Ctrl+C to stop the server"
    echo ""

    # Try to open in browser
    if command -v open &> /dev/null; then
        open "http://localhost:$PORT"
    elif command -v xdg-open &> /dev/null; then
        xdg-open "http://localhost:$PORT"
    fi

    # Start server
    python3 -m http.server $PORT

# Check if Node.js is available
elif command -v npx &> /dev/null; then
    PORT=${1:-8000}
    echo "📖 Opening http://localhost:$PORT in browser..."
    echo "Press Ctrl+C to stop the server"
    echo ""

    # Try to open in browser
    if command -v open &> /dev/null; then
        open "http://localhost:$PORT"
    elif command -v xdg-open &> /dev/null; then
        xdg-open "http://localhost:$PORT"
    fi

    # Start server using npx http-server
    npx http-server -p $PORT

else
    echo "❌ Error: Python 3 or Node.js is required to run the server"
    echo ""
    echo "Installation options:"
    echo "  - Python: Already installed on macOS/Linux"
    echo "  - Node.js: https://nodejs.org"
    echo ""
    echo "Or manually open files:"
    echo "  - Open index.html in your browser"
    echo "  - Open demo.html in your browser"
    exit 1
fi
