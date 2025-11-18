# Project A - Baseline Image Viewer

A simple web application that allows users to upload and display images without any processing.

## Project Structure

```
Project_A_BaselineImageViewer/
├── index.html              # Main HTML file
├── styles.css              # CSS styling
├── script.js               # JavaScript functionality
├── package.json            # Node.js dependencies
├── playwright.config.js    # Playwright test configuration
├── setup.sh                # Setup script
├── run_tests.sh           # Test execution script
├── tests/
│   └── baseline.test.js   # Automated tests
├── results/               # Test results (generated)
│   └── results_pre.json
└── logs/                  # Test logs (generated)
    └── log_pre.txt
```

## Features

- Basic image upload interface
- Display uploaded images
- File type validation (JPG, PNG, GIF)
- File size validation (max 10MB)
- Simple error messages

## Limitations (By Design - Baseline Version)

- No image enhancement or processing
- Minimal UI/UX design
- No loading indicators
- Limited accessibility support
- Basic responsive behavior
- No A/B comparison features

## Setup

### Prerequisites

- Node.js (v16 or higher)
- Python 3 (for HTTP server)
- Bash shell (Git Bash on Windows, or WSL)

### Installation

Run the setup script:

```bash
bash setup.sh
```

This will:
- Install Node.js dependencies
- Install Playwright browsers
- Install canvas dependency for test image generation
- Create necessary directories

## Running the Application

### Start the development server:

```bash
python3 -m http.server 3000
```

Then open your browser to: `http://localhost:3000`

## Running Tests

Execute the automated tests:

```bash
bash run_tests.sh
```

The script will:
1. Check and install dependencies if needed
2. Start the HTTP server on port 3000
3. Run all Playwright tests
4. Save results to `results/results_pre.json`
5. Save logs to `logs/log_pre.txt`
6. Stop the server and cleanup

## Test Scenarios

The tests validate:

1. **Normal JPG Upload** - Upload and display JPG images
2. **Normal PNG Upload** - Upload and display PNG images
3. **Invalid File Type** - Reject non-image files with error message
4. **Oversized Files** - Reject files larger than 10MB
5. **Keyboard Navigation** - Basic keyboard accessibility
6. **Responsive Layout** - Mobile viewport behavior

## Test Results

After running tests, check:

- `results/results_pre.json` - Structured test results with pass/fail status
- `logs/log_pre.txt` - Detailed test execution log
- `logs/test_output.txt` - Raw test output
- `logs/server.log` - HTTP server log

## Usage

1. Click the "Upload Image" button
2. Select an image file (JPG, PNG, or GIF)
3. The image will be displayed below the upload button
4. If there's an error (wrong file type or too large), an error message will appear

## Known Issues

- No enhancement features (intentional for baseline)
- Minimal visual design
- Limited accessibility features
- No loading states or progress indicators
- No retry mechanism for errors
- Basic responsive design only

## Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Python HTTP Server
- Playwright (for testing)
- Node.js (for test environment)

## Next Steps

See Project B for the improved version with:
- Image enhancement pipeline
- A/B/A|B comparison views
- Advanced UI/UX improvements
- Full accessibility support
- Responsive design
- Loading states and error handling
