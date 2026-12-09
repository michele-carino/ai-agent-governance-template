const { test, expect } = require('@playwright/test');

const CELL_SIZE = 15;

// Sample the center pixel of cell (row, col) on #game-canvas to check if alive (#2c3e50)
async function isCellAlive(page, row, col, cellSize = CELL_SIZE) {
  return page.evaluate(
    ({ r, c, size }) => {
      const canvas = document.getElementById('game-canvas');
      const ctx = canvas.getContext('2d');
      const px = c * size + Math.floor(size / 2);
      const py = r * size + Math.floor(size / 2);
      const [red, green, blue] = ctx.getImageData(px, py, 1, 1).data;
      // Live cell color is #2c3e50 => (44, 62, 80)
      return red === 44 && green === 62 && blue === 80;
    },
    { r: row, c: col, size: cellSize }
  );
}

// Return sorted list of [row, col] for all live cells rendered on #game-canvas
async function getLiveCells(page, width = 40, height = 30, cellSize = CELL_SIZE) {
  return page.evaluate(
    ({ w, h, size }) => {
      const canvas = document.getElementById('game-canvas');
      const ctx = canvas.getContext('2d');
      const live = [];
      for (let r = 0; r < h; r++) {
        for (let c = 0; c < w; c++) {
          const px = c * size + Math.floor(size / 2);
          const py = r * size + Math.floor(size / 2);
          const [red, green, blue] = ctx.getImageData(px, py, 1, 1).data;
          if (red === 44 && green === 62 && blue === 80) {
            live.push([r, c]);
          }
        }
      }
      return live;
    },
    { w: width, h: height, size: cellSize }
  );
}

// Click the visual center of cell (row, col), accounting for CSS scaling of #game-canvas
async function clickCell(page, row, col, gridWidth = 40, gridHeight = 30) {
  const canvas = page.locator('#game-canvas');
  const box = await canvas.boundingBox();
  expect(box).not.toBeNull();
  const x = box.x + ((col + 0.5) / gridWidth) * box.width;
  const y = box.y + ((row + 0.5) / gridHeight) * box.height;
  await page.mouse.click(x, y);
}

// Merge V8 JS coverage ranges for script.js into a boolean byte map
function mergeV8Coverage(entries, state) {
  for (const entry of entries) {
    if (!entry.url || !entry.url.endsWith('/script.js')) continue;
    const len = entry.source.length;
    if (!state.covered) {
      state.sourceLength = len;
      state.covered = new Uint8Array(len);
    }

    const ranges = [];
    for (const fn of entry.functions) {
      for (const range of fn.ranges) {
        ranges.push(range);
      }
    }

    // Sort outermost ranges first so inner count=0 ranges accurately carve out uncovered blocks
    ranges.sort((a, b) => {
      const spanDiff = b.endOffset - b.startOffset - (a.endOffset - a.startOffset);
      if (spanDiff !== 0) return spanDiff;
      if (a.startOffset !== b.startOffset) return a.startOffset - b.startOffset;
      return a.count - b.count;
    });

    const localCovered = new Uint8Array(len);
    for (const r of ranges) {
      const val = r.count > 0 ? 1 : 0;
      const start = Math.max(0, r.startOffset);
      const end = Math.min(len, r.endOffset);
      for (let i = start; i < end; i++) {
        localCovered[i] = val;
      }
    }

    for (let i = 0; i < len; i++) {
      if (localCovered[i]) state.covered[i] = 1;
    }
  }
}

test.describe("Conway's Game of Life Live E2E Suite", () => {
  const coverageState = { sourceLength: 0, covered: null };
  let consoleErrors = [];
  let pageErrors = [];
  let failedLocalRequests = [];

  test.beforeEach(async ({ page }) => {
    consoleErrors = [];
    pageErrors = [];
    failedLocalRequests = [];

    page.on('console', msg => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });
    page.on('pageerror', err => {
      pageErrors.push(err.message);
    });
    page.on('requestfailed', req => {
      const url = req.url();
      if (url.includes('js-serve') || url.includes('127.0.0.1') || url.includes('localhost')) {
        failedLocalRequests.push(`${req.method()} ${url}: ${req.failure()?.errorText}`);
      }
    });
    page.on('response', res => {
      const url = res.url();
      if (
        (url.includes('js-serve') || url.includes('127.0.0.1') || url.includes('localhost')) &&
        res.status() >= 400
      ) {
        failedLocalRequests.push(`${res.status()} ${url}`);
      }
    });

    await page.coverage.startJSCoverage({ resetOnNavigation: false });
  });

  test.afterEach(async ({ page }) => {
    const entries = await page.coverage.stopJSCoverage();
    mergeV8Coverage(entries, coverageState);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(failedLocalRequests).toEqual([]);
  });

  test.afterAll(() => {
    expect(coverageState.sourceLength).toBeGreaterThan(0);
    let coveredBytes = 0;
    for (let i = 0; i < coverageState.sourceLength; i++) {
      if (coverageState.covered[i]) coveredBytes++;
    }
    const pct = (coveredBytes / coverageState.sourceLength) * 100;
    console.log(
      `Live E2E V8 JS coverage for script.js: ${pct.toFixed(2)}% (${coveredBytes}/${coverageState.sourceLength} bytes)`
    );
    expect(pct).toBeGreaterThanOrEqual(80);
  });

  test('T01-T04: initial load, metadata, default controls, and empty canvas without errors', async ({
    page,
  }) => {
    const response = await page.goto('/');
    expect(response).not.toBeNull();
    expect(response.status()).toBe(200);

    await expect(page).toHaveTitle(/Conway's Game of Life/);
    await expect(page.locator('#timestamp')).toContainText('Page loaded:');

    const canvas = page.locator('#game-canvas');
    await expect(canvas).toBeVisible();
    await expect(canvas).toHaveAttribute('width', '600');
    await expect(canvas).toHaveAttribute('height', '450');

    await expect(page.locator('#input-width')).toHaveValue('40');
    await expect(page.locator('#input-height')).toHaveValue('30');
    await expect(page.locator('#input-speed')).toHaveValue('10');
    await expect(page.locator('#speed-label')).toHaveText('10 gen/s');

    const liveCells = await getLiveCells(page);
    expect(liveCells).toEqual([]);
  });

  test('T05-T08: canvas click toggles cells, handles boundaries, and ignores clicks while running', async ({
    page,
  }) => {
    await page.goto('/');

    // T05: Toggle (5, 7) alive
    await clickCell(page, 5, 7);
    expect(await isCellAlive(page, 5, 7)).toBe(true);

    // T06: Toggle (5, 7) dead
    await clickCell(page, 5, 7);
    expect(await isCellAlive(page, 5, 7)).toBe(false);

    // T07: Boundary cells (0, 0) and (29, 39)
    await clickCell(page, 0, 0);
    await clickCell(page, 29, 39);
    expect(await isCellAlive(page, 0, 0)).toBe(true);
    expect(await isCellAlive(page, 29, 39)).toBe(true);

    // T08: Ignored while running
    await page.click('#btn-start');
    await clickCell(page, 3, 3);
    expect(await isCellAlive(page, 3, 3)).toBe(false);
    await page.click('#btn-pause');
  });

  test('T09: CSS-scaled canvas on mobile viewport maps pointer coordinates accurately', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const box = await page.locator('#game-canvas').boundingBox();
    expect(box).not.toBeNull();
    expect(box.width).toBeLessThan(600);

    await clickCell(page, 10, 15, 40, 30);
    expect(await isCellAlive(page, 10, 15)).toBe(true);
  });

  test('T10-T12: Glider translation, Blinker period-2 oscillation, and running guard on patterns', async ({
    page,
  }) => {
    await page.goto('/');

    // T10: Glider centered on 40x30 => startRow=13, startCol=18
    await page.click('#btn-glider');
    const expectedGlider0 = [
      [13, 19],
      [14, 20],
      [15, 18],
      [15, 19],
      [15, 20],
    ];
    expect(await getLiveCells(page)).toEqual(expectedGlider0);

    for (let i = 0; i < 4; i++) {
      await page.click('#btn-next');
    }
    const expectedGlider4 = expectedGlider0.map(([r, c]) => [r + 1, c + 1]);
    expect(await getLiveCells(page)).toEqual(expectedGlider4);

    // Clear grid via reset (never started)
    await page.click('#btn-reset');
    expect(await getLiveCells(page)).toEqual([]);

    // T11: Blinker centered on 40x30 => startRow=14, startCol=18
    await page.click('#btn-blinker');
    const horizontalBlinker = [
      [14, 18],
      [14, 19],
      [14, 20],
    ];
    const verticalBlinker = [
      [13, 19],
      [14, 19],
      [15, 19],
    ];
    expect(await getLiveCells(page)).toEqual(horizontalBlinker);

    await page.click('#btn-next');
    expect(await getLiveCells(page)).toEqual(verticalBlinker);

    await page.click('#btn-next');
    expect(await getLiveCells(page)).toEqual(horizontalBlinker);

    // T12: Pattern buttons ignored while running
    await page.click('#btn-reset');
    await page.click('#btn-start');
    await page.click('#btn-glider');
    await page.click('#btn-blinker');
    expect(await getLiveCells(page)).toEqual([]);
    await page.click('#btn-pause');
  });

  test('T12b: pattern seeding replaces the grid and shows status feedback', async ({ page }) => {
    await page.goto('/');

    // Hand-drawn cells far from the center
    await clickCell(page, 0, 0);
    await clickCell(page, 29, 39);

    // Seeding a pattern replaces the grid: only the canonical 5 glider cells remain
    await page.click('#btn-glider');
    const expectedGlider = [
      [13, 19],
      [14, 20],
      [15, 18],
      [15, 19],
      [15, 20],
    ];
    expect(await getLiveCells(page)).toEqual(expectedGlider);
    await expect(page.locator('#status-message')).toContainText('Glider placed at center');

    // Switching patterns replaces instead of merging
    await page.click('#btn-blinker');
    expect(await getLiveCells(page)).toEqual([
      [14, 18],
      [14, 19],
      [14, 20],
    ]);
    await expect(page.locator('#status-message')).toContainText('Blinker placed at center');

    // Pattern clicks while running are ignored and reported via status message
    await page.click('#btn-start');
    await page.click('#btn-glider');
    await expect(page.locator('#status-message')).toContainText('paused');
    expect(await getLiveCells(page)).toEqual([
      [14, 18],
      [14, 19],
      [14, 20],
    ]);
    await page.click('#btn-pause');
  });

  test('T13-T18: simulation lifecycle controls (next, start, idempotent start, pause, reset)', async ({
    page,
  }) => {
    await page.goto('/');

    // T18: Reset without prior Start clears toggled cells
    await clickCell(page, 2, 2);
    expect(await isCellAlive(page, 2, 2)).toBe(true);
    await page.click('#btn-reset');
    expect(await getLiveCells(page)).toEqual([]);

    // Seed Blinker and capture seed on Start (T14)
    await page.click('#btn-blinker');
    const initialBlinker = await getLiveCells(page);

    await page.click('#btn-start');

    // T13: #btn-next is a no-op while running; T14: loop advances automatically
    await expect
      .poll(async () => JSON.stringify(await getLiveCells(page)), { timeout: 2000 })
      .not.toBe(JSON.stringify(initialBlinker));

    // T15: Idempotent Start does not overwrite original seed
    await page.click('#btn-start');

    // T16: Pause stops the loop and re-enables #btn-next
    await page.click('#btn-pause');
    const pausedSnapshot = await getLiveCells(page);
    await page.waitForTimeout(300);
    expect(await getLiveCells(page)).toEqual(pausedSnapshot);

    // #btn-next works again after pause
    await page.click('#btn-next');
    expect(await getLiveCells(page)).not.toEqual(pausedSnapshot);

    // T17: Reset restores the original seed captured at first Start and pauses simulation
    await page.click('#btn-reset');
    expect(await getLiveCells(page)).toEqual(initialBlinker);
    await page.waitForTimeout(250);
    expect(await getLiveCells(page)).toEqual(initialBlinker);
  });

  test('T19-T22: grid dimension resizing, clamping, invalid input, and live speed updates', async ({
    page,
  }) => {
    await page.goto('/');

    // T19: Resize grid to 20x15 while running pauses simulation and clears grid/seed
    await page.click('#btn-glider');
    await page.click('#btn-start');
    await page.fill('#input-width', '20');
    await page.locator('#input-width').dispatchEvent('change');
    await page.fill('#input-height', '15');
    await page.locator('#input-height').dispatchEvent('change');

    const canvas = page.locator('#game-canvas');
    await expect(canvas).toHaveAttribute('width', '300');
    await expect(canvas).toHaveAttribute('height', '225');
    expect(await getLiveCells(page, 20, 15)).toEqual([]);

    // T20: Clamping below 5 and above 100 (canvas and input value both sync)
    await page.fill('#input-width', '2');
    await page.locator('#input-width').dispatchEvent('change');
    await expect(canvas).toHaveAttribute('width', '75');
    await expect(page.locator('#input-width')).toHaveValue('5');

    await page.fill('#input-width', '150');
    await page.locator('#input-width').dispatchEvent('change');
    await expect(canvas).toHaveAttribute('width', '1500');
    await expect(page.locator('#input-width')).toHaveValue('100');

    // Restore manageable 20x15
    await page.fill('#input-width', '20');
    await page.locator('#input-width').dispatchEvent('change');
    await expect(canvas).toHaveAttribute('width', '300');

    // T21: Invalid/non-numeric input leaves current dimensions intact and restores input value
    await page.evaluate(() => {
      const input = document.getElementById('input-width');
      input.value = '';
      input.dispatchEvent(new Event('change'));
    });
    await expect(canvas).toHaveAttribute('width', '300');
    await expect(page.locator('#input-width')).toHaveValue('20');

    // T22: Speed slider updates #speed-label and applies immediately while running
    await page.locator('#input-speed').fill('1');
    await page.locator('#input-speed').dispatchEvent('input');
    await expect(page.locator('#speed-label')).toHaveText('1 gen/s');

    await page.click('#btn-glider');
    await page.click('#btn-start');

    // Accelerate to 30 gen/s while running
    await page.locator('#input-speed').fill('30');
    await page.locator('#input-speed').dispatchEvent('input');
    await expect(page.locator('#speed-label')).toHaveText('30 gen/s');

    const beforeFast = await getLiveCells(page, 20, 15);
    await expect
      .poll(async () => JSON.stringify(await getLiveCells(page, 20, 15)), { timeout: 1000 })
      .not.toBe(JSON.stringify(beforeFast));
    await page.click('#btn-pause');
  });

  test('T23-T24: responsive layout has no horizontal overflow and live-reload WebSocket connects', async ({
    page,
  }) => {
    const wsMessages = [];
    page.on('console', msg => {
      wsMessages.push(msg.text());
    });

    // Desktop 1280x800
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(desktopOverflow).toBe(false);

    // Mobile 390x844
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(mobileOverflow).toBe(false);

    // Verify all main controls are visible on mobile
    await expect(page.locator('#btn-start')).toBeVisible();
    await expect(page.locator('#btn-pause')).toBeVisible();
    await expect(page.locator('#btn-reset')).toBeVisible();
    await expect(page.locator('#btn-next')).toBeVisible();
    await expect(page.locator('#btn-glider')).toBeVisible();
    await expect(page.locator('#btn-blinker')).toBeVisible();

    // Controls & Patterns legend is visible on mobile
    await expect(page.locator('.card', { hasText: 'Controls & Patterns Legend' })).toBeVisible();

    // T24/T25: Live-reload WebSocket script is injected and connects cleanly
    const hasWsScript = await page.evaluate(() =>
      document.body.innerHTML.includes('Live reload WebSocket')
    );
    expect(hasWsScript).toBe(true);

    await expect
      .poll(() => wsMessages.some(text => text.includes('Live reload WebSocket connected')), {
        timeout: 3000,
        message: `Expected WebSocket connection log; got console messages: ${JSON.stringify(wsMessages)}`,
      })
      .toBe(true);
  });
});
