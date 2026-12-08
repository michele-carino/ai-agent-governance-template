const { test, expect } = require('@playwright/test');

test.describe("Conway's Game of Life UI", () => {
  test('renders canvas and controls without console or page errors', async ({ page }) => {
    const consoleErrors = [];
    const pageErrors = [];

    page.on('console', msg => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });
    page.on('pageerror', err => {
      pageErrors.push(err.message);
    });

    await page.goto('/');

    await expect(page).toHaveTitle(/Conway's Game of Life/);
    const canvas = page.locator('#game-canvas');
    await expect(canvas).toBeVisible();

    const box = await canvas.boundingBox();
    expect(box).not.toBeNull();
    expect(box.width).toBeGreaterThan(100);
    expect(box.height).toBeGreaterThan(100);

    await expect(page.locator('#btn-start')).toBeVisible();
    await expect(page.locator('#btn-pause')).toBeVisible();
    await expect(page.locator('#btn-reset')).toBeVisible();
    await expect(page.locator('#btn-next')).toBeVisible();

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('seeds Glider pattern and advances generation on canvas', async ({ page }) => {
    await page.goto('/');

    const beforeDataUrl = await page.evaluate(() => {
      const canvas = document.getElementById('game-canvas');
      return canvas.toDataURL();
    });

    await page.click('#btn-glider');

    const afterGliderDataUrl = await page.evaluate(() => {
      const canvas = document.getElementById('game-canvas');
      return canvas.toDataURL();
    });
    expect(afterGliderDataUrl).not.toBe(beforeDataUrl);

    await page.click('#btn-next');

    const afterNextDataUrl = await page.evaluate(() => {
      const canvas = document.getElementById('game-canvas');
      return canvas.toDataURL();
    });
    expect(afterNextDataUrl).not.toBe(afterGliderDataUrl);
  });
});
