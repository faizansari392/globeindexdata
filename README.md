# GlobeIndexData — Website

A fast, responsive, multi-page static website for a verified B2B lead-data business.
Built with **HTML5, CSS3, Bootstrap 5, jQuery and AJAX** — no build step, no backend.

---

## 📁 Folder structure

```
globeindexdata-website/
├── index.html          # Home
├── about.html          # About
├── services.html       # Services
├── industries.html     # Industries
├── pricing.html        # Pricing
├── faq.html            # FAQ (accordion)
├── contact.html        # Contact + free-sample form
├── css/
│   └── style.css       # All site styles (responsive)
├── js/
│   └── main.js         # Nav, animations, AJAX, form, FAQ
├── assets/
│   ├── logo-mark.svg   # Icon logo
│   ├── logo-full.svg   # Logo + wordmark
│   └── favicon.svg     # Browser-tab icon
├── robots.txt
├── sitemap.xml
└── README.md
```

---

## 🚀 Host it FREE on GitHub Pages

1. Create a free account at **github.com**.
2. Click **New repository**. Name it `globeindexdata` (or anything). Keep it **Public**. Create.
3. On the repo page click **Add file → Upload files**, drag in **everything inside this folder** (the files, not the outer folder), then **Commit**.
4. Go to **Settings → Pages**.
5. Under **Build and deployment → Source**, choose **Deploy from a branch**. Pick branch **main** and folder **/ (root)**. Click **Save**.
6. Wait ~1 minute. Your site goes live at:
   `https://YOUR-USERNAME.github.io/globeindexdata/`

### Connect your own domain (globeindexdata.com)
1. In **Settings → Pages → Custom domain**, type `www.globeindexdata.com` and Save.
2. At your domain's DNS (GoDaddy): add a **CNAME** record for `www` → `YOUR-USERNAME.github.io`.
   (For the root `globeindexdata.com`, add the 4 GitHub **A records** GitHub lists, or forward root → www.)
3. Tick **Enforce HTTPS** once it's available.

> ⚠️ Open the site via GitHub Pages (or a local server) — **not** by double-clicking the HTML.
> Some browsers block AJAX on `file://`, so the Industries grid and sample table need a server.
> To preview locally: run `python -m http.server` in this folder, then open `http://localhost:8000`.

---

## ✏️ Before you go live — things to EDIT (search for these)

| What | Where | Find |
|---|---|---|
| **Receive form submissions** | `contact.html` | replace `your_form_id` with a real [Formspree](https://formspree.io) ID |
| **Email address** | all pages | `business@globeindexdata.com` → your real inbox |
| **Stats numbers** | `index.html` | comment `EDIT: replace these numbers` |
| **Prices** | `pricing.html` | comment `EDIT: set your own real prices` |
| **Refund / payment policy** | `faq.html` | comments `EDIT:` |
| **Social links** | footer of every page | the `socials` `href="#"` → your LinkedIn / X |
| **Sample data** | `index.html` | the sample table rows (masked) |
| **Industries** | `industries.html` | the industry cards |

### Make the contact form actually deliver mail (2 min)
1. Sign up free at **formspree.io**.
2. Create a form → copy its endpoint, e.g. `https://formspree.io/f/abcwxyz`.
3. In `contact.html`, set the `<form action="...">` to that URL.
Done — submissions arrive in your email. (Until then, the form opens the visitor's email app as a fallback.)

---

## ✅ What's included
- Responsive on mobile, tablet, desktop and large screens
- SEO: unique title + meta description + keywords per page, Open Graph tags, `sitemap.xml`, `robots.txt`, JSON-LD (Organization + FAQ)
- Original SVG logo + favicon (not a copy of any brand)
- Static sample table & industries (AJAX can be added when you go dynamic)
- Accessible nav with mobile menu, scroll animations, FAQ accordion, animated stats

---

## 🔒 Honest notes
- The sample data is **illustrative** (fictional businesses, masked contacts) — swap in your own.
- Data/outreach laws (GDPR, India DPDP, CAN-SPAM, etc.) vary by region. Confirm your exact
  process with a legal advisor before scaling outreach.
- This is a **static** site now. When you're ready, it can be upgraded to dynamic
  (live sample tool, dashboard, payments) later.
