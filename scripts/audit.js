import puppeteer from 'puppeteer-core';

async function run() {
  const browser = await puppeteer.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
  });

  const page = await browser.newPage();
  
  // Test Mobile Viewport
  await page.setViewport({ width: 393, height: 852 });
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle0' });

  const metrics = await page.evaluate(() => {
    const docWidth = document.documentElement.scrollWidth;
    const bodyWidth = document.body.scrollWidth;
    const winWidth = window.innerWidth;

    const overflowing = [];
    const all = document.querySelectorAll('*');
    for (const el of all) {
      const rect = el.getBoundingClientRect();
      if (rect.right > winWidth + 1 || rect.width > winWidth + 1) {
        overflowing.push({
          tag: el.tagName,
          id: el.id,
          className: el.className,
          right: rect.right,
          width: rect.width,
        });
      }
    }

    return {
      winWidth,
      docWidth,
      bodyWidth,
      overflowingCount: overflowing.length,
      overflowing: overflowing.slice(0, 10),
    };
  });

  console.log('Mobile Metrics (393px width):', JSON.stringify(metrics, null, 2));

  // Take mobile screenshot
  await page.screenshot({ path: '/tmp/audit_mobile_hero.png' });

  // Test Hamburger Menu click
  const menuButton = await page.$('button[aria-controls="mobile-navigation"]');
  if (menuButton) {
    console.log('Found mobile menu button, clicking...');
    await menuButton.click();
    await new Promise((r) => setTimeout(r, 300));
    await page.screenshot({ path: '/tmp/audit_mobile_menu_open.png' });
    console.log('Saved /tmp/audit_mobile_menu_open.png');
  } else {
    console.log('Mobile menu button NOT found!');
  }

  // Test Desktop Viewport
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: '/tmp/audit_desktop_hero.png' });

  // Test Case Studies
  for (const slug of ['asteria', 'rainsonar', 'business-website']) {
    await page.goto(`http://localhost:4173/work/${slug}`, { waitUntil: 'networkidle0' });
    await page.screenshot({ path: `/tmp/audit_case_${slug}.png` });
    console.log(`Saved /tmp/audit_case_${slug}.png`);
  }

  // Test 404 Route
  await page.goto('http://localhost:4173/work/invalid-route', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: '/tmp/audit_404.png' });
  console.log('Saved /tmp/audit_404.png');

  await browser.close();
}

run().catch(console.error);
