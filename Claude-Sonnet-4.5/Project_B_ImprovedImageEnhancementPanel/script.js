const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];

// State management
let appState = {
    originalImage: null,
    enhancedImage: null,
    currentView: 'original',
    isProcessing: false
};

// DOM elements
let elements = {};

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    initializeElements();
    attachEventListeners();
    setupKeyboardNavigation();
});

function initializeElements() {
    elements = {
        uploadPanel: document.getElementById('uploadPanel'),
        uploadButton: document.getElementById('uploadButton'),
        fileInput: document.getElementById('fileInput'),
        uploadArea: document.getElementById('uploadArea'),
        errorMessage: document.getElementById('errorMessage'),
        errorMessageText: document.getElementById('errorMessageText'),
        retryButton: document.getElementById('retryButton'),
        processingPanel: document.getElementById('processingPanel'),
        resultsPanel: document.getElementById('resultsPanel'),
        originalImage: document.getElementById('originalImage'),
        enhancedImage: document.getElementById('enhancedImage'),
        originalImageComp: document.getElementById('originalImageComp'),
        enhancedImageComp: document.getElementById('enhancedImageComp'),
        viewButtons: document.querySelectorAll('.view-btn'),
        viewOriginal: document.getElementById('viewOriginal'),
        viewEnhanced: document.getElementById('viewEnhanced'),
        viewComparison: document.getElementById('viewComparison'),
        uploadNewButton: document.getElementById('uploadNewButton')
    };
}

function attachEventListeners() {
    // Upload button click
    elements.uploadButton.addEventListener('click', () => {
        elements.fileInput.click();
    });

    // Upload area click
    elements.uploadArea.addEventListener('click', (e) => {
        if (e.target !== elements.uploadButton) {
            elements.fileInput.click();
        }
    });

    // Drag and drop
    elements.uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        elements.uploadArea.style.borderColor = 'var(--primary-color)';
        elements.uploadArea.style.backgroundColor = '#f0f9ff';
    });

    elements.uploadArea.addEventListener('dragleave', () => {
        elements.uploadArea.style.borderColor = '';
        elements.uploadArea.style.backgroundColor = '';
    });

    elements.uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        elements.uploadArea.style.borderColor = '';
        elements.uploadArea.style.backgroundColor = '';
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileSelection(files[0]);
        }
    });

    // File input change
    elements.fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFileSelection(e.target.files[0]);
        }
    });

    // View mode buttons
    elements.viewButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const mode = btn.dataset.mode;
            switchView(mode);
        });
    });

    // Retry button
    elements.retryButton.addEventListener('click', () => {
        hideError();
        elements.fileInput.click();
    });

    // Upload new button
    elements.uploadNewButton.addEventListener('click', () => {
        resetApp();
    });
}

function setupKeyboardNavigation() {
    // Arrow key navigation for view buttons
    elements.viewButtons.forEach((btn, index) => {
        btn.addEventListener('keydown', (e) => {
            let newIndex = index;
            
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                e.preventDefault();
                newIndex = (index + 1) % elements.viewButtons.length;
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                e.preventDefault();
                newIndex = (index - 1 + elements.viewButtons.length) % elements.viewButtons.length;
            } else if (e.key === 'Home') {
                e.preventDefault();
                newIndex = 0;
            } else if (e.key === 'End') {
                e.preventDefault();
                newIndex = elements.viewButtons.length - 1;
            }
            
            if (newIndex !== index) {
                elements.viewButtons[newIndex].focus();
                elements.viewButtons[newIndex].click();
            }
        });
    });
}

async function handleFileSelection(file) {
    // Hide previous errors
    hideError();

    // Validate file type
    if (!ALLOWED_TYPES.includes(file.type)) {
        showError('Please upload a valid image file (JPG, PNG, GIF)', true);
        return;
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
        showError('File size exceeds 10MB limit. Please choose a smaller image.', true);
        return;
    }

    // Read the file
    const reader = new FileReader();
    reader.onload = async (event) => {
        appState.originalImage = event.target.result;
        await processImage();
    };
    reader.readAsDataURL(file);
}

async function processImage() {
    // Show processing panel
    showProcessing();

    // Simulate enhancement delay (check for simulation flags)
    const simulateDelay = window.testConfig?.simulateDelay || false;
    const delayMs = window.testConfig?.delayMs || 1500;
    const simulateFailure = window.testConfig?.simulateEnhancementFailure || false;

    await new Promise(resolve => setTimeout(resolve, delayMs));

    // Check if enhancement should fail (for testing)
    if (simulateFailure && !window.testConfig?.retrySuccess) {
        showError('Enhancement failed. Please try again.', true);
        hideProcessing();
        window.testConfig.retrySuccess = true; // Allow retry to succeed
        return;
    }

    try {
        // Enhance the image
        appState.enhancedImage = await enhanceImage(appState.originalImage);

        // Show results
        showResults();
    } catch (error) {
        showError('An error occurred during enhancement. Please try again.', true);
        hideProcessing();
    }
}

async function enhanceImage(imageDataUrl) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext('2d');

            // Draw original image
            ctx.drawImage(img, 0, 0);

            // Get image data
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;

            // Apply enhancements
            // 1. Brightness adjustment
            const brightnessBoost = 10;
            
            // 2. Contrast enhancement
            const contrast = 1.2;
            const factor = (259 * (contrast * 100 + 255)) / (255 * (259 - contrast * 100));

            for (let i = 0; i < data.length; i += 4) {
                // Brightness
                data[i] = Math.min(255, data[i] + brightnessBoost);
                data[i + 1] = Math.min(255, data[i + 1] + brightnessBoost);
                data[i + 2] = Math.min(255, data[i + 2] + brightnessBoost);

                // Contrast
                data[i] = Math.min(255, Math.max(0, factor * (data[i] - 128) + 128));
                data[i + 1] = Math.min(255, Math.max(0, factor * (data[i + 1] - 128) + 128));
                data[i + 2] = Math.min(255, Math.max(0, factor * (data[i + 2] - 128) + 128));
            }

            // Apply sharpening (simple unsharp mask)
            const sharpened = applySharpen(imageData, canvas.width, canvas.height);
            ctx.putImageData(sharpened, 0, 0);

            // Convert to data URL
            resolve(canvas.toDataURL('image/png'));
        };
        img.onerror = () => {
            reject(new Error('Failed to load image'));
        };
        img.src = imageDataUrl;
    });
}

function applySharpen(imageData, width, height) {
    const data = imageData.data;
    const output = new ImageData(width, height);
    const outData = output.data;

    // Sharpen kernel
    const kernel = [
        0, -1, 0,
        -1, 5, -1,
        0, -1, 0
    ];

    for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
            for (let c = 0; c < 3; c++) {
                let sum = 0;
                for (let ky = -1; ky <= 1; ky++) {
                    for (let kx = -1; kx <= 1; kx++) {
                        const idx = ((y + ky) * width + (x + kx)) * 4 + c;
                        const kernelIdx = (ky + 1) * 3 + (kx + 1);
                        sum += data[idx] * kernel[kernelIdx];
                    }
                }
                const idx = (y * width + x) * 4 + c;
                outData[idx] = Math.min(255, Math.max(0, sum));
            }
            // Copy alpha
            const idx = (y * width + x) * 4;
            outData[idx + 3] = data[idx + 3];
        }
    }

    return output;
}

function showProcessing() {
    appState.isProcessing = true;
    elements.uploadPanel.style.display = 'none';
    elements.processingPanel.style.display = 'block';
    elements.resultsPanel.style.display = 'none';
}

function hideProcessing() {
    appState.isProcessing = false;
    elements.processingPanel.style.display = 'none';
}

function showResults() {
    hideProcessing();
    elements.uploadPanel.style.display = 'none';
    elements.resultsPanel.style.display = 'block';

    // Set all image sources
    elements.originalImage.src = appState.originalImage;
    elements.enhancedImage.src = appState.enhancedImage;
    elements.originalImageComp.src = appState.originalImage;
    elements.enhancedImageComp.src = appState.enhancedImage;

    // Set default view
    switchView('original');
}

function switchView(mode) {
    appState.currentView = mode;

    // Update buttons
    elements.viewButtons.forEach(btn => {
        const isActive = btn.dataset.mode === mode;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', isActive);
    });

    // Update view containers
    elements.viewOriginal.classList.toggle('active', mode === 'original');
    elements.viewEnhanced.classList.toggle('active', mode === 'enhanced');
    elements.viewComparison.classList.toggle('active', mode === 'comparison');
}

function showError(message, showRetry = false) {
    elements.errorMessageText.textContent = message;
    elements.errorMessage.style.display = 'flex';
    elements.retryButton.style.display = showRetry ? 'inline-flex' : 'none';
}

function hideError() {
    elements.errorMessage.style.display = 'none';
    elements.errorMessageText.textContent = '';
}

function resetApp() {
    appState = {
        originalImage: null,
        enhancedImage: null,
        currentView: 'original',
        isProcessing: false
    };

    elements.uploadPanel.style.display = 'block';
    elements.processingPanel.style.display = 'none';
    elements.resultsPanel.style.display = 'none';
    elements.fileInput.value = '';
    hideError();
}

// Expose for testing
window.appState = appState;
window.testConfig = {};
