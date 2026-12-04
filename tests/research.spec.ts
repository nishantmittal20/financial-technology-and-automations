import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

async function choose(page: Page, label: string, value: string) {
  const trigger = page.getByRole('button', { name: new RegExp(label) });
  await trigger.scrollIntoViewIfNeeded();
  const touch = await page.evaluate(() => matchMedia('(pointer: coarse)').matches);
  if (touch) await trigger.tap(); else await trigger.click();
  await expect(page.getByRole('listbox')).toBeVisible();
  const menu = page.locator('.portfolio-select-menu');
  await expect(menu).not.toHaveAttribute('data-entering');
  await menu.evaluate(async element => { await Promise.all(element.getAnimations().map(animation => animation.finished.catch(() => {}))); });
  const option = page.getByRole('option', { name: value, exact: true });
  if (touch) await option.tap(); else await option.click();
  await expect(page.getByRole('listbox')).not.toBeVisible();
}
async function step(page: Page, name: string) {
  await page.getByRole('navigation', { name: 'Demonstration steps' }).getByRole('button', { name, exact: true }).click();
}

test('research findings connect calculations to the original period and source', async ({ page }) => {
  await page.goto('/#research');
  await expect(page.getByRole('button', { name: /Annual revenue growth/ })).toContainText('22.17%');
  await page.getByRole('button', { name: /Operating margin change/ }).click();
  const inspector = page.getByRole('complementary', { name: 'Calculation inspector' });
  await expect(inspector).toContainText('-0.74 pp');
  await expect(inspector).toContainText('42.18%');
  await expect(inspector.locator('code')).toContainText('83,276 / 200,966');
  await page.getByRole('button', { name: 'View source: 10-K · Income from operations · FY2025', exact: true }).click();
  await expect(page.locator('#research-source-heading')).toBeFocused();
  await expect(page.getByRole('complementary', { name: 'Supporting disclosure' })).toContainText('83,276');
  await expect(page.getByRole('link', { name: 'Open original disclosure' })).toHaveAttribute('href', /sec.gov/);
  await choose(page, 'Source document', 'Q4 and FY2025 results · 28 Jan 2026');
  await choose(page, 'Financial observation', 'Income from operations · FY2024');
  await expect(page.locator('.research-result')).toHaveText('69,380');
  await expect(page.locator('.research-identity')).toContainText('Unaudited');
  await expect(page.getByRole('link', { name: 'Open original disclosure' })).toHaveAttribute('href', /investor.atmeta.com/);
  await page.getByRole('link', { name: 'Inspect recorded API workflow', exact: true }).click();
  await expect(page.getByText('Recorded · 10 Nov 2026', { exact: true })).toBeVisible();
});

test('research checks reject a quarter as an annual match and keep the report intact', async ({ page }) => {
  await page.goto('/#research');
  await step(page, 'Checks');
  await expect(page.locator('.research-table tbody tr')).toHaveCount(4);
  await expect(page.getByRole('status').filter({ hasText: 'Matching context & value' })).toBeVisible();
  await choose(page, 'Second observation', 'Release · Revenue · Q4 2025');
  await expect(page.locator('.research-comparison')).toContainText('Different reporting periods');
  await expect(page.locator('.research-comparison')).toContainText('cannot be merged');
  await step(page, 'Report');
  await expect(page.getByRole('button', { name: /Q4 share/ })).toContainText('29.80%');
  await expect(page.locator('.research-table')).toContainText('200,966');
  await expect(page.locator('.research-table')).not.toContainText('260,859');
});

test('research HTML and CSV downloads preserve the reviewed findings without provider requests', async ({ page }, testInfo) => {
  const external: string[] = [];
  page.on('request', request => { if (!request.url().startsWith('http://127.0.0.1:4173/') && !request.url().startsWith('blob:')) external.push(request.url()); });
  await page.goto('/#research');
  const htmlEvent = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download brief', exact: true }).click();
  const htmlDownload = await htmlEvent;
  expect(htmlDownload.suggestedFilename()).toBe('meta-financial-brief.html');
  const html = await readFile((await htmlDownload.path())!, 'utf8');
  for (const content of ['22.17%', '-0.74 pp', '29.80%', '164,501', '69,380', '2026-12-01', 'unaudited', 'sec.gov', 'investor.atmeta.com']) expect(html).toContain(content);
  const csvEvent = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export data', exact: true }).click();
  const csvDownload = await csvEvent;
  expect(csvDownload.suggestedFilename()).toBe('meta-financial-observations.csv');
  const csv = await readFile((await csvDownload.path())!, 'utf8');
  expect(csv.trim().split('\r\n')).toHaveLength(10);
  expect(csv).toContain('"59,893","59893"');
  expect(csv).toContain('"US GAAP"');
  expect(external).toEqual([]);
  if (testInfo.project.name === 'desktop') {
    await mkdir('.local', { recursive: true });
    await writeFile('.local/meta-financial-brief.html', html);
    const printed = await page.context().newPage();
    await printed.setContent(html);
    await printed.pdf({ path: '.local/meta-financial-brief.pdf', preferCSSPageSize: true, printBackground: true });
    await printed.close();
  }
});

test('research steps are contained and accessible in both themes', async ({ page }, testInfo) => {
  test.setTimeout(120000);
  for (const theme of ['Light', 'Dark']) {
    await page.goto('/#research');
    await choose(page, 'Appearance', theme);
    for (const name of ['Report', 'Sources', 'Checks', 'Workflow']) {
      await step(page, name);
      if (name === 'Workflow') await page.getByRole('button', { name: 'Calculate changes', exact: true }).click();
      expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)).toBe(false);
      const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      expect(result.violations, theme + ' ' + name + JSON.stringify(result.violations.map(item => ({ id: item.id, nodes: item.nodes.map(node => node.target) })))).toEqual([]);
      await page.screenshot({ path: `.local/research-${testInfo.project.name}-${theme.toLowerCase()}-${name.toLowerCase()}.png`, fullPage: true });
    }
  }
});
