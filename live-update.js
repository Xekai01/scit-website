// Live Update Handler - Automatically refreshes page content when admin makes changes

let lastUpdateTimestamp = localStorage.getItem('scit_last_update') ? 
    JSON.parse(localStorage.getItem('scit_last_update')).timestamp : 0;

function refreshPageContent() {
    console.log('Live update triggered - Refreshing page content...');
    
    const currentPage = window.location.pathname.split('/').pop() || 'home.html';
    
    switch(currentPage) {
        case 'home.html':
        case '':
        case 'index.html':
            refreshHomePage();
            break;
        case 'about.html':
            refreshAboutPage();
            break;
        case 'news.html':
            refreshNewsPage();
            break;
        case 'program.html':
            refreshProgramPage();
            break;
        case 'publications.html':
            refreshPublicationsPage();
            break;
        case 'officers.html':
            refreshOfficersPage();
            break;
        case 'contact.html':
            refreshContactPage();
            break;
    }
    
    showUpdateNotification();
}

function refreshHomePage() {
    const pages = SCITData.getPages();
    const home = pages.home;
    if (!home) return;
    
    const heroTitle = document.querySelector('.hero h1');
    const heroSubtitle = document.querySelector('.hero p');
    if (heroTitle && home.heroTitle) heroTitle.innerHTML = home.heroTitle;
    if (heroSubtitle && home.heroSubtitle) heroSubtitle.textContent = home.heroSubtitle;
    
    const aboutText = document.querySelector('.about-strip .text-muted');
    if (aboutText && home.aboutText) aboutText.textContent = home.aboutText;
    
    const promoHeading = document.querySelector('.promo-admission h2, .promo-admission .fw-bold');
    const promoDesc = document.querySelector('.promo-admission .text-muted');
    const promoButton = document.querySelector('.promo-admission .btn');
    
    if (promoHeading && home.promoHeading) {
        promoHeading.innerHTML = home.promoHeading + '<br><span style="color: var(--poly-blue);">Start your journey in Information Technology</span><br><strong>SY 2026-2026</strong>';
    }
    if (promoDesc && home.promoDescription) promoDesc.textContent = home.promoDescription;
    if (promoButton && home.promoButtonText) {
        promoButton.innerHTML = '<i class="bi bi-calendar-check me-2"></i> ' + home.promoButtonText;
    }
}

function refreshAboutPage() {
    const pages = SCITData.getPages();
    const about = pages.about;
    if (!about) return;
    
    const infoBlock = document.querySelector('.info-block');
    if (infoBlock && about.description) {
        const paragraphs = infoBlock.querySelectorAll('p');
        if (paragraphs.length > 0) paragraphs[0].textContent = about.description;
    }
    
    const missionBody = document.querySelector('#collapseMission .custom-card-body');
    const visionBody = document.querySelector('#collapseVision .custom-card-body');
    
    if (missionBody && about.mission) missionBody.textContent = about.mission;
    if (visionBody && about.vision) visionBody.textContent = about.vision;
}

function refreshNewsPage() {
    const pages = SCITData.getPages();
    const news = pages.news;
    if (!news) return;
    
    const tickerContent = document.getElementById('tickerContent');
    if (tickerContent) {
        const tickerMessages = [news.ticker1, news.ticker2, news.ticker3, news.ticker4].filter(t => t);
        tickerContent.innerHTML = tickerMessages.map(msg => `<span>${msg}</span>`).join('');
        tickerContent.innerHTML += tickerContent.innerHTML;
    }
}

function refreshOfficersPage() {
    const pages = SCITData.getPages();
    const officersData = pages.officers;
    
    if (officersData && officersData.bannerSubtitle) {
        const bannerSubtitle = document.querySelector('.page-banner p');
        if (bannerSubtitle) bannerSubtitle.textContent = officersData.bannerSubtitle;
    }
}

function refreshProgramPage() {
    const pages = SCITData.getPages();
    const program = pages.program;
    if (!program) return;
    
    const yearCards = document.querySelectorAll('.year-card');
    
    if (yearCards[0]) {
        const h5 = yearCards[0].querySelector('h5');
        const desc = yearCards[0].querySelector('p.text-muted');
        const activities = yearCards[0].querySelector('.year-activities span');
        if (h5 && program.year1Title) h5.textContent = program.year1Title;
        if (desc && program.year1Desc) desc.textContent = program.year1Desc;
        if (activities && program.year1Activities) activities.textContent = program.year1Activities;
        if (program.year1Subjects) {
            const subjects = program.year1Subjects.split(',').map(s => s.trim()).filter(s => s);
            const container = yearCards[0].querySelector('.year-subjects');
            if (container) container.innerHTML = subjects.map(s => `<span class="subject-tag">${s}</span>`).join('');
        }
    }
}

function refreshPublicationsPage() {
    const pages = SCITData.getPages();
    const pubs = pages.publications;
    if (!pubs) return;
    
    const newsletterTitle = document.querySelector('.newsletter-hero h2');
    const newsletterDesc = document.querySelector('.newsletter-hero > p');
    const writeCta = document.querySelector('.write-cta p');
    
    if (newsletterTitle && pubs.newsletterTitle) newsletterTitle.textContent = pubs.newsletterTitle;
    if (newsletterDesc && pubs.newsletterDesc) newsletterDesc.textContent = pubs.newsletterDesc;
    if (writeCta && pubs.writeCtaText) writeCta.textContent = pubs.writeCtaText;
}

function refreshContactPage() {
    const pages = SCITData.getPages();
    if (pages.contact) {
        const addressEl = document.querySelector('.contact-info-item:nth-child(1) p');
        const phoneEl = document.querySelector('.contact-info-item:nth-child(2) p a');
        const emailEl = document.querySelector('.contact-info-item:nth-child(3) p a');
        const hoursEl = document.querySelector('.contact-info-item:nth-child(4) p');
        const fbEl = document.querySelector('.contact-info-item:nth-child(5) p a');
        
        if (addressEl && pages.contact.address) addressEl.innerHTML = pages.contact.address.replace(/, /g, '<br>');
        if (phoneEl && pages.contact.phone) { phoneEl.textContent = pages.contact.phone; phoneEl.href = 'tel:' + pages.contact.phone; }
        if (emailEl && pages.contact.email) { emailEl.textContent = pages.contact.email; emailEl.href = 'mailto:' + pages.contact.email; }
        if (hoursEl && pages.contact.officeHours) hoursEl.innerHTML = pages.contact.officeHours.replace(' - ', '<br>');
        if (fbEl && pages.contact.facebook) { fbEl.textContent = pages.contact.facebook; fbEl.href = pages.contact.facebook; }
    }
}

let notificationTimeout = null;

function showUpdateNotification() {
    const existingNotification = document.querySelector('.live-update-notification');
    if (existingNotification) existingNotification.remove();
    
    const notification = document.createElement('div');
    notification.className = 'live-update-notification';
    notification.innerHTML = `<div class="notification-content"><i class="bi bi-arrow-repeat"></i><span>Page content has been updated by admin</span></div>`;
    
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #0ea5e9, #0369a1);
        color: white;
        padding: 12px 20px;
        border-radius: 50px;
        font-size: 0.9rem;
        font-weight: 600;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 9998;
        animation: slideInRight 0.3s ease;
        cursor: pointer;
    `;
    
    document.body.appendChild(notification);
    
    if (notificationTimeout) clearTimeout(notificationTimeout);
    notificationTimeout = setTimeout(() => {
        if (notification && notification.remove) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 4000);
    
    notification.onclick = () => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    };
}

if (!document.querySelector('#live-update-styles')) {
    const style = document.createElement('style');
    style.id = 'live-update-styles';
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

window.addEventListener('scit-data-updated', function(e) {
    console.log('Data update detected:', e.detail);
    refreshPageContent();
});

window.addEventListener('storage', function(e) {
    if (e.key === 'scit_last_update') {
        const update = JSON.parse(e.newValue);
        if (update.timestamp > lastUpdateTimestamp) {
            lastUpdateTimestamp = update.timestamp;
            refreshPageContent();
        }
    }
});

document.addEventListener('DOMContentLoaded', function() {
    refreshPageContent();
    SCITData.incrementViews();
    console.log('Live update system initialized');
});

window.refreshPageContent = refreshPageContent;