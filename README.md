# Luminary – Responsive Example Landing Page

A clean, accessible, and fully responsive static landing page built with plain HTML, CSS, and JavaScript.  
No build tools, no dependencies – just open the file and go.

---

## ✨ Features

- **Modern design system** – CSS custom properties for colours, typography, and spacing with full light/dark mode support
- **Responsive layout** – fluid grids and media queries that work from 320 px phones to 4 K displays
- **Scroll-reveal animations** – powered by the Intersection Observer API
- **Mobile hamburger menu** – animated toggle with accessible ARIA attributes
- **Dark mode toggle** – persists preference to `localStorage`; respects `prefers-color-scheme`
- **Accessibility first** – semantic HTML5, ARIA labels, visible focus styles, and sufficient colour contrast
- **Zero dependencies** – pure HTML / CSS / JavaScript

---

## 📁 Project Structure

```
Example/
├── index.html   # Page markup
├── styles.css   # Design tokens, layout, components, animations
├── script.js    # Smooth scroll, reveal, nav toggle, dark mode
└── README.md
```

---

## 🚀 How to View Locally

### Option 1 – Open directly in a browser

```bash
# Clone the repository
git clone https://github.com/maviyaattar/Example.git
cd Example

# Open the page (macOS / Linux)
open index.html

# Windows
start index.html
```

### Option 2 – Serve with a local HTTP server (recommended)

Using **Python 3** (pre-installed on most systems):

```bash
python -m http.server 8080
# Then visit http://localhost:8080
```

Using **Node.js / npx**:

```bash
npx serve .
# Then visit the URL shown in the terminal
```

---

## 🛠 Customisation

All visual design tokens live at the top of `styles.css` inside `:root { … }`.  
Swap colours, fonts, and spacing there without touching any other code.

---

## 📄 Licence

MIT – free to use in personal and commercial projects.