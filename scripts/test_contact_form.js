import puppeteer from 'puppeteer-core';

async function testForm() {
  const browser = await puppeteer.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://localhost:4173/#contact', { waitUntil: 'networkidle0' });

  // 1. Submit empty form to trigger validation errors
  console.log('Submitting empty form...');
  await page.click('button[type="submit"]');
  await new Promise((r) => setTimeout(r, 200));

  const errors = await page.evaluate(() => {
    const errEls = document.querySelectorAll('form p');
    return Array.from(errEls).map((el) => el.textContent);
  });
  console.log('Validation errors displayed:', errors);

  // 2. Fill in valid data
  console.log('Filling form with valid data...');
  await page.type('#name', 'Alexander Wright');
  await page.type('#email', 'alexander@wright-ventures.com');
  await page.select('#projectType', 'Websites & Landing Pages');
  await page.select('#budget', '₹25,000–₹50,000');
  await page.type(
    '#description',
    'We need a bespoke editorial agency website showcasing our portfolio of venture investments with high performance.'
  );

  // Submit valid form
  console.log('Submitting valid form...');
  await page.click('button[type="submit"]');

  // Wait for success screen
  await page.waitForFunction(
    () => document.body.innerText.includes('Thank you, Alexander Wright.'),
    { timeout: 3000 }
  );

  console.log('Success state rendered correctly.');

  await page.screenshot({ path: '/tmp/audit_form_success.png' });
  console.log('Saved /tmp/audit_form_success.png');

  await browser.close();
}

testForm().catch(console.error);
