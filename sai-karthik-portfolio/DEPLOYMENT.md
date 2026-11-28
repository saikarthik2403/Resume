# Deployment Guide

## 1. Push to GitHub

```bash
# Navigate into the project folder
cd sai-karthik-portfolio

# Initialise a new Git repo
git init
git branch -M main

# Stage and commit everything
git add .
git commit -m "Initial commit – portfolio site"

# Create a repo on GitHub (e.g. saikarthik2403/portfolio), then:
git remote add origin https://github.com/saikarthik2403/portfolio.git
git push -u origin main
```

---

## 2. Deploy with GitHub Pages (simplest)

1. Go to your repo on GitHub → **Settings** → **Pages**.
2. Under **Source**, select branch `main`, folder `/ (root)`.
3. Click **Save**.
4. After ~1 minute the site is live at:
   ```
   https://saikarthik2403.github.io/portfolio/
   ```

---

## 3. Deploy with Vercel (recommended)

1. Sign in to [vercel.com](https://vercel.com) with GitHub.
2. Click **"Add New… → Project"** → import the `portfolio` repo.
3. Set **Root Directory** to `.` (the default).
4. Framework preset: **Other** (no build step needed).
5. Click **Deploy**.
6. Live URL: `https://portfolio-<hash>.vercel.app` (or your custom domain).

---

## 4. Deploy with Netlify

1. Sign in to [app.netlify.com](https://app.netlify.com).
2. Click **"Add new site → Import an existing project"** → connect GitHub → select the repo.
3. Set **Publish directory** to `.` (root).
4. Click **Deploy site**.
5. The contact form works automatically — Netlify detects `data-netlify="true"` in the HTML.

---

## 5. Custom Domain

| Step | What to do |
|------|-----------|
| **Buy / own a domain** | e.g. `saikarthik.dev` from Namecheap, GoDaddy, Cloudflare, etc. |
| **Add a CNAME record** | Point `www` to: Vercel → `cname.vercel-dns.com` · Netlify → `<site>.netlify.app` · GitHub Pages → `saikarthik2403.github.io` |
| **Add an A record** (apex) | Vercel → `76.76.21.21` · GitHub Pages → `185.199.108.153` (see GitHub docs for all four IPs) |
| **Add domain in dashboard** | Vercel → *Domains* · Netlify → *Domain management* · GitHub Pages → *Settings → Pages → Custom domain* |
| **SSL** | All three platforms issue a free TLS certificate automatically within minutes. |

---

## 6. Updating the Site

After making changes locally:

```bash
git add .
git commit -m "Update: describe what changed"
git push
```

All three platforms (GitHub Pages, Vercel, Netlify) **auto-deploy on push** — no manual step needed.

### Common updates

| Task | File(s) to edit |
|------|----------------|
| Edit text / sections | `index.html` |
| Add a project | `js/main.js` → add an object to `PROJECTS` |
| Add a certification | `js/main.js` → add an object to `CERTIFICATES`, place image in `assets/images/certificates/` |
| Replace portrait | Overwrite `assets/images/portrait.webp` |
| Upload new resume | Replace `assets/Sai_Karthik_Resume.pdf` (keep the filename, or update the link in `index.html`) |
| Change colours | `css/style.css` → edit the `:root` variables at the top |

---

## 7. Environment Variables

This is a fully static site — **no environment variables or server-side config are needed**. The only configurable value is `FORM_ENDPOINT` in `js/main.js`:

- **Netlify**: leave as `"/"` (Netlify Forms handles it).
- **Vercel / GitHub Pages**: sign up for [Formspree](https://formspree.io), create a form, and set `FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID"`.

