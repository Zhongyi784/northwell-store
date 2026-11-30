# Northwell — storefront with visual content manager

Original static HTML/CSS/JavaScript demo storefront with a Decap CMS visual editing area.

## What you can edit in the dashboard

Open `/admin/` after deployment and sign in as the site administrator. The dashboard contains:

- **Website & Homepage:** announcement bar, brand name/tagline, hero copy, benefit points, story section, newsletter headings, footer copyright and customer-service contacts.
- **Products:** add/edit/remove products, product names, descriptions, USD prices, tags, display style and uploaded product images.
- **Other Pages:** shop, about, contact, shipping and privacy page headings and text.

Customer-service details remain plain text. They are not clickable and do not redirect visitors to WhatsApp, Telegram or other services. The storefront is a product catalogue only: there is no shopping cart, checkout, payment, or customer registration/login. Visitors browse products and contact customer service using the plain-text contact details displayed on product and contact pages.

## Free deployment (recommended: Netlify + GitHub)

1. Create or sign in to a GitHub account and create a **private** repository for this project.
2. Upload the contents of this folder to the repository root (not the enclosing ZIP folder). Keep `index.html`, `app.js`, `content/`, `admin/` and `styles.css` at the root.
3. In Netlify, choose **Add new site → Import an existing project**, connect GitHub, select the repository, and deploy. Build command can be blank; publish directory is `.`.
4. In the Netlify site dashboard, enable **Identity**. Under registration settings, choose **Invite only** (do not leave public registration open).
5. In Identity settings, enable **Git Gateway**.
6. Invite your own email address as the site administrator and complete the invitation.
7. Open `https://YOUR-SITE-NAME.netlify.app/admin/`, sign in, and edit the content. Save/publish changes; Netlify will deploy the updated site from Git.

If the Netlify dashboard no longer shows Identity or Git Gateway for a newly created site, do not expose a public admin login. Ask for help choosing a currently supported OAuth backend before continuing.

## Local preview

Open `index.html` to preview the storefront. Browsers may block `fetch()` for JSON files when opened directly from `file://`; use a local static server instead, for example `python -m http.server 8000`, then visit `http://localhost:8000`.

The visual CMS requires a configured Git backend and authentication. It is not a private admin panel merely because `/admin/` exists; complete the Netlify Identity/Git Gateway setup and keep registration invite-only.

## Demo limitations

This is still a static storefront demo. There is no cart, checkout, payment processing, order tracking, real inventory, customer database, order management, shipping API or tax calculation. The site is a catalogue and customer-enquiry storefront. Before commercial sales, replace sample copy and images and obtain qualified review of supplement ingredients, testing, labels, claims, import rules, privacy, returns and consumer protection requirements in each target market.
