/* ==========================================================================
   Jelajah Lombok — Shared UI Renderer & Page Controllers
   Vanilla JavaScript (ES6+), tanpa build tool
   ========================================================================== */

(function () {
  'use strict';

  const FAVORITES_KEY = 'jelajah_lombok_favorites_v1';

  /* ---------- Inline SVG Icon Library ---------- */
  const ICONS = {
    mountain: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>`,
    compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    mapPin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    map: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" x2="9" y1="3" y2="18"/><line x1="15" x2="15" y1="6" y2="21"/></svg>`,
    star: `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    chevronLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>`,
    chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
    ticket: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`,
    heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
    heartFilled: `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
    share: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`,
    landmark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>`,
    utensils: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>`
  };

  function getCategoryIcon(cat) {
    switch (cat) {
      case 'Alam':
        return ICONS.mountain;
      case 'Budaya':
        return ICONS.landmark;
      case 'Kuliner':
        return ICONS.utensils;
      case 'Religi':
        return ICONS.moon;
      case 'Desa Wisata':
        return ICONS.home;
      default:
        return ICONS.grid;
    }
  }

  /* ---------- Utilities ---------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getQueryParam(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
  }

  function getFavorites() {
    try {
      return JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function toggleFavorite(id) {
    const list = getFavorites();
    const idx = list.indexOf(id);
    let added = false;
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      list.push(id);
      added = true;
    }
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(list));
    } catch {
      // ignore storage errors
    }
    return added;
  }

  let toastTimer = null;
  function showToast(message) {
    let toast = document.getElementById('app-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'app-toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3000);
  }

  /* ---------- Shared Navbar & Footer ---------- */
  function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const toggle = document.getElementById('nav-toggle');
    const mobileNav = document.getElementById('mobile-nav');

    if (navbar) {
      window.addEventListener(
        'scroll',
        () => {
          navbar.classList.toggle('is-scrolled', window.scrollY > 12);
        },
        { passive: true }
      );
    }

    if (toggle && mobileNav) {
      toggle.addEventListener('click', () => {
        const open = mobileNav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(open));
      });
    }

    // Shared Upbar Search Forms (Desktop & Mobile)
    const initialQ = getQueryParam('q') || '';
    document.querySelectorAll('.js-nav-search-form').forEach((form) => {
      const input = form.querySelector('input[type="search"]');
      if (input && initialQ) {
        input.value = initialQ;
      }
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = (input?.value || '').trim();
        const params = new URLSearchParams();
        if (q) params.set('q', q);
        window.location.href = `kategori.html${params.toString() ? '?' + params.toString() : ''}`;
      });
    });
  }

  /* ---------- Card Renderer ---------- */
  function renderDestinationCard(dest, options = {}) {
    const showFeatured = options.showFeaturedBadge && dest.featured;
    return `
      <article class="dest-card">
        <a href="detail.html?id=${encodeURIComponent(dest.id)}" class="dest-card-media" aria-label="Lihat detail ${escapeHtml(dest.name)}">
          <img src="${escapeHtml(dest.image)}" alt="${escapeHtml(dest.name)}" loading="lazy" />
          <div class="dest-card-badges">
            <span class="badge-category">${escapeHtml(dest.category)}</span>
            ${
              showFeatured
                ? `<span class="badge-featured">Unggulan</span>`
                : `<span class="badge-rating">${ICONS.star} ${dest.rating.toFixed(1)}</span>`
            }
          </div>
        </a>
        <div class="dest-card-body">
          <a href="detail.html?id=${encodeURIComponent(dest.id)}">
            <h3 class="dest-card-title">${escapeHtml(dest.name)}</h3>
          </a>
          <div class="dest-card-location">
            ${ICONS.mapPin}
            <span>${escapeHtml(dest.shortLocation)}</span>
          </div>
          <p class="dest-card-excerpt">${escapeHtml(dest.excerpt)}</p>
          <div class="dest-card-footer">
            <div class="price-block">
              <span class="price-label">Estimasi Tiket</span>
              <span class="price-value">${escapeHtml(dest.ticketPrice)} <span class="price-unit">${escapeHtml(dest.ticketUnit)}</span></span>
            </div>
            <a href="detail.html?id=${encodeURIComponent(dest.id)}" class="btn btn-forest btn-sm">
              Lihat Detail ${ICONS.arrowRight}
            </a>
          </div>
        </div>
      </article>
    `;
  }

  /* ==========================================================================
     PAGE 1: BERANDA (index.html)
     ========================================================================== */
  function initHomePage() {
    const featuredGrid = document.getElementById('featured-grid');
    const categoryGrid = document.getElementById('home-categories');
    const heroBg = document.getElementById('hero-bg-img');

    if (heroBg && window.LOMBOK_HERO_IMAGE) {
      heroBg.src = window.LOMBOK_HERO_IMAGE;
    }

    if (featuredGrid) {
      const featured = window.LOMBOK_DESTINATIONS.filter((d) => d.featured).slice(0, 3);
      featuredGrid.innerHTML = featured
        .map((d) => renderDestinationCard(d, { showFeaturedBadge: true }))
        .join('');
    }

    if (categoryGrid) {
      const cats = window.LOMBOK_CATEGORIES.filter((c) => c.id !== 'Semua');
      categoryGrid.innerHTML = cats
        .map((cat) => {
          const count = window.LOMBOK_DESTINATIONS.filter((d) => d.category === cat.id).length;
          return `
            <a href="kategori.html?kategori=${encodeURIComponent(cat.id)}" class="category-card">
              <div class="category-icon-wrap">${getCategoryIcon(cat.id)}</div>
              <div>
                <div class="category-card-name">${escapeHtml(cat.label)}</div>
                <div class="category-card-count">${count} destinasi pilihan</div>
              </div>
            </a>
          `;
        })
        .join('');
    }
  }

  /* ==========================================================================
     PAGE 2: KATEGORI WISATA (kategori.html)
     ========================================================================== */
  function initKategoriPage() {
    const pillsContainer = document.getElementById('category-pills');
    const grid = document.getElementById('catalog-grid');
    const breadcrumbCurrent = document.getElementById('breadcrumb-category');
    const countLabel = document.getElementById('catalog-count');
    const searchInput = document.getElementById('catalog-search');
    const sortSelect = document.getElementById('catalog-sort');
    const paginationBar = document.getElementById('pagination-bar');

    if (!pillsContainer || !grid) return;

    const PAGE_SIZE = 6;
    const validCats = window.LOMBOK_CATEGORIES.map((c) => c.id);
    const paramCat = getQueryParam('kategori');
    const paramQ = getQueryParam('q') || '';

    const state = {
      category: validCats.includes(paramCat) ? paramCat : 'Semua',
      query: paramQ,
      sort: 'default',
      page: 1
    };

    if (searchInput && state.query) {
      searchInput.value = state.query;
    }

    function renderPills() {
      pillsContainer.innerHTML = window.LOMBOK_CATEGORIES.map((cat) => {
        const isActive = state.category === cat.id;
        return `
          <button type="button" class="filter-pill ${isActive ? 'active' : ''}" data-category="${escapeHtml(cat.id)}" aria-pressed="${isActive}">
            ${getCategoryIcon(cat.id)}
            <span>${escapeHtml(cat.label)}</span>
          </button>
        `;
      }).join('');

      pillsContainer.querySelectorAll('.filter-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.category = btn.dataset.category;
          state.page = 1;
          syncUrl();
          renderAll();
        });
      });
    }

    function syncUrl() {
      const params = new URLSearchParams();
      if (state.category !== 'Semua') params.set('kategori', state.category);
      if (state.query.trim()) params.set('q', state.query.trim());
      const newUrl = `kategori.html${params.toString() ? '?' + params.toString() : ''}`;
      window.history.replaceState({}, '', newUrl);
    }

    function getFiltered() {
      let items = [...window.LOMBOK_DESTINATIONS];

      if (state.category !== 'Semua') {
        items = items.filter((d) => d.category === state.category);
      }

      const q = state.query.trim().toLowerCase();
      if (q) {
        items = items.filter(
          (d) =>
            d.name.toLowerCase().includes(q) ||
            d.shortLocation.toLowerCase().includes(q) ||
            d.category.toLowerCase().includes(q) ||
            d.excerpt.toLowerCase().includes(q)
        );
      }

      if (state.sort === 'rating') {
        items.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
      } else if (state.sort === 'price-asc') {
        items.sort((a, b) => a.ticketPriceNumeric - b.ticketPriceNumeric);
      } else if (state.sort === 'name-asc') {
        items.sort((a, b) => a.name.localeCompare(b.name, 'id'));
      }

      return items;
    }

    function renderAll() {
      renderPills();

      const catMeta = window.LOMBOK_CATEGORIES.find((c) => c.id === state.category) || window.LOMBOK_CATEGORIES[0];
      if (breadcrumbCurrent) {
        breadcrumbCurrent.textContent = catMeta.breadcrumb;
      }

      const filtered = getFiltered();
      const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
      if (state.page > totalPages) state.page = totalPages;

      const start = (state.page - 1) * PAGE_SIZE;
      const pageItems = filtered.slice(start, start + PAGE_SIZE);

      if (countLabel) {
        countLabel.innerHTML =
          filtered.length > 0
            ? `Menampilkan <strong>${start + 1}–${start + pageItems.length}</strong> dari <strong>${filtered.length}</strong> destinasi wisata`
            : `Tidak ada destinasi ditemukan`;
      }

      if (pageItems.length === 0) {
        grid.innerHTML = `
          <div class="empty-state">
            <h3>Destinasi tidak ditemukan</h3>
            <p>Coba ubah kata kunci pencarian atau pilih kategori wisata lainnya.</p>
            <button type="button" class="btn btn-primary btn-sm" id="reset-filter-btn">Tampilkan Semua Destinasi</button>
          </div>
        `;
        const resetBtn = document.getElementById('reset-filter-btn');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            state.category = 'Semua';
            state.query = '';
            state.sort = 'default';
            state.page = 1;
            if (searchInput) searchInput.value = '';
            document.querySelectorAll('.js-nav-search-form input[type="search"]').forEach((el) => {
              el.value = '';
            });
            if (sortSelect) sortSelect.value = 'default';
            syncUrl();
            renderAll();
          });
        }
      } else {
        grid.innerHTML = pageItems.map((d) => renderDestinationCard(d)).join('');
      }

      if (paginationBar) {
        if (totalPages <= 1) {
          paginationBar.innerHTML = '';
        } else {
          let html = `
            <button type="button" class="page-btn" data-page="${state.page - 1}" ${state.page === 1 ? 'disabled' : ''}>
              ${ICONS.chevronLeft} Sebelumnya
            </button>
          `;
          for (let i = 1; i <= totalPages; i++) {
            html += `
              <button type="button" class="page-btn ${i === state.page ? 'active' : ''}" data-page="${i}" aria-current="${i === state.page ? 'page' : 'false'}">
                ${i}
              </button>
            `;
          }
          html += `
            <button type="button" class="page-btn" data-page="${state.page + 1}" ${state.page === totalPages ? 'disabled' : ''}>
              Berikutnya ${ICONS.chevronRight}
            </button>
          `;
          paginationBar.innerHTML = html;

          paginationBar.querySelectorAll('.page-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
              const target = Number(btn.dataset.page);
              if (target >= 1 && target <= totalPages) {
                state.page = target;
                renderAll();
                window.scrollTo({ top: 200, behavior: 'smooth' });
              }
            });
          });
        }
      }
    }

    const navSearchInputs = document.querySelectorAll('.js-nav-search-form input[type="search"]');
    navSearchInputs.forEach((input) => {
      input.addEventListener('input', (e) => {
        state.query = e.target.value;
        state.page = 1;
        navSearchInputs.forEach((other) => {
          if (other !== input) other.value = state.query;
        });
        syncUrl();
        renderAll();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.query = e.target.value;
        state.page = 1;
        syncUrl();
        renderAll();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        state.sort = e.target.value;
        state.page = 1;
        renderAll();
      });
    }

    renderAll();
  }

  /* ==========================================================================
     PAGE 3: DETAIL DESTINASI (detail.html)
     ========================================================================== */
  function initDetailPage() {
    const container = document.getElementById('detail-root');
    if (!container) return;

    const id = getQueryParam('id') || 'rinjani';
    const dest =
      window.LOMBOK_DESTINATIONS.find((d) => d.id === id) || window.LOMBOK_DESTINATIONS[0];

    document.title = `${dest.name} — Jelajah Lombok`;

    // Update Breadcrumbs
    const bcCategory = document.getElementById('bc-category');
    const bcTitle = document.getElementById('bc-title');
    if (bcCategory) {
      bcCategory.textContent = `Wisata ${dest.category}`;
      bcCategory.href = `kategori.html?kategori=${encodeURIComponent(dest.category)}`;
    }
    if (bcTitle) {
      bcTitle.textContent = dest.name;
    }

    let currentSlide = 0;
    const isFav = getFavorites().includes(dest.id);

    container.innerHTML = `
      <div class="detail-layout">
        <!-- Left Column: Main Photo & Slideshow Thumbnails -->
        <div class="detail-visual">
          <div class="gallery-stage">
            <img id="gallery-main-img" src="${escapeHtml(dest.gallery[0].url)}" alt="${escapeHtml(dest.gallery[0].caption)}" />
            <button type="button" class="gallery-nav-btn prev" id="gallery-prev" aria-label="Foto sebelumnya">
              ${ICONS.chevronLeft}
            </button>
            <button type="button" class="gallery-nav-btn next" id="gallery-next" aria-label="Foto berikutnya">
              ${ICONS.chevronRight}
            </button>
            <div class="gallery-caption">
              <span id="gallery-caption-text">${escapeHtml(dest.gallery[0].caption)}</span>
              <span id="gallery-counter">1 / ${dest.gallery.length}</span>
            </div>
          </div>

          <div class="gallery-thumbs" id="gallery-thumbs">
            ${dest.gallery
              .map(
                (item, idx) => `
              <button type="button" class="gallery-thumb ${idx === 0 ? 'active' : ''}" data-index="${idx}" aria-label="Tampilkan foto ${idx + 1}: ${escapeHtml(item.caption)}">
                <img src="${escapeHtml(item.url)}" alt="${escapeHtml(item.caption)}" loading="lazy" />
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <!-- Right Column: Complete Destination Info -->
        <div class="detail-info-card">
          <div class="detail-meta-top">
            <span class="detail-tag">${getCategoryIcon(dest.category)} Wisata ${escapeHtml(dest.category)}</span>
            <div class="detail-rating-row">
              ${ICONS.star}
              <span>${dest.rating.toFixed(1)}</span>
              <span class="detail-rating-count">(${dest.reviews.toLocaleString('id-ID')} ulasan)</span>
            </div>
          </div>

          <h1 class="detail-title">${escapeHtml(dest.name)}</h1>
          <div class="detail-location">
            ${ICONS.mapPin}
            <span>${escapeHtml(dest.fullLocation)}</span>
          </div>

          <!-- Interactive Detail Tabs -->
          <div class="detail-tabs" role="tablist" aria-label="Informasi destinasi">
            <button type="button" class="detail-tab active" role="tab" aria-selected="true" data-tab="info">Info</button>
            <button type="button" class="detail-tab" role="tab" aria-selected="false" data-tab="galeri">Galeri</button>
            <button type="button" class="detail-tab" role="tab" aria-selected="false" data-tab="fasilitas">Fasilitas</button>
            <button type="button" class="detail-tab" role="tab" aria-selected="false" data-tab="lokasi">Lokasi &amp; Akses</button>
          </div>

          <!-- Tab 1: Info -->
          <div class="detail-tab-panel active" data-panel="info">
            <p class="detail-description">${escapeHtml(dest.description)}</p>
            <div class="spec-list">
              <div class="spec-row">
                <span class="spec-key">${ICONS.ticket} Tiket Masuk</span>
                <span class="spec-val">${escapeHtml(dest.ticketDetail)}</span>
              </div>
              <div class="spec-row">
                <span class="spec-key">${ICONS.clock} Jam Operasional</span>
                <span class="spec-val">${escapeHtml(dest.hours)}</span>
              </div>
              <div class="spec-row">
                <span class="spec-key">${ICONS.sparkles} Waktu Terbaik</span>
                <span class="spec-val">${escapeHtml(dest.bestTime)}</span>
              </div>
              <div class="spec-row">
                <span class="spec-key">${ICONS.check} Fasilitas Utama</span>
                <span class="spec-val">${escapeHtml(dest.facilities.slice(0, 4).join(', '))}.</span>
              </div>
            </div>
          </div>

          <!-- Tab 2: Galeri -->
          <div class="detail-tab-panel" data-panel="galeri">
            <p class="body-md" style="color: var(--muted-slate); margin-bottom: 1rem;">
              Klik salah satu foto untuk melihat pratinjau penuh di bingkai utama.
            </p>
            <div class="tab-gallery-grid">
              ${dest.gallery
                .map(
                  (item, idx) => `
                <button type="button" class="tab-gallery-item" data-slide-jump="${idx}">
                  <img src="${escapeHtml(item.url)}" alt="${escapeHtml(item.caption)}" loading="lazy" />
                </button>
              `
                )
                .join('')}
            </div>
          </div>

          <!-- Tab 3: Fasilitas -->
          <div class="detail-tab-panel" data-panel="fasilitas">
            <p class="body-md" style="color: var(--muted-slate); margin-bottom: 1rem;">
              Fasilitas dan layanan pendukung yang tersedia di kawasan ${escapeHtml(dest.name)}:
            </p>
            <div class="facilities-grid">
              ${dest.facilities
                .map(
                  (fac) => `
                <div class="facility-item">
                  ${ICONS.check}
                  <span>${escapeHtml(fac)}</span>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <!-- Tab 4: Lokasi & Akses -->
          <div class="detail-tab-panel" data-panel="lokasi">
            <p class="detail-description">${escapeHtml(dest.access)}</p>
            <div class="spec-list">
              <div class="spec-row">
                <span class="spec-key">${ICONS.mapPin} Alamat Lengkap</span>
                <span class="spec-val">${escapeHtml(dest.fullLocation)}</span>
              </div>
              <div class="spec-row">
                <span class="spec-key">${ICONS.compass} Koordinat GPS</span>
                <span class="spec-val">${dest.coords[0].toFixed(4)}, ${dest.coords[1].toFixed(4)}</span>
              </div>
            </div>
          </div>

          <!-- Action CTAs -->
          <div class="detail-actions">
            <a href="peta.html?id=${encodeURIComponent(dest.id)}" class="btn btn-primary btn-lg">
              ${ICONS.map} Lihat di Peta
            </a>
            <button type="button" class="btn btn-ghost ${isFav ? 'is-active' : ''}" id="btn-favorite" aria-pressed="${isFav}">
              ${isFav ? ICONS.heartFilled : ICONS.heart}
              <span>${isFav ? 'Tersimpan' : 'Simpan Favorit'}</span>
            </button>
            <button type="button" class="btn btn-ghost" id="btn-share">
              ${ICONS.share}
              <span>Bagikan</span>
            </button>
          </div>
        </div>
      </div>
    `;

    // Gallery Slideshow Logic
    const mainImg = document.getElementById('gallery-main-img');
    const captionText = document.getElementById('gallery-caption-text');
    const counterText = document.getElementById('gallery-counter');
    const thumbBtns = container.querySelectorAll('.gallery-thumb');

    function setSlide(index) {
      currentSlide = (index + dest.gallery.length) % dest.gallery.length;
      const item = dest.gallery[currentSlide];
      mainImg.src = item.url;
      mainImg.alt = item.caption;
      captionText.textContent = item.caption;
      counterText.textContent = `${currentSlide + 1} / ${dest.gallery.length}`;
      thumbBtns.forEach((b, i) => b.classList.toggle('active', i === currentSlide));
    }

    document.getElementById('gallery-prev')?.addEventListener('click', () => setSlide(currentSlide - 1));
    document.getElementById('gallery-next')?.addEventListener('click', () => setSlide(currentSlide + 1));
    thumbBtns.forEach((btn) => {
      btn.addEventListener('click', () => setSlide(Number(btn.dataset.index)));
    });
    container.querySelectorAll('[data-slide-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setSlide(Number(btn.dataset.slideJump));
        window.scrollTo({ top: 100, behavior: 'smooth' });
      });
    });

    // Tabs Logic
    const tabBtns = container.querySelectorAll('.detail-tab');
    const tabPanels = container.querySelectorAll('.detail-tab-panel');
    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        tabBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        tabPanels.forEach((p) => p.classList.toggle('active', p.dataset.panel === target));
      });
    });

    // Favorite & Share Actions
    const favBtn = document.getElementById('btn-favorite');
    if (favBtn) {
      favBtn.addEventListener('click', () => {
        const added = toggleFavorite(dest.id);
        favBtn.classList.toggle('is-active', added);
        favBtn.setAttribute('aria-pressed', String(added));
        favBtn.innerHTML = `${added ? ICONS.heartFilled : ICONS.heart} <span>${added ? 'Tersimpan' : 'Simpan Favorit'}</span>`;
        showToast(added ? `"${dest.name}" disimpan ke Favorit.` : `"${dest.name}" dihapus dari Favorit.`);
      });
    }

    const shareBtn = document.getElementById('btn-share');
    if (shareBtn) {
      shareBtn.addEventListener('click', async () => {
        const url = window.location.href;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(url);
            showToast('Tautan destinasi berhasil disalin ke clipboard!');
          } else {
            showToast('Bagikan halaman ini: ' + dest.name);
          }
        } catch {
          showToast('Tautan siap dibagikan: ' + dest.name);
        }
      });
    }

    // Related Destinations
    const relatedTitle = document.getElementById('related-heading');
    const relatedGrid = document.getElementById('related-grid');
    if (relatedTitle) {
      relatedTitle.textContent = `Destinasi ${dest.category} Lainnya di Lombok`;
    }
    if (relatedGrid) {
      const sameCategory = window.LOMBOK_DESTINATIONS.filter(
        (d) => d.id !== dest.id && d.category === dest.category
      );
      const others = window.LOMBOK_DESTINATIONS.filter(
        (d) => d.id !== dest.id && d.category !== dest.category
      );
      const related = [...sameCategory, ...others].slice(0, 3);
      relatedGrid.innerHTML = related.map((d) => renderDestinationCard(d)).join('');
    }
  }

  /* ==========================================================================
     PAGE 4: PETA WISATA (peta.html)
     ========================================================================== */
  function initPetaPage() {
    const mapEl = document.getElementById('lombok-map');
    const listEl = document.getElementById('map-list');
    const pillsEl = document.getElementById('map-filter-pills');
    if (!mapEl || !listEl || typeof window.L === 'undefined') return;

    const focusId = getQueryParam('id');
    let activeCategory = 'Semua';
    let selectedId = focusId || 'rinjani';

    const map = window.L.map('lombok-map', {
      scrollWheelZoom: true
    }).setView([-8.62, 116.30], 10);

    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    const markers = new Map();

    function createPinIcon(isActive) {
      const color = isActive ? '#EA6A47' : '#0E7490';
      const scale = isActive ? 1.2 : 1;
      return window.L.divIcon({
        className: 'custom-lombok-pin',
        html: `
          <div style="transform: scale(${scale}); transition: transform 180ms ease; display:flex; align-items:center; justify-content:center;">
            <svg width="34" height="42" viewBox="0 0 34 42" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17 0C7.611 0 0 7.611 0 17C0 29.75 17 42 17 42C17 42 34 29.75 34 17C34 7.611 26.389 0 17 0Z" fill="${color}" stroke="#FFFFFF" stroke-width="2.5"/>
              <circle cx="17" cy="16" r="6" fill="#FFFFFF"/>
            </svg>
          </div>
        `,
        iconSize: [34, 42],
        iconAnchor: [17, 42],
        popupAnchor: [0, -38]
      });
    }

    function buildPopupHtml(dest) {
      return `
        <div>
          <img class="map-popup-img" src="${escapeHtml(dest.image)}" alt="${escapeHtml(dest.name)}" />
          <div class="map-popup-body">
            <span class="map-popup-cat">${escapeHtml(dest.category)}</span>
            <div class="map-popup-title">${escapeHtml(dest.name)}</div>
            <div class="map-popup-loc">${escapeHtml(dest.shortLocation)} &bull; ${escapeHtml(dest.ticketPrice)} ${escapeHtml(dest.ticketUnit)}</div>
            <a class="map-popup-link" href="detail.html?id=${encodeURIComponent(dest.id)}">Lihat Detail Destinasi</a>
          </div>
        </div>
      `;
    }

    function renderMapPills() {
      if (!pillsEl) return;
      pillsEl.innerHTML = window.LOMBOK_CATEGORIES.map((cat) => {
        const isActive = activeCategory === cat.id;
        return `
          <button type="button" class="filter-pill ${isActive ? 'active' : ''}" data-category="${escapeHtml(cat.id)}">
            ${getCategoryIcon(cat.id)}
            <span>${escapeHtml(cat.label)}</span>
          </button>
        `;
      }).join('');

      pillsEl.querySelectorAll('.filter-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeCategory = btn.dataset.category;
          renderMapView();
        });
      });
    }

    function selectDestination(id, fly = true) {
      selectedId = id;
      const dest = window.LOMBOK_DESTINATIONS.find((d) => d.id === id);

      listEl.querySelectorAll('.map-list-item').forEach((item) => {
        item.classList.toggle('active', item.dataset.id === id);
      });

      markers.forEach((marker, mId) => {
        marker.setIcon(createPinIcon(mId === id));
      });

      if (dest && markers.has(id)) {
        const m = markers.get(id);
        if (fly) {
          map.flyTo(dest.coords, 12, { duration: 0.7 });
        }
        m.openPopup();
      }
    }

    function renderMapView() {
      renderMapPills();

      // Clear existing markers
      markers.forEach((m) => map.removeLayer(m));
      markers.clear();

      const filtered =
        activeCategory === 'Semua'
          ? window.LOMBOK_DESTINATIONS
          : window.LOMBOK_DESTINATIONS.filter((d) => d.category === activeCategory);

      filtered.forEach((dest) => {
        const marker = window.L.marker(dest.coords, {
          icon: createPinIcon(dest.id === selectedId)
        })
          .addTo(map)
          .bindPopup(buildPopupHtml(dest), { maxWidth: 270 });

        marker.on('click', () => selectDestination(dest.id, false));
        markers.set(dest.id, marker);
      });

      listEl.innerHTML = filtered
        .map(
          (dest) => `
          <button type="button" class="map-list-item ${dest.id === selectedId ? 'active' : ''}" data-id="${escapeHtml(dest.id)}">
            <img class="map-list-thumb" src="${escapeHtml(dest.image)}" alt="${escapeHtml(dest.name)}" loading="lazy" />
            <div class="map-list-info">
              <div class="map-list-title">${escapeHtml(dest.name)}</div>
              <div class="map-list-meta">${escapeHtml(dest.shortLocation)}</div>
              <div class="map-list-bottom">
                <span>${escapeHtml(dest.category)}</span>
                <span>${escapeHtml(dest.ticketPrice)}</span>
              </div>
            </div>
          </button>
        `
        )
        .join('');

      listEl.querySelectorAll('.map-list-item').forEach((btn) => {
        btn.addEventListener('click', () => selectDestination(btn.dataset.id, true));
      });

      const countEl = document.getElementById('map-count');
      if (countEl) {
        countEl.textContent = `${filtered.length} titik destinasi`;
      }
    }

    renderMapView();

    if (focusId && markers.has(focusId)) {
      setTimeout(() => selectDestination(focusId, true), 250);
    }
  }

  /* ---------- Bootstrap ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    const page = document.body.dataset.page;
    if (page === 'home') initHomePage();
    if (page === 'kategori') initKategoriPage();
    if (page === 'detail') initDetailPage();
    if (page === 'peta') initPetaPage();
  });
})();
