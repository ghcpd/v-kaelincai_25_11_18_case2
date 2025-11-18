# Quick Start Guide

## Windows Users

Since you're on Windows, you'll need to use one of these options to run the bash scripts:

### Option 1: Git Bash (Recommended)
1. Install Git for Windows (includes Git Bash)
2. Open Git Bash
3. Navigate to the project directory
4. Run: `./run_all.sh`

### Option 2: WSL (Windows Subsystem for Linux)
1. Install WSL2
2. Open WSL terminal
3. Navigate to the project directory
4. Run: `./run_all.sh`

### Option 3: Run Individual Commands

If bash scripts don't work, you can run commands manually:

#### Project A
```powershell
cd Project_A_BaselineImageViewer
npm install
npm run dev
# In another terminal, run tests:
node tests/run_tests.js
```

#### Project B
```powershell
cd Project_B_ImprovedImageViewer
npm install
npm run dev
# In another terminal, run tests:
node tests/run_tests.js
```

## One-Command Test Execution

The `run_all.sh` script automates everything:

```bash
chmod +x run_all.sh
./run_all.sh
```

This will:
1. ✅ Install dependencies for both projects
2. ✅ Start dev servers
3. ✅ Run all test suites
4. ✅ Generate comparison report
5. ✅ Save results to `results/` directories

## Expected Output

After running tests, you'll find:

- `Project_A_BaselineImageViewer/results/results_pre.json` - Baseline test results
- `Project_B_ImprovedImageViewer/results/results_post.json` - Improved test results
- `compare_report.md` - Detailed comparison report

## Manual Testing

To manually test the viewers:

1. Start Project A:
   ```bash
   cd Project_A_BaselineImageViewer
   npm install
   npm run dev
   ```
   Visit: http://localhost:3000

2. Start Project B:
   ```bash
   cd Project_B_ImprovedImageViewer
   npm install
   npm run dev
   ```
   Visit: http://localhost:3000

## Troubleshooting

**Port 3000 already in use?**
- Kill the process or change port in `package.json`: `"dev": "next dev -p 3001"`

**npm install fails?**
- Ensure Node.js 18+ is installed: `node --version`
- Clear cache: `npm cache clean --force`

**Scripts won't execute?**
- Make executable: `chmod +x *.sh`
- Or use Git Bash/WSL instead of PowerShell

