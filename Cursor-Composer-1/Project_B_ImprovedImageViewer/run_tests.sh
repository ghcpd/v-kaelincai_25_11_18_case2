#!/bin/bash
set -e

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

echo "Running tests for Project B - Improved Image Enhancement Viewer..."

# Create directories
mkdir -p logs results

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi

# Start the dev server in background
echo "Starting Next.js dev server..."
nohup npm run dev > logs/server.log 2>&1 &
SERVER_PID=$!

# Wait for server to be ready
echo "Waiting for server to start..."
for i in {1..30}; do
    if curl -s http://localhost:3000 > /dev/null 2>&1; then
        echo "Server is ready!"
        break
    fi
    sleep 1
done

# Check if server is running
if ! curl -s http://localhost:3000 > /dev/null 2>&1; then
    echo "Error: Server failed to start"
    kill $SERVER_PID 2>/dev/null || true
    exit 1
fi

# Run tests
echo "Running test suite..."
node tests/run_tests.js > logs/test.log 2>&1 || TEST_EXIT=$?

# Save results
if [ -f "results/results_post.json" ]; then
    cp results/results_post.json results/results_post.json.bak
fi

# Stop server
echo "Stopping server..."
kill $SERVER_PID 2>/dev/null || true
wait $SERVER_PID 2>/dev/null || true

# Check test results
if [ -n "$TEST_EXIT" ] && [ "$TEST_EXIT" -ne 0 ]; then
    echo "Tests completed with exit code: $TEST_EXIT"
    exit $TEST_EXIT
fi

echo "Tests completed successfully!"

