window.DV = (function () {
  const FALLBACK_DATA = {
    settings: {
      contactEmail: "hello@developmentventure.org",
      bookingUrl: "",
      locationLine: "Active mentoring & planning in Ghana and Liberia · Coordinating from Durham, NC"
    },
    narrative: {
      mission: "We help young people explore green careers and build practical solutions to problems in their communities.",
      vision: "Young people can find paid work and build businesses that improve how their communities use energy, materials, and resources."
    },
    mentoringExample: {
      status: "Active mentoring",
      title: "One-on-One Green Career & Project Mentoring",
      location: "Ghana & Liberia (remote and in-person)",
      date: "Ongoing, 2025–2026",
      caption: "Founders Beverly Goll-Yekeson and Samuel Osei-Amponsah mentor university students and early-career graduates in Ghana and Liberia—helping them map environmental and clean-energy careers, scope practical community projects, and prepare for technical roles.",
      nextStepTitle: "Next Step: School & University Problem-Solving Projects",
      nextStepText: "Students work alongside practitioners on concrete local problems—such as recycling systems, distributed clean energy, or campus resource efficiency—that they can investigate, prototype, and test with real users.",
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=85",
      imageAlt: "Solar array representing clean-energy infrastructure and green career pathways in West Africa",
      photoNote: "Illustrative clean-energy site photograph. Replace with an approved mentoring photo via the Admin Portal once participant permissions are confirmed."
    },
    workUpdates: [],
    impact: { done: [], youthTargets: [], ventureTargets: [], reports: [] },
    people: [],
    partners: { formalPartners: [], distinctions: [] }
  };

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  async function loadData() {
    const draft = localStorage.getItem('dv_site_data_v2');
    if (draft) {
      try { return JSON.parse(draft); } catch (_) {}
    }
    try {
      const res = await fetch('data/site-data.json', { cache: 'no-store' });
      if (res.ok) return await res.json();
    } catch (_) {}
    return FALLBACK_DATA;
  }

  function initNav() {
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    if (!menuBtn || !mobileMenu) return;

    function setOpen(open) {
      mobileMenu.classList.toggle('open', open);
      mobileMenu.setAttribute('aria-hidden', String(!open));
      menuBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }
    menuBtn.addEventListener('click', () => setOpen(!mobileMenu.classList.contains('open')));
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  }

  function renderPartnerStrip(data, containerId) {
    const sec = document.getElementById(containerId);
    if (!sec) return;
    const logos = (data.partners?.formalPartners || []).filter(p => p.logo && p.approved);
    if (logos.length === 0) {
      sec.style.display = 'none';
      return;
    }
    sec.style.display = 'block';
    const track = sec.querySelector('.marquee-track');
    if (!track) return;
    const makeItem = (p, dup) => `
      <div class="marquee-item ${dup ? 'marquee-dup' : ''}">
        <img src="${esc(p.logo)}" alt="${esc(p.name)}">
      </div>
    `;
    track.innerHTML = logos.map(p => makeItem(p, false)).join('') + logos.map(p => makeItem(p, true)).join('');

    const toggleBtn = sec.querySelector('[data-pause-marquee]');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const paused = track.classList.toggle('paused');
        toggleBtn.textContent = paused ? 'Resume logo strip' : 'Pause logo strip';
        toggleBtn.setAttribute('aria-pressed', String(paused));
      });
    }
  }

  return { esc, loadData, initNav, renderPartnerStrip, FALLBACK_DATA };
})();

document.addEventListener('DOMContentLoaded', () => window.DV.initNav());
