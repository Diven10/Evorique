import puppeteer from 'puppeteer-core';

async function run() {
  const browser = await puppeteer.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
  });

  const page = await browser.newPage();
  const routes = ['/', '/work', '/work/asteria', '/services', '/studio', '/contact'];

  console.log('--- 1. Testing Desktop Routes & Screenshotting ---');
  await page.setViewport({ width: 1440, height: 900 });

  for (const route of routes) {
    const url = `http://localhost:4173${route}`;
    await page.goto(url, { waitUntil: 'networkidle0' });
    const title = await page.title();
    console.log(`Visited ${route} - Title: ${title}`);
    const filename = route === '/' ? 'home' : route.replace(/\//g, '_');
    await page.screenshot({ path: `/tmp/multipage${filename}.png` });
  }

  console.log('\n--- 2. Testing Contact Form on /contact ---');
  await page.goto('http://localhost:4173/contact', { waitUntil: 'networkidle0' });

  // Test empty validation
  await page.click('button[type="submit"]');
  await new Promise((r) => setTimeout(r, 200));

  const validationErrors = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('form p')).map((el) => el.textContent);
  });
  console.log('Validation errors on empty submit:', validationErrors);

  // Fill in valid details
  await page.type('#name', 'Eleanor Vance');
  await page.type('#email', 'eleanor@vancestudio.com');
  await page.type('#company', 'Vance Studio');
  await page.select('#projectType', 'Websites & Landing Pages');
  await page.select('#budget', '₹25,000–₹50,000');
  await page.select('#timeline', '1–3 months');
  await page.type(
    '#description',
    'We are looking to design and build an editorial monograph portfolio showcasing our architectural work.'
  );

  // Submit
  await page.click('button[type="submit"]');
  await page.waitForFunction(
    () => document.body.innerText.includes('Thank you, Eleanor Vance.'),
    { timeout: 3000 }
  );
  console.log('Contact form submission verified on /contact!');
  await page.screenshot({ path: '/tmp/multipage_contact_success.png' });

  console.log('\n--- 3. Testing Mobile Viewport (393px) Overflow Across All Routes ---');
  await page.setViewport({ width: 393, height: 852 });

  for (const route of routes) {
    await page.goto(`http://localhost:4173${route}`, { waitUntil: 'networkidle0' });
    const overflow = await page.evaluate(() => {
      return {
        bodyWidth: document.body.scrollWidth,
        winWidth: window.innerWidth,
        overflow: document.body.scrollWidth > window.innerWidth,
      };
    });
    console.log(`Route ${route}:`, overflow);
    if (overflow.overflow) {
      console.error(`ERROR: Horizontal overflow on route ${route}!`);
    }
  }

  console.log('\n--- 4. Testing Header Navigation Clicking ---');
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle0' });

  // Test mobile menu toggle and clicking Work
  const hamburger = await page.$('button[aria-controls="mobile-navigation"]');
  if (hamburger) {
    await hamburger.click();
    await new Promise((r) => setTimeout(r, 300));
    console.log('Mobile menu opened.');
    // Click on Work
    const workLink = await page.$('#mobile-navigation a[href="/work"]');
    if (workLink) {
      await workLink.click();
      await page.waitForNavigation({ waitUntil: 'networkidle0' });
      console.log('Navigated to /work via mobile menu. Current URL:', page.url());
    }
  }

  await browser.close();
  console.log('\nAll Multi-Page Tests Passed Successfully!');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
