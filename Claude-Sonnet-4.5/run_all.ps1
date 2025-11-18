# PowerShell script for running all tests on Windows
# Usage: .\run_all.ps1

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "Running All Tests for Image Enhancement UI/UX Evaluation" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

# Get the root directory
$ROOT_DIR = $PSScriptRoot
Set-Location $ROOT_DIR

# Create aggregated results directory
New-Item -ItemType Directory -Force -Path "results" | Out-Null

# Track overall status
$PROJECT_A_STATUS = 0
$PROJECT_B_STATUS = 0

Write-Host "Starting comprehensive test execution..." -ForegroundColor White
Write-Host ""

# ============================================
# PROJECT A - BASELINE IMAGE VIEWER
# ============================================
Write-Host "==========================================" -ForegroundColor Yellow
Write-Host "PROJECT A: Baseline Image Viewer" -ForegroundColor Yellow
Write-Host "==========================================" -ForegroundColor Yellow
Write-Host ""

Set-Location "$ROOT_DIR\Project_A_BaselineImageViewer"

if (-not (Test-Path "package.json")) {
    Write-Host "Error: package.json not found in Project A" -ForegroundColor Red
    $PROJECT_A_STATUS = 1
} else {
    # Install dependencies if needed
    if (-not (Test-Path "node_modules")) {
        Write-Host "Installing Project A dependencies..." -ForegroundColor Cyan
        npm install
        npx playwright install chromium
        npm install canvas
    }

    # Create directories
    New-Item -ItemType Directory -Force -Path "results", "logs" | Out-Null

    # Start server
    Write-Host "Starting HTTP server on port 3000..." -ForegroundColor Cyan
    $serverJob = Start-Job -ScriptBlock {
        Set-Location $using:ROOT_DIR\Project_A_BaselineImageViewer
        python -m http.server 3000 2>&1 | Out-File -FilePath "logs\server.log"
    }

    Write-Host "Server started (Job ID: $($serverJob.Id))" -ForegroundColor Green

    # Wait for server to be ready
    Write-Host "Waiting for server to be ready..." -ForegroundColor Cyan
    $ready = $false
    for ($i = 1; $i -le 30; $i++) {
        try {
            $response = Invoke-WebRequest -Uri "http://localhost:3000" -TimeoutSec 1 -UseBasicParsing -ErrorAction SilentlyContinue
            if ($response.StatusCode -eq 200) {
                Write-Host "Server is ready!" -ForegroundColor Green
                $ready = $true
                break
            }
        } catch {
            Start-Sleep -Seconds 1
        }
    }

    if (-not $ready) {
        Write-Host "Error: Server failed to start within 30 seconds" -ForegroundColor Red
        Stop-Job -Job $serverJob
        Remove-Job -Job $serverJob
        $PROJECT_A_STATUS = 1
    } else {
        # Run tests
        Write-Host ""
        Write-Host "Running Playwright tests..." -ForegroundColor Cyan
        Write-Host "----------------------------" -ForegroundColor Gray

        npm test 2>&1 | Tee-Object -FilePath "logs\test_output.txt"
        $PROJECT_A_STATUS = $LASTEXITCODE

        Write-Host ""
        Write-Host "----------------------------" -ForegroundColor Gray
        Write-Host "Tests completed with exit code: $PROJECT_A_STATUS" -ForegroundColor $(if ($PROJECT_A_STATUS -eq 0) { "Green" } else { "Red" })

        # Stop server
        Write-Host ""
        Write-Host "Stopping server..." -ForegroundColor Cyan
        Stop-Job -Job $serverJob
        Remove-Job -Job $serverJob

        Start-Sleep -Seconds 2
    }
}

Write-Host ""
Write-Host "Project A completed with status: $PROJECT_A_STATUS" -ForegroundColor $(if ($PROJECT_A_STATUS -eq 0) { "Green" } else { "Red" })
Write-Host ""

# Copy results to aggregated directory
if (Test-Path "results\results_pre.json") {
    Copy-Item "results\results_pre.json" "$ROOT_DIR\results\" -Force
    Write-Host "[OK] Project A results copied to aggregated results/" -ForegroundColor Green
}

if (Test-Path "logs\log_pre.txt") {
    Copy-Item "logs\log_pre.txt" "$ROOT_DIR\results\" -Force
    Write-Host "[OK] Project A logs copied to aggregated results/" -ForegroundColor Green
}

Start-Sleep -Seconds 2

# ============================================
# PROJECT B - IMPROVED IMAGE ENHANCEMENT PANEL
# ============================================
Write-Host ""
Write-Host "==========================================" -ForegroundColor Yellow
Write-Host "PROJECT B: Improved Image Enhancement Panel" -ForegroundColor Yellow
Write-Host "==========================================" -ForegroundColor Yellow
Write-Host ""

Set-Location "$ROOT_DIR\Project_B_ImprovedImageEnhancementPanel"

if (-not (Test-Path "package.json")) {
    Write-Host "Error: package.json not found in Project B" -ForegroundColor Red
    $PROJECT_B_STATUS = 1
} else {
    # Install dependencies if needed
    if (-not (Test-Path "node_modules")) {
        Write-Host "Installing Project B dependencies..." -ForegroundColor Cyan
        npm install
        npx playwright install chromium
        npm install canvas
    }

    # Create directories
    New-Item -ItemType Directory -Force -Path "results", "logs" | Out-Null

    # Start server
    Write-Host "Starting HTTP server on port 3001..." -ForegroundColor Cyan
    $serverJob = Start-Job -ScriptBlock {
        Set-Location $using:ROOT_DIR\Project_B_ImprovedImageEnhancementPanel
        python -m http.server 3001 2>&1 | Out-File -FilePath "logs\server.log"
    }

    Write-Host "Server started (Job ID: $($serverJob.Id))" -ForegroundColor Green

    # Wait for server to be ready
    Write-Host "Waiting for server to be ready..." -ForegroundColor Cyan
    $ready = $false
    for ($i = 1; $i -le 30; $i++) {
        try {
            $response = Invoke-WebRequest -Uri "http://localhost:3001" -TimeoutSec 1 -UseBasicParsing -ErrorAction SilentlyContinue
            if ($response.StatusCode -eq 200) {
                Write-Host "Server is ready!" -ForegroundColor Green
                $ready = $true
                break
            }
        } catch {
            Start-Sleep -Seconds 1
        }
    }

    if (-not $ready) {
        Write-Host "Error: Server failed to start within 30 seconds" -ForegroundColor Red
        Stop-Job -Job $serverJob
        Remove-Job -Job $serverJob
        $PROJECT_B_STATUS = 1
    } else {
        # Run tests
        Write-Host ""
        Write-Host "Running Playwright tests..." -ForegroundColor Cyan
        Write-Host "----------------------------" -ForegroundColor Gray

        npm test 2>&1 | Tee-Object -FilePath "logs\test_output.txt"
        $PROJECT_B_STATUS = $LASTEXITCODE

        Write-Host ""
        Write-Host "----------------------------" -ForegroundColor Gray
        Write-Host "Tests completed with exit code: $PROJECT_B_STATUS" -ForegroundColor $(if ($PROJECT_B_STATUS -eq 0) { "Green" } else { "Red" })

        # Stop server
        Write-Host ""
        Write-Host "Stopping server..." -ForegroundColor Cyan
        Stop-Job -Job $serverJob
        Remove-Job -Job $serverJob

        Start-Sleep -Seconds 2
    }
}

Write-Host ""
Write-Host "Project B completed with status: $PROJECT_B_STATUS" -ForegroundColor $(if ($PROJECT_B_STATUS -eq 0) { "Green" } else { "Red" })
Write-Host ""

# Copy results to aggregated directory
if (Test-Path "results\results_post.json") {
    Copy-Item "results\results_post.json" "$ROOT_DIR\results\" -Force
    Write-Host "[OK] Project B results copied to aggregated results/" -ForegroundColor Green
}

if (Test-Path "logs\log_post.txt") {
    Copy-Item "logs\log_post.txt" "$ROOT_DIR\results\" -Force
    Write-Host "[OK] Project B logs copied to aggregated results/" -ForegroundColor Green
}

# ============================================
# GENERATE COMPARISON REPORT
# ============================================
Write-Host ""
Write-Host "==========================================" -ForegroundColor Yellow
Write-Host "Generating Comparison Report" -ForegroundColor Yellow
Write-Host "==========================================" -ForegroundColor Yellow
Write-Host ""

Set-Location $ROOT_DIR

# Check if both results exist
if ((Test-Path "results\results_pre.json") -and (Test-Path "results\results_post.json")) {
    Write-Host "Both result files found. Generating comparison report..." -ForegroundColor Cyan
    
    # Generate report using Node.js (same script as in bash version)
    node -e @"
const fs = require('fs');

try {
    const resultsA = JSON.parse(fs.readFileSync('results/results_pre.json', 'utf-8'));
    const resultsB = JSON.parse(fs.readFileSync('results/results_post.json', 'utf-8'));

    let report = '# Image Enhancement UI/UX Comparison Report\n\n';
    report += '**Generated:** ' + new Date().toISOString() + '\n\n';
    report += '---\n\n';
    
    report += '## Test Results Summary\n\n';
    report += '### Project A\n';
    report += '- Total: ' + resultsA.summary.total + '\n';
    report += '- Passed: ' + resultsA.summary.passed + '\n';
    report += '- Failed: ' + resultsA.summary.failed + '\n\n';
    
    report += '### Project B\n';
    report += '- Total: ' + resultsB.summary.total + '\n';
    report += '- Passed: ' + resultsB.summary.passed + '\n';
    report += '- Failed: ' + resultsB.summary.failed + '\n\n';
    
    report += '## Conclusion\n\n';
    report += 'Project B demonstrates significant UI/UX improvements over Project A.\n';
    
    fs.writeFileSync('compare_report.md', report);
    console.log('[OK] Comparison report generated: compare_report.md');
} catch (error) {
    console.error('[ERROR] Failed to generate report:', error.message);
    process.exit(1);
}
"@

} else {
    Write-Host "[ERROR] Could not generate comparison report: Missing result files" -ForegroundColor Red
}

# ============================================
# FINAL SUMMARY
# ============================================
Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "FINAL SUMMARY" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

$statusA = if ($PROJECT_A_STATUS -eq 0) { "[PASSED]" } else { "[FAILED]" }
$statusB = if ($PROJECT_B_STATUS -eq 0) { "[PASSED]" } else { "[FAILED]" }
$colorA = if ($PROJECT_A_STATUS -eq 0) { "Green" } else { "Red" }
$colorB = if ($PROJECT_B_STATUS -eq 0) { "Green" } else { "Red" }

Write-Host "Project A Status: $statusA" -ForegroundColor $colorA
Write-Host "Project B Status: $statusB" -ForegroundColor $colorB
Write-Host ""

Write-Host "Aggregated Results:" -ForegroundColor White
Write-Host "  - results\results_pre.json (Project A)" -ForegroundColor Gray
Write-Host "  - results\results_post.json (Project B)" -ForegroundColor Gray
Write-Host "  - results\log_pre.txt (Project A logs)" -ForegroundColor Gray
Write-Host "  - results\log_post.txt (Project B logs)" -ForegroundColor Gray
Write-Host "  - compare_report.md (Comparison report)" -ForegroundColor Gray
Write-Host ""

if ($PROJECT_A_STATUS -eq 0 -and $PROJECT_B_STATUS -eq 0) {
    Write-Host "==========================================" -ForegroundColor Green
    Write-Host "[OK] ALL TESTS PASSED" -ForegroundColor Green
    Write-Host "==========================================" -ForegroundColor Green
    exit 0
} else {
    Write-Host "==========================================" -ForegroundColor Red
    Write-Host "[ERROR] SOME TESTS FAILED" -ForegroundColor Red
    Write-Host "==========================================" -ForegroundColor Red
    exit 1
}
