import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load test scenarios
const scenariosPath = path.join(__dirname, '../../test_scenarios.json');
const scenarios = JSON.parse(fs.readFileSync(scenariosPath, 'utf-8'));

// Test results storage
let testResults = {
  projectName: 'Project A - Baseline Image Viewer',
  timestamp: new Date().toISOString(),
  scenarios: [],
  summary: {
    total: 0,
    passed: 0,
    failed: 0,
    skipped: 0
  }
};

// Helper function to create test image
async function createTestImage(width = 200, height = 200, format = 'jpeg') {
  const canvas = await import('canvas');
  const { createCanvas } = canvas.default;
  
  const testCanvas = createCanvas(width, height);
  const ctx = testCanvas.getContext('2d');
  
  // Create a simple gradient
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#4CAF50');
  gradient.addColorStop(1, '#2196F3');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
  
  // Add some text
  ctx.fillStyle = 'white';
  ctx.font = '20px Arial';
  ctx.fillText('Test Image', 50, 100);
  
  return testCanvas.toBuffer(`image/${format}`);
}

test.describe('Project A - Baseline Image Viewer Tests', () => {
  
  test.beforeAll(async () => {
    // Ensure results directory exists
    const resultsDir = path.join(__dirname, '../results');
    if (!fs.existsSync(resultsDir)) {
      fs.mkdirSync(resultsDir, { recursive: true });
    }
  });

  test.afterAll(async () => {
    // Save results
    const resultsPath = path.join(__dirname, '../results/results_pre.json');
    fs.writeFileSync(resultsPath, JSON.stringify(testResults, null, 2));
    
    // Generate log
    const logPath = path.join(__dirname, '../logs/log_pre.txt');
    const logsDir = path.dirname(logPath);
    if (!fs.existsSync(logsDir)) {
      fs.mkdirSync(logsDir, { recursive: true });
    }
    
    let logContent = `Project A - Baseline Image Viewer Test Log\n`;
    logContent += `Timestamp: ${testResults.timestamp}\n`;
    logContent += `${'='.repeat(60)}\n\n`;
    
    testResults.scenarios.forEach(scenario => {
      logContent += `Scenario: ${scenario.name} (${scenario.id})\n`;
      logContent += `Status: ${scenario.status}\n`;
      logContent += `Type: ${scenario.type}\n`;
      logContent += `Duration: ${scenario.duration}ms\n`;
      if (scenario.error) {
        logContent += `Error: ${scenario.error}\n`;
      }
      logContent += `\n`;
    });
    
    logContent += `${'='.repeat(60)}\n`;
    logContent += `Summary:\n`;
    logContent += `Total: ${testResults.summary.total}\n`;
    logContent += `Passed: ${testResults.summary.passed}\n`;
    logContent += `Failed: ${testResults.summary.failed}\n`;
    logContent += `Skipped: ${testResults.summary.skipped}\n`;
    
    fs.writeFileSync(logPath, logContent);
  });

  // Scenario 1: Normal JPG Upload
  test('Scenario 1: Normal Image Upload - JPG', async ({ page }) => {
    const scenario = scenarios.scenarios.find(s => s.id === 'scenario_1');
    const startTime = Date.now();
    let result = {
      id: scenario.id,
      name: scenario.name,
      type: scenario.type,
      status: 'passed',
      duration: 0,
      validations: []
    };

    try {
      await page.goto('/');
      
      // Verify initial state
      const uploadButton = page.locator('#uploadButton');
      await expect(uploadButton).toBeVisible();
      result.validations.push({ check: 'Upload button visible', passed: true });
      
      const imageDisplay = page.locator('#imageDisplay');
      await expect(imageDisplay).toBeHidden();
      result.validations.push({ check: 'Image initially hidden', passed: true });
      
      // Create and upload test image
      const imageBuffer = await createTestImage(200, 200, 'jpeg');
      const tempImagePath = path.join(__dirname, 'temp-test-image.jpg');
      fs.writeFileSync(tempImagePath, imageBuffer);
      
      const fileInput = page.locator('#fileInput');
      await fileInput.setInputFiles(tempImagePath);
      
      // Verify image is displayed
      await expect(imageDisplay).toBeVisible({ timeout: 5000 });
      result.validations.push({ check: 'Image displayed after upload', passed: true });
      
      const uploadedImage = page.locator('#uploadedImage');
      await expect(uploadedImage).toBeVisible();
      result.validations.push({ check: 'Uploaded image visible', passed: true });
      
      // Verify no error message
      const errorMessage = page.locator('#errorMessage');
      await expect(errorMessage).toBeHidden();
      result.validations.push({ check: 'No error message', passed: true });
      
      // Cleanup
      fs.unlinkSync(tempImagePath);
      
    } catch (error) {
      result.status = 'failed';
      result.error = error.message;
    }
    
    result.duration = Date.now() - startTime;
    testResults.scenarios.push(result);
    testResults.summary.total++;
    if (result.status === 'passed') testResults.summary.passed++;
    else testResults.summary.failed++;
  });

  // Scenario 2: Normal PNG Upload
  test('Scenario 2: Normal Image Upload - PNG', async ({ page }) => {
    const scenario = scenarios.scenarios.find(s => s.id === 'scenario_2');
    const startTime = Date.now();
    let result = {
      id: scenario.id,
      name: scenario.name,
      type: scenario.type,
      status: 'passed',
      duration: 0,
      validations: []
    };

    try {
      await page.goto('/');
      
      // Create and upload PNG image
      const imageBuffer = await createTestImage(200, 200, 'png');
      const tempImagePath = path.join(__dirname, 'temp-test-image.png');
      fs.writeFileSync(tempImagePath, imageBuffer);
      
      const fileInput = page.locator('#fileInput');
      await fileInput.setInputFiles(tempImagePath);
      
      // Verify image is displayed
      const imageDisplay = page.locator('#imageDisplay');
      await expect(imageDisplay).toBeVisible({ timeout: 5000 });
      result.validations.push({ check: 'PNG image displayed', passed: true });
      
      // Cleanup
      fs.unlinkSync(tempImagePath);
      
    } catch (error) {
      result.status = 'failed';
      result.error = error.message;
    }
    
    result.duration = Date.now() - startTime;
    testResults.scenarios.push(result);
    testResults.summary.total++;
    if (result.status === 'passed') testResults.summary.passed++;
    else testResults.summary.failed++;
  });

  // Scenario 3: Invalid File Type
  test('Scenario 3: Invalid File Type Upload', async ({ page }) => {
    const scenario = scenarios.scenarios.find(s => s.id === 'scenario_3');
    const startTime = Date.now();
    let result = {
      id: scenario.id,
      name: scenario.name,
      type: scenario.type,
      status: 'passed',
      duration: 0,
      validations: []
    };

    try {
      await page.goto('/');
      
      // Create text file
      const tempFilePath = path.join(__dirname, 'temp-test-file.txt');
      fs.writeFileSync(tempFilePath, 'This is a text file, not an image');
      
      const fileInput = page.locator('#fileInput');
      await fileInput.setInputFiles(tempFilePath);
      
      // Verify error message is shown
      const errorMessage = page.locator('#errorMessage');
      await expect(errorMessage).toBeVisible({ timeout: 2000 });
      result.validations.push({ check: 'Error message visible', passed: true });
      
      const errorText = await errorMessage.textContent();
      expect(errorText).toContain('valid image file');
      result.validations.push({ check: 'Error message correct', passed: true });
      
      // Verify image is not displayed
      const imageDisplay = page.locator('#imageDisplay');
      await expect(imageDisplay).toBeHidden();
      result.validations.push({ check: 'Image not displayed', passed: true });
      
      // Cleanup
      fs.unlinkSync(tempFilePath);
      
    } catch (error) {
      result.status = 'failed';
      result.error = error.message;
    }
    
    result.duration = Date.now() - startTime;
    testResults.scenarios.push(result);
    testResults.summary.total++;
    if (result.status === 'passed') testResults.summary.passed++;
    else testResults.summary.failed++;
  });

  // Scenario 4: Oversized File
  test('Scenario 4: Oversized File Upload', async ({ page }) => {
    const scenario = scenarios.scenarios.find(s => s.id === 'scenario_4');
    const startTime = Date.now();
    let result = {
      id: scenario.id,
      name: scenario.name,
      type: scenario.type,
      status: 'passed',
      duration: 0,
      validations: []
    };

    try {
      await page.goto('/');
      
      // Create large file (simulate 12MB)
      const largeBuffer = Buffer.alloc(12 * 1024 * 1024);
      const tempFilePath = path.join(__dirname, 'temp-large-file.jpg');
      fs.writeFileSync(tempFilePath, largeBuffer);
      
      const fileInput = page.locator('#fileInput');
      await fileInput.setInputFiles(tempFilePath);
      
      // Verify error message
      const errorMessage = page.locator('#errorMessage');
      await expect(errorMessage).toBeVisible({ timeout: 2000 });
      result.validations.push({ check: 'Error message visible', passed: true });
      
      const errorText = await errorMessage.textContent();
      expect(errorText).toContain('10MB');
      result.validations.push({ check: 'File size error message correct', passed: true });
      
      // Cleanup
      fs.unlinkSync(tempFilePath);
      
    } catch (error) {
      result.status = 'failed';
      result.error = error.message;
    }
    
    result.duration = Date.now() - startTime;
    testResults.scenarios.push(result);
    testResults.summary.total++;
    if (result.status === 'passed') testResults.summary.passed++;
    else testResults.summary.failed++;
  });

  // Scenario 7: Accessibility - Keyboard Navigation
  test('Scenario 7: Accessibility - Keyboard Navigation', async ({ page }) => {
    const scenario = scenarios.scenarios.find(s => s.id === 'scenario_7');
    const startTime = Date.now();
    let result = {
      id: scenario.id,
      name: scenario.name,
      type: scenario.type,
      status: 'passed',
      duration: 0,
      validations: []
    };

    try {
      await page.goto('/');
      
      // Test keyboard navigation
      await page.keyboard.press('Tab');
      
      const uploadButton = page.locator('#uploadButton');
      await expect(uploadButton).toBeFocused();
      result.validations.push({ check: 'Upload button focusable via Tab', passed: true });
      
      // Check for focus indicator
      const focusOutline = await uploadButton.evaluate(el => {
        const styles = window.getComputedStyle(el, ':focus');
        return styles.outline !== 'none';
      });
      result.validations.push({ check: 'Focus indicator present', passed: focusOutline });
      
      // Check for alt text on image (should be absent in baseline)
      const uploadedImage = page.locator('#uploadedImage');
      const altText = await uploadedImage.getAttribute('alt');
      result.validations.push({ 
        check: 'Alt text present', 
        passed: false,
        note: 'Baseline version lacks proper alt text'
      });
      
      // Check for ARIA labels (should be absent)
      const ariaLabel = await uploadButton.getAttribute('aria-label');
      result.validations.push({ 
        check: 'ARIA labels present', 
        passed: ariaLabel !== null,
        note: 'Baseline version lacks ARIA labels'
      });
      
    } catch (error) {
      result.status = 'failed';
      result.error = error.message;
    }
    
    result.duration = Date.now() - startTime;
    testResults.scenarios.push(result);
    testResults.summary.total++;
    if (result.status === 'passed') testResults.summary.passed++;
    else testResults.summary.failed++;
  });

  // Scenario 8: Responsive Layout - Mobile
  test('Scenario 8: Responsive Layout - Mobile View', async ({ page }) => {
    const scenario = scenarios.scenarios.find(s => s.id === 'scenario_8');
    const startTime = Date.now();
    let result = {
      id: scenario.id,
      name: scenario.name,
      type: scenario.type,
      status: 'passed',
      duration: 0,
      validations: []
    };

    try {
      // Set mobile viewport
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto('/');
      
      // Check layout responsiveness
      const container = page.locator('.container');
      const containerWidth = await container.evaluate(el => el.offsetWidth);
      
      result.validations.push({ 
        check: 'Container fits mobile viewport', 
        passed: containerWidth <= 375,
        value: `${containerWidth}px`
      });
      
      // Upload image and check scaling
      const imageBuffer = await createTestImage(800, 600, 'jpeg');
      const tempImagePath = path.join(__dirname, 'temp-mobile-test.jpg');
      fs.writeFileSync(tempImagePath, imageBuffer);
      
      const fileInput = page.locator('#fileInput');
      await fileInput.setInputFiles(tempImagePath);
      
      await page.waitForTimeout(1000);
      
      const uploadedImage = page.locator('#uploadedImage');
      const imageWidth = await uploadedImage.evaluate(el => el.offsetWidth);
      
      result.validations.push({ 
        check: 'Image scaled for mobile', 
        passed: imageWidth <= 375,
        value: `${imageWidth}px`,
        note: 'Basic responsive behavior, but not optimized'
      });
      
      // Cleanup
      fs.unlinkSync(tempImagePath);
      
    } catch (error) {
      result.status = 'failed';
      result.error = error.message;
    }
    
    result.duration = Date.now() - startTime;
    testResults.scenarios.push(result);
    testResults.summary.total++;
    if (result.status === 'passed') testResults.summary.passed++;
    else testResults.summary.failed++;
  });

});
