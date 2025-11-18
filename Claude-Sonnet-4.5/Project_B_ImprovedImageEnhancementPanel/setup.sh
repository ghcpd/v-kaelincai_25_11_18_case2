#!/bin/bash

echo "Setting up Project B - Improved Image Enhancement Panel..."

# Install Node.js dependencies
echo "Installing Node.js dependencies..."
npm install

# Install Playwright browsers
echo "Installing Playwright browsers..."
npx playwright install chromium

# Install canvas for image generation (needed for tests)
echo "Installing canvas dependency..."
npm install canvas

# Create necessary directories
mkdir -p results
mkdir -p logs

echo "Setup complete for Project B!"
