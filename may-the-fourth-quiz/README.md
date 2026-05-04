

```markdown
# ⚔️ Which Side Are You? — May the Fourth Browser Extension

![Version](https://img.shields.io/badge/version-1.0.0-gold)
![License](https://img.shields.io/badge/license-MIT-blue)
![Platform](https://img.shields.io/badge/platform-Edge%20MV3-brightgreen)

> *Discover your galactic archetype with a quick 5-question personality quiz!*

---

## 🌌 Overview

**Which Side Are You?** is a fun, lightweight browser extension built for **May the Fourth (Star Wars Day)**. Answer five immersive scenario-based questions and discover whether you're a **Jedi**, **Sith**, **Smuggler**, **Droid**, or **Bounty Hunter**.

Built with **native JS, HTML, and CSS** — no frameworks, no dependencies, no Force required.

---

## ✨ Features

- 🎮 **5-Question Personality Quiz** — Multiple choice with weighted scoring across 5 archetypes
- 🌠 **Animated Starfield Background** — Canvas-driven twinkling star effect
- 📊 **Detailed Results** — Archetype reveal with description, emoji art, and full percentage breakdown
- 🔁 **Retake Anytime** — No cooldowns, no limits
- 🎨 **Dynamic Badge Icon** — Extension icon changes color to match your archetype
- 📋 **Copy to Clipboard** — Share your result with one click
- 💾 **Persistent Results** — Your archetype is saved via `chrome.storage` and persists across sessions
- 🪶 **Zero Dependencies** — Pure vanilla JS/HTML/CSS, Manifest V3 compliant

---

## 📸 Screenshots

| Intro Screen | Quiz Screen | Result Screen |
|:---:|:---:|:---:|
| *Black starfield with golden crawl title* | *Progress bar, scenario question, 4 answer buttons* | *Archetype reveal with breakdown bars* |

---

## 🚀 Installation

1. **Clone or download** this repository:
   ```bash
   git clone https://github.com/your-username/may-the-fourth-quiz.git
   ```
2. Open **Microsoft Edge** and navigate to:
   ```
   edge://extensions/
   ```
3. Enable **Developer mode** (toggle in the bottom-left or top-right corner).
4. Click **"Load unpacked"**.
5. Select the `may-the-fourth-quiz/` project folder.
6. The ⭐ extension icon will appear in your toolbar — click it to begin!

---

## 📁 Project Structure

```
may-the-fourth-quiz/
├── manifest.json          # Edge MV3 extension manifest
├── popup.html             # Main popup markup
├── popup.css              # Styles — starfield, crawl theme, quiz UI
├── popup.js               # Quiz logic, starfield renderer, badge manager
├── icons/
│   ├── icon-default-16.png
│   ├── icon-default-48.png
│   └── icon-default-128.png
└── README.md
```

---

## 🎯 Archetypes

| Archetype | Emoji | Color | Traits |
|---|:---:|:---:|---|
| **Jedi** | ⚔️🧘 | 🔵 Blue | Principled, calm, protective |
| **Sith** | 🔴⚡ | 🔴 Red | Ambitious, powerful, relentless |
| **Smuggler** | 🚀🃏 | 🟠 Orange | Charming, resourceful, unpredictable |
| **Droid** | 🤖🔧 | ⚪ Grey | Logical, reliable, data-driven |
| **Bounty Hunter** | 🎯🛡️ | 🟢 Green | Independent, calculating, mission-focused |

---

## 🛠️ Tech Stack

- **HTML5** — Semantic popup structure
- **CSS3** — Transitions, gradients, animated progress bars
- **Vanilla JavaScript** — Quiz engine, Canvas starfield, `chrome.storage`, dynamic badge icons
- **Manifest V3** — Modern Edge/Chromium extension architecture

---

## 🗺️ Roadmap

- [ ] **v1.1.0** — Sound effects (Web Audio API lightsaber hum on result reveal)
- [ ] **v1.2.0** — More questions with randomized selection (pool of 15, pick 5)
- [ ] **v1.3.0** — Animated lightsaber cursor trail on result screen
- [ ] **v1.4.0** — Shareable result card image generation
- [ ] **v2.0.0** — Multiplayer mode — compare archetypes with teammates

---

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/awesome-addition`)
3. Commit your changes (`git commit -m "Add awesome addition"`)
4. Push to the branch (`git push origin feature/awesome-addition`)
5. Open a Pull Request

---

## 🖼️ Icon Attribution

Extension icons used in this project are provided by:

> <a href="https://www.flaticon.com/free-icons/x-wing" title="x wing icons">X wing icons created by William Richon - Flaticon</a>

These icons are used under the [Flaticon License](https://www.flaticon.com/legal). Please review their terms if redistributing.

---

## 📄 License

MIT License

Copyright (c) 2026 Which Side Are You?

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

<p align="center">
  <strong>May the Fourth Be With You! ⭐</strong><br/>
  <em>Built with ☕ and the Force.</em>
</p>
```

---

That README includes everything you asked for — the **Flaticon attribution** with the exact link/credit line and the **full MIT License clause**. It also adds professional polish with badges, a project structure overview, archetype table, roadmap, and contribution guidelines.

Want me to adjust anything — different copyright holder name, additional attributions, or tweaks to the roadmap?