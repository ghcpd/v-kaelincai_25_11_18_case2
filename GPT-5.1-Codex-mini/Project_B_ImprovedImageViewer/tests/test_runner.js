const { chromium } = require('playwright');
const fetch = require('node-fetch');
const fs = require('fs/promises');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const scenarioFile = path.resolve(projectRoot, '..', 'test_scenarios.json');
const resultsPath = path.join(projectRoot, 'results', 'results_post.json');
const logPath = path.join(projectRoot, 'logs', 'log_post.txt');
const viewerUrl = process.env.VIEWER_URL || 'http://127.0.0.1:3000';

const scenarioHandlers = {
  'standard-flow': async (page) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    const originalVisible = await page.locator('#image-original').isVisible();
    const enhancedVisible = await page.locator('#image-enhanced').isVisible();
    if (!originalVisible || !enhancedVisible) {
      throw new Error('Original or enhanced image missing');
    }
    await page.locator('#ab-range').evaluate((el) => {
      el.value = '70';
      el.dispatchEvent(new Event('input', { bubbles: true }));
    });
    const overlayWidth = await page.$eval('#ab-overlay', (el) => parseFloat(el.style.width));
    if (Number.isNaN(overlayWidth) || overlayWidth < 65 || overlayWidth > 75) {
      throw new Error('Slider overlay did not update as expected');
    }
  },
  'enhancement-pending': async (page) => {
    await page.click('#simulate-enhance');
    const pending = await page.waitForFunction(() => {
      const target = document.querySelector('#status-indicator');
      return target && target.textContent.toLowerCase().includes('progress');
    });
    if (!pending) {
      throw new Error('Pending status not shown');
    }
    const disabled = await page.$eval('#simulate-enhance', (btn) => btn.disabled);
    if (!disabled) {
      throw new Error('Simulate button should disable while enhancement is running');
    }
    await page.waitForFunction(() => document.getElementById('meta-state').textContent === 'Completed', { timeout: 5000 });
  },
  'enhancement-failure': async (page) => {
    await page.click('#simulate-failure');
    await page.waitForFunction(() => document.getElementById('meta-state').textContent === 'Failed', { timeout: 5000 });
    const retryVisible = await page.$eval('#retry-enhance', (btn) => !btn.hidden && !btn.disabled);
    if (!retryVisible) {
      throw new Error('Retry button not shown after failure');
    }
    const statusText = await page.$eval('#status-indicator', (el) => el.textContent);
    if (!statusText.toLowerCase().includes('failed')) {
      throw new Error('Error status text not shown');
    }
    await page.click('#retry-enhance');
    await page.waitForFunction(() => document.getElementById('meta-state').textContent === 'Completed', { timeout: 5000 });
  },
  'oversized-image': async (page) => {
    await page.click('#simulate-enhance');
    await page.waitForFunction(() => document.getElementById('meta-state').textContent === 'Completed', { timeout: 5000 });
    await page.dispatchEvent('#original-wrapper', 'wheel', { deltaY: -160 });
    await page.waitForTimeout(100);
    const transform = await page.$eval('#original-wrapper', (el) => el.style.transform);
    if (!transform || !transform.includes('scale(')) {
      throw new Error('Zoom did not apply to original image wrapper');
    }
  },
  'mobile-layout': async (page) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.waitForTimeout(250);
    const layoutMode = await page.$eval('#viewer-root', (el) => el.getAttribute('data-layout-mode'));
    if (layoutMode !== 'mobile') {
      throw new Error('Viewer did not enter mobile layout');
    }
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.waitForTimeout(250);
  },
  'accessibility-keyboard': async (page) => {
    const sliderRole = await page.getAttribute('#ab-handle', 'role');
    const sliderLabel = await page.getAttribute('#ab-handle', 'aria-label');
    const statusRole = await page.locator('.status').getAttribute('role');
    if (sliderRole !== 'slider' || !sliderLabel || statusRole !== 'status') {
      throw new Error('Accessibility labels or roles missing on key controls');
    }
    const focusRing = await page.$eval('#ab-handle', (el) => el.hasAttribute('tabindex'));
    if (!focusRing) {
      throw new Error('Slider handle is not focusable via keyboard');
    }
  }
};

async function run() {
  const logs = [];
  const scenarioDefinitions = JSON.parse(await fs.readFile(scenarioFile, 'utf-8'));
  const scenarioResults = [];
  const metrics = {
    scenarioCount: scenarioDefinitions.length,
    executed: 0,
    passed: 0,
    failed: 0,
    edgeCoverageRatio: 0,
    accessibilityCoverage: 0,
    scenarioDetails: []
  };

  try {
    const response = await fetch(viewerUrl, { method: 'GET' });
    logs.push(`HTTP ${response.status} from ${viewerUrl}`);
    if (response.status !== 200) {
      throw new Error(`Viewer did not respond with HTTP 200 (got ${response.status})`);
    }

    const browser = await chromium.launch();
    const page = await browser.newPage();
    await page.goto(viewerUrl, { waitUntil: 'networkidle' });

    for (const scenario of scenarioDefinitions) {
      const handler = scenarioHandlers[scenario.id];
      if (!handler) {
        logs.push(`No handler for scenario ${scenario.id}`);
        scenarioResults.push({ id: scenario.id, success: false, reason: 'handler-missing' });
        metrics.failed += 1;
        continue;
      }
      metrics.executed += 1;
      try {
        await handler(page);
        scenarioResults.push({ id: scenario.id, success: true });
        metrics.passed += 1;
      } catch (error) {
        logs.push(`Scenario ${scenario.id} failed: ${error.message}`);
        scenarioResults.push({ id: scenario.id, success: false, reason: error.message });
        metrics.failed += 1;
      }
    }

    await browser.close();
  } catch (error) {
    logs.push(`Critical error: ${error.message}`);
    scenarioResults.push({ id: 'critical', success: false, reason: error.message });
  }

  const edgeScenarios = scenarioDefinitions.filter((scenario) => scenario.classification !== 'normal').length;
  metrics.edgeCoverageRatio = scenarioDefinitions.length ? edgeScenarios / scenarioDefinitions.length : 0;
  const accessibilityScenarios = scenarioDefinitions.filter((scenario) => scenario.classification === 'accessibility').length;
  metrics.accessibilityCoverage = scenarioDefinitions.length ? accessibilityScenarios / scenarioDefinitions.length : 0;
  metrics.scenarioDetails = scenarioResults;

  await fs.writeFile(resultsPath, JSON.stringify(metrics, null, 2));
  await fs.writeFile(logPath, logs.join('\n')); }

run();
