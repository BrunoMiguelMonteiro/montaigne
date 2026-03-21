import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('BROWSER LOG:', msg.text()));

  await page.goto('http://localhost:4321', { waitUntil: 'domcontentloaded' });
  
  const themeToggle = await page.$('#theme-toggle');
  
  const classListBefore = await page.evaluate(() => Array.from(document.documentElement.classList));
  console.log('Classes on HTML before click:', classListBefore);

  await themeToggle.click();
  
  const classListAfter = await page.evaluate(() => Array.from(document.documentElement.classList));
  console.log('Classes on HTML after click:', classListAfter);

  await browser.close();
})();
