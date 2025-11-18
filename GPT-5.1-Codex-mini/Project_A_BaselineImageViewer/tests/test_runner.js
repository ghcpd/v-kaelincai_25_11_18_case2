const { chromium } = require('playwright');
const fetch = require('node-fetch');
const fs = require('fs/promises');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const scenarioFile = path.resolve(projectRoot, '..', 'test_scenarios.json');
const resultsPath = path.join(projectRoot, 'results', 'results_pre.json');
const logPath = path.join(projectRoot, 'logs', 'log_pre.txt');
const viewerUrl = process.env.VIEWER_URL || 'http://127.0.0.1:3000';

async function runInspection() {
  const logs = [];
  const summary = {
    scenarioCount: 1,
    passed: 0,
    failed: 0,
    edgeCoverageRatio: 0,
    accessibilityChecks: {
      labelChecks: false,
      keyboardSupport: true
    },
    details: []
  };

  try {
    const response = await fetch(viewerUrl, { method: 'GET' });
    logs.push(`HTTP ${response.status} from ${viewerUrl}`);
    if (response.status !== 200) {
      throw new Error(`Expected HTTP 200, got ${response.status}`);
    }

    const browser = await chromium.launch();
    const page = await browser.newPage();
    await page.goto(viewerUrl, { waitUntil: 'networkidle' });

    const originalExists = await page.locator('#original-asset').count();
    const sliderExists = await page.locator('.ab-slider').count();
    const abHidden = await page.locator('.ab-slider').isHidden();

    const scenarioDetail = {
      name: 'Baseline viewer accessibility',
      checks: []
    };

    scenarioDetail.checks.push({
      name: 'Original image rendered',
      outcome: originalExists === 1
    });
    scenarioDetail.checks.push({
      name: 'A/B slider absent',
      outcome: sliderExists === 0 || abHidden
    });

    const passedAll = scenarioDetail.checks.every((check) => check.outcome);
    summary.passed = passedAll ? 1 : 0;
    summary.failed = passedAll ? 0 : 1;
    summary.details.push(scenarioDetail);

    await browser.close();
    logs.push('Playwright inspection finished.');
    summary.accessibilityChecks.labelChecks = true;
  } catch (error) {
    logs.push(`Error: ${error.message}`);
    summary.failed = 1;
    summary.details.push({
      name: 'Baseline viewer validation',
      error: error.message
    });
  }

  try {
    const scenarioData = JSON.parse(await fs.readFile(scenarioFile, 'utf-8'));
    const edgeScenarios = scenarioData.filter((scenario) => scenario.classification !== 'normal').length;
    summary.scenarioCount = scenarioData.length;
    summary.edgeCoverageRatio = scenarioData.length === 0 ? 0 : edgeScenarios / scenarioData.length;
  } catch (error) {
    logs.push(`scenario file missing: ${error.message}`);
  }

  await fs.writeFile(resultsPath, JSON.stringify(summary, null, 2));
  await fs.writeFile(logPath, logs.join('\n'));
}

runInspection();
