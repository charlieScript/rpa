# 🚀 RPA PDF Merger (Node.js)

A lightweight, high-performance utility built with **Node.js** to efficiently merge multiple PDF documents. This script specifically tackles the challenge of combining a 10-page PDF and a 3-page PDF into a single, seamless 13-page document.

## 📊 Performance Metrics

| Target Requirement | Achieved Result | Status |
| :--- | :--- | :--- |
| Combine 10-page & 3-page PDFs | **13-page PDF Output** | ✅ Pass |
| Process Efficiency | Fast in-memory execution | ✅ Pass |

## 🛠️ Tech Stack

* **Runtime:** Node.js (v18+)
* **Document Manipulation:** [pdf-lib](https://pdf-lib.js.org/)

## ⚡ Key Optimizations

1. **In-Memory Processing:** Uses `pdf-lib` to read, manipulate, and buffer the PDFs entirely in memory without requiring heavy system-level software (like Ghostscript or Acrobat).
2. **Efficient Byte Serialization:** Quickly copies page indices rather than re-rendering content, then serializes the new document array for rapid disk writing.

---

## 📥 Setup & Installation

**1. Clone the Repository:**
```bash
git clone YOUR_REPO_URL_HERE
cd rpa-pdf-merger