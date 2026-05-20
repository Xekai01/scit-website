document.addEventListener('DOMContentLoaded', function() {
    // Initialize ticker animation
    initTicker();
    
    // Initialize scroll animations
    initScrollAnimations();
});

/* ── Announcement Ticker ── */
function initTicker() {
    const ticker = document.getElementById('tickerContent');
    if (!ticker) return;
    
    // Clone content for seamless loop
    const originalContent = ticker.innerHTML;
    ticker.innerHTML = originalContent + originalContent;
}

/* ── Category Filter ── */
function filterNews(category, btnElement) {
    // Update active button state
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    btnElement.classList.add('active');

    // Filter news items
    const newsItems = document.querySelectorAll('.news-item');
    let visibleCount = 0;

    newsItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');

        if (category === 'all' || itemCategory === category) {
            item.style.display = '';
            // Add fade-in animation
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            setTimeout(() => {
                item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, visibleCount * 80);
            visibleCount++;
        } else {
            item.style.display = 'none';
        }
    });

    // Show/hide "no results" message
    const noResults = document.getElementById('noResults');
    if (visibleCount === 0) {
        noResults.style.display = 'block';
    } else {
        noResults.style.display = 'none';
    }
}

/* ── Scroll Animations ── */
function initScrollAnimations() {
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

    document.querySelectorAll('.timeline-event, .news-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        observer.observe(el);
    });
}

/* ── Animate-in class styles ── */
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
        transition: opacity 0.6s ease, transform 0.6s ease !important;
    }
`;
document.head.appendChild(style);

console.log('📰 SCIT News & Events Page loaded successfully');