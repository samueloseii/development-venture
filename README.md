# Development Venture

Official website, brand assets, and lightweight Admin Portal for **Development Venture** — helping energy and infrastructure projects in Ghana and Liberia turn local hiring needs into paid work for young people through employer-backed training and structured mentorship.

## Structure
- `index.html` — Responsive public website (desktop, tablet, mobile) with interactive Book a Call flow.
- `admin.html` — Team Admin Portal for adding/editing mentors, advisors, founders, and contact/booking settings (default passcode: `dv2026`; update `ADMIN_PASSCODE` in `admin.html` before sharing widely).
- `data/site-data.json` — Structured content file powering leadership, mentors, email, and calendar booking settings.
- `assets/logos/` — Vector (`.svg`) and high-resolution (`.png`) brand marks and lockups.
- `assets/images/` — Drop founder headshots here as `beverly.jpg` and `samuel.jpg` (automatically displayed on the site).

## Updating Content
1. Open `/admin.html` (or click **Admin** in the website footer).
2. Add or edit mentors, advisors, or update your professional email and Calendly/Cal.com link.
3. Click **Publish to GitHub** (using a GitHub Personal Access Token stored only in your browser) or download `site-data.json` and commit it to `data/site-data.json`.
