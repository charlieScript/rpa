const fs = require('fs');
const PDFDocument = require('pdfkit');

// Using a highly stable URL for Nanum Gothic
const fontUrl =
  'https://raw.githubusercontent.com/google/fonts/main/ofl/nanumgothic/NanumGothic-Regular.ttf';
const fontPath = 'NanumGothic-Regular.ttf';
const pdfPath = 'korean_sample.pdf';

const dummyKoreanText = `
안녕하세요! 
이것은 RPA 퀘스트 3을 위한 테스트 문서입니다. 

로봇 프로세스 자동화(RPA)는 비즈니스 프로세스를 자동화하는 기술입니다. 
이 문서를 성공적으로 영어로 번역했다면, 당신의 스크립트가 완벽하게 작동하고 있다는 뜻입니다. 

수고하셨습니다!
`;

(async () => {
  try {
    // 1. Safely download the font using Node's native fetch
    if (!fs.existsSync(fontPath)) {
      console.log('⏳ Downloading Korean font (Nanum Gothic)...');
      const response = await fetch(fontUrl);

      if (!response.ok) {
        throw new Error(
          `HTTP Error: ${response.status} - ${response.statusText}`,
        );
      }

      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      fs.writeFileSync(fontPath, buffer);
      console.log('✅ Font downloaded successfully.');
    } else {
      console.log('✅ Font already exists locally.');
    }

    // 2. Initialize the PDF Document
    console.log('📝 Generating korean_sample.pdf...');
    const doc = new PDFDocument();
    doc.pipe(fs.createWriteStream(pdfPath));

    // 3. Register the downloaded font and write the text
    doc
      .font(fontPath)
      .fontSize(16)
      .text('RPA 테스트 문서 (RPA Test Document)', {
        underline: true,
        align: 'center',
      })
      .moveDown()
      .fontSize(12)
      .text(dummyKoreanText, { align: 'left', lineGap: 5 });

    // 4. Finalize the document
    doc.end();

    console.log(
      `✅ Success! '${pdfPath}' has been generated and is ready for Quest 3.`,
    );
  } catch (error) {
    console.error('❌ Failed to generate dummy PDF:', error.message || error);
  }
})();
