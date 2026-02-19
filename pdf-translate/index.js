import fs from 'fs';
import { PDFParse } from 'pdf-parse';
import translate from 'google-translate-api-x';
import PDFDocument from 'pdfkit';
import Tesseract from 'tesseract.js';

const INPUT_FILE = 'korean_sample.pdf';
const OUTPUT_FILE = 'translated_bilingual.pdf';


function chunkText(text, maxLength = 4000) {
  const chunks = [];
  let start = 0;

  while (start < text.length) {
    chunks.push(text.slice(start, start + maxLength));
    start += maxLength;
  }

  return chunks;
}



(async () => {
  const startTime = Date.now();

  try {
    const buffer = fs.readFileSync(INPUT_FILE);

    const pdfData = new PDFParse({ data: buffer });
    let koreanText = (await pdfData.getText()).text;

    if (!koreanText) {
      throw new Error('No text found in the PDF. It might be an image-based PDF.');
    }

    console.log(`Extracted ${koreanText.length} characters\n`);

    /* -----------------------------
       Translate in chunks
    ------------------------------ */

    const chunks = chunkText(koreanText);
    let englishText = '';

    for (let i = 0; i < chunks.length; i++) {
      const res = await translate(chunks[i], { to: 'en' });
      englishText += res.text + '\n';
    }


    /* -----------------------------
       Generate bilingual PDF
    ------------------------------ */

    const doc = new PDFDocument();

    doc.pipe(fs.createWriteStream(OUTPUT_FILE));

    doc.font('Helvetica').fontSize(12).text(englishText, {
      align: 'left',
      columns: 1,
      paragraphGap: 5,
    });

    doc.end();

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);

    console.log(`📁 Saved to: ${OUTPUT_FILE}`);
    console.log(`Completed in ${duration}s`);
  } catch (err) {
    console.error('Failed:', err.message);
  }
})();
