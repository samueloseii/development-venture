# Development Venture — Website & Team Handover

Public, launch-ready multi-page website for **Development Venture** (`Home · Our Work · Impact · Team · Partners · Book a Call`) plus an editable content file (`data/site-data.json`) and browser-based Admin Portal (`admin.html`).

## Site Structure
- `index.html` — Home (mission, active mentoring example + next step, active vs. planned map, four-step pathway, separated targets preview, conditional partner logo strip)
- `our-work.html` — Our Work (vision, four-step pathway, active & planned project updates, research context)
- `impact.html` — Impact (What we've done vs. What we're working toward, separated Youth and Prototype/Business targets, Report Library / Verified Updates)
- `team.html` — Team (approved founders & mentors, separating work at Development Venture from prior experience)
- `partners.html` — Partners (formal partner directory and relationship boundaries)
- `book.html` — Book a Call (connects to a live Calendly/Cal.com link once configured; otherwise displays a verified Request a Call form)
- `admin.html` — Team Admin Portal (default passcode: `dv2026`)
- `data/site-data.json` — Single structured content file powering every page

## How the Team Updates the Site (No Redesign Needed)
1. **Open `/admin` (`admin.html`)** and enter the passcode (`dv2026`, editable in `admin.html`).
2. **Add or edit content** across tabs:
   - **Work Updates & Mentoring Example:** Replace the homepage mentoring photo/caption once participant permissions are confirmed, or add new Active/Planned project updates.
   - **Impact Targets & Reports:** Fill in approved target numbers, timeframes, and definitions; add published reports with `Read report` and `Download PDF` links (place PDFs in `reports/`).
   - **Team & Mentors:** Add mentors/advisors and real headshots (`assets/images/beverly.jpg`, `assets/images/samuel.jpg`).
   - **Formal Partners:** Add formal partners with approved logo files (`assets/images/partners/...`) and check *Approved* — the homepage partner logo strip activates automatically (with pause control & reduced-motion support).
   - **Booking & Settings:** Paste your real Calendly or Cal.com scheduling link in `bookingUrl` so `book.html` switches from Request a Call to live confirmed scheduling.
3. **Publish:** Click **Publish to GitHub** (using a GitHub PAT with `repo` scope stored only in your browser) or click **Download JSON** and replace `data/site-data.json` in the repo.

## Deploying to Vercel
Import `samueloseii/development-venture` at [vercel.com/new](https://vercel.com/new). `vercel.json` handles clean URLs (`/our-work`, `/impact`, `/team`, `/partners`, `/book`, `/admin`) with no build step required.
