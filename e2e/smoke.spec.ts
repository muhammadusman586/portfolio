import { expect, test, type Page } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  // Keep tests hermetic: no real GitHub calls.
  await page.route('https://api.github.com/**', (r) => r.fulfill({ json: [] }));
});

const trackErrors = (page: Page) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  return errors;
};

test('home renders every stop with no errors or sideways scroll', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/');
  await expect(page).toHaveTitle('Muhammad Usman — Software & AI Engineer');
  await expect(page.getByRole('heading', { level: 1, name: 'Muhammad Usman' })).toBeVisible();
  for (const name of ['Email', 'GitHub', 'LinkedIn', 'Résumé']) {
    const link = page.locator('.hero').getByRole('link', { name, exact: true });
    await expect(link).toBeInViewport();
    const destination = await page.locator('.contact .links').getByRole('link', { name, exact: true }).getAttribute('href');
    await expect(link).toHaveAttribute('href', destination!);
  }
  await expect(page.locator('.project')).toHaveCount(6);
  await expect(page.locator('.trail')).toHaveCount(1);
  await expect(page.locator('dialog')).toHaveCount(0);
  await expect(page.getByText('No public pushes lately')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  expect(errors).toEqual([]);
});

test('the tour goes through six projects with only available links', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /Explore skills/ }).click();
  await expect(page.locator('#skills h2')).toBeInViewport();
  await page.locator('#skills .pager').click();
  const names = ['AI Teammates','Speakwise','ClarityHero','Dialpad → Quickbase','Roofing ops platform','Hirrd'];
  for (const [index, name] of names.entries()) {
    const project = page.locator('.project').nth(index);
    await expect(project.locator('h2')).toBeInViewport();
    await expect(project.locator('h2')).toHaveText(name);
    const links = project.locator('.actions a');
    if ([0,1,5].includes(index)) {
      await expect(links).toHaveCount(2);
      await expect(links.first()).toHaveAttribute('href', /^https:.*vercel.app/);
      await expect(links.last()).toHaveAttribute('href', /^https:\/\/github.com\/muhammadusman586\//);
      await expect.poll(() => project.locator('img').evaluate((el: HTMLImageElement) => el.naturalWidth)).toBe(1280);
    } else {
      await expect(links).toHaveCount(0);
    }
    await project.locator('.pager a').last().click();
  }
  await expect(page.locator('#about h2')).toBeInViewport();
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await expect(page.locator('.trail')).toHaveAttribute('data-action', 'coding');
});

test('shared project links land in the forest at the requested project', async ({ page }) => {
  await page.goto('/#clarityhero');
  await expect(page.locator('#clarityhero h2')).toBeInViewport();
});

test('experience milestones change the visible record', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Experience', exact:true }).click();
  for (const [org, role] of [['Sixlogics', 'Associate Software Engineer'], ['FAST NUCES', 'BS Computer Science'], ['RipeSeed', 'Software Engineer']]) {
    const button = page.getByRole('button', { name: org });
    await button.click();
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#experience h3')).toHaveText(role);
  }
});

test('twilight is the default and the contact controls work', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Contact', exact: true }).click();
  await expect(page.getByRole('link', { name: 'Let’s talk.' })).toBeInViewport();
  const toggle = page.getByRole('switch');
  await expect(toggle).toBeChecked();
  await toggle.click();
  await expect(page.locator('html')).toHaveClass(/day/);
  await toggle.click();
  await expect(toggle).toBeChecked();
  await page.getByRole('link', { name: /Back to top/ }).click();
  await expect(page.locator('h1')).toBeInViewport();
});

test('reduced motion keeps direct navigation available', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.word').first()).toHaveCSS('animation-name','none');
  await page.getByRole('link', { name: 'About', exact: true }).click();
  await expect(page.locator('#about h2')).toBeInViewport();
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await expect(page.locator('.trail')).toHaveAttribute('data-action', 'coding');
});

test('the trail starts at the desk, crosses the bridge and ends at the cabin', async ({ page }) => {
  await page.goto('/');
  const canvas = page.locator('.trail');
  await expect(canvas).toHaveAttribute('data-action', 'typing');
  await page.evaluate(() => scrollTo({ top: innerHeight * 1.2, behavior: 'instant' }));
  await expect(canvas).toHaveAttribute('data-action', 'packing');
  await page.evaluate(() => scrollTo({ top: innerHeight * 4, behavior: 'instant' }));
  await expect(canvas).toHaveAttribute('data-action', 'resting');
  await page.evaluate(() => document.querySelector('#contact')!.scrollIntoView({behavior:'instant'}));
  await expect(canvas).toHaveAttribute('data-action', 'waving');
  await expect(canvas).toHaveAttribute('data-action', 'entering');
  await expect(canvas).toHaveAttribute('data-action', 'coding');
  await expect(page.locator('.contact .links')).toHaveCSS('opacity', '1');
  const lights = page.getByRole('button', { name: /Cabin lights/ });
  await lights.click();
  await expect(page.locator('#contact')).toHaveAttribute('data-lit', 'false');
});

test('forest sounds start muted and can be switched on and off', async ({ page }) => {
  await page.goto('/');
  const sound = page.getByRole('button', { name: 'Forest sounds' });
  await expect(sound).toHaveAttribute('aria-pressed', 'false');
  await sound.click();
  await expect(sound).toHaveAttribute('aria-pressed', 'true');
  await sound.click();
  await expect(sound).toHaveAttribute('aria-pressed', 'false');
});

test('skills switch between disciplines and load all technology icons', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('navigation', {name:'Main'}).getByRole('link', {name:'Skills'}).click();
  const section = page.locator('#skills');
  await expect(section.locator('h2')).toBeInViewport();
  for (const [label, count] of [['AI & Agents',8], ['Frontend',14], ['Backend',15], ['Cloud',22]] as const) {
    const button = section.getByRole('button', {name:label});
    await button.click();
    await expect(button).toHaveAttribute('aria-pressed','true');
    const icons = section.locator('li img');
    await expect(icons).toHaveCount(count);
    await expect.poll(()=>icons.evaluateAll(images=>images.every(img=>(img as HTMLImageElement).naturalWidth>0))).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  }
  await section.getByRole('link', {name:/Projects/}).click();
  await expect(page.locator('.project h2').first()).toBeInViewport();
});
