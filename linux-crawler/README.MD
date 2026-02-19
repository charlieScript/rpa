# Quest 4: Autonomous Linux Web Crawler

A robust, lightweight web crawler built for Linux environments. This script utilizes Node.js, Axios, and Cheerio to fetch and extract data without the heavy overhead of a GUI-based browser, making it ideal for background automation via Cron jobs.

##  Features
* **Headless & Lightweight:** Uses HTTP requests and DOM parsing instead of a browser engine.
* **Structured Output:** Automatically structures scraped data into a clean JSON format.
* **Persistent Logging:** Implements dual-logging (Console & File system) to track automated executions.
* **Robust Error Handling:** Includes network timeouts, HTTP status validation, and Linux-standard exit codes (`process.exit(1)`).

## 🖥️ Setup & Execution (Linux)

**1. Install Dependencies:**
\`\`\`bash
npm install axios cheerio
\`\`\`

**2. Grant Execution Permissions:**
\`\`\`bash
chmod +x index.js.js
\`\`\`

**3. Manual Execution:**
\`\`\`bash
./index.js.js
\`\`\`

##  Automation (Cron Job)
To run this script autonomously every hour, add the following to your `crontab` (`crontab -e`):

\`\`\`bash
0 * * * * /usr/bin/node /absolute/path/to/index.js.js >> /absolute/path/to/cron_sys.log 2>&1
\`\`\`

## 🎥 Demonstration & Logs
* **Loom Video:** [[Insert Link Here]](https://www.loom.com/share/aff06f6766334afcbf9cb99db18aaad0)
* **Log Verification:** Check `crawler_execution.log` to view historical execution success and error catching.