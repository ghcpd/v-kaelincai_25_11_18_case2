# Art Asset Library Image Enhancement Viewer

This repository contains two implementations of an image viewer for a digital art team's internal Art Asset Library:

- **Project A**: Baseline image viewer (minimal functionality)
- **Project B**: Improved image enhancement viewer (full-featured with A/B comparison)

## Project Structure

```
.
├── Project_A_BaselineImageViewer/    # Baseline implementation
│   ├── app/                          # Next.js app directory
│   ├── components/                   # React components
│   ├── tests/                        # Test suite
│   ├── results/                      # Test results
│   ├── logs/                         # Test logs
│   ├── setup.sh                      # Setup script
│   └── run_tests.sh                  # Test execution script
│
├── Project_B_ImprovedImageViewer/    # Improved implementation
│   ├── app/                          # Next.js app directory
│   ├── components/                   # React components
│   ├── tests/                        # Test suite
│   ├── results/                      # Test results
│   ├── logs/                         # Test logs
│   ├── setup.sh                      # Setup script
│   └── run_tests.sh                  # Test execution script
│
├── test_scenarios.json               # Shared test scenarios
├── run_all.sh                        # Run all tests script
├── generate_comparison_report.js      # Comparison report generator
└── compare_report.md                  # Generated comparison report
```

## Prerequisites

- **Node.js** 18+ and npm/yarn
- **Bash** shell (for running scripts)
- **curl** (for HTTP checks in tests)

## Quick Start

### Option 1: Run All Tests (Recommended)

Execute all tests for both projects and generate a comparison report:

```bash
chmod +x run_all.sh
./run_all.sh
```

This will:
1. Run tests for Project A (baseline)
2. Run tests for Project B (improved)
3. Generate a comparison report (`compare_report.md`)

### Option 2: Run Individual Projects

#### Project A - Baseline Viewer

```bash
cd Project_A_BaselineImageViewer
chmod +x setup.sh run_tests.sh
./setup.sh          # Install dependencies
./run_tests.sh      # Run tests
```

The viewer will be available at `http://localhost:3000` during test execution.

#### Project B - Improved Viewer

```bash
cd Project_B_ImprovedImageViewer
chmod +x setup.sh run_tests.sh
./setup.sh          # Install dependencies
./run_tests.sh      # Run tests
```

The viewer will be available at `http://localhost:3000` during test execution.

## Manual Testing

### Running the Development Server

#### Project A
```bash
cd Project_A_BaselineImageViewer
npm install
npm run dev
```

#### Project B
```bash
cd Project_B_ImprovedImageViewer
npm install
npm run dev
```

Both servers run on `http://localhost:3000` by default.

## Project Detection

The projects use **Next.js + React + TypeScript**. The entry point is:
- `app/page.tsx` - Main page component
- `components/` - Reusable components

The test scripts automatically detect and use Next.js by checking for:
- `package.json` with Next.js dependency
- `app/` directory structure
- `next.config.js` configuration

## Test Scenarios

The test suite includes 7 comprehensive scenarios covering:

1. **Standard Flow**: View original, enhanced, and A/B comparison
2. **Enhancement-In-Progress**: Loading states and disabled buttons
3. **Enhancement Failure**: Error handling and retry functionality
4. **Oversized Image**: Large image handling and performance
5. **Accessibility**: Keyboard navigation and screen reader support
6. **Mobile Responsive**: Layout adaptation for small screens
7. **Missing Enhanced Image**: Graceful degradation

See `test_scenarios.json` for detailed scenario definitions.

## Test Results

Test results are saved in each project's `results/` directory:

- `results_pre.json` / `results_post.json` - JSON test results
- `log_pre.txt` / `log_post.txt` - Detailed test logs

### Interpreting Results

Each test result includes:
- **Status**: `passed` or `failed`
- **Type**: `normal`, `edge`, `error-handling`, `accessibility`
- **Message**: Description of the test outcome

The summary includes:
- Total scenarios executed
- Passed vs failed counts
- Edge case coverage
- Accessibility check count

## Features Comparison

### Project A - Baseline Viewer
- ✓ Single image viewing
- ✓ Basic zoom/pan
- ✓ Metadata display
- ✗ No A/B comparison
- ✗ No loading states
- ✗ No error handling
- ✗ Limited accessibility
- ✗ Basic responsive design

### Project B - Improved Viewer
- ✓ Single image viewing (original/enhanced)
- ✓ A/B comparison with draggable slider
- ✓ Loading indicators and processing states
- ✓ Error handling with retry
- ✓ Smooth zoom/pan with synced comparison mode
- ✓ Full accessibility (ARIA, keyboard navigation)
- ✓ Responsive layout for all screen sizes
- ✓ Structured metadata display
- ✓ Edge case handling

## Common UI/UX Pitfalls Addressed

### 1. Slider Jitter
- **Problem**: Slider jumps or stutters during drag
- **Solution**: Smooth position updates with proper event handling

### 2. Poor Zoom Synchronization
- **Problem**: Images in comparison mode zoom independently
- **Solution**: Synchronized zoom levels for both images

### 3. Missing Accessibility Labels
- **Problem**: Screen readers can't understand the interface
- **Solution**: Comprehensive ARIA labels, roles, and live regions

### 4. Inconsistent Metadata Layout
- **Problem**: Metadata breaks on different screen sizes
- **Solution**: Responsive grid layout with proper wrapping

## Limitations

1. **Visual Comparisons**: Tests validate DOM structure and functionality, not pixel-perfect visual comparisons
2. **Enhancement Results**: AI-generated enhancement results may vary between runs
3. **Performance Metrics**: Performance assessments are qualitative, not quantitative benchmarks
4. **Browser Compatibility**: Tests assume modern browser support (Chrome, Firefox, Safari, Edge)

## Troubleshooting

### Server Won't Start
- Check if port 3000 is already in use: `lsof -i :3000` (Linux/Mac) or `netstat -ano | findstr :3000` (Windows)
- Kill existing processes or change the port in `package.json`

### Tests Fail
- Ensure Node.js 18+ is installed: `node --version`
- Check that dependencies are installed: `npm install`
- Review logs in `logs/` directory for detailed error messages

### Permission Denied
- Make scripts executable: `chmod +x *.sh`
- On Windows, use Git Bash or WSL to run bash scripts

## Development Notes

### Adding New Test Scenarios

1. Add scenario to `test_scenarios.json`
2. Implement test logic in `tests/run_tests.js`
3. Update test count in scenario metadata

### Modifying Viewer Behavior

- **Project A**: Edit `components/ImageViewer.tsx`
- **Project B**: Edit `components/ImageEnhancementViewer.tsx`

### Customizing Test Execution

- Modify `run_tests.sh` to change server startup behavior
- Edit `tests/run_tests.js` to add/remove test cases

## License

This project is provided for evaluation purposes.

## Contact

For questions or issues, please refer to the test logs and comparison report for detailed information about the implementation.

