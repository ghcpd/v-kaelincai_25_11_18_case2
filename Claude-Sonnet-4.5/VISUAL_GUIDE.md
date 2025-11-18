# Visual Guide: What You'll See

This guide shows what to expect when running and testing both projects.

## Project A - Baseline Image Viewer

### Initial Screen
```
┌────────────────────────────────────────┐
│  Image Upload                          │
│                                        │
│  ┌──────────────────────────────────┐ │
│  │                                  │ │
│  │        [Upload Image]            │ │
│  │                                  │ │
│  └──────────────────────────────────┘ │
│                                        │
└────────────────────────────────────────┘
```

### After Successful Upload
```
┌────────────────────────────────────────┐
│  Image Upload                          │
│                                        │
│  [Upload Image]                        │
│                                        │
│  ┌──────────────────────────────────┐ │
│  │                                  │ │
│  │   [Uploaded Image Displayed]     │ │
│  │                                  │ │
│  └──────────────────────────────────┘ │
│                                        │
└────────────────────────────────────────┘
```

### After Error (Invalid File)
```
┌────────────────────────────────────────┐
│  Image Upload                          │
│                                        │
│  [Upload Image]                        │
│                                        │
│  ┌──────────────────────────────────┐ │
│  │ ⚠ Please upload a valid image   │ │
│  │   file (JPG, PNG, GIF)           │ │
│  └──────────────────────────────────┘ │
│                                        │
└────────────────────────────────────────┘
```

## Project B - Improved Image Enhancement Panel

### Initial Screen (Upload Panel)
```
╔════════════════════════════════════════════════════╗
║    ▓▓▓ Image Enhancement Panel ▓▓▓                ║
║    Upload, enhance, and compare your images        ║
╚════════════════════════════════════════════════════╝

┌────────────────────────────────────────────────────┐
│                     ⬆                              │
│                                                    │
│            Upload Your Image                       │
│                                                    │
│      Drag and drop or click to select              │
│      Supports JPG, PNG, GIF (max 10MB)             │
│                                                    │
│              [Choose File]                         │
│                                                    │
└────────────────────────────────────────────────────┘
```

### Processing State
```
╔════════════════════════════════════════════════════╗
║    ▓▓▓ Image Enhancement Panel ▓▓▓                ║
║    Upload, enhance, and compare your images        ║
╚════════════════════════════════════════════════════╝

┌────────────────────────────────────────────────────┐
│                                                    │
│                    ◌ ◌ ◌                          │
│                   Loading...                       │
│                                                    │
│           Enhancing your image...                  │
│          This may take a few moments               │
│                                                    │
└────────────────────────────────────────────────────┘
```

### Results Panel - Original View (A)
```
╔════════════════════════════════════════════════════╗
║    ▓▓▓ Image Enhancement Panel ▓▓▓                ║
║    Upload, enhance, and compare your images        ║
╚════════════════════════════════════════════════════╝

┌────────────────────────────────────────────────────┐
│  View Mode                                         │
│  ┌──────────┐ ┌──────────┐ ┌──────────────┐      │
│  │Original(A)│ │Enhanced(B)│ │A|B Comparison│      │
│  │   ■■■■   │ │          │ │              │      │
│  └──────────┘ └──────────┘ └──────────────┘      │
│                                                    │
│  Original Image (A)                                │
│  ┌──────────────────────────────────────────────┐ │
│  │                                              │ │
│  │         [Original Uploaded Image]            │ │
│  │                                              │ │
│  └──────────────────────────────────────────────┘ │
│                                                    │
│              [Upload New Image]                    │
└────────────────────────────────────────────────────┘
```

### Results Panel - Enhanced View (B)
```
╔════════════════════════════════════════════════════╗
║    ▓▓▓ Image Enhancement Panel ▓▓▓                ║
║    Upload, enhance, and compare your images        ║
╚════════════════════════════════════════════════════╝

┌────────────────────────────────────────────────────┐
│  View Mode                                         │
│  ┌──────────┐ ┌──────────┐ ┌──────────────┐      │
│  │Original(A)│ │Enhanced(B)│ │A|B Comparison│      │
│  │          │ │   ■■■■   │ │              │      │
│  └──────────┘ └──────────┘ └──────────────┘      │
│                                                    │
│  Enhanced Image (B)                                │
│  ┌──────────────────────────────────────────────┐ │
│  │                                              │ │
│  │    [Enhanced Image - Brighter/Sharper]       │ │
│  │                                              │ │
│  └──────────────────────────────────────────────┘ │
│                                                    │
│              [Upload New Image]                    │
└────────────────────────────────────────────────────┘
```

### Results Panel - Comparison View (A|B)
```
╔════════════════════════════════════════════════════╗
║    ▓▓▓ Image Enhancement Panel ▓▓▓                ║
║    Upload, enhance, and compare your images        ║
╚════════════════════════════════════════════════════╝

┌────────────────────────────────────────────────────┐
│  View Mode                                         │
│  ┌──────────┐ ┌──────────┐ ┌──────────────┐      │
│  │Original(A)│ │Enhanced(B)│ │A|B Comparison│      │
│  │          │ │          │ │     ■■■■     │      │
│  └──────────┘ └──────────┘ └──────────────┘      │
│                                                    │
│  Original (A)          VS          Enhanced (B)    │
│  ┌──────────────┐    ┃    ┌──────────────┐       │
│  │              │    ┃    │              │       │
│  │  [Original]  │    ┃    │  [Enhanced]  │       │
│  │              │    ┃    │              │       │
│  └──────────────┘    ┃    └──────────────┘       │
│                                                    │
│              [Upload New Image]                    │
└────────────────────────────────────────────────────┘
```

### Error State with Retry
```
╔════════════════════════════════════════════════════╗
║    ▓▓▓ Image Enhancement Panel ▓▓▓                ║
║    Upload, enhance, and compare your images        ║
╚════════════════════════════════════════════════════╝

┌────────────────────────────────────────────────────┐
│                     ⬆                              │
│                                                    │
│            Upload Your Image                       │
│                                                    │
│              [Choose File]                         │
│                                                    │
│  ┌──────────────────────────────────────────────┐ │
│  │ ✕  File size exceeds 10MB limit. Please      │ │
│  │    choose a smaller image.                    │ │
│  │                                               │ │
│  │              [Try Again]                      │ │
│  └──────────────────────────────────────────────┘ │
│                                                    │
└────────────────────────────────────────────────────┘
```

### Mobile View (Comparison Stacked)
```
┌─────────────────────┐
│ ▓▓ Enhancement ▓▓   │
│ Panel               │
└─────────────────────┘

┌─────────────────────┐
│ View Mode           │
│ ┌─────────────────┐ │
│ │  Original (A)   │ │
│ │    ■■■■■■      │ │
│ └─────────────────┘ │
│ ┌─────────────────┐ │
│ │  Enhanced (B)   │ │
│ │                 │ │
│ └─────────────────┘ │
│ ┌─────────────────┐ │
│ │ A|B Comparison  │ │
│ │                 │ │
│ └─────────────────┘ │
│                     │
│ Original (A)        │
│ ┌─────────────────┐ │
│ │  [Original]     │ │
│ └─────────────────┘ │
│                     │
│ Enhanced (B)        │
│ ┌─────────────────┐ │
│ │  [Enhanced]     │ │
│ └─────────────────┘ │
│                     │
│ [Upload New Image]  │
└─────────────────────┘
```

## Test Execution Output

### Running run_all.sh
```
==========================================
Running All Tests for Image Enhancement UI/UX Evaluation
==========================================

Starting comprehensive test execution...

==========================================
PROJECT A: Baseline Image Viewer
==========================================

Starting HTTP server on port 3000...
Server started with PID: 12345
Waiting for server to be ready...
Server is ready!

Running Playwright tests...
----------------------------

Running 6 tests using 1 worker

  ✓ Scenario 1: Normal Image Upload - JPG (1.2s)
  ✓ Scenario 2: Normal Image Upload - PNG (1.1s)
  ✓ Scenario 3: Invalid File Type Upload (0.8s)
  ✓ Scenario 4: Oversized File Upload (0.9s)
  ✓ Scenario 7: Accessibility - Keyboard Navigation (1.0s)
  ✓ Scenario 8: Responsive Layout - Mobile View (1.3s)

  6 passed (6.3s)

----------------------------
Tests completed with exit code: 0

Stopping server (PID: 12345)...

✓ All tests passed!

Project A completed with status: 0

[OK] Project A results copied to aggregated results/
[OK] Project A logs copied to aggregated results/

==========================================
PROJECT B: Improved Image Enhancement Panel
==========================================

Starting HTTP server on port 3001...
Server started with PID: 12346
Waiting for server to be ready...
Server is ready!

Running Playwright tests...
----------------------------

Running 8 tests using 1 worker

  ✓ Scenario 1: Normal Image Upload - JPG with Enhancement (2.5s)
  ✓ Scenario 2: Normal Image Upload - PNG with Enhancement (2.3s)
  ✓ Scenario 3: Invalid File Type Upload with Retry (1.2s)
  ✓ Scenario 4: Oversized File Upload with Clear Error (1.0s)
  ✓ Scenario 5: Weak Network Simulation with Loading State (4.1s)
  ✓ Scenario 6: Enhancement Failure with Successful Retry (3.8s)
  ✓ Scenario 7: Accessibility - Complete Keyboard Navigation (2.7s)
  ✓ Scenario 8: Responsive Layout - Mobile View Optimized (2.0s)

  8 passed (19.6s)

----------------------------
Tests completed with exit code: 0

Stopping server (PID: 12346)...

✓ All tests passed!

Project B completed with status: 0

[OK] Project B results copied to aggregated results/
[OK] Project B logs copied to aggregated results/

==========================================
Generating Comparison Report
==========================================

Both result files found. Generating comparison report...
[OK] Comparison report generated: compare_report.md

==========================================
FINAL SUMMARY
==========================================

Project A Status: ✓ PASSED
Project B Status: ✓ PASSED

Aggregated Results:
  - results/results_pre.json (Project A)
  - results/results_post.json (Project B)
  - results/log_pre.txt (Project A logs)
  - results/log_post.txt (Project B logs)
  - compare_report.md (Comparison report)

==========================================
✓ ALL TESTS PASSED
==========================================
```

## What the Enhancement Does

### Before Enhancement (Original - A)
```
Original image with:
- Original brightness
- Original contrast
- Original sharpness
```

### After Enhancement (Enhanced - B)
```
Enhanced image with:
- +10 brightness (brighter highlights)
- 1.2x contrast (more vivid colors)
- Sharpening filter (crisper edges)
```

### Visual Difference
```
Original (A)          Enhanced (B)
┌─────────┐          ┌─────────┐
│ ◐◐◐◐◐  │    →     │ ◉◉◉◉◉  │
│ Darker  │          │ Brighter│
│ Softer  │          │ Sharper │
└─────────┘          └─────────┘
```

## Keyboard Navigation Flow

### Project B Keyboard Controls
```
Tab Order:
1. Upload Button (Enter to open file dialog)
   ↓
2. Original (A) Button
   ↓ (or use Arrow Right)
3. Enhanced (B) Button
   ↓ (or use Arrow Right)
4. A|B Comparison Button
   ↓
5. Upload New Image Button

Special Keys:
- Tab: Next element
- Shift+Tab: Previous element
- Arrow Right/Down: Next view mode
- Arrow Left/Up: Previous view mode
- Enter: Activate button
- Home: First view mode
- End: Last view mode
```

## Color Scheme

### Project A
- Background: White (#ffffff)
- Button: Blue (#007bff)
- Text: Black (#333333)
- Error: Red (#dc3545)

### Project B
- Primary: Blue (#3b82f6)
- Gradient: Blue to Purple
- Background: Light Gray (#f8fafc)
- Surface: White (#ffffff)
- Text: Dark Slate (#1e293b)
- Success: Green (#10b981)
- Error: Red (#ef4444)

## Responsive Breakpoints

### Mobile (< 480px)
- Single column layout
- Full-width buttons
- Stacked comparison view
- Reduced padding

### Tablet (480px - 768px)
- Flexible layout
- Touch-friendly sizing
- Adaptive comparison

### Desktop (768px+)
- Side-by-side comparison
- Optimal spacing
- Full feature set

---

This guide shows the visual progression and behavior of both projects during normal operation and testing.
