// Test file for Game of Life project
const {
  updateTimestamp,
  createGrid,
  countNeighbors,
  nextGeneration,
  cloneGrid,
  toggleCell,
  clampDimension,
  getPattern,
  centerPlacement,
  placePattern,
  drawGrid,
  gameState,
  resetGameState,
  startSimulation,
  pauseSimulation,
  resetSimulation,
  nextGenerationStep,
  stepOnce,
  setSpeed,
  setDimensions,
  seedPattern,
  onCanvasClick,
  render,
  setStatusMessage,
} = require('../script.js');

describe('Game of Life utilities', () => {
  describe('updateTimestamp', () => {
    beforeEach(() => {
      // Mock DOM element
      document.body.innerHTML = '<div id="timestamp"></div>';
    });

    it('should update timestamp element if it exists', () => {
      const timestampElement = document.getElementById('timestamp');
      updateTimestamp();
      expect(timestampElement.textContent).toContain('Page loaded:');
    });

    it('should not throw error if timestamp element does not exist', () => {
      document.body.innerHTML = '';
      expect(() => updateTimestamp()).not.toThrow();
    });
  });

  describe('createGrid', () => {
    it('should create a grid with correct dimensions', () => {
      const grid = createGrid(3, 4);
      expect(grid).toHaveLength(4); // height
      expect(grid[0]).toHaveLength(3); // width
      expect(grid[1]).toHaveLength(3);
      expect(grid[2]).toHaveLength(3);
      expect(grid[3]).toHaveLength(3);
    });

    it('should initialize all cells as dead (false)', () => {
      const grid = createGrid(2, 2);
      expect(grid[0][0]).toBe(false);
      expect(grid[0][1]).toBe(false);
      expect(grid[1][0]).toBe(false);
      expect(grid[1][1]).toBe(false);
    });

    it('should handle 1x1 grid', () => {
      const grid = createGrid(1, 1);
      expect(grid).toHaveLength(1);
      expect(grid[0]).toHaveLength(1);
      expect(grid[0][0]).toBe(false);
    });

    it('should handle zero dimensions (empty grid)', () => {
      const grid = createGrid(0, 0);
      expect(grid).toHaveLength(0);
    });
  });

  describe('countNeighbors', () => {
    // Test grid: 3x3 with center alive
    const grid3x3 = [
      [false, false, false],
      [false, true, false],
      [false, false, false],
    ];

    it('should count 0 neighbors for isolated cell', () => {
      expect(countNeighbors(grid3x3, 1, 1)).toBe(0);
    });

    it('should count neighbors in all 8 directions', () => {
      const grid = [
        [true, true, true],
        [true, false, true],
        [true, true, true],
      ];
      expect(countNeighbors(grid, 1, 1)).toBe(8);
    });

    it('should handle edges (fewer neighbors)', () => {
      // Top-left corner
      expect(countNeighbors(grid3x3, 0, 0)).toBe(1); // only cell (1,1) is alive
      // Top edge
      expect(countNeighbors(grid3x3, 1, 0)).toBe(1);
      // Right edge
      expect(countNeighbors(grid3x3, 2, 1)).toBe(1);
    });

    it('should count diagonal neighbors', () => {
      const grid = [
        [true, false, false],
        [false, false, false],
        [false, false, true],
      ];
      expect(countNeighbors(grid, 1, 1)).toBe(2); // both diagonals
    });

    it('should handle 1x1 grid (no neighbors)', () => {
      const grid = [[true]];
      expect(countNeighbors(grid, 0, 0)).toBe(0);
    });

    it('should handle empty grid', () => {
      const grid = [];
      expect(countNeighbors(grid, 0, 0)).toBe(0);
    });
  });

  describe('nextGeneration', () => {
    it('should create a new grid (immutable)', () => {
      const grid = createGrid(3, 3);
      const next = nextGeneration(grid);
      expect(next).not.toBe(grid); // different reference
      expect(next).toHaveLength(3);
      expect(next[0]).toHaveLength(3);
    });

    it('should apply underpopulation rule (live cell with <2 neighbors dies)', () => {
      // Single live cell in center
      const grid = [
        [false, false, false],
        [false, true, false],
        [false, false, false],
      ];
      const next = nextGeneration(grid);
      expect(next[1][1]).toBe(false); // dies
    });

    it('should apply survival rule (live cell with 2 or 3 neighbors lives)', () => {
      // Block pattern (2x2 alive) - each cell has 3 neighbors
      const grid = [
        [true, true],
        [true, true],
      ];
      const next = nextGeneration(grid);
      expect(next[0][0]).toBe(true);
      expect(next[0][1]).toBe(true);
      expect(next[1][0]).toBe(true);
      expect(next[1][1]).toBe(true);
    });

    it('should apply overpopulation rule (live cell with >3 neighbors dies)', () => {
      // Center cell with 4 neighbors
      const grid = [
        [true, true, true],
        [true, true, false],
        [false, false, false],
      ];
      const next = nextGeneration(grid);
      expect(next[1][1]).toBe(false); // dies (4 neighbors)
    });

    it('should apply birth rule (dead cell with exactly 3 neighbors becomes alive)', () => {
      // Blinker pattern vertical -> horizontal
      const grid = [
        [false, true, false],
        [false, true, false],
        [false, true, false],
      ];
      const next = nextGeneration(grid);
      // Should become horizontal line
      expect(next[1][0]).toBe(true);
      expect(next[1][1]).toBe(true);
      expect(next[1][2]).toBe(true);
    });

    it('should handle all dead grid (stays dead)', () => {
      const grid = createGrid(5, 5);
      const next = nextGeneration(grid);
      for (let y = 0; y < 5; y++) {
        for (let x = 0; x < 5; x++) {
          expect(next[y][x]).toBe(false);
        }
      }
    });

    it('should handle 1x1 grid (always dies)', () => {
      const grid = [[true]];
      const next = nextGeneration(grid);
      expect(next[0][0]).toBe(false);
    });

    it('should handle empty grid', () => {
      const grid = [];
      const next = nextGeneration(grid);
      expect(next).toEqual([]);
    });
  });

  describe('Edge case tests (Acceptance Criteria)', () => {
    it('should handle borders correctly', () => {
      const grid = createGrid(5, 5);
      // Set top row alive
      for (let x = 0; x < 5; x++) {
        grid[0][x] = true;
      }
      const next = nextGeneration(grid);
      // Corner cell (0,0) has only 1 live neighbor (right) → dies (underpopulation)
      expect(next[0][0]).toBe(false);
      // Edge cell (0,2) has 2 live neighbors (left and right) → survives
      expect(next[0][2]).toBe(true);
      // Edge cell (0,4) has only 1 live neighbor (left) → dies
      expect(next[0][4]).toBe(false);
    });

    it('should handle corners correctly', () => {
      const grid = createGrid(3, 3);
      grid[0][0] = true; // top-left corner
      const next = nextGeneration(grid);
      expect(next[0][0]).toBe(false); // dies (only 0 neighbors)
    });

    it('should maintain grid dimensions', () => {
      const grid = createGrid(7, 4);
      const next = nextGeneration(grid);
      expect(next).toHaveLength(4);
      expect(next[0]).toHaveLength(7);
    });
  });
});

describe('Interactive game (GOL-004)', () => {
  beforeEach(() => {
    // Clear the DOM so render() short-circuits (jsdom has no canvas support)
    document.body.innerHTML = '';
    resetGameState();
  });

  afterEach(() => {
    resetGameState();
    jest.useRealTimers();
  });

  describe('cloneGrid', () => {
    it('should create a deep copy independent of the original', () => {
      const grid = [
        [true, false],
        [false, true],
      ];
      const copy = cloneGrid(grid);
      expect(copy).toEqual(grid);
      expect(copy).not.toBe(grid);
      copy[0][0] = false;
      expect(grid[0][0]).toBe(true);
    });
  });

  describe('toggleCell', () => {
    it('should toggle a dead cell to alive without mutating the original', () => {
      const grid = createGrid(3, 3);
      const next = toggleCell(grid, 1, 1);
      expect(next[1][1]).toBe(true);
      expect(grid[1][1]).toBe(false);
    });

    it('should toggle an alive cell to dead', () => {
      const grid = [[true]];
      const next = toggleCell(grid, 0, 0);
      expect(next[0][0]).toBe(false);
    });

    it('should ignore out-of-bounds coordinates', () => {
      const grid = createGrid(3, 3);
      const next = toggleCell(grid, 5, 5);
      expect(next).toEqual(grid);
    });
  });

  describe('clampDimension', () => {
    it('should clamp values below the minimum', () => {
      expect(clampDimension(1)).toBe(5);
    });

    it('should clamp values above the maximum', () => {
      expect(clampDimension(200)).toBe(100);
    });

    it('should keep values within bounds', () => {
      expect(clampDimension(40)).toBe(40);
    });

    it('should return null for non-numeric input', () => {
      expect(clampDimension('abc')).toBeNull();
    });
  });

  describe('getPattern', () => {
    it('should return the glider pattern', () => {
      expect(getPattern('glider')).toEqual([
        [0, 1],
        [1, 2],
        [2, 0],
        [2, 1],
        [2, 2],
      ]);
    });

    it('should return the blinker pattern', () => {
      expect(getPattern('blinker')).toEqual([
        [0, 0],
        [0, 1],
        [0, 2],
      ]);
    });

    it('should return null for an unknown pattern', () => {
      expect(getPattern('nonexistent')).toBeNull();
    });
  });

  describe('centerPlacement', () => {
    it('should center a 3x3 pattern on a larger grid', () => {
      const cells = [
        [0, 0],
        [0, 2],
        [2, 0],
        [2, 1],
        [2, 2],
      ];
      const [startRow, startCol] = centerPlacement(10, 10, cells);
      expect(startRow).toBe(3);
      expect(startCol).toBe(3);
    });

    it('should not produce negative offsets on a small grid', () => {
      const cells = [
        [0, 0],
        [0, 1],
        [0, 2],
      ];
      const [startRow, startCol] = centerPlacement(5, 5, cells);
      expect(startRow).toBeGreaterThanOrEqual(0);
      expect(startCol).toBeGreaterThanOrEqual(0);
    });
  });

  describe('placePattern', () => {
    it('should place the pattern cells on the grid', () => {
      const grid = createGrid(10, 10);
      const cells = [
        [0, 0],
        [0, 1],
        [0, 2],
      ];
      const next = placePattern(grid, cells, 2, 3);
      expect(next[2][3]).toBe(true);
      expect(next[2][4]).toBe(true);
      expect(next[2][5]).toBe(true);
      expect(next[3][3]).toBe(false);
    });

    it('should not mutate the original grid', () => {
      const grid = createGrid(10, 10);
      placePattern(grid, [[0, 0]], 0, 0);
      expect(grid[0][0]).toBe(false);
    });
  });

  describe('drawGrid', () => {
    it('should paint the background, live cells, and grid lines', () => {
      const counters = { fillRect: 0, stroke: 0 };
      const fakeCtx = {
        fillStyle: '',
        strokeStyle: '',
        lineWidth: 0,
        fillRect: () => {
          counters.fillRect += 1;
        },
        beginPath: () => {},
        moveTo: () => {},
        lineTo: () => {},
        stroke: () => {
          counters.stroke += 1;
        },
      };
      const grid = [
        [true, false],
        [false, true],
      ];
      drawGrid(fakeCtx, grid, 10);
      // 1 background + 2 live cells
      expect(counters.fillRect).toBe(3);
      // (width+1) vertical + (height+1) horizontal grid lines
      expect(counters.stroke).toBe(6);
    });
  });

  describe('setDimensions', () => {
    it('should change the grid dimensions', () => {
      setDimensions(20, 15);
      expect(gameState.width).toBe(20);
      expect(gameState.height).toBe(15);
      expect(gameState.grid).toHaveLength(15);
      expect(gameState.grid[0]).toHaveLength(20);
    });

    it('should clamp dimensions to the allowed bounds', () => {
      setDimensions(1, 200);
      expect(gameState.width).toBe(5);
      expect(gameState.height).toBe(100);
    });

    it('should clear the seed', () => {
      seedPattern('blinker');
      startSimulation();
      expect(gameState.seed).not.toBeNull();
      setDimensions(25, 25);
      expect(gameState.seed).toBeNull();
    });

    it('should ignore invalid dimensions', () => {
      setDimensions('abc', 20);
      expect(gameState.width).toBe(40);
    });
  });

  describe('seedPattern', () => {
    const countLive = grid => grid.reduce((sum, row) => sum + row.filter(Boolean).length, 0);

    it('should place a glider (5 live cells) on the grid', () => {
      seedPattern('glider');
      expect(countLive(gameState.grid)).toBe(5);
    });

    it('should replace the grid so seeding a pattern never merges cells', () => {
      // Hand-drawn cells far from the center
      toggleCell(gameState.grid, 0, 0);
      toggleCell(gameState.grid, 29, 39);
      seedPattern('glider');
      expect(countLive(gameState.grid)).toBe(5);
      expect(gameState.grid[0][0]).toBe(false);
      expect(gameState.grid[29][39]).toBe(false);
    });

    it('should replace the grid when switching between patterns', () => {
      seedPattern('glider');
      seedPattern('blinker');
      expect(countLive(gameState.grid)).toBe(3);
    });

    it('should not seed while the simulation is running', () => {
      startSimulation();
      seedPattern('glider');
      expect(countLive(gameState.grid)).toBe(0);
    });

    it('should ignore an unknown pattern', () => {
      seedPattern('nonexistent');
      expect(countLive(gameState.grid)).toBe(0);
    });
  });

  describe('setStatusMessage', () => {
    it('should store the message in game state', () => {
      setStatusMessage('Glider placed at center');
      expect(gameState.statusMessage).toBe('Glider placed at center');
    });

    it('should mirror the message into #status-message when present', () => {
      document.body.innerHTML = '<p id="status-message"></p>';
      setStatusMessage('Blinker placed at center');
      expect(document.getElementById('status-message').textContent).toBe(
        'Blinker placed at center'
      );
    });

    it('should not throw when #status-message is absent', () => {
      document.body.innerHTML = '';
      expect(() => setStatusMessage('ignored')).not.toThrow();
    });
  });

  describe('simulation controls', () => {
    it('startSimulation should set running and capture the seed', () => {
      seedPattern('blinker');
      const gridBefore = cloneGrid(gameState.grid);
      startSimulation();
      expect(gameState.running).toBe(true);
      expect(gameState.seed).toEqual(gridBefore);
    });

    it('pauseSimulation should stop the simulation and clear the timer', () => {
      startSimulation();
      pauseSimulation();
      expect(gameState.running).toBe(false);
      expect(gameState.timerId).toBeNull();
    });

    it('stepOnce should advance one generation', () => {
      seedPattern('blinker');
      const before = cloneGrid(gameState.grid);
      stepOnce();
      expect(gameState.grid).not.toEqual(before);
    });

    it('nextGenerationStep should advance when not running', () => {
      seedPattern('blinker');
      const before = cloneGrid(gameState.grid);
      nextGenerationStep();
      expect(gameState.grid).not.toEqual(before);
    });

    it('nextGenerationStep should do nothing while running', () => {
      seedPattern('blinker');
      startSimulation();
      const gridAtStart = cloneGrid(gameState.grid);
      nextGenerationStep();
      expect(gameState.grid).toEqual(gridAtStart);
    });

    it('resetSimulation should restore the last seed', () => {
      seedPattern('blinker');
      startSimulation();
      stepOnce();
      expect(gameState.grid).not.toEqual(gameState.seed);
      resetSimulation();
      expect(gameState.grid).toEqual(gameState.seed);
    });

    it('resetSimulation should clear to empty when no seed exists', () => {
      seedPattern('blinker');
      resetSimulation();
      const live = gameState.grid.reduce((sum, row) => sum + row.filter(Boolean).length, 0);
      expect(live).toBe(0);
    });

    it('setSpeed should clamp the speed to [1, 30]', () => {
      setSpeed(100);
      expect(gameState.speed).toBe(30);
      setSpeed(0);
      expect(gameState.speed).toBe(1);
      setSpeed(15);
      expect(gameState.speed).toBe(15);
    });
  });

  describe('game loop (fake timers)', () => {
    it('should advance generations on the timer', () => {
      jest.useFakeTimers();
      seedPattern('glider');
      startSimulation();
      const gridAtStart = cloneGrid(gameState.grid);
      // speed 10 => 100ms interval => at least one generation elapses
      jest.advanceTimersByTime(100);
      expect(gameState.grid).not.toEqual(gridAtStart);
    });
  });

  describe('onCanvasClick', () => {
    const fakeCanvas = {
      width: 600,
      height: 450,
      getBoundingClientRect: () => ({ left: 0, top: 0, width: 600, height: 450 }),
    };

    it('should toggle the cell under the pointer', () => {
      // cellSize 15 => col = floor(16/15) = 1, row = floor(31/15) = 2
      onCanvasClick({ currentTarget: fakeCanvas, clientX: 16, clientY: 31 });
      expect(gameState.grid[2][1]).toBe(true);
    });

    it('should not toggle while the simulation is running', () => {
      startSimulation();
      onCanvasClick({ currentTarget: fakeCanvas, clientX: 16, clientY: 31 });
      expect(gameState.grid[2][1]).toBe(false);
    });
  });

  describe('render', () => {
    it('should not throw when the canvas element is absent', () => {
      document.body.innerHTML = '';
      expect(() => render()).not.toThrow();
    });
  });
});
