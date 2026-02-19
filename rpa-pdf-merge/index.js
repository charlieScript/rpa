const { PDFDocument } = require('pdf-lib');
const fs = require('fs');
const path = require('path');

(async () => {
  const startTime = Date.now();

  try {
    console.log('Starting PDF merge process...');

    const pdfAPath = path.join(__dirname, 'pdfA.pdf');
    const pdfBPath = path.join(__dirname, 'pdfB.pdf');
    const outputPath = path.join(__dirname, 'merged_document.pdf');

    const pdfABytes = fs.readFileSync(pdfAPath);
    const pdfBBytes = fs.readFileSync(pdfBPath);

    const pdfDocA = await PDFDocument.load(pdfABytes);
    const pdfDocB = await PDFDocument.load(pdfBBytes);

    const mergedPdf = await PDFDocument.create();

    const copiedPagesA = await mergedPdf.copyPages(
      pdfDocA,
      pdfDocA.getPageIndices(),
    );
    copiedPagesA.forEach((page) => mergedPdf.addPage(page));

    const copiedPagesB = await mergedPdf.copyPages(
      pdfDocB,
      pdfDocB.getPageIndices(),
    );
    copiedPagesB.forEach((page) => mergedPdf.addPage(page));

    const mergedPdfBytes = await mergedPdf.save();
    fs.writeFileSync(outputPath, mergedPdfBytes);

    const duration = (Date.now() - startTime) / 1000;

    const totalPages = mergedPdf.getPageCount();

    console.log(`PDFs merged successfully in ${duration}s!`);
    console.log(`Total Pages: ${totalPages} (Expected: 13)`);
    console.log(`Saved to: ${outputPath}`);
  } catch (error) {
    console.error('PDF Merge Failed:', error);
  }
})();
