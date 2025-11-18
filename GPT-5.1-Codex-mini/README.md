# Image Enhancement Viewer Experiment

This workspace contains two reproducible viewer builds that demonstrate the UI/UX improvement of an Art Asset Library image enhancement experience.

## Projects & Detection
- **Project A – `Project_A_BaselineImageViewer`**: Static HTML/CSS entry point (`index.html`) with a single original asset pane. Detection: absence of frameworks and reliance on `index.html`/`styles.css`/`script.js` indicates a plain static implementation.
- **Project B – `Project_B_ImprovedImageViewer`**: Static HTML/CSS/JS implementation with Original/Enhanced panes, an A/B slider, and stateful UI controls. Detection: same static entry (`index.html`), but the richer interactivity and dedicated `script.js` confirm it is not Next.js or another framework–only vanilla assets.

## Running Each Project
1. Open a POSIX-compatible shell in the workspace root (WSL, Git Bash, or Linux terminal).
2. For each project: 
   ```sh
   cd Project_A_BaselineImageViewer
   chmod +x setup.sh run_tests.sh
   ./run_tests.sh
   ```
   Repeat for `Project_B_ImprovedImageViewer`. Each `run_tests.sh` installs dependencies (`npm install`, `playwright install`), launches `python3 -m http.server 3000`, runs the Playwright-based validation script, and verifies HTTP 200.
3. Both viewers are served at `http://localhost:3000` while the tests execute.

## Shared Automation
- `run_all.sh` orchestrates both `run_tests.sh` scripts, copies logs/results into `/results/Project_A` and `/results/Project_B`, and rebuilds `compare_report.md` summarizing improvements.
- `setup.sh` in each project ensures `node-fetch` and `playwright` dependencies plus Chromium are available before tests run.

## Running Tests & Interpreting Results
- Test scripts (`tests/test_runner.js`) use Playwright to automate UI interactions; they write:
  - `results_pre.json` / `results_post.json` (metrics, scenario counts, coverage ratios).
  - `log_pre.txt` / `log_post.txt` (high-level status messages).
- After a test run, inspect the corresponding `results/*.json` for pass/fail counts and coverage ratios and the `logs/*.txt` files for the chronological output of the scripted checks.
- `results/` at the workspace root aggregates those artifacts when `run_all.sh` is executed.

## Test Scenarios (from `test_scenarios.json`)
1. **Standard viewing flow** (`normal`): Validate original/enhanced visibility, A/B slider response, and metadata clarity.
2. **Enhancement in progress** (`edge`): Ensure loading state shows a spinner, disables controls, and resolves to Completed afterward.
3. **Enhancement failure recovery** (`error-handling`): Confirm error messaging, retry availability, and restoring the enhancement state after re-run.
4. **Oversized image zoom/pan** (`edge`): Test smooth zooming and synchronized pan coverage for large-resolution assets.
5. **Responsive mobile layout** (`edge`): Resize viewport to a narrow width and assert the layout switches to mobile stacking while keeping metadata visible.
6. **Keyboard and ARIA support** (`accessibility`): Verify slider handle and status controls expose roles, labels, and keyboard focusability.

## Common Image-Viewer UX Pitfalls
- **Slider jitter**: Keep pointer move updates throttled and maintain consistent overlay width calculations to avoid flicker.
- **Poor zoom synchronization**: Apply identical transforms to every pane (original, enhanced, comparison stack) before updating the DOM.
- **Missing accessibility labels**: Provide `aria-label`/`role` attributes on controls and ensure status regions use `aria-live` to announce state changes.
- **Inconsistent metadata layout**: Use a responsive grid and predictable spacing so metadata stays legible across breakpoints.

## Limitations
- Visual comparisons are simulated with DOM state and slider width checks, not pixel-diffing of rendered assets.
- AI enhancement content is mocked via delayed state simulation; real AI output will vary per run.
- Automated tests depend on Playwright/Chromium, so they require network access during `npm install`.

The workspace fulfills the UI/UX improvement requirements while remaining fully runnable with the provided scripts and manifests.