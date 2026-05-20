/* ═══════════════════════════════════════════
   SCIT About Page — Main JavaScript
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', function() {

    // ══ Navbar scroll effect ══
    const navbar = document.querySelector('.poly-navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ══ Lightbox ══
    window.openLightbox = function(src) {
        const img = document.getElementById('lightboxImg');
        if (img) {
            img.src = src;
            const modal = new bootstrap.Modal(document.getElementById('lightboxModal'));
            modal.show();
        }
    };

    // ══ Search Modal ══
    const searchModal = document.getElementById('searchModal');
    const searchInput = document.getElementById('universalSearchInput');
    const searchResults = document.getElementById('searchResults');
    const searchResultCount = document.getElementById('searchResultCount');

    // Open search modal with keyboard shortcut (Cmd/Ctrl + K)
    document.addEventListener('keydown', function(e) {
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            openSearchModal();
        }
        if (e.key === 'Escape') {
            closeSearchModal();
        }
    });

    // Make search input in navbar open the modal
    const navbarSearchInput = document.querySelector('.search-input');
    const navbarSearchBtn = document.querySelector('.search-btn');

    if (navbarSearchInput) {
        navbarSearchInput.addEventListener('focus', function(e) {
            e.preventDefault();
            this.blur();
            openSearchModal();
        });
    }

    if (navbarSearchBtn) {
        navbarSearchBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openSearchModal();
        });
    }

    window.openSearchModal = function() {
        if (searchModal) {
            searchModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            setTimeout(() => {
                if (searchInput) searchInput.focus();
            }, 100);
        }
    };

    window.closeSearchModal = function() {
        if (searchModal) {
            searchModal.classList.remove('active');
            document.body.style.overflow = '';
            if (searchInput) searchInput.value = '';
        }
    };

    window.setSearchQuery = function(query) {
        if (searchInput) {
            searchInput.value = query;
            searchInput.focus();
            performSearch(query);
        }
    };

    // Close on overlay click
    if (searchModal) {
        searchModal.addEventListener('click', function(e) {
            if (e.target === searchModal) {
                closeSearchModal();
            }
        });
    }

    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            performSearch(this.value.trim());
        });
    }

    function performSearch(query) {
        if (!query) {
            showEmptyState();
            return;
        }

        const searchData = [
            { title: 'About SCIT', category: 'Page', url: 'about.html', desc: 'Learn about our history and mission' },
            { title: 'Mission & Vision', category: 'Section', url: 'about.html#missionVisionAccordion', desc: 'Our guiding principles and goals' },
            { title: 'SCIT Officers', category: 'People', url: 'about.html', desc: 'Meet our student leaders for A.Y. 2025-2026' },
            { title: 'Ravenala L. Regidor', category: 'Officer', url: 'about.html', desc: 'President of SCIT' },
            { title: 'Mary Chielo D. Palamos', category: 'Officer', url: 'about.html', desc: 'Vice President of SCIT' },
            { title: 'Keilah T. Capiña', category: 'Officer', url: 'about.html', desc: 'Secretary of SCIT' },
            { title: 'Teodelyn P. Escaño', category: 'Officer', url: 'about.html', desc: 'Internal Treasurer' },
            { title: 'Sheihenle M. Tampon', category: 'Officer', url: 'about.html', desc: 'External Treasurer' },
            { title: 'Angel Indira S. Guiritan', category: 'Officer', url: 'about.html', desc: 'Internal Auditor' },
            { title: 'Prince Jerald E. Ubas', category: 'Officer', url: 'about.html', desc: 'External Auditor' },
            { title: 'Nor-Ain E. Sampiano', category: 'Officer', url: 'about.html', desc: 'Public Information Officer' },
            { title: 'Academic Support', category: 'Program', url: 'about.html', desc: 'Tutoring and peer mentoring programs' },
            { title: 'Tech Competitions', category: 'Program', url: 'about.html', desc: 'Hackathons and programming contests' },
            { title: 'Career Development', category: 'Program', url: 'about.html', desc: 'Resume workshops and career fairs' },
            { title: 'Community Service', category: 'Program', url: 'about.html', desc: 'Outreach and digital literacy programs' },
            { title: 'Leadership Training', category: 'Program', url: 'about.html', desc: 'Seminars and team building activities' },
            { title: 'Innovation Hub', category: 'Program', url: 'about.html', desc: 'IoT lab and prototyping resources' },
            { title: 'Home', category: 'Page', url: 'home.html', desc: 'SCIT homepage' },
            { title: 'News', category: 'Page', url: 'news.html', desc: 'Latest updates and announcements' },
            { title: 'Contact', category: 'Page', url: 'contact.html', desc: 'Get in touch with SCIT' },
        ];

        const lowerQuery = query.toLowerCase();
        const results = searchData.filter(item => 
            item.title.toLowerCase().includes(lowerQuery) ||
            item.desc.toLowerCase().includes(lowerQuery) ||
            item.category.toLowerCase().includes(lowerQuery)
        );

        if (results.length === 0) {
            searchResults.innerHTML = `
                <div class="search-empty-state">
                    <i class="bi bi-search"></i>
                    <p>No results found for "<strong>${escapeHtml(query)}</strong>"</p>
                    <p style="font-size:0.85rem; color:var(--text-light);">Try different keywords or check spelling</p>
                </div>
            `;
            searchResultCount.textContent = '0 results found';
        } else {
            searchResultCount.textContent = `${results.length} result${results.length !== 1 ? 's' : ''} found`;
            searchResults.innerHTML = results.map(item => `
                <a href="${item.url}" class="search-result-item" style="display:flex; align-items:center; gap:14px; padding:14px 16px; border-radius:10px; text-decoration:none; color:inherit; transition:background 0.2s;" onmouseover="this.style.background='var(--surface-alt)'" onmouseout="this.style.background='transparent'">
                    <div style="width:40px; height:40px; background:var(--primary-light); border-radius:10px; display:flex; align-items:center; justify-content:center; color:var(--primary); font-size:1.1rem; flex-shrink:0;">
                        <i class="bi bi-${getIconForCategory(item.category)}"></i>
                    </div>
                    <div style="flex:1; min-width:0;">
                        <div style="font-weight:700; color:var(--dark); font-size:0.95rem; margin-bottom:2px;">${escapeHtml(item.title)}</div>
                        <div style="font-size:0.82rem; color:var(--text-muted); line-height:1.4;">${escapeHtml(item.desc)}</div>
                    </div>
                    <span style="font-size:0.7rem; font-weight:700; text-transform:uppercase; letter-spacing:0.5px; color:var(--primary); background:var(--primary-light); padding:4px 10px; border-radius:100px; flex-shrink:0;">${item.category}</span>
                </a>
            `).join('');
        }
    }

    function showEmptyState() {
        searchResultCount.textContent = 'Type to search across all pages...';
        searchResults.innerHTML = `
            <div class="search-empty-state">
                <i class="bi bi-search"></i>
                <p>Search for news, officers, programs, events, and more...</p>
                <div class="search-suggestions">
                    <span class="search-chip" onclick="setSearchQuery('Tech Summit')">Tech Summit</span>
                    <span class="search-chip" onclick="setSearchQuery('President')">President</span>
                    <span class="search-chip" onclick="setSearchQuery('Hackathon')">Hackathon</span>
                    <span class="search-chip" onclick="setSearchQuery('1st Year')">1st Year</span>
                    <span class="search-chip" onclick="setSearchQuery('Mission')">Mission</span>
                    <span class="search-chip" onclick="setSearchQuery('Capstone')">Capstone</span>
                    <span class="search-chip" onclick="setSearchQuery('Google')">Google</span>
                    <span class="search-chip" onclick="setSearchQuery('Cybersecurity')">Cybersecurity</span>
                </div>
            </div>
        `;
    }

    function getIconForCategory(cat) {
        const icons = {
            'Page': 'file-text',
            'Section': 'bookmark',
            'People': 'people',
            'Officer': 'person-badge',
            'Program': 'gear'
        };
        return icons[cat] || 'circle';
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // ══ Intersection Observer for scroll animations ══
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.info-block, .accordion-item, .officer-card, .content-block, .timeline-item').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });

    // ══ Image error handling ══
    document.querySelectorAll('img').forEach(img => {
        if (!img.hasAttribute('onerror')) {
            img.onerror = function() {
                this.onerror = null;
                this.src = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Crect width=%2264%22 height=%2264%22 fill=%22%23dddddd%22/%3E%3Ctext x=%2232%22 y=%2236%22 font-family=%22Arial,%20sans-serif%22 font-size=%2210%22 fill=%22%23777777%22 text-anchor=%22middle%22%3EImage%20not%20found%3C/text%3E%3C/svg%3E';
            };
        }
    });

    console.log('🎓 SCIT About Page loaded successfully');
});