#!/usr/bin/env bash
set -euo pipefail
ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_A="${ROOT_DIR}/Project_A_BaselineImageViewer"
PROJECT_B="${ROOT_DIR}/Project_B_ImprovedImageViewer"
results_dir="${ROOT_DIR}/results"
mkdir -p "$results_dir/Project_A" "$results_dir/Project_B"

printf "Running Project A baseline tests...\n"
"$PROJECT_A/run_tests.sh"
printf "Running Project B improved tests...\n"
"$PROJECT_B/run_tests.sh"

printf "Aggregating logs and metrics...\n"
cp "$PROJECT_A/results/results_pre.json" "$results_dir/Project_A/"
cp "$PROJECT_A/logs/log_pre.txt" "$results_dir/Project_A/"
cp "$PROJECT_A/logs/server_pre.log" "$results_dir/Project_A/" 2>/dev/null || true
cp "$PROJECT_B/results/results_post.json" "$results_dir/Project_B/"
cp "$PROJECT_B/logs/log_post.txt" "$results_dir/Project_B/"
cp "$PROJECT_B/logs/server_post.log" "$results_dir/Project_B/" 2>/dev/null || true

node - <<'NODE'
const fs = require('fs');
const path = require('path');
const ROOT = process.cwd();
const scenarioFile = path.join(ROOT, 'test_scenarios.json');
const prePath = path.join(ROOT, 'Project_A_BaselineImageViewer', 'results', 'results_pre.json');
const postPath = path.join(ROOT, 'Project_B_ImprovedImageViewer', 'results', 'results_post.json');
const scenarios = fs.existsSync(scenarioFile) ? JSON.parse(fs.readFileSync(scenarioFile, 'utf-8')) : [];
const pre = fs.existsSync(prePath) ? JSON.parse(fs.readFileSync(prePath, 'utf-8')) : {};
const post = fs.existsSync(postPath) ? JSON.parse(fs.readFileSync(postPath, 'utf-8')) : {};
const compare = [];
compare.push('# Image Enhancement Viewer Comparison Report');
compare.push('');
compare.push('## Scenario Summary');
scenarios.forEach((scenario) => {
  compare.push(`- **${scenario.title}** (${scenario.classification})`);
});
compare.push('');
compare.push('## Metrics');
compare.push(`- Baseline passed: ${pre.passed ?? 0}, Improved passed: ${post.passed ?? 0}`);
compare.push(`- Scenarios executed (improved): ${post.executed ?? 0}`);
compare.push(`- Edge-case coverage pre: ${pre.edgeCoverageRatio ?? 0}, post: ${post.edgeCoverageRatio ?? 0}`);
compare.push(`- Accessibility coverage ratio: ${post.accessibilityCoverage ?? 0}`);
compare.push('');
compare.push('## Improvements');
compare.push('- Added slider-driven A/B comparison with synced zoom/pan for both layers.');
compare.push('- Introduced enhancement status feedback, retry handling, and metadata state updates.');
compare.push('- Responsive layout, focus styling, and ARIA labels expand accessibility coverage.');
compare.push('');
compare.push('## Notes');
compare.push('- Baseline viewer loads only the original asset and does not expose AI enhancement handles.');
compare.push('- Improved viewer keeps mobile layout and slider interactivity while running tests locally.');
fs.writeFileSync(path.join(ROOT, 'compare_report.md'), compare.join('\n') + '\n');
NODE
