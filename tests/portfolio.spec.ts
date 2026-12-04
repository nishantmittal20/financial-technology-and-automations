import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFile } from 'node:fs/promises';

async function settleMenu(page: Page) {
  const menu = page.locator('.portfolio-select-menu');
  await expect(menu).toBeVisible();
  await expect(menu).not.toHaveAttribute('data-entering');
  await menu.evaluate(async element => { await Promise.all(element.getAnimations().map(animation => animation.finished.catch(() => {}))); });
}

async function choose(page: Page, label: string, option: string) {
  const trigger = page.getByRole('button', { name: new RegExp(label) });
  await trigger.scrollIntoViewIfNeeded();
  const touch = await page.evaluate(() => matchMedia('(pointer: coarse)').matches);
  if (touch) await trigger.tap(); else await trigger.click();
  await expect(page.getByRole('listbox')).toBeVisible();
  await settleMenu(page);
  const selection = page.getByRole('option', { name: option, exact: true });
  if (touch) await selection.tap(); else await selection.click();
  await expect(page.getByRole('listbox')).not.toBeVisible();
}

async function review(page: Page, currency: 'EUR' | 'USD') {
  const name='I reviewed the '+currency+' reconciliation';
  await page.getByText(name,{exact:true}).click();
  await expect(page.getByRole('checkbox',{name})).toBeChecked();
}

async function inViewport(page: Page, selector: string) {
  await expect.poll(async () => {
    const box = await page.locator(selector).boundingBox();
    return box !== null && box.y >= 0 && box.y < page.viewportSize()!.height;
  }).toBe(true);
}

test('home presents three direct prototypes and useful navigation', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', {name:'Open tool'})).toHaveCount(3);
  await expect(page.getByText('Finance, analytics and automation expertise.', {exact:true})).toBeVisible();
  await expect(page.getByRole('button', {name:'View output',exact:true})).toHaveCount(0);
  await page.getByRole('link',{name:'Validations & Workflows',exact:true}).click();
  await expect(page.locator('h1')).toHaveText('Validations & Workflows');
  await inViewport(page, 'h1');
  await expect(page.locator('h1')).toBeFocused();
  await page.getByRole('link',{name:'Skip to content'}).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await expect(page.locator('h1')).toHaveText('Validations & Workflows');
  await page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Dashboard & Tools',exact:true}).click();
  await inViewport(page, 'h1');
  await page.goBack();
  await expect(page.locator('h1')).toHaveText('Validations & Workflows');
});

test('chat loading uses BoardUI skeletons without shifting the pane', async ({ page }, testInfo) => {
  let release!: () => void;
  const gate = new Promise<void>(resolve => { release = resolve; });
  const chunk = /\/assets\/ChatShowcase-[^/]+\.js$/;
  await page.route(chunk, async route => { await gate; await route.continue(); });
  try {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    if (page.viewportSize()!.width <= 1000) await page.getByRole('button', { name: 'Agent Chat workspace', exact: true }).click();
    const loading = page.locator('.chat-showcase[aria-busy="true"]');
    await expect(loading).toBeVisible();
    await expect(loading.locator('.bui-skeleton').first()).toBeVisible();
    await expect(page.getByText('Opening the demonstration workspace…', { exact: true })).toHaveCount(0);
    await expect(page.getByRole('textbox', { name: 'Message', exact: true })).toHaveCount(0);
    for (const theme of ['Dark', 'Light']) {
      await choose(page, 'Appearance', theme);
      const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      expect(result.violations).toEqual([]);
      await page.screenshot({ path: '.local/skeleton-' + testInfo.project.name + '-' + theme.toLowerCase() + '.png', fullPage: true });
    }
    await page.emulateMedia({ reducedMotion: 'reduce' });
    expect(await loading.locator('.bui-skeleton').first().evaluate(element => getComputedStyle(element, '::after').display)).toBe('none');
    const before = await page.locator('.chat-workspace').boundingBox();
    release();
    await expect(loading).toHaveCount(0);
    await expect(page.getByRole('textbox', { name: 'Message', exact: true })).toBeVisible();
    const after = await page.locator('.chat-workspace').boundingBox();
    expect(Math.abs(before!.y - after!.y)).toBeLessThan(2);
    expect(Math.abs(before!.height - after!.height)).toBeLessThan(2);
  } finally {
    release();
    await page.unrouteAll({ behavior: 'wait' });
  }
});

test('compact desktop keeps all tools and the chat composer within a laptop viewport', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Desktop density; mobile retains the separate readable layout.');
  for (const width of [1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 600 });
    await page.goto('/');
    await expect(page.locator('.chat-composer-area')).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const tools = await page.locator('.prototype-grid').boundingBox();
    const chat = await page.locator('.chat-workspace').boundingBox();
    expect(Math.abs(tools!.y - chat!.y)).toBeLessThan(2);
    expect(Math.abs(tools!.y + tools!.height - chat!.y - chat!.height)).toBeLessThan(2);
    await expect(page.locator('.chat-demo-label')).toContainText('Guided demo');
    await expect(page.locator('.chat-composer-area')).not.toContainText(/example messages|Retained workflow|control costs/);
    for (const item of [...await page.locator('.prototype-card').all(), page.locator('.chat-composer-area')]) {
      const box = await item.boundingBox();
      expect(box!.y).toBeGreaterThanOrEqual(0);
      expect(box!.y + box!.height).toBeLessThanOrEqual(600);
    }
    const identity = await page.locator('.identity').boundingBox();
    const title = await page.locator('h1').boundingBox();
    expect(Math.abs(identity!.x - title!.x)).toBeLessThan(2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await choose(page, 'Appearance', 'Light');
    await choose(page, 'Appearance', 'Dark');
  }
});

for (const { route, chunk, title } of [
  { route: 'documents', chunk: 'DocumentDemo', title: 'Financial Document Intelligence' },
  { route: 'documents/checks', chunk: 'DocumentDemo', title: 'Financial Document Intelligence' },
  { route: 'research', chunk: 'ResearchDemo', title: 'Agents for Financial Research and Reporting' },
  { route: 'controls', chunk: 'ControlsDemo', title: 'Financial Workflow Automation and Controls' },
  { route: 'research/recorded', chunk: 'RecordedWorkflow', title: 'Agents for Financial Research and Reporting' },
  { route: 'evidence', chunk: 'Engineering', title: 'Validations & Workflows' },
]) {
  test(route + ' shows a BoardUI skeleton until its screen loads', async ({ page }, testInfo) => {
    let release!: () => void;
    const gate = new Promise<void>(resolve => { release = resolve; });
    const asset = new RegExp('/assets/' + chunk + '-[^/]+\\.js$');
    await page.route(asset, async request => { await gate; await request.continue(); });
    try {
      await page.goto('/#' + route, { waitUntil: 'domcontentloaded' });
      const loading = page.locator('.tool-skeleton[aria-busy="true"]');
      await expect(loading).toBeVisible();
      await expect(loading.locator('.bui-skeleton').first()).toBeVisible();
      await expect(loading.getByRole('button')).toHaveCount(0);
      await expect(page.getByRole('heading', { level: 1, name: title, exact: true })).toBeFocused();
      for (const theme of ['Dark', 'Light']) {
        await choose(page, 'Appearance', theme);
        const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
        expect(result.violations).toEqual([]);
      }
      await page.emulateMedia({ reducedMotion: 'reduce' });
      expect(await loading.locator('.bui-skeleton').first().evaluate(element => getComputedStyle(element, '::after').display)).toBe('none');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      if (route === 'controls' || route === 'evidence') await page.screenshot({ path: '.local/tool-skeleton-' + route + '-' + testInfo.project.name + '.png', fullPage: true });
      await page.locator('h1').focus();
      release();
      await expect(loading).toHaveCount(0);
      await expect(page.getByRole('heading', { level: 1, name: title, exact: true })).toBeFocused();
      await page.locator('.back-link').click();
      await expect(page.locator('.portfolio-intro')).toBeVisible();
      await page.evaluate(value => { location.hash = value; }, route);
      await expect(page.locator('.demo-surface h1')).toHaveText(title);
      await expect(loading).toHaveCount(0);
    } finally {
      release();
      await page.unrouteAll({ behavior: 'wait' });
    }
  });
}

test('leaving a loading tool does not replace the new page or steal focus', async ({ page }) => {
  let release!: () => void;
  const gate = new Promise<void>(resolve => { release = resolve; });
  const asset = /\/assets\/DocumentDemo-[^/]+\.js$/;
  await page.route(asset, async request => { await gate; await request.continue(); });
  try {
    await page.goto('/#documents', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.tool-skeleton')).toBeVisible();
    await page.locator('.back-link').click();
    await expect(page.locator('.portfolio-intro h1')).toBeFocused();
    release();
    await expect(page.locator('.demo-surface')).toHaveCount(0);
    await expect(page.locator('.portfolio-intro h1')).toBeFocused();
  } finally {
    release();
    await page.unrouteAll({ behavior: 'wait' });
  }
});

test('document journey keeps evidence, checks and downloaded output connected', async ({ page }) => {
  const errors: string[] = [], requests: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('request', r => requests.push(r.url()));
  await page.goto('/#documents');
  await expect(page.getByText('Saved result · 10 Nov 2026', {exact:true})).toBeVisible();
  await page.getByRole('button',{name:'Open saved result'}).click();
  await choose(page, 'Filter by currency', 'USD');
  await expect(page.getByRole('status')).toContainText('8 of 14');
  await page.getByRole('searchbox',{name:'Search debt series'}).fill('4.10');
  await page.getByRole('button',{name:'Inspect USD 4.100% due 2030'}).click();
  if (page.viewportSize()!.width < 900) await inViewport(page, '.source-inspector');
  await page.getByRole('tab',{name:'Interest rate',exact:true}).click();
  await expect(page.getByRole('complementary',{name:'Source inspector'})).toContainText('4.100% per annum');
  await expect(page.getByRole('link',{name:/Read supporting SEC exhibit/})).toHaveAttribute('href', /d56115dex410.htm/);
  await expect(page.getByText('Physical PDF page 138', {exact:true})).toBeVisible();
  await page.getByRole('button',{name:'Checks',exact:true}).click();
  await expect(page.getByText('$[500,000,000]/[250,000,000]',{exact:true})).toBeVisible();
  await page.getByRole('button',{name:'Output',exact:true}).click();
  const downloadEvent = page.waitForEvent('download');
  await page.getByRole('link',{name:'Download evidence',exact:true}).click();
  const file = await downloadEvent;
  const content = JSON.parse(await readFile((await file.path())!, 'utf8'));
  expect(content.notes).toHaveLength(14);
  expect(content.ambiguity.pages).toEqual([151,163,203,215]);
  expect(errors).toEqual([]);
  expect(requests.every(url => url.startsWith('http://127.0.0.1:4173/') || url.startsWith('data:'))).toBe(true);
});

test('source list is fully reachable and handles an empty result', async ({ page }) => {
  await page.goto('/#documents');
  await page.getByRole('button',{name:'Mapped facts',exact:true}).click();
  await expect(page.getByRole('button',{name:/^Inspect /})).toHaveCount(14);
  const table=page.locator('.table-scroll');
  expect(await table.evaluate(e=>e.scrollHeight <= e.clientHeight+1)).toBe(true);
  await page.getByRole('button',{name:/^Inspect /}).last().click();
  if (page.viewportSize()!.width < 900) await inViewport(page, '.source-inspector');
  await page.getByRole('searchbox',{name:'Search debt series'}).fill('no such series');
  await expect(page.getByText('No series match. Try another search or currency.')).toBeVisible();
  await expect(page.getByRole('complementary',{name:'Source inspector'})).toContainText('No matching record');
});

test('Meta matching does not merge incompatible periods', async ({ page }) => {
  await page.goto('/#documents');
  await choose(page,'Public example','Meta Platforms, Inc. · Source comparison');
  await expect(page.getByText('Matching context & value',{exact:true})).toBeVisible();
  await choose(page,'Compare the earnings-release period','Q4 2025');
  await expect(page.getByText('Different reporting periods',{exact:true})).toBeVisible();
  await expect(page.getByText('59,893',{exact:true})).toBeVisible();
  await expect(page.getByRole('button',{name:/Partial ·/})).toHaveCount(0);
});

test('recorded stages expose retained summaries without execution', async ({ page }) => {
  await page.goto('/#research/recorded');
  await page.getByRole('button',{name:/Clause recovery/}).click();
  await expect(page.getByRole('heading',{name:'Clause recovery',exact:true})).toBeVisible();
  await expect(page.getByText('Input tokens',{exact:true}).locator('..')).toContainText('126,697');
  await expect(page.getByText('Output format',{exact:true}).locator('..')).toContainText('Strict JSON schema');
});

test('review, freshness and downloads enforce the full sequence', async ({ page }) => {
  await page.goto('/#controls');
  const create=page.getByRole('button',{name:'Create reviewed snapshot'});
  const download=page.getByRole('button',{name:'Download snapshot'});
  await expect(create).toBeDisabled();
  await review(page,'EUR');
  await expect(create).toBeDisabled();
  await review(page,'USD');
  await create.click();
  const downloadEvent=page.waitForEvent('download');
  await download.click();
  const file=await downloadEvent;
  const content=JSON.parse(await readFile((await file.path())!, 'utf8'));
  expect(content.executionMode).toBe('browser_calculation');
  expect(content.snapshot.revision).toBe(1);
  expect(content.snapshot.totalsCents).toEqual({EUR:650000000000,USD:1750000000000});
  await page.getByLabel('Working-copy principal (EUR)').fill('999999999.99');
  await page.getByRole('button',{name:'Apply working-copy change'}).click();
  await expect(page.getByText('Out of date',{exact:true})).toBeVisible();
  await expect(page.getByText(/Difference: -€0\.01/)).toBeVisible();
  await expect(download).toBeDisabled();
  await expect(page.getByLabel('I reviewed the EUR reconciliation')).toBeDisabled();
  await page.getByRole('button',{name:'Restore source inputs'}).click();
  await expect(download).toBeDisabled();
  await review(page,'EUR');
  await review(page,'USD');
  await create.click();
  await expect(download).toBeEnabled();
});

test('appearance follows system and persists an explicit choice before load', async ({ page }) => {
  await page.emulateMedia({colorScheme:'dark'});
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass('dark');
  await choose(page,'Appearance','Light');
  expect(await page.locator('.prototype-card, .appearance-choice button').evaluateAll(elements => elements.flatMap(element => element.getAnimations()).some(animation => animation instanceof CSSTransition && /color/.test(animation.transitionProperty)))).toBe(false);
  await expect(page.locator('html')).not.toHaveClass('dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-appearance','light');
  await expect(page.locator('html')).not.toHaveClass('dark');
  await choose(page,'Appearance','System');
  await expect(page.locator('html')).toHaveClass('dark');
  await page.emulateMedia({colorScheme:'light'});
  await expect(page.locator('html')).not.toHaveClass('dark');
  await choose(page,'Appearance','Dark');
  await page.reload();
  await expect(page.locator('html')).toHaveClass('dark');
});

test('appearance bootstrap sets the stored theme before application JavaScript', async ({ page }) => {
  await page.addInitScript(()=>localStorage.setItem('portfolio-appearance','dark'));
  let blocked = 0;
  await page.route(/\/(?:src\/main\.tsx|assets\/index-[^/?]+\.js)(?:\?|$)/, route=>{blocked++;return route.abort();});
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass('dark');
  await expect(page.locator('html')).toHaveAttribute('data-appearance','dark');
  expect(blocked).toBe(1);
  await expect(page.locator('#root')).toBeEmpty();
});

test('appearance remains usable when browser storage is blocked', async ({ page }) => {
  await page.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new Error('Blocked storage');}}));
  await page.goto('/');
  await choose(page,'Appearance','Dark');
  await expect(page.locator('html')).toHaveClass('dark');
});

test('BoardUI selectors support keyboard selection and outside dismissal', async ({ page }) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/#documents');
  const trigger=page.getByRole('button',{name:/Public example/});
  await trigger.focus();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('End');
  await page.keyboard.press('Enter');
  await expect(trigger).toContainText('Meta Platforms');
  await trigger.click();
  await expect(page.getByRole('listbox')).toBeVisible();
  await page.locator('h1').click();
  await expect(page.getByRole('listbox')).toHaveCount(0);
  await choose(page,'Public example','Alphabet Inc. · Debt offering');
  await page.getByRole('button',{name:'Mapped facts',exact:true}).click();
  await page.getByRole('tab',{name:'Principal',exact:true}).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab',{name:'Interest rate',exact:true})).toHaveAttribute('aria-selected','true');
});

test('every selector stays attached to its trigger across widths, themes and scroll', async ({ page }, testInfo) => {
  test.setTimeout(240000);
  const widths = testInfo.project.name === 'desktop' ? [1001, 1280, 1920] : [390, 768, 1000];
  async function check(label: string, screenshot: string) {
    const trigger = page.getByRole('button', { name: new RegExp(label) });
    await trigger.scrollIntoViewIfNeeded();
    await trigger.click();
    await settleMenu(page);
    async function attached(allowDismissed = false) {
      const geometry = await trigger.evaluate(button => {
        const panel = document.querySelector<HTMLElement>('.portfolio-select-menu:not([data-exiting])');
        return panel ? { control: button.getBoundingClientRect().toJSON(), panel: panel.getBoundingClientRect().toJSON() } : null;
      });
      if (allowDismissed && !geometry) return;
      expect(geometry, label + ' open menu').not.toBeNull();
      const { control, panel } = geometry!;
      const edge = Math.min(Math.abs(panel.x - control.x), Math.abs(panel.x + panel.width - control.x - control.width));
      const gap = panel.y >= control.y + control.height - 1 ? panel.y - control.y - control.height : control.y - panel.y - panel.height;
      expect(edge, label + ' horizontal anchor').toBeLessThan(2);
      expect(gap, label + ' vertical anchor').toBeGreaterThanOrEqual(-1);
      expect(gap, label + ' vertical gap').toBeLessThan(6);
      expect(panel.x).toBeGreaterThanOrEqual(-1);
      expect(panel.y).toBeGreaterThanOrEqual(-1);
      expect(panel.x + panel.width).toBeLessThanOrEqual(page.viewportSize()!.width + 1);
      expect(panel.y + panel.height).toBeLessThanOrEqual(page.viewportSize()!.height + 1);
    }
    await attached();
    if (screenshot) await page.screenshot({ path: screenshot });
    await page.mouse.wheel(0, 48);
    await attached(true);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('listbox')).not.toBeVisible();
  }
  for (const width of widths) {
    await page.setViewportSize({ width, height: 844 });
    for (const theme of ['Dark', 'Light']) {
      const capture = (name: string) => width === 1280 || width === 390 ? '.local/anchored-' + width + '-' + theme.toLowerCase() + '-' + name + '.png' : '';
      await page.goto('/');
      await choose(page, 'Appearance', theme);
      await check('Appearance', capture('appearance'));
      await openChatWorkspace(page);
      await check('Sample conversation', capture('chat'));
      await page.goto('/#documents');
      await check('Public example', capture('public-example'));
      await choose(page, 'Public example', 'Meta Platforms, Inc. · Source comparison');
      await check('Compare the earnings-release period', capture('period'));
      await choose(page, 'Public example', 'Alphabet Inc. · Debt offering');
      await page.getByRole('button', { name: 'Open saved result', exact: true }).click();
      await check('Filter by currency', capture('currencies'));
      await page.goto('/#controls');
      await check('Debt series', capture('debt-series'));
      await page.goto('/#research');
      await page.getByRole('button', { name: 'Sources', exact: true }).click();
      for (const label of ['Source document', 'Financial observation']) await check(label, capture(label.replaceAll(' ', '-')));
      await page.getByRole('button', { name: 'Checks', exact: true }).click();
      for (const label of ['First observation', 'Second observation']) await check(label, capture(label.replaceAll(' ', '-')));
    }
  }
});

test('routes and evidence states remain contained and accessible in both themes', async ({ page },testInfo) => {
  test.setTimeout(120000);
  for (const theme of ['Light','Dark']) {
    await page.goto('/');
    await choose(page,'Appearance',theme);
    for (const route of ['home','documents','research','controls','evidence']) {
      await page.goto('/#'+route);
      await expect(page.locator('h1')).toBeVisible();
      expect(await page.evaluate(()=>document.documentElement.scrollWidth > innerWidth+1),route).toBe(false);
      const states=route==='documents' ? ['source','records','checks','output'] : ['default'];
      for (const state of states) {
        if(state!=='default') await page.getByRole('navigation',{name:'Demonstration steps'}).getByRole('button',{name:({source:'Source',records:'Mapped facts',checks:'Checks',output:'Output'} as Record<string,string>)[state],exact:true}).click();
        const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
        expect(result.violations,theme+' '+route+' '+state+' '+JSON.stringify(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})))).toEqual([]);
      }
      if(route==='home'||route==='controls') await page.screenshot({path:'.local/v1-'+testInfo.project.name+'-'+route+'-'+theme.toLowerCase()+'.png',fullPage:true});
    }
  }
});


test('financial review states and open selectors stay accessible across appearances', async ({ page }) => {
  test.setTimeout(90000);
  for (const theme of ['Light','Dark']) {
    await page.goto('/');
    await choose(page,'Appearance',theme);
    await page.goto('/#controls');
    await page.getByRole('button',{name:/Debt series/}).click();
    await settleMenu(page);
    let result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
    expect(result.violations,theme+' open selector').toEqual([]);
    await page.keyboard.press('Escape');
    await review(page,'EUR');
    await review(page,'USD');
    await page.getByRole('button',{name:'Create reviewed snapshot'}).click();
    result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
    expect(result.violations,theme+' approved output').toEqual([]);
    await page.getByLabel('Working-copy principal (EUR)').fill('999999999.99');
    await page.getByRole('button',{name:'Apply working-copy change'}).click();
    result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
    expect(result.violations,theme+' mismatch and stale output').toEqual([]);
    await page.goto('/#documents');
    await choose(page,'Public example','Meta Platforms, Inc. · Source comparison');
    result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
    expect(result.violations,theme+' Meta comparison').toEqual([]);
  }
});


test('unapplied and invalid drafts cannot leak into a reviewed download', async ({ page }) => {
  await page.goto('/#controls');
  const amount=page.getByLabel('Working-copy principal (EUR)');
  const create=page.getByRole('button',{name:'Create reviewed snapshot'});
  const download=page.getByRole('button',{name:'Download snapshot'});
  await review(page,'EUR');
  await review(page,'USD');
  await create.click();
  await expect(download).toBeEnabled();
  await amount.fill('999999999.99');
  await expect(download).toBeDisabled();
  await expect(create).toBeDisabled();
  await expect(page.getByRole('button',{name:/Debt series/})).toBeDisabled();
  await expect(page.getByLabel('I reviewed the EUR reconciliation')).toBeDisabled();
  await expect(page.getByText('Applied revision 1',{exact:true})).toBeVisible();
  await amount.fill('-1');
  await expect(amount).toHaveAttribute('aria-invalid','true');
  await expect(amount).toHaveAccessibleDescription(/non-negative amount up to 1 trillion/);
  await expect(page.getByRole('button',{name:'Apply working-copy change'})).toBeDisabled();
  await amount.press('Enter');
  await expect(page.getByText('Applied revision 1',{exact:true})).toBeVisible();
  await expect(download).toBeDisabled();
  await page.getByRole('button',{name:'Discard edit'}).click();
  await expect(amount).toHaveValue('1000000000');
  await expect(download).toBeEnabled();
  await expect(page.getByLabel('I reviewed the EUR reconciliation')).toBeChecked();
  await amount.fill('1000000000.00');
  await expect(download).toBeEnabled();
  await expect(page.getByRole('button',{name:'Discard edit'})).toHaveCount(0);
  await amount.fill('999999999.99');
  await amount.press('Enter');
  await expect(page.getByText('Applied revision 2',{exact:true})).toBeVisible();
  await expect(page.getByText(/Difference: -€0\.01/)).toBeVisible();
  await expect(page.getByLabel('I reviewed the EUR reconciliation')).not.toBeChecked();
  await expect(download).toBeDisabled();
});

test('search recovery and clear actions keep keyboard focus and the current evidence coherent', async ({ page }) => {
  await page.goto('/#documents');
  await page.getByRole('button',{name:'Mapped facts',exact:true}).click();
  const search=page.getByRole('searchbox',{name:'Search debt series'});
  await choose(page,'Filter by currency','USD');
  await search.fill('not present');
  await page.getByRole('button',{name:'Reset filters'}).click();
  await expect(search).toBeFocused();
  await expect(page.getByRole('status')).toContainText('14 of 14');
  await search.fill('4.10');
  await page.getByRole('button',{name:'Clear search',exact:true}).click();
  await expect(search).toBeFocused();
  await expect(search).toHaveValue('');
  await search.fill('not present');
  await search.press('Escape');
  await expect(search).toHaveValue('');
  await expect(page.getByRole('button',{name:/^Inspect /})).toHaveCount(14);
  await choose(page,'Filter by currency','USD');
  await expect(page.getByRole('complementary',{name:'Source inspector'})).toContainText('USD');
});

test('expanded disclosures and invalid financial input are accessible in both appearances', async ({ page }) => {
  test.setTimeout(90000);
  for (const theme of ['Light','Dark']) {
    await page.goto('/');
    await choose(page,'Appearance',theme);
    await page.goto('/#documents');
    await page.getByRole('button',{name:'Skills & contribution',exact:true}).click();
    await page.getByRole('button',{name:'Checks',exact:true}).click();
    const topics=page.getByRole('button',{name:'Inspect all 24 topic dispositions',exact:true});
    await topics.click();
    await expect(topics).toHaveAttribute('aria-expanded','true');
    await expect(page.locator('.topic-grid > div')).toHaveCount(24);
    let result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
    expect(result.violations,theme+' expanded evidence').toEqual([]);
    await page.goto('/#controls');
    await page.getByLabel('Working-copy principal (EUR)').fill('not money');
    result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
    expect(result.violations,theme+' invalid principal').toEqual([]);
  }
});

test('keyboard and reduced motion preserve immediate disclosure and selection changes', async ({ page }) => {
  for (const reducedMotion of ['no-preference','reduce'] as const) {
    await page.emulateMedia({reducedMotion});
    await page.goto('/');
    await page.goto('/#documents');
    const disclosure=page.getByRole('button',{name:'Skills & contribution',exact:true});
    await disclosure.focus();
    await page.keyboard.press('Enter');
    await expect(disclosure).toHaveAttribute('aria-expanded','true');
    await expect(page.getByRole('group',{name:'Skills & contribution',exact:true})).toContainText('Source traceability');
    await page.keyboard.press('Enter');
    await expect(disclosure).toHaveAttribute('aria-expanded','false');
    await page.keyboard.press('Enter');
    await expect(disclosure).toHaveAttribute('aria-expanded','true');
    await expect(disclosure).toBeFocused();
    await page.goto('/#controls');
    const reviewBox=page.getByRole('checkbox',{name:'I reviewed the EUR reconciliation'});
    await reviewBox.focus();
    await page.keyboard.press('Space');
    await expect(reviewBox).toBeChecked();
    await page.goto('/#documents');
    await page.getByRole('button',{name:'Mapped facts',exact:true}).click();
    const tab=page.getByRole('tab',{name:'Principal',exact:true});
    await tab.focus();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('tab',{name:'Maturity',exact:true})).toHaveAttribute('aria-selected','true');
    await expect(page.getByRole('complementary',{name:'Source inspector'})).toContainText('Maturity');
  }
});


async function openChatWorkspace(page: Page) {
  if (page.viewportSize()!.width <= 1000) await page.getByRole('button',{name:'Agent Chat workspace',exact:true}).click();
  await expect(page.getByRole('region',{name:'Example conversation'})).toBeVisible();
}

test('whole case cards navigate and removed sections stay absent', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link',{name:'Approach',exact:true})).toHaveCount(0);
  await expect(page.getByRole('contentinfo')).toHaveCount(0);
  for (const name of ['Financial Document Intelligence','Agents for Financial Research and Reporting','Financial Workflow Automation and Controls']) {
    const card=page.getByRole('link',{name:'Open tool: '+name,exact:true});
    await card.click({position:{x:15,y:15}});
    await expect(page.getByRole('heading',{name,exact:true})).toBeVisible();
    await expect(page.getByRole('contentinfo')).toHaveCount(0);
    await page.getByRole('main').getByRole('link',{name:'Dashboard & Tools',exact:true}).click();
  }
});

test('Evidence hub actions open genuine workflow, checks and download', async ({ page }) => {
  await page.goto('/#evidence');
  await page.getByRole('link',{name:'Explore validation',exact:true}).click();
  await expect(page.getByText('$[500,000,000]/[250,000,000]',{exact:true})).toBeVisible();
  await page.goto('/#evidence');
  await page.getByRole('link',{name:'Inspect recorded workflow',exact:true}).click();
  await expect(page.getByText('Recorded · 10 Nov 2026',{exact:true})).toBeVisible();
  await page.goto('/#evidence');
  const event=page.waitForEvent('download');
  await page.getByRole('link',{name:'Download evidence',exact:true}).click();
  const file=await event;
  const evidenceFile=JSON.parse(await readFile((await file.path())!,'utf8'));
  expect(evidenceFile.status).toBe('partial');
  expect(evidenceFile.notes).toHaveLength(14);
  await page.goto('/#engineering');
  await expect(page.locator('h1')).toHaveText('Validations & Workflows');
});

test('six sample chats provide citations and meaningful downloadable deliverables', async ({ page }) => {
  test.setTimeout(90000);
  await page.goto('/');
  await openChatWorkspace(page);
  const samples=[
    {name:'From filing to debt register',file:'alphabet-debt-register.csv',text:'Principal'},
    {name:'Two sources, one financial fact',file:'meta-period-comparison.md',text:'200,966'},
    {name:'A one-cent change, a blocked export',file:'one-cent-control-scenario.json',text:'differenceCents'},
    {name:'Handle ambiguity without guessing',file:'alphabet-exception-register.csv',text:'151'},
    {name:'Inspect an actual model workflow',file:'alphabet-request-audit.json',text:'gpt-6-luna'},
    {name:'A multi-model research handoff',file:'research-handoff-example.html',text:'No OpenAI, Claude or Gemini execution is claimed'},
  ];
  for(const sample of samples) {
    await choose(page,'Sample conversation',sample.name);
    await expect(page.locator('.chat-message')).toHaveCount(6);
    await expect(page.locator('.chat-provenance')).toContainText('Authored walkthrough');
    const event=page.waitForEvent('download');
    await page.getByRole('button',{name:'Download',exact:true}).click();
    const file=await event;
    expect(file.suggestedFilename()).toBe(sample.file);
    const content=await readFile((await file.path())!,'utf8');
    expect(content).toContain(sample.text);
    await page.getByRole('button',{name:/Sources & citations/}).click();
    const sources=page.locator('.chat-sources a');
    expect(await sources.count()).toBeGreaterThanOrEqual(2);
    for (const link of await sources.all()) expect(await link.getAttribute('href')).toMatch(new RegExp('^(https://(www[.]sec[.]gov|investor[.]atmeta[.]com)|/evidence/|#)'));
  }
});

test('new chat never sends and explains the boundary for pointer and keyboard', async ({ page }) => {
  const requests:{url:string;method:string}[]=[];
  page.on('request',r=>requests.push({url:r.url(),method:r.method()}));
  await page.goto('/');
  await openChatWorkspace(page);
  await page.getByRole('button',{name:'New chat',exact:true}).click();
  const message=page.getByRole('textbox',{name:'Message',exact:true});
  await message.fill('Please run a fresh analysis');
  await page.getByRole('button',{name:'Send message',exact:true}).click();
  await expect(page.locator('.composer-notice')).toContainText('live chat and uploads are unavailable');
  await expect(page.locator('.chat-message')).toHaveCount(0);
  await expect(message).toHaveValue('Please run a fresh analysis');
  await page.getByRole('button',{name:'Dismiss demonstration notice'}).click();
  await message.press('Enter');
  await expect(page.locator('.composer-notice')).toBeVisible();
  await expect(page.locator('.chat-message')).toHaveCount(0);
  expect(requests.every(r=>r.method==='GET'&&(r.url.startsWith('http://127.0.0.1:4173/')||r.url.startsWith('data:')))).toBe(true);
});

test('Ask Agent is a visual hint and the empty composer caret starts before it', async ({ page }, testInfo) => {
  await page.goto('/');
  await openChatWorkspace(page);
  const message = page.getByRole('textbox', { name: 'Message', exact: true });
  const hint = page.locator('.composer-placeholder');
  for (const theme of ['Dark', 'Light']) {
    await choose(page, 'Appearance', theme);
    await expect(message).toHaveValue('');
    await expect(hint).toHaveText('Ask Agent');
    await message.click({ position: { x: 100, y: 8 } });
    expect(await message.evaluate(input => ({ start: (input as HTMLInputElement).selectionStart, end: (input as HTMLInputElement).selectionEnd }))).toEqual({ start: 0, end: 0 });
    await expect(message).toBeFocused();
    await page.locator('.agent-composer').screenshot({ path: '.local/ask-agent-' + testInfo.project.name + '-' + theme.toLowerCase() + '.png', caret: 'initial' });
    await message.pressSequentially('Test draft');
    await expect(message).toHaveValue('Test draft');
    await expect(hint).toHaveCount(0);
    await message.fill('');
    await expect(hint).toBeVisible();
    expect(await message.evaluate(input => (input as HTMLInputElement).selectionStart)).toBe(0);
  }
});

test('neutral dark is the default and explicit Light and System preferences still work', async ({ page }) => {
  await page.emulateMedia({colorScheme:'light'});
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass('dark');
  await expect(page.locator('html')).toHaveAttribute('data-appearance','dark');
  await choose(page,'Appearance','Light');
  await page.reload();
  await expect(page.locator('html')).not.toHaveClass('dark');
  await choose(page,'Appearance','System');
  await expect(page.locator('html')).not.toHaveClass('dark');
  await page.emulateMedia({colorScheme:'dark'});
  await expect(page.locator('html')).toHaveClass('dark');
});

test('chat examples, charts and blocked composer are accessible in both themes', async ({ page },testInfo) => {
  test.setTimeout(120000);
  for(const theme of ['Light','Dark']) {
    await page.goto('/');
    await choose(page,'Appearance',theme);
    await openChatWorkspace(page);
    for(const name of ['From filing to debt register','Two sources, one financial fact','A one-cent change, a blocked export','Handle ambiguity without guessing','Inspect an actual model workflow','A multi-model research handoff']) {
      await choose(page,'Sample conversation',name);
      await expect(page.getByRole('button',{name:'Download',exact:true})).toBeInViewport();
      const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
      expect(result.violations,theme+' '+name+' '+JSON.stringify(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})))).toEqual([]);
    }
    await page.getByRole('button',{name:'New chat',exact:true}).click();
    await page.getByRole('textbox',{name:'Message',exact:true}).fill('Draft only');
    await page.getByRole('button',{name:'Send message',exact:true}).click();
    const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
    expect(result.violations,theme+' blocked chat').toEqual([]);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)).toBe(false);
    await page.screenshot({path:'.local/showcase-'+testInfo.project.name+'-'+theme.toLowerCase()+'.png',fullPage:true});
  }
});


test('opening and switching chats starts at the latest response without pulling back a reader', async ({ page }) => {
  await page.goto('/');
  await openChatWorkspace(page);
  const thread=page.getByRole('region',{name:'Example conversation'});
  const remaining=()=>thread.evaluate(e=>Math.abs(e.scrollHeight-e.clientHeight-e.scrollTop));
  await expect.poll(remaining).toBeLessThanOrEqual(2);
  await expect(page.locator('.chat-artifact')).toBeInViewport();
  await thread.hover();
  await page.mouse.wheel(0,-400);
  await expect.poll(remaining).toBeGreaterThan(50);
  await page.getByRole('textbox',{name:'Message',exact:true}).fill('A draft only');
  await expect.poll(remaining).toBeGreaterThan(50);
  await choose(page,'Sample conversation','Inspect an actual model workflow');
  await expect.poll(remaining).toBeLessThanOrEqual(2);
  await expect(page.locator('.chat-artifact')).toContainText('Request audit');
  await page.reload();
  await openChatWorkspace(page);
  await expect.poll(remaining).toBeLessThanOrEqual(2);
  await page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Dashboard & Tools',exact:true}).click();
  await expect(page.locator('.home-case-pane')).toBeVisible();
  if(page.viewportSize()!.width <= 1000) await expect(page.locator('.home-chat-pane')).not.toBeVisible();
});
