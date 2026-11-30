import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFile } from 'node:fs/promises';

test('control packet preserves source inputs and the complete recovery history', async ({ page }) => {
  await page.goto('/#controls');
  await page.getByRole('button', { name: 'Inspect selected source', exact: true }).click();
  await expect(page.locator('.control-source-quote')).toContainText('€1,000,000,000');
  await expect(page.getByRole('link', { name: 'Read supporting disclosure', exact: true })).toHaveAttribute('href', /sec.gov/);
  await page.getByLabel('Working-copy principal (EUR)').fill('999999999.99');
  await page.getByRole('button', { name: 'Apply working-copy change', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Download snapshot', exact: true })).toBeDisabled();
  await page.getByRole('button', { name: 'Working register & changes', exact: true }).click();
  const register = page.getByRole('region', { name: 'Working register' });
  await expect(register.locator('tbody tr')).toHaveCount(14);
  await expect(register).toContainText('-€0.01');
  await page.getByRole('button', { name: 'Restore source inputs', exact: true }).click();
  await page.getByText('I reviewed the EUR reconciliation', { exact: true }).click();
  await page.getByText('I reviewed the USD reconciliation', { exact: true }).click();
  await page.getByRole('button', { name: 'Create reviewed snapshot', exact: true }).click();
  await page.getByRole('button', { name: /Applied revision history/ }).click();
  await expect(page.locator('.control-history li')).toHaveCount(6);
  const downloadEvent = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download snapshot', exact: true }).click();
  const downloaded = await downloadEvent;
  const packet = JSON.parse(await readFile((await downloaded.path())!, 'utf8'));
  expect(packet.snapshot.revision).toBe(3);
  expect(packet.snapshot.notes).toHaveLength(14);
  expect(packet.workingInputs).toHaveLength(14);
  expect(packet.workingInputs.every((item: { changeCents: number; source: { url: string } }) => item.changeCents === 0 && item.source.url.startsWith('https://www.sec.gov/'))).toBe(true);
  expect(packet.history.map((event: { action: string }) => event.action)).toEqual(['source_loaded', 'principal_changed', 'source_restored', 'review_granted', 'review_granted', 'snapshot_created']);
});

test('control provenance and revision disclosures are accessible in both themes', async ({ page }, testInfo) => {
  test.setTimeout(90000);
  for (const theme of ['light', 'dark']) {
    await page.goto('/#controls');
    await page.evaluate(value => localStorage.setItem('portfolio-appearance', value), theme);
    await page.reload();
    if (theme === 'dark') await expect(page.locator('html')).toHaveClass('dark');
    else await expect(page.locator('html')).not.toHaveClass('dark');
    for (const name of ['Inspect selected source', 'Working register & changes', 'Applied revision history', 'What the output contains']) {
      const trigger = page.getByRole('button', { name: new RegExp(name) });
      if (testInfo.project.name === 'mobile') await trigger.tap(); else await trigger.click();
      await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    }
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(result.violations).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)).toBe(false);
    await page.screenshot({ path: `.local/controls-release-${testInfo.project.name}-${theme}.png`, fullPage: true });
  }
});
