# Sai Karthik Batchu – Portfolio

A clean, single-page portfolio site built with **plain HTML, CSS and vanilla JavaScript** — no frameworks, no build tools, no dependencies.

## Folder Structure

```
sai-karthik-portfolio/
├── index.html                   ← main page
├── css/
│   └── style.css                ← all styles
├── js/
│   └── main.js                  ← skills, projects, certs, form, animations
├── assets/
│   ├── Sai_Karthik_Resume.pdf
│   └── images/
│       ├── portrait.webp
│       └── certificates/        ← 10 certificate images
├── .gitignore
├── README.md                    ← you are here
└── DEPLOYMENT.md                ← hosting instructions
```

## Run Locally

No install step needed. Pick any of:

```bash
# Option 1 — Node.js one-liner (requires npx)
npx serve .

# Option 2 — Python
python -m http.server 3000

# Option 3 — just open the file
# Double-click index.html in your file manager
```

Then visit **http://localhost:3000**.

## Customisation

| What | Where |
|------|-------|
| **Text / sections** | `index.html` |
| **Skills, projects, certificates data** | `js/main.js` — edit the `SKILLS`, `PROJECTS` and `CERTIFICATES` arrays |
| **Styling** | `css/style.css` — design tokens are at the top in `:root` |
| **Resume PDF** | Replace `assets/Sai_Karthik_Resume.pdf` |
| **Portrait** | Replace `assets/images/portrait.webp` |
| **Certificate images** | Add / replace files in `assets/images/certificates/` and update the `CERTIFICATES` array in JS |
| **Contact form endpoint** | Change `FORM_ENDPOINT` in `js/main.js` (default: Netlify Forms `"/"`) |

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for step-by-step instructions covering GitHub Pages, Vercel and Netlify.
