#!/usr/bin/env node

const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs');
const path = require('path');

const TARGET_URL = 'https://quotes.toscrape.com/';
const LOG_FILE = path.join(__dirname, 'crawler_execution.log');
const DATA_FILE = path.join(__dirname, 'extracted_data.json');

const logMessage = (msg) => {
  const timestamp = new Date().toISOString();
  const logString = `[${timestamp}] ${msg}\n`;
  console.log(logString.trim());
  fs.appendFileSync(LOG_FILE, logString);
};

(async () => {
  logMessage('Starting Linux Crawler Task...');

  try {
    logMessage(`Connecting to ${TARGET_URL}...`);
    const response = await axios.get(TARGET_URL, { timeout: 10000 }); // 10s timeout

    if (response.status !== 200) {
      throw new Error(`Failed with HTTP Status Code: ${response.status}`);
    }

    logMessage('Parsing HTML structure...');
    const $ = cheerio.load(response.data);
    const extractedData = [];

    $('.quote').each((index, element) => {
      const text = $(element)
        .find('.text')
        .text()
        .replace(/["\u201C\u201D]/g, '')
        .trim();
      const author = $(element).find('.author').text().trim();
      const authorLink = $(element).find('span a').attr('href');

      extractedData.push({
        id: index + 1,
        author: author,
        text: text,
        link: `https://quotes.toscrape.com${authorLink}`,
      });
    });

    if (extractedData.length === 0) {
      throw new Error(
        'No target data found. The site structure may have changed.',
      );
    }

    logMessage(`Successfully extracted ${extractedData.length} items.`);

    fs.writeFileSync(DATA_FILE, JSON.stringify(extractedData, null, 2));
    logMessage(`Data securely written to ${DATA_FILE}`);
    logMessage('Crawler finished successfully.\n---');
  } catch (error) {
    logMessage(`ERROR: ${error.message}`);
    process.exit(1);
  }
})();
