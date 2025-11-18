#!/bin/bash
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

echo "=========================================="
echo "Running Complete Test Suite"
echo "=========================================="
echo ""

# Create results directory
mkdir -p results

# Track overall results
OVERALL_SUCCESS=true

# Function to run project tests
run_project_tests() {
    local PROJECT_DIR=$1
    local PROJECT_NAME=$2
    
    echo "----------------------------------------"
    echo "Testing $PROJECT_NAME"
    echo "----------------------------------------"
    
    if [ ! -d "$PROJECT_DIR" ]; then
        echo "Error: $PROJECT_DIR not found"
        OVERALL_SUCCESS=false
        return 1
    fi
    
    cd "$PROJECT_DIR"
    
    # Make scripts executable
    chmod +x setup.sh run_tests.sh 2>/dev/null || true
    
    # Run tests
    if bash run_tests.sh; then
        echo "$PROJECT_NAME tests: PASSED"
    else
        echo "$PROJECT_NAME tests: FAILED"
        OVERALL_SUCCESS=false
    fi
    
    cd "$SCRIPT_DIR"
    echo ""
}

# Run Project A tests
run_project_tests "Project_A_BaselineImageViewer" "Project A - Baseline Viewer"

# Small delay to ensure ports are free
sleep 2

# Run Project B tests
run_project_tests "Project_B_ImprovedImageViewer" "Project B - Improved Viewer"

# Generate comparison report
echo "----------------------------------------"
echo "Generating Comparison Report"
echo "----------------------------------------"

node generate_comparison_report.js

if [ -f "compare_report.md" ]; then
    echo "Comparison report generated: compare_report.md"
else
    echo "Warning: Comparison report generation may have failed"
fi

echo ""
echo "=========================================="
if [ "$OVERALL_SUCCESS" = true ]; then
    echo "All tests completed successfully!"
    echo "=========================================="
    exit 0
else
    echo "Some tests failed. Check logs for details."
    echo "=========================================="
    exit 1
fi

