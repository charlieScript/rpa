const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const startTime = Date.now();

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    acceptDownloads: true,
  });
  const page = await context.newPage();

  await page.route('**/*.{png,jpg,jpeg,gif,svg,css,woff,woff2}', (route) =>
    route.abort(),
  );

  try {
    console.log('Navigating to target...');
    await page.goto('https://rpa-crawler.vercel.app/', {
      waitUntil: 'domcontentloaded',
    });

    await page.fill('#address-search', '123 RPA Way, Tech City');
    await page.press('#address-search', 'Enter');

    const pdfLink = await page.waitForSelector('a[href$=".pdf"]', {
      timeout: 5000,
    });


    console.log('PDF found, starting download...');

    const downloadPromise = page.waitForEvent('download');
    await pdfLink.click();
    const download = await downloadPromise;
    const downloadFolder = path.join(__dirname, 'downloads');
    if (!fs.existsSync(downloadFolder)) fs.mkdirSync(downloadFolder);
    const filePath = path.join(downloadFolder, download.suggestedFilename());
    await download.saveAs(filePath);

    const duration = (Date.now() - startTime) / 1000;
    console.log(`Task Completed in ${duration}s`);
    console.log(`Saved to: ${filePath}`);
  } catch (error) {
    console.error('RPA Process Failed:', error);
  } finally {
    await browser.close();
  }
})();
