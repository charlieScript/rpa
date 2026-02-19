# 🚀 RPA PDF Merger (Node.js)

A lightweight, high-performance utility built with **Node.js** to efficiently merge multiple PDF documents. This script specifically tackles the challenge of combining a 10-page PDF and a 3-page PDF into a single, seamless 13-page document.



## 🛠️ Tech Stack

* **Runtime:** Node.js (v18+)
* **Document Manipulation:** [pdf-lib](https://pdf-lib.js.org/)

## ⚡ Key Optimizations

1. **In-Memory Processing:** Uses `pdf-lib` to read, manipulate, and buffer the PDFs entirely in memory without requiring heavy system-level software (like Ghostscript or Acrobat).
2. **Efficient Byte Serialization:** Quickly copies page indices rather than re-rendering content, then serializes the new document array for rapid disk writing.

---

## Setup & Installation

**1. Clone the Repository:**
```bash

cd rpa-pdf-merger
npm install
```

## Usage 

node index.js



## Demonstrtation


https://www.loom.com/share/f97f347014de4623ac460a8741f5cd19