const root = document.getElementById('viewer-root');
const statusBlock = document.querySelector('.status');
const statusText = document.getElementById('status-indicator');
const simulateButton = document.getElementById('simulate-enhance');
const failureButton = document.getElementById('simulate-failure');
const retryButton = document.getElementById('retry-enhance');
const metaState = document.getElementById('meta-state');
const abOverlay = document.getElementById('ab-overlay');
const abRange = document.getElementById('ab-range');
const abHandle = document.getElementById('ab-handle');
const abStack = document.getElementById('ab-stack');
const originalWrapper = document.getElementById('original-wrapper');
const enhancedWrapper = document.getElementById('enhanced-wrapper');

const wrappers = [originalWrapper, enhancedWrapper];
const viewport = {
  scale: 1,
  offsetX: 0,
  offsetY: 0,
  isDragging: false,
  lastX: 0,
  lastY: 0
};
let sliderValue = 50;
let enhancementTimeout;
let enhancementState = 'idle';

function updateLayoutMode() {
  const mode = window.innerWidth < 900 ? 'mobile' : 'desktop';
  root.setAttribute('data-layout-mode', mode);
}

function setStatus(text, state) {
  statusText.textContent = text;
  if (state === 'loading') {
    statusBlock.classList.add('loading');
  } else {
    statusBlock.classList.remove('loading');
  }
}

function setControlState(disabled) {
  simulateButton.disabled = disabled;
  failureButton.disabled = disabled;
  abRange.disabled = disabled;
  abHandle.setAttribute('aria-disabled', String(disabled));
}

function updateMetadata(value) {
  metaState.textContent = value;
}

function updateAB(value) {
  sliderValue = value;
  abOverlay.style.width = `${value}%`;
  abHandle.style.left = `${value}%`;
  abHandle.setAttribute('aria-valuenow', String(value));
}

function applyTransform() {
  const transform = `scale(${viewport.scale}) translate(${viewport.offsetX}px, ${viewport.offsetY}px)`;
  wrappers.forEach((wrapper) => {
    if (wrapper) {
      wrapper.style.transform = transform;
    }
  });
  if (abStack) {
    abStack.style.transform = transform;
  }
}

function emitEnhancement(success) {
  clearTimeout(enhancementTimeout);
  enhancementState = 'pending';
  setControlState(true);
  setStatus('Enhancement in progress...', 'loading');
  updateMetadata('Processing');
  abOverlay.hidden = false;
  abOverlay.textContent = '';
  enhancementTimeout = setTimeout(() => {
    if (success) {
      enhancementState = 'success';
      setControlState(false);
      setStatus('Enhanced asset ready', 'ready');
      updateMetadata('Completed');
      abOverlay.hidden = true;
      retryButton.hidden = true;
    } else {
      enhancementState = 'failure';
      setControlState(false);
      setStatus('Enhancement failed', 'error');
      updateMetadata('Failed');
      abOverlay.hidden = false;
      abOverlay.innerHTML = '<p><strong>AI enhancement failed.</strong> Please retry.</p>';
      retryButton.hidden = false;
    }
  }, 2400);
}

function handleKeyNavigation(event) {
  if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
    return;
  }
  event.preventDefault();
  const delta = event.shiftKey ? 10 : 5;
  if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
    updateAB(Math.min(100, sliderValue + delta));
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
    updateAB(Math.max(0, sliderValue - delta));
  }
}

function startDrag(event) {
  viewport.isDragging = true;
  viewport.lastX = event.clientX;
  viewport.lastY = event.clientY;
  event.target.setPointerCapture(event.pointerId);
}

function drag(event) {
  if (!viewport.isDragging) {
    return;
  }
  const deltaX = (event.clientX - viewport.lastX) / viewport.scale;
  const deltaY = (event.clientY - viewport.lastY) / viewport.scale;
  viewport.offsetX += deltaX;
  viewport.offsetY += deltaY;
  viewport.lastX = event.clientX;
  viewport.lastY = event.clientY;
  applyTransform();
}

function endDrag(event) {
  viewport.isDragging = false;
  if (event.currentTarget && event.currentTarget.hasPointerCapture) {
    event.currentTarget.releasePointerCapture(event.pointerId);
  }
}

function setupZoomPan(container) {
  container.addEventListener('wheel', (event) => {
    event.preventDefault();
    const delta = -event.deltaY * 0.002;
    viewport.scale = Math.min(3, Math.max(0.65, viewport.scale + delta));
    applyTransform();
  });
  container.addEventListener('pointerdown', (event) => {
    if (abHandle && abHandle.contains(event.target)) {
      return;
    }
    startDrag(event);
  });
  container.addEventListener('pointermove', drag);
  container.addEventListener('pointerup', endDrag);
  container.addEventListener('pointerleave', endDrag);
}

abRange.addEventListener('input', (event) => {
  updateAB(Number(event.target.value));
});

abHandle.addEventListener('keydown', handleKeyNavigation);

let sliderDragging = false;

function updateSliderFromPointer(event) {
  const stackRect = abStack.getBoundingClientRect();
  const offsetX = Math.max(0, Math.min(stackRect.width, event.clientX - stackRect.left));
  updateAB(Math.round((offsetX / stackRect.width) * 100));
}

abHandle.addEventListener('pointerdown', (event) => {
  event.preventDefault();
  sliderDragging = true;
  abHandle.setPointerCapture(event.pointerId);
  updateSliderFromPointer(event);
});

document.addEventListener('pointermove', (event) => {
  if (sliderDragging) {
    updateSliderFromPointer(event);
  }
});

document.addEventListener('pointerup', (event) => {
  if (sliderDragging) {
    sliderDragging = false;
    if (abHandle.hasPointerCapture(event.pointerId)) {
      abHandle.releasePointerCapture(event.pointerId);
    }
  }
});

simulateButton.addEventListener('click', () => emitEnhancement(true));
failureButton.addEventListener('click', () => emitEnhancement(false));
retryButton.addEventListener('click', () => emitEnhancement(true));

window.addEventListener('resize', updateLayoutMode);
updateLayoutMode();
updateAB(sliderValue);
applyTransform();
setupZoomPan(abStack);
wrappers.forEach((wrapper) => {
  if (wrapper) {
    setupZoomPan(wrapper);
  }
});
setControlState(false);
