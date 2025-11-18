#!/bin/bash
set -e

echo "Setting up Project A - Baseline Image Viewer..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Error: Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Install dependencies
echo "Installing dependencies..."
npm install

echo "Setup complete!"

