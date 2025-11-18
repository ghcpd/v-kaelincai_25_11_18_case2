#!/bin/bash

echo "Running tests for Project B - Improved Image Enhancement Panel..."
echo "========================================"

# Set project root
PROJECT_ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_ROOT"

# Create directories if they don't exist
mkdir -p results
mkdir -p logs

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "Dependencies not found. Running setup..."
    bash setup.sh
fi

echo ""
echo "Starting HTTP server on port 3001..."

# Start Python HTTP server in background
python3 -m http.server 3001 > logs/server.log 2>&1 &
SERVER_PID=$!

echo "Server started with PID: $SERVER_PID"

# Wait for server to be ready
echo "Waiting for server to be ready..."
for i in {1..30}; do
    if curl -s http://localhost:3001 > /dev/null 2>&1; then
        echo "Server is ready!"
        break
    fi
    if [ $i -eq 30 ]; then
        echo "Error: Server failed to start within 30 seconds"
        kill $SERVER_PID 2>/dev/null
        exit 1
    fi
    sleep 1
done

echo ""
echo "Running Playwright tests..."
echo "----------------------------"

# Run tests
npm test 2>&1 | tee logs/test_output.txt

TEST_EXIT_CODE=${PIPESTATUS[0]}

echo ""
echo "----------------------------"
echo "Tests completed with exit code: $TEST_EXIT_CODE"

# Stop the server
echo ""
echo "Stopping server (PID: $SERVER_PID)..."
kill $SERVER_PID 2>/dev/null

# Wait a moment for cleanup
sleep 2

echo ""
echo "Test results saved to: results/"
echo "Test logs saved to: logs/"
echo ""

if [ $TEST_EXIT_CODE -eq 0 ]; then
    echo "✓ All tests passed!"
else
    echo "✗ Some tests failed. Check logs for details."
fi

echo "========================================"

exit $TEST_EXIT_CODE
