# Apex Academy — Coaching Institute Website

A modern, premium, fully responsive coaching institute website built with HTML5, CSS3, JavaScript, Bootstrap 5, Font Awesome and AOS animations. Theme: **Blue, White & Gold**.

---

## 📁 Folder Structure

```
coaching-institute/
│
├── index.html              → Main website (all sections)
├── robots.txt               → Search engine crawler rules
├── sitemap.xml               → XML sitemap for Google submission
├── README.md                 → This guide
│
├── css/
│   └── style.css             → All custom styling (theme, layout, responsive)
│
├── js/
│   └── main.js                → All interactivity (nav, counters, gallery, forms, etc.)
│
└── images/
    ├── logo.png                → Institute logo (replace with your own)
    ├── favicon.png             → Browser tab icon
    └── og-banner.jpg           → Social share preview image (1200x630px recommended)
```

> **Note:** Place your actual logo, favicon, and social-share banner inside the `images/` folder using the exact filenames above. Until then, a placeholder logo will display automatically.

---

## 🚀 How to Run Locally

1. Download/copy the entire `coaching-institute` folder.
2. Open `index.html` directly in any browser — **no build step or server required**.
3. For best results (and to avoid any local file path issues), serve it with a simple local server:
   ```bash
   # Using Python
   python3 -m http.server 8080
   # Then visit http://localhost:8080
   ```

---

## 🌐 Deploying to a Live Domain

You can host this on any static hosting platform:
- **Netlify** / **Vercel** — drag & drop the folder, instant live URL.
- **GitHub Pages** — push to a repo, enable Pages in settings.
- **cPanel / Shared Hosting** — upload all files to `public_html`.

Once live, **replace every occurrence** of `https://www.apexacademy.example.com` in:
- `index.html` (meta tags, canonical URL, schema markup)
- `sitemap.xml`
- `robots.txt`

...with your **actual domain name**.

---

## 🔧 Customization Checklist

| What to Change | Where |
|---|---|
| Institute name, tagline | `index.html` → Hero section, Navbar, Footer |
| Phone, Email, Address | Top bar, Contact section, Footer, Schema markup |
| Social media links | Top bar, Footer, Schema `sameAs` |
| Logo / Favicon / OG image | `images/` folder |
| Course details | Courses section cards |
| Faculty photos & bios | Faculty section |
| Topper photos & results | Results section |
| Gallery images | Gallery section |
| Google Map | Contact section `<iframe>` — replace with your embed link from Google Maps → Share → Embed |
| Theme colors | `css/style.css` → `:root` variables (`--navy`, `--blue`, `--gold`) |

---

## 📈 SEO Setup — Step by Step (To Appear on Google Search)

### Step 1: Verify Domain Ownership in Google Search Console
1. Go to https://search.google.com/search-console
2. Click **Add Property** → choose **Domain** (recommended) or **URL prefix**.
3. Verify ownership using one of:
   - DNS TXT record (add via your domain registrar)
   - HTML file upload to root directory
   - HTML meta tag (add inside `<head>` of `index.html`)
4. Once verified, your property dashboard becomes active.

### Step 2: Submit Your Sitemap
1. In Search Console, go to **Sitemaps** (left sidebar).
2. Enter `sitemap.xml` and click **Submit**.
3. Google will begin crawling the URLs listed in `sitemap.xml`.

### Step 3: Request Indexing
1. Use the **URL Inspection Tool** in Search Console.
2. Paste your homepage URL → click **Request Indexing**.
3. This speeds up the first crawl (usually indexed within a few days).

### Step 4: Set Up Google Business Profile (Local SEO)
1. Go to https://business.google.com
2. Click **Manage now** → enter institute name, category ("Educational Institute" / "Tutoring Service"), address, phone number.
3. Verify via postcard, phone, or email (Google will guide you).
4. Add: business hours, photos, website link, and a short description.
5. Once verified, your institute will appear in **Google Maps** and the **local pack** of search results for queries like "coaching institute near me."
6. Keep your **Name, Address, Phone (NAP)** consistent across the website, Google Business Profile, and all social media — this strongly impacts local SEO ranking.

### Step 5: On-Page SEO (Already Implemented in This Code)
- ✅ Unique `<title>` and `<meta description>` tags
- ✅ Targeted keywords meta tag
- ✅ Open Graph & Twitter Card tags for rich social sharing
- ✅ Canonical URL tag
- ✅ Proper heading hierarchy (H1 → H2 → H3)
- ✅ `EducationalOrganization` Schema.org JSON-LD structured data
- ✅ Descriptive `alt` text on all images
- ✅ Mobile-responsive (Google's mobile-first indexing requirement)
- ✅ Fast-loading (CDN-hosted libraries, optimized CSS/JS, lazy-loaded map)

### Step 6: Off-Page SEO (Recommended Ongoing Actions)
- List your institute on education directories (Justdial, Sulekha, UrbanPro, etc.)
- Encourage students/parents to leave Google Reviews on your Business Profile.
- Get backlinks from local news sites, school partnerships, or education blogs.
- Maintain active Instagram, Facebook & YouTube profiles linked from the site (already wired in header/footer).
- Publish fresh content periodically (results updates, blog posts, achievement announcements) — Google favors regularly updated sites.

### Step 7: Performance & Technical SEO Monitoring
- Use **Google PageSpeed Insights** (https://pagespeed.web.dev) periodically to check load speed.
- Use **Google Search Console → Core Web Vitals** report to monitor mobile/desktop UX scores.
- Use **Google Search Console → Coverage** report to catch crawl errors early.

---

## 📋 Notes on the Admission & Contact Forms

- The admission form **validates mobile numbers to exactly 10 digits** (non-numeric characters are stripped automatically as the user types).
- Both the Admission Enquiry form and Contact form are currently set up as **front-end only** (client-side validation + success message simulation).
- To make them fully functional (sending real emails/storing leads), connect the `<form>` submit handlers in `js/main.js` to:
  - A backend API endpoint, **or**
  - A form service like Formspree, Web3Forms, or Google Forms/Sheets via API, **or**
  - Your own PHP/Node.js backend script.

---

## ✅ Features Included

- Sticky responsive navbar with scroll-spy active states
- Animated hero section with statistics counters
- About Us with Director's Message, Mission, Vision, Why Choose Us
- 6 Course cards with enquiry modal
- Topper results showcase
- Filterable image gallery with lightbox popup
- Faculty profile cards
- Testimonials carousel
- Admission enquiry form (10-digit mobile validation)
- Contact section with Google Map embed + WhatsApp button
- Floating WhatsApp & Call buttons
- Scroll-to-top button
- Page loading animation
- AOS scroll animations throughout
- Fully responsive (mobile, tablet, desktop)
- SEO meta tags, Open Graph tags, sitemap.xml, robots.txt, Schema.org markup

---

© 2026 Apex Academy. All Rights Reserved.
