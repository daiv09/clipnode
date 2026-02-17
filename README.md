# ClipNode

**ClipNode** is a minimalist, high-performance Chrome Extension designed to manage your clipboard history seamlessly. It captures everything you copy across the web, allowing you to search, reuse, and manage snippets with zero friction.

---

## 🚀 Features

* **Automatic Capture**: Automatically saves any text you copy from any website.
* **Sequential History**: Keeps track of your last 50 clips in a clean, chronological list.
* **Instant Search**: Real-time filtering to find specific snippets fast.
* **Pro UI/UX**: Minimalist design with a flat aesthetic, crisp blue border hover states, and dark mode support.
* **Smart Badge**: The extension icon displays the current number of saved clips at a glance.
* **Privacy Focused**: All data is stored locally in your browser's `chrome.storage.local`.

## 🛠️ Tech Stack

* **Manifest V3**: Built using the latest Chrome Extension standards for security and performance.
* **Service Workers**: Efficient background processing for handling storage and badge updates.
* **Content Scripts**: Reliable DOM interaction to bridge web content and storage.
* **Vanilla JS/CSS**: Lightweight and fast, no heavy frameworks required.

## 📦 Installation

1.  **Clone the repository**:
    ```bash
    git clone [https://github.com/DaiwiikHarihar/ClipNode.git](https://github.com/DaiwiikHarihar/ClipNode.git)
    ```
2.  **Open Chrome Extensions**: Navigate to `chrome://extensions/` in your browser.
3.  **Enable Developer Mode**: Toggle the switch in the top right corner.
4.  **Load Unpacked**: Click "Load unpacked" and select the project folder containing the files.

## ⌨️ Shortcuts

* **Open Clipboard**: `Ctrl + Shift + L` (Mac: `Command + Shift + L`).

## 📁 Project Structure

```text
├── manifest.json    # Extension configuration
├── popup.html       # Main UI structure
├── popup.js         # UI logic and search
├── background.js    # Service worker for storage and badge
├── content.js       # Captures copy events from tabs
└── logo.png         # Extension icon
```

##  Contributing

Contributions are welcome! If you have suggestions for new features or improvements, feel free to open an issue or submit a pull request.

## License
This project is licensed under the MIT License.

**Developed** by <u>Daiwiik Harihar</u> ***Full-Stack Developer | AI Research Intern***