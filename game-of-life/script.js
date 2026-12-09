// Game of Life - Interactive implementation
// Core Conway logic + canvas rendering + simulation controls.
// Vanilla JavaScript (ES6+), no external UI frameworks, no build step.

// =====================================================================
// Core logic (Conway's rules) — unchanged from GOL-002
// =====================================================================

// Create a 2D boolean grid with all cells dead (false)
function createGrid(width, height) {
  const grid = [];
  for (let y = 0; y < height; y++) {
    const row = [];
    for (let x = 0; x < width; x++) {
      row.push(false);
    }
    grid.push(row);
  }
  return grid;
}

// Count live neighbors for cell at (x, y) with edge handling
function countNeighbors(grid, x, y) {
  const height = grid.length;
  const width = height > 0 ? grid[0].length : 0;
  let count = 0;

  // Check all 8 neighboring positions
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      // Skip the cell itself
      if (dx === 0 && dy === 0) continue;

      const nx = x + dx;
      const ny = y + dy;

      // Check bounds
      if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
        if (grid[ny][nx]) {
          count++;
        }
      }
    }
  }
  return count;
}

// Compute next generation using Conway's rules (immutable)
function nextGeneration(grid) {
  const height = grid.length;
  const width = height > 0 ? grid[0].length : 0;
  const newGrid = createGrid(width, height);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const neighbors = countNeighbors(grid, x, y);
      const isAlive = grid[y][x];

      // Conway's rules
      if (isAlive) {
        // Survival: 2 or 3 neighbors
        newGrid[y][x] = neighbors === 2 || neighbors === 3;
      } else {
        // Birth: exactly 3 neighbors
        newGrid[y][x] = neighbors === 3;
      }
    }
  }
  return newGrid;
}

// =====================================================================
// Grid helpers (pure functions)
// =====================================================================

// Deep copy a grid (immutable generations)
function cloneGrid(grid) {
  return grid.map(row => row.slice());
}

// Return a new grid with the cell at (row, col) toggled
function toggleCell(grid, row, col) {
  const newGrid = cloneGrid(grid);
  const height = newGrid.length;
  const width = height > 0 ? newGrid[0].length : 0;
  if (row >= 0 && row < height && col >= 0 && col < width) {
    newGrid[row][col] = !newGrid[row][col];
  }
  return newGrid;
}

// Allowed grid dimension bounds
const MIN_DIM = 5;
const MAX_DIM = 100;

// Parse and clamp a dimension to [MIN_DIM, MAX_DIM]; null if not a number
function clampDimension(value) {
  const num = parseInt(value, 10);
  if (isNaN(num)) return null;
  return Math.min(MAX_DIM, Math.max(MIN_DIM, num));
}

// =====================================================================
// Preset patterns
// =====================================================================

// Each pattern is a list of [row, col] offsets within its bounding box.
const PATTERNS = {
  glider: [
    [0, 1],
    [1, 2],
    [2, 0],
    [2, 1],
    [2, 2],
  ],
  blinker: [
    [0, 0],
    [0, 1],
    [0, 2],
  ],
};

// Return the cells of a named pattern, or null if unknown
function getPattern(name) {
  return PATTERNS[name] || null;
}

// Compute the [startRow, startCol] that centers a pattern on a grid
function centerPlacement(gridWidth, gridHeight, cells) {
  let maxRow = 0;
  let maxCol = 0;
  for (const [r, c] of cells) {
    if (r > maxRow) maxRow = r;
    if (c > maxCol) maxCol = c;
  }
  const startRow = Math.floor((gridHeight - (maxRow + 1)) / 2);
  const startCol = Math.floor((gridWidth - (maxCol + 1)) / 2);
  return [Math.max(0, startRow), Math.max(0, startCol)];
}

// Return a new grid with the pattern placed at (startRow, startCol)
function placePattern(grid, cells, startRow, startCol) {
  const newGrid = cloneGrid(grid);
  const height = newGrid.length;
  const width = height > 0 ? newGrid[0].length : 0;
  for (const [r, c] of cells) {
    const row = startRow + r;
    const col = startCol + c;
    if (row >= 0 && row < height && col >= 0 && col < width) {
      newGrid[row][col] = true;
    }
  }
  return newGrid;
}

// =====================================================================
// Game state
// =====================================================================

const DEFAULT_WIDTH = 40;
const DEFAULT_HEIGHT = 30;
const DEFAULT_SPEED = 10; // generations per second
const CELL_SIZE = 15; // pixels per cell

const gameState = {
  grid: createGrid(DEFAULT_WIDTH, DEFAULT_HEIGHT),
  width: DEFAULT_WIDTH,
  height: DEFAULT_HEIGHT,
  running: false,
  seed: null, // clone of the grid at the last Start (for Reset)
  speed: DEFAULT_SPEED,
  timerId: null,
  cellSize: CELL_SIZE,
  statusMessage: '', // transient UI feedback (pattern placement, ignored clicks)
};

// Reset the game state to defaults (used by tests and after dimension changes)
function resetGameState() {
  if (gameState.timerId !== null) {
    clearInterval(gameState.timerId);
    gameState.timerId = null;
  }
  gameState.width = DEFAULT_WIDTH;
  gameState.height = DEFAULT_HEIGHT;
  gameState.grid = createGrid(DEFAULT_WIDTH, DEFAULT_HEIGHT);
  gameState.running = false;
  gameState.seed = null;
  gameState.speed = DEFAULT_SPEED;
  gameState.statusMessage = '';
}

// Update the transient status message and mirror it into #status-message
function setStatusMessage(message) {
  gameState.statusMessage = message;
  const statusElement = document.getElementById('status-message');
  if (statusElement) statusElement.textContent = message;
}

// =====================================================================
// Rendering
// =====================================================================

// Draw the grid onto a 2D canvas context (extracted for testability).
function drawGrid(ctx, grid, cellSize) {
  const height = grid.length;
  const width = height > 0 ? grid[0].length : 0;

  // Clear background
  ctx.fillStyle = '#f8f9fa';
  ctx.fillRect(0, 0, width * cellSize, height * cellSize);

  // Draw live cells
  ctx.fillStyle = '#2c3e50';
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (grid[y][x]) {
        ctx.fillRect(x * cellSize, y * cellSize, cellSize - 1, cellSize - 1);
      }
    }
  }

  // Draw grid lines
  ctx.strokeStyle = '#dee2e6';
  ctx.lineWidth = 1;
  for (let x = 0; x <= width; x++) {
    ctx.beginPath();
    ctx.moveTo(x * cellSize, 0);
    ctx.lineTo(x * cellSize, height * cellSize);
    ctx.stroke();
  }
  for (let y = 0; y <= height; y++) {
    ctx.beginPath();
    ctx.moveTo(0, y * cellSize);
    ctx.lineTo(width * cellSize, y * cellSize);
    ctx.stroke();
  }
}

// Draw the current grid onto the canvas. No-op when canvas/2d context is
// unavailable (e.g. jsdom, which does not implement canvas).
function render() {
  const canvas = document.getElementById('game-canvas');
  if (!canvas || typeof canvas.getContext !== 'function') return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const grid = gameState.grid;
  const height = grid.length;
  const width = height > 0 ? grid[0].length : 0;

  // Sync canvas pixel size with the grid
  canvas.width = width * gameState.cellSize;
  canvas.height = height * gameState.cellSize;

  drawGrid(ctx, grid, gameState.cellSize);
}

// =====================================================================
// Simulation controls
// =====================================================================

// Advance exactly one generation and re-render
function stepOnce() {
  gameState.grid = nextGeneration(gameState.grid);
  render();
}

// (Re)schedule the simulation loop at the current speed
function scheduleLoop() {
  if (gameState.timerId !== null) {
    clearInterval(gameState.timerId);
  }
  const intervalMs = 1000 / gameState.speed;
  gameState.timerId = setInterval(stepOnce, intervalMs);
}

// Start the simulation: capture the seed and begin the loop
function startSimulation() {
  if (gameState.running) return;
  gameState.running = true;
  gameState.seed = cloneGrid(gameState.grid);
  scheduleLoop();
}

// Pause the simulation: stop the loop
function pauseSimulation() {
  if (!gameState.running) return;
  gameState.running = false;
  if (gameState.timerId !== null) {
    clearInterval(gameState.timerId);
    gameState.timerId = null;
  }
}

// Reset: restore the last seed, or clear to an empty grid if none
function resetSimulation() {
  pauseSimulation();
  if (gameState.seed !== null) {
    gameState.grid = cloneGrid(gameState.seed);
  } else {
    gameState.grid = createGrid(gameState.width, gameState.height);
  }
  render();
}

// Advance one generation manually (only when not running)
function nextGenerationStep() {
  if (gameState.running) return;
  stepOnce();
}

// Update the simulation speed; applies immediately if running
function setSpeed(value) {
  const num = parseInt(value, 10);
  if (isNaN(num)) return;
  gameState.speed = Math.min(30, Math.max(1, num));
  if (gameState.running) {
    scheduleLoop();
  }
}

// Change grid dimensions: clamp, reset grid and seed, re-render
function setDimensions(widthValue, heightValue) {
  const width = clampDimension(widthValue);
  const height = clampDimension(heightValue);
  if (width === null || height === null) return;
  pauseSimulation();
  gameState.width = width;
  gameState.height = height;
  gameState.grid = createGrid(width, height);
  gameState.seed = null; // dimension change clears the seed
  render();
}

// Seed a named pattern centered on the grid (only when not running).
// Seeding replaces the current grid so switching patterns never merges cells.
function seedPattern(name) {
  if (gameState.running) {
    setStatusMessage('Patterns can only be placed while the simulation is paused.');
    return;
  }
  const cells = getPattern(name);
  if (!cells) return;
  const [startRow, startCol] = centerPlacement(gameState.width, gameState.height, cells);
  gameState.grid = placePattern(
    createGrid(gameState.width, gameState.height),
    cells,
    startRow,
    startCol
  );
  setStatusMessage(
    `${name.charAt(0).toUpperCase() + name.slice(1)} placed at center — click Start Simulation or Next Generation.`
  );
  render();
}

// Toggle the cell under the pointer (only when not running).
// Accounts for CSS scaling of the canvas.
function onCanvasClick(event) {
  if (gameState.running) return;
  const canvas = event.currentTarget || event.target;
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const scaleX = rect.width !== 0 ? canvas.width / rect.width : 1;
  const scaleY = rect.height !== 0 ? canvas.height / rect.height : 1;
  const x = (event.clientX - rect.left) * scaleX;
  const y = (event.clientY - rect.top) * scaleY;
  const col = Math.floor(x / gameState.cellSize);
  const row = Math.floor(y / gameState.cellSize);
  gameState.grid = toggleCell(gameState.grid, row, col);
  render();
}

// =====================================================================
// Timestamp (existing behavior)
// =====================================================================

// Update timestamp in footer
function updateTimestamp() {
  const now = new Date();
  const timestampElement = document.getElementById('timestamp');
  if (timestampElement) {
    const formattedTime = now.toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      timeZoneName: 'short',
    });
    timestampElement.textContent = `Page loaded: ${formattedTime}`;
  }
}

// =====================================================================
// DOM wiring
// =====================================================================

// Attach all UI event listeners (each guarded for a missing element)
function setupEventListeners() {
  const btnStart = document.getElementById('btn-start');
  const btnPause = document.getElementById('btn-pause');
  const btnReset = document.getElementById('btn-reset');
  const btnNext = document.getElementById('btn-next');
  const inputWidth = document.getElementById('input-width');
  const inputHeight = document.getElementById('input-height');
  const inputSpeed = document.getElementById('input-speed');
  const speedLabel = document.getElementById('speed-label');
  const btnGlider = document.getElementById('btn-glider');
  const btnBlinker = document.getElementById('btn-blinker');
  const canvas = document.getElementById('game-canvas');

  if (btnStart) btnStart.addEventListener('click', startSimulation);
  if (btnPause) btnPause.addEventListener('click', pauseSimulation);
  if (btnReset) btnReset.addEventListener('click', resetSimulation);
  if (btnNext) btnNext.addEventListener('click', nextGenerationStep);

  if (inputWidth) {
    inputWidth.addEventListener('change', () => {
      const h = inputHeight ? inputHeight.value : gameState.height;
      setDimensions(inputWidth.value, h);
      inputWidth.value = String(gameState.width);
      if (inputHeight) inputHeight.value = String(gameState.height);
    });
  }
  if (inputHeight) {
    inputHeight.addEventListener('change', () => {
      const w = inputWidth ? inputWidth.value : gameState.width;
      setDimensions(w, inputHeight.value);
      inputHeight.value = String(gameState.height);
      if (inputWidth) inputWidth.value = String(gameState.width);
    });
  }
  if (inputSpeed) {
    inputSpeed.addEventListener('input', () => {
      setSpeed(inputSpeed.value);
      if (speedLabel) speedLabel.textContent = `${gameState.speed} gen/s`;
    });
  }

  if (btnGlider) btnGlider.addEventListener('click', () => seedPattern('glider'));
  if (btnBlinker) btnBlinker.addEventListener('click', () => seedPattern('blinker'));
  if (canvas) canvas.addEventListener('click', onCanvasClick);
}

// Initialize the application
function init() {
  updateTimestamp();
  setupEventListeners();
  render();
}

// Run initialization when DOM is loaded
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}

// Export for testing (CommonJS) and browser global usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    // Core logic
    createGrid,
    countNeighbors,
    nextGeneration,
    // Pure helpers
    cloneGrid,
    toggleCell,
    clampDimension,
    getPattern,
    centerPlacement,
    placePattern,
    MIN_DIM,
    MAX_DIM,
    PATTERNS,
    // State
    gameState,
    resetGameState,
    // Controls
    stepOnce,
    startSimulation,
    pauseSimulation,
    resetSimulation,
    nextGenerationStep,
    setSpeed,
    setDimensions,
    seedPattern,
    onCanvasClick,
    render,
    drawGrid,
    updateTimestamp,
    setStatusMessage,
  };
}
