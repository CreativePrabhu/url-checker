## URL Checker

A simple web-based **URL Checker** built with HTML, CSS, and JavaScript.  
This project validates URLs, simulates server responses, detects whether a URL is valid.

---

## Features

- **URL Syntax Validation** – Checks if the entered URL is valid.
- **File / Folder Detection** – Simple heuristic to determine if a URL is a file or folder.
- **Mock Server Simulation** – Simulates server responses.
- **Throttled Input** – Reduces unnecessary checks while typing.
- **Error Handling** – Handles invalid URLs and simulated network errors.

---

## Demo

Type a URL in the input box, e.g.:

- `https://example.com/` → folder  
- `https://example.com/file.txt` → file  
- `http:invalid` → invalid URL  

> Note: This project uses a **mock server**, so it does not actually check the internet for URLs.  

---

## Installation / Usage

1. Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/url-checker.git
cd url-checker
