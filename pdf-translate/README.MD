# 🚀 RPA PDF Translator (Node.js)

An automated RPA pipeline designed to extract text from a Korean PDF, translate the content to English using Google Translate, and generate a new, cleanly formatted English PDF document.

## 🛠️ Tech Stack

* **Runtime:** Node.js (v18+)
* **Text Extraction:** `pdf-parse`
* **Translation:** `google-translate-api-x`
* **PDF Generation:** `pdfkit`

## ⚡ Architectural Note on PDF "Overlapping"

Native PDFs are compiled using absolute X/Y coordinate rendering rather than dynamic DOM-like flow. Because erasing existing text and perfectly overlapping new text requires complex bounding-box manipulation and system-level OCR, this script takes the highly efficient route of extracting the raw data, translating it, and flowing it into a newly generated document to ensure perfect readability.

## 🚀 Usage Instructions

1. Install dependencies: `npm install pdf-parse google-translate-api-x pdfkit`
2. Place your target Korean PDF in the root directory and name it `korean_sample.pdf`.
3. Run the script: `node index.js`
4. Retrieve your output file: `translated_english.pdf`.


## Demonstration
https://www.loom.com/share/557ebdcccc484f7795b0a8ed88757664