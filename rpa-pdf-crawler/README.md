# 🚀 RPA PDF Crawler (Node.js)

A high-performance Robotic Process Automation (RPA) script designed to search, extract, and download PDF data in **under 8 seconds**. Built with **Node.js** and **Playwright**, this crawler is optimized for Windows environments to handle address-based queries and local file storage.


## Tech Stack

* **Runtime:** Node.js (v18+)
* **Automation:** [Playwright](https://playwright.dev/) (Chromium)
* **Optimization:** Request Interception & Resource Blocking

## Key Optimizations



1. **Headless Execution:** Reduces CPU/GPU overhead by running without a GUI.
2. **Resource Interception:** Specifically blocks `images`, `fonts`, and `CSS` to ensure the script only loads the HTML and the PDF binary.
3. **Event-Driven Downloads:** Utilizes Playwright’s `download` event listener to capture the file stream directly rather than waiting for the browser to render a PDF viewer.

---

## 📥 Setup & Installation

1. **Clone the Repository:**
```bash
cd rpa-pdf-crawler

```


2. **Install Dependencies:**
```bash
npm install
npx playwright install chromium

```


3. **Environment Configuration:**
Ensure you are on a **Windows** machine. Create a `/downloads` folder in the root directory:
```bash
mkdir downloads

```



---

## Usage

1. Open `index.js` and update the `targetURL` and `selectors` to match your specific target site if necessary.
2. Run the RPA process:
```bash
node index.js

```



---

## 🎥 Demonstration

**[Click here to watch the Loom Video](https://www.loom.com/share/26aad590132343fd97b11d26b2785a04)**

*The video demonstrates the end-to-end RPA flow, file system verification, and the final execution timer.*

---

## License

MIT License - Developed for RPA Challenge Quest 1.

