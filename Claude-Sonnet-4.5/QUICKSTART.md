# Quick Start Guide

This guide will help you quickly run the image enhancement UI/UX evaluation on Windows.

## Prerequisites Check

1. **Node.js**: Open PowerShell and run:
   ```powershell
   node --version
   ```
   Should show v16 or higher. If not, download from [nodejs.org](https://nodejs.org/)

2. **Python 3**: Run:
   ```powershell
   python --version
   ```
   Should show Python 3.x. If not, download from [python.org](https://www.python.org/)

3. **Git Bash** (for running .sh scripts): Download from [git-scm.com](https://git-scm.com/)

## Option 1: Using Git Bash (Recommended)

1. Open Git Bash in the workspace folder
2. Run the master script:
   ```bash
   bash run_all.sh
   ```

This will:
- Run both Project A and Project B tests
- Generate comparison report
- Save all results to `results/` folder

## Option 2: Using PowerShell

### Run All Tests

1. Open PowerShell in the workspace folder
2. Run:
   ```powershell
   .\run_all.ps1
   ```

### Run Individual Projects

**Project A:**
```powershell
cd Project_A_BaselineImageViewer
npm install
npx playwright install chromium
npm install canvas
python -m http.server 3000
# In another terminal:
npm test
```

**Project B:**
```powershell
cd Project_B_ImprovedImageEnhancementPanel
npm install
npx playwright install chromium
npm install canvas
python -m http.server 3001
# In another terminal:
npm test
```

## Option 3: Manual Browser Testing

### Test Project A Manually

1. Open PowerShell:
   ```powershell
   cd Project_A_BaselineImageViewer
   python -m http.server 3000
   ```

2. Open browser to: `http://localhost:3000`

3. Test features:
   - Click "Upload Image"
   - Select a JPG or PNG file
   - Verify image displays
   - Try invalid file (should show error)
   - Try large file >10MB (should show error)

### Test Project B Manually

1. Open PowerShell:
   ```powershell
   cd Project_B_ImprovedImageEnhancementPanel
   python -m http.server 3001
   ```

2. Open browser to: `http://localhost:3001`

3. Test features:
   - Upload an image (drag & drop or click)
   - Wait for enhancement (loading spinner)
   - Click "Original (A)" button
   - Click "Enhanced (B)" button
   - Click "A | B Comparison" button
   - Try keyboard navigation (Tab, Arrow keys)
   - Test on mobile (resize browser to 375px wide)

## Viewing Results

After running tests, check:

### Aggregated Results (root folder)
- `results/results_pre.json` - Project A test results
- `results/results_post.json` - Project B test results
- `results/log_pre.txt` - Project A detailed log
- `results/log_post.txt` - Project B detailed log
- `compare_report.md` - Full comparison report

### Individual Project Results
- `Project_A_BaselineImageViewer/results/`
- `Project_B_ImprovedImageEnhancementPanel/results/`

## Understanding the Results

### results_pre.json / results_post.json

```json
{
  "projectName": "Project A - Baseline Image Viewer",
  "timestamp": "2025-01-01T00:00:00.000Z",
  "scenarios": [
    {
      "id": "scenario_1",
      "name": "Normal Image Upload - JPG",
      "status": "passed",
      "duration": 1234,
      "validations": [
        { "check": "Upload button visible", "passed": true },
        { "check": "Image displayed", "passed": true }
      ]
    }
  ],
  "summary": {
    "total": 6,
    "passed": 6,
    "failed": 0
  }
}
```

### compare_report.md

Markdown report with:
- Executive summary
- Feature comparison table
- Scenario-by-scenario analysis
- UI/UX improvements
- Quantitative metrics
- Recommendations

## Common Issues

### Canvas Installation Fails

**Windows:**
```powershell
npm install --global --production windows-build-tools
npm install canvas
```

**Alternative:** Tests will still run, but won't generate test images. Manual testing is still possible.

### Port Already in Use

```powershell
# Find process using port 3000
netstat -ano | findstr :3000

# Kill process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

### Playwright Installation Issues

```powershell
npx playwright install --force
```

### Python Command Not Found

Try `py` instead of `python`:
```powershell
py -m http.server 3000
```

## Expected Test Duration

- **Project A**: ~30-60 seconds (6 scenarios)
- **Project B**: ~60-90 seconds (8 scenarios)
- **Total**: ~2-3 minutes for full suite

## What to Look For

### Project A (Baseline)
- ✓ Basic upload works
- ✓ File validation works
- ✗ No enhancement
- ✗ Limited accessibility
- ✗ Basic error messages

### Project B (Improved)
- ✓ Upload with drag & drop
- ✓ Enhancement pipeline works
- ✓ Three view modes work
- ✓ Loading indicators shown
- ✓ Comprehensive error messages
- ✓ Full keyboard navigation
- ✓ Responsive on mobile

## Success Criteria

All tests pass if you see:
```
✓ All tests passed!
Test Pass Rate: 100%
```

## Next Steps

1. Review `compare_report.md` for detailed analysis
2. Manually test both projects in browser
3. Check console for any errors
4. Review test logs for specific validation details

## Getting Help

- Check individual project README.md files
- Review test scenario definitions in `test_scenarios.json`
- Look at test code in `tests/*.test.js`
- Check logs in `logs/` folders

## Clean Up

To clean up after testing:

```powershell
# Remove node_modules and test artifacts
cd Project_A_BaselineImageViewer
Remove-Item -Recurse -Force node_modules, results, logs, test-results

cd ../Project_B_ImprovedImageEnhancementPanel
Remove-Item -Recurse -Force node_modules, results, logs, test-results

cd ..
Remove-Item -Recurse -Force results
```

---

**Ready to start?** Open Git Bash and run: `bash run_all.sh`
