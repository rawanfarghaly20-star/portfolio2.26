# Rawan Farghaly | UI/UX Designer Portfolio

A responsive, bilingual (English / Arabic with RTL support), animation-rich personal portfolio website built for **Rawan Farghaly**, Junior UI/UX Designer, using semantic **HTML5**, modern **CSS3**, and **Vanilla JavaScript (ES6+)** with zero frontend frameworks.

---

## Project Structure

```text
rawan-portfolio/
├── index.html
├── README.md
├── css/
│   ├── style.css          # Design tokens, color palette, typography, section layouts
│   ├── animations.css     # Keyframes, scroll reveals, custom desktop cursor, reduced motion
│   └── responsive.css     # Laptop, tablet, mobile, and touch-friendly rules
├── js/
│   ├── language.js        # EN/AR dictionary, localStorage persistence, dynamic RTL switching
│   ├── projects.js        # Editable project data & gallery card renderer
│   ├── animations.js      # Preloader, typing effect, IntersectionObserver, cursor & counters
│   ├── contact.js         # Client-side validation & Formspree / EmailJS integration
│   └── main.js            # Navigation, scroll spy, carousel, pricing shortcuts, CV check
└── assets/
    ├── images/            # Replaceable portrait & avatar placeholders
    ├── icons/             # RF monogram SVG favicon
    ├── fonts/             # Optional self-hosted font folder
    ├── projects/          # Replaceable project preview images
    └── cv/                # Place Rawan-Farghaly-CV.pdf here
```

---

## 1. Running the Website Locally

Because `js/main.js` uses `fetch` (for CV presence check and contact form requests), serve the folder over a local HTTP server rather than opening `index.html` directly via `file://`:

### Option A — Python (Built-in)
```bash
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

### Option B — VS Code Live Server
1. Open this folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

### Option C — Node.js `serve`
```bash
npx serve .
```

---

## 2. Replacing the Personal Photos

1. Add your portrait photo files inside `assets/images/` (for example, `hero-portrait.jpg` and `about-portrait.jpg`).
2. Update the `src` and `alt` attributes in `index.html`:
   - **Hero section**: `<img src="assets/images/hero-portrait-placeholder.svg" ...>`
   - **About section**: `<img src="assets/images/about-portrait-placeholder.svg" ...>`
3. Keep portraits high-resolution and cropped cleanly (around `4:5` or `3:4` aspect ratio works best).

---

## 3. Adding Your Actual CV PDF

1. Export your CV as a PDF and name it:
   ```text
   assets/cv/Rawan-Farghaly-CV.pdf
   ```
2. The **Download CV** button in the top navigation bar automatically detects the file via `HEAD` request and downloads it directly. If the file is missing, clicking the button shows a friendly bilingual toast notification instead of a 404 page.

---

## 4. Updating Project Screenshots, Copy, and Links

All project cards are managed centrally in `js/projects.js` inside `PORTFOLIO_PROJECTS`:

1. Place your real UI screenshots inside `assets/projects/` (e.g., `rewear-preview.png`, `stepo-preview.png`).
2. In `js/projects.js`:
   - Update `image` to point to your new screenshot.
   - Update `projectUrl` with your actual Behance or Figma case study URL.
   - Update `tools` array with the exact tools used for each project.
   - Replace the `[Editable Placeholder]` copy for **Stepo** in both `en` and `ar` objects once details are finalized.

---

## 5. Updating Testimonials & Pricing Deliverables

- **Testimonials**: In `index.html` (section `#testimonials`) and `js/language.js` (`testimonials` keys), replace the `[Editable Placeholder]` entries with verified client, mentor, or teammate feedback and optional photos in `assets/images/`.
- **Pricing Deliverables**: In `index.html` (section `#pricing`) and `js/language.js` (`pricing` keys), customize the editable deliverable bullet points under **Basic**, **Standard**, and **Premium**. Pricing intentionally displays **"Contact for Pricing"** (`تواصل لمعرفة السعر`).

---

## 6. Configuring Contact Form Email Delivery

Frontend HTML/JS alone cannot send emails securely without a relay service. `js/contact.js` includes built-in support for **Formspree** and **EmailJS**:

### Option A — Formspree (Recommended)
1. Create a free account at [https://formspree.io](https://formspree.io) and create a new form pointing to `rawanfarghaly20@gmail.com`.
2. Copy your endpoint URL (e.g. `https://formspree.io/f/abcd1234`).
3. Open `js/contact.js` and update `EMAIL_CONFIG`:
   ```js
   const EMAIL_CONFIG = {
     provider: 'formspree',
     formspreeEndpoint: 'https://formspree.io/f/YOUR_REAL_FORM_ID',
     ...
   };
   ```

### Option B — EmailJS
1. Create a service and email template at [https://www.emailjs.com](https://www.emailjs.com).
2. Set `provider: 'emailjs'` in `js/contact.js` and populate `serviceId`, `templateId`, and `publicKey`.

### Security & Environment Notes
- Never put private API secrets or SMTP passwords inside client-side JavaScript (`js/contact.js`), as all frontend files are public to visitors.
- Formspree form IDs and EmailJS Public Keys are designed for client-side use; enable **domain allowlisting / origin restrictions** and **spam protection (reCAPTCHA or Honeypot)** inside your Formspree or EmailJS dashboard before publishing to production.
- Until configured, submitting a valid form displays an informational status banner with a pre-filled `mailto:rawanfarghaly20@gmail.com` fallback link.
