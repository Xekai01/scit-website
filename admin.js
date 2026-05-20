// ============================================
// COMPLETE FIXED admin.js - ONLY ADMIN PANEL FIXED
// Your frontend pages remain UNCHANGED
// ============================================

function showAdminToast(message, type = 'success') {
    const toastEl = document.getElementById('adminToast');
    if (!toastEl) return;
    const msgEl = document.getElementById('toastMessage');
    const icon = toastEl.querySelector('.toast-header i');
    
    msgEl.textContent = message;
    if (type === 'error') {
        icon.className = 'bi bi-exclamation-triangle-fill me-2 text-danger';
    } else {
        icon.className = 'bi bi-info-circle-fill me-2 text-primary';
    }
    
    const toast = new bootstrap.Toast(toastEl);
    toast.show();
}

function triggerFrontendUpdate(type) {
    const updateData = {
        type: type,
        timestamp: Date.now()
    };
    localStorage.setItem('scit_last_update', JSON.stringify(updateData));
    window.dispatchEvent(new CustomEvent('scit-data-updated', { detail: updateData }));
    console.log(`Update triggered for: ${type}`);
}

// ── LOGIN / SESSION ──
function checkAdminSession() {
    const session = localStorage.getItem(SCIT_STORAGE.session);
    if (session === 'active') {
        showDashboard();
    } else {
        showLogin();
    }
}

function showLogin() {
    const loginScreen = document.getElementById('loginScreen');
    const dashboard = document.getElementById('adminDashboard');
    if (loginScreen) loginScreen.style.display = 'flex';
    if (dashboard) dashboard.style.display = 'none';
}

function showDashboard() {
    const loginScreen = document.getElementById('loginScreen');
    const dashboard = document.getElementById('adminDashboard');
    if (loginScreen) loginScreen.style.display = 'none';
    if (dashboard) dashboard.style.display = 'flex';
    loadDashboardStats();
}

function adminLogout() {
    localStorage.removeItem(SCIT_STORAGE.session);
    SCITData.addActivity('Admin logged out');
    showLogin();
    showAdminToast('Logged out successfully');
}

// ── NAVIGATION ──
function showSection(sectionName) {
    document.querySelectorAll('.sidebar-nav .nav-item').forEach(item => {
        item.classList.toggle('active', item.getAttribute('data-section') === sectionName);
    });

    document.querySelectorAll('.content-section').forEach(sec => {
        sec.classList.remove('active');
    });
    const target = document.getElementById('section-' + sectionName);
    if (target) target.classList.add('active');

    switch(sectionName) {
        case 'dashboard': loadDashboardStats(); break;
        case 'news': loadNewsTable(); break;
        case 'officers': loadOfficersGrid(); break;
        case 'publications': loadPublicationsTable(); break;
        case 'events': loadEventsTable(); break;
        case 'pages': loadPageEditor(); break;
        case 'messages': loadMessagesTable(); break;
        case 'settings': break;
    }

    document.querySelector('.admin-sidebar')?.classList.remove('open');
}

// ── DASHBOARD ──
function loadDashboardStats() {
    const news = SCITData.getNews();
    const officers = SCITData.getOfficers();
    const publications = SCITData.getPublications();
    const events = SCITData.getEvents();
    const messages = SCITData.getMessages();
    const views = SCITData.getViews();

    const statNews = document.getElementById('statNewsCount');
    const statOfficers = document.getElementById('statOfficersCount');
    const statPubs = document.getElementById('statPublicationsCount');
    const statEvents = document.getElementById('statEventsCount');
    const statMessages = document.getElementById('statMessagesCount');
    const statViews = document.getElementById('statPageViews');

    if (statNews) statNews.textContent = news.length;
    if (statOfficers) statOfficers.textContent = officers.length;
    if (statPubs) statPubs.textContent = publications.length;
    if (statEvents) statEvents.textContent = events.length;
    if (statMessages) statMessages.textContent = messages.filter(m => !m.read).length;
    if (statViews) statViews.textContent = views;

    loadActivityLog();
}

function loadActivityLog() {
    const logs = SCITData.getActivity();
    const list = document.getElementById('activityList');
    if (!list) return;

    if (logs.length === 0) {
        list.innerHTML = '<li><i class="bi bi-info-circle-fill text-primary"></i><span>No recent activity</span><small>--</small></li>';
        return;
    }
    list.innerHTML = logs.slice(0, 10).map(log =>
        `<li><i class="bi bi-check-circle-fill text-success"></i><span>${log.message}</span><small>${log.time}</small></li>`
    ).join('');
}

// ============================================
// NEWS MANAGEMENT
// ============================================
let editingNewsId = null;

function loadNewsTable() {
    const news = SCITData.getNews();
    const tbody = document.getElementById('newsTableBody');
    if (!tbody) return;

    if (news.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center py-4 text-muted">No news articles found. Click "Add News Article" to create one. </td></tr>';
        return;
    }

    tbody.innerHTML = news.map(item => `
        <tr>
            <td><img src="${item.image}" class="table-img" alt="${item.title}" onerror="this.src='https://placehold.co/120x80/0ea5e9/ffffff?text=News'"></td>
            <td><strong>${escapeHtml(item.title)}</strong></td>
            <td><span class="badge-category">${escapeHtml(item.category)}</span></td>
            <td>${formatDate(item.date)}</td>
            <td>${escapeHtml((item.summary || '').substring(0, 60))}${(item.summary || '').length > 60 ? '...' : ''}</td>
            <td>
                <button class="btn-action btn-edit" onclick="editNews(${item.id})" title="Edit"><i class="bi bi-pencil-fill"></i></button>
                <button class="btn-action btn-delete" onclick="deleteNews(${item.id})" title="Delete"><i class="bi bi-trash-fill"></i></button>
            </td>
        </tr>
    `).join('');
}

function openNewsModal() {
    editingNewsId = null;
    document.getElementById('newsForm')?.reset();
    document.getElementById('newsId').value = '';
    document.getElementById('newsModalTitle').textContent = 'Add News Article';
    document.getElementById('newsDate').value = new Date().toISOString().split('T')[0];
    new bootstrap.Modal(document.getElementById('newsModal')).show();
}

function editNews(id) {
    const news = SCITData.getNews();
    const item = news.find(n => n.id === id);
    if (!item) return;

    editingNewsId = id;
    document.getElementById('newsId').value = item.id;
    document.getElementById('newsTitle').value = item.title;
    document.getElementById('newsCategory').value = item.category;
    document.getElementById('newsDate').value = item.date;
    document.getElementById('newsImage').value = item.image;
    document.getElementById('newsSummary').value = item.summary;
    document.getElementById('newsContent').value = item.content;
    document.getElementById('newsModalTitle').textContent = 'Edit News Article';
    new bootstrap.Modal(document.getElementById('newsModal')).show();
}

function saveNews() {
    const title = document.getElementById('newsTitle').value.trim();
    const category = document.getElementById('newsCategory').value;
    const date = document.getElementById('newsDate').value;
    const image = document.getElementById('newsImage').value.trim() || 'https://placehold.co/600x400/0ea5e9/ffffff?text=News';
    const summary = document.getElementById('newsSummary').value.trim();
    const content = document.getElementById('newsContent').value.trim();

    if (!title || !date || !summary || !content) {
        showAdminToast('Please fill in all required fields', 'error');
        return;
    }

    let news = SCITData.getNews();

    if (editingNewsId) {
        const idx = news.findIndex(n => n.id == editingNewsId);
        if (idx !== -1) {
            news[idx] = { ...news[idx], title, category, date, image, summary, content };
            SCITData.addActivity(`Updated news article: "${title}"`);
            showAdminToast('News article updated successfully');
        }
    } else {
        const newId = news.length > 0 ? Math.max(...news.map(n => n.id)) + 1 : 1;
        news.push({ id: newId, title, category, date, image, summary, content });
        SCITData.addActivity(`Added news article: "${title}"`);
        showAdminToast('News article added successfully');
    }

    SCITData.setNews(news);
    triggerFrontendUpdate('news');
    bootstrap.Modal.getInstance(document.getElementById('newsModal'))?.hide();
    loadNewsTable();
    loadDashboardStats();
}

function deleteNews(id) {
    if (!confirm('Are you sure you want to delete this news article?')) return;
    let news = SCITData.getNews();
    const item = news.find(n => n.id === id);
    news = news.filter(n => n.id !== id);
    SCITData.setNews(news);
    SCITData.addActivity(`Deleted news article: "${item ? item.title : id}"`);
    triggerFrontendUpdate('news');
    showAdminToast('News article deleted');
    loadNewsTable();
    loadDashboardStats();
}

// ============================================
// OFFICERS MANAGEMENT
// ============================================
let editingOfficerId = null;

function loadOfficersGrid() {
    const officers = SCITData.getOfficers();
    const grid = document.getElementById('officersGrid');
    if (!grid) return;

    if (officers.length === 0) {
        grid.innerHTML = '<div class="col-12 text-center py-4 text-muted">No officers found. Click "Add Officer" to create one.</div>';
        return;
    }

    grid.innerHTML = officers.map(officer => `
        <div class="col-6 col-md-4 col-lg-3">
            <div class="officer-edit-card">
                <img src="${officer.image}" alt="${officer.name}" onerror="this.src='https://placehold.co/150x150/0ea5e9/ffffff?text=Officer'">
                <h6>${escapeHtml(officer.name)}</h6>
                <p>${escapeHtml(officer.position)}</p>
                <p class="text-muted small">${officer.year || ''}</p>
                <div class="d-flex gap-1 justify-content-center">
                    <button class="btn btn-primary btn-sm" onclick="editOfficer(${officer.id})">
                        <i class="bi bi-pencil-fill me-1"></i>Edit
                    </button>
                    <button class="btn btn-outline-danger btn-sm" onclick="deleteOfficer(${officer.id})">
                        <i class="bi bi-trash-fill"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function openOfficerModal() {
    editingOfficerId = null;
    document.getElementById('officerForm')?.reset();
    document.getElementById('officerId').value = '';
    document.getElementById('officerModalTitle').textContent = 'Add Officer';
    new bootstrap.Modal(document.getElementById('officerModal')).show();
}

function editOfficer(id) {
    const officers = SCITData.getOfficers();
    const officer = officers.find(o => o.id === id);
    if (!officer) return;

    editingOfficerId = id;
    document.getElementById('officerId').value = officer.id;
    document.getElementById('officerName').value = officer.name;
    document.getElementById('officerPosition').value = officer.position;
    document.getElementById('officerYear').value = officer.year || '';
    document.getElementById('officerImage').value = officer.image || '';
    document.getElementById('officerFacebook').value = officer.facebook || '';
    document.getElementById('officerEmail').value = officer.email || '';
    document.getElementById('officerSpeech').value = officer.speech || '';
    document.getElementById('officerAbout').value = officer.about || '';
    document.getElementById('officerAchievements').value = officer.achievements || '';
    document.getElementById('officerModalTitle').textContent = 'Edit Officer';
    new bootstrap.Modal(document.getElementById('officerModal')).show();
}

function saveOfficer() {
    const name = document.getElementById('officerName').value.trim();
    const position = document.getElementById('officerPosition').value.trim();
    const year = document.getElementById('officerYear').value.trim();
    const image = document.getElementById('officerImage').value.trim() || 'https://placehold.co/150x150/0ea5e9/ffffff?text=Officer';
    const facebook = document.getElementById('officerFacebook').value.trim();
    const email = document.getElementById('officerEmail').value.trim();
    const speech = document.getElementById('officerSpeech').value.trim();
    const about = document.getElementById('officerAbout').value.trim();
    const achievements = document.getElementById('officerAchievements').value.trim();

    if (!name || !position) {
        showAdminToast('Name and position are required', 'error');
        return;
    }

    let officers = SCITData.getOfficers();

    if (editingOfficerId) {
        const idx = officers.findIndex(o => o.id === editingOfficerId);
        if (idx !== -1) {
            officers[idx] = { ...officers[idx], name, position, year, image, facebook, email, speech, about, achievements };
            SCITData.addActivity(`Updated officer profile: ${name}`);
            showAdminToast('Officer profile updated');
        }
    } else {
        const newId = officers.length > 0 ? Math.max(...officers.map(o => o.id)) + 1 : 1;
        officers.push({ id: newId, name, position, year, image, facebook, email, speech, about, achievements });
        SCITData.addActivity(`Added officer: ${name}`);
        showAdminToast('Officer added successfully');
    }

    SCITData.setOfficers(officers);
    triggerFrontendUpdate('officers');
    bootstrap.Modal.getInstance(document.getElementById('officerModal'))?.hide();
    loadOfficersGrid();
    loadDashboardStats();
}

// ============================================
// PUBLICATIONS MANAGEMENT
// ============================================
let editingPublicationId = null;

function loadPublicationsTable() {
    const publications = SCITData.getPublications();
    const tbody = document.getElementById('publicationsTableBody');
    if (!tbody) return;

    if (publications.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center py-4 text-muted">No publications found. Click "Add Publication" to create one. </td></tr>';
        return;
    }

    tbody.innerHTML = publications.map(item => `
        <tr>
            <td><img src="${item.image}" class="table-img" alt="${item.title}" onerror="this.src='https://placehold.co/120x80/0ea5e9/ffffff?text=Article'"></td>
            <td><strong>${escapeHtml(item.title)}</strong><br><small class="text-muted">${escapeHtml(item.category)}</small></td>
            <td>${escapeHtml(item.author || '-')}</td>
            <td>${formatDate(item.date)}</td>
            <td>
                <button class="btn-action btn-edit" onclick="editPublication(${item.id})" title="Edit"><i class="bi bi-pencil-fill"></i></button>
                <button class="btn-action btn-delete" onclick="deletePublication(${item.id})" title="Delete"><i class="bi bi-trash-fill"></i></button>
            </td>
        </tr>
    `).join('');
}

function openPublicationModal() {
    editingPublicationId = null;
    document.getElementById('publicationForm')?.reset();
    document.getElementById('publicationId').value = '';
    document.getElementById('publicationModalTitle').textContent = 'Add Publication';
    document.getElementById('publicationDate').value = new Date().toISOString().split('T')[0];
    new bootstrap.Modal(document.getElementById('publicationModal')).show();
}

function editPublication(id) {
    const publications = SCITData.getPublications();
    const item = publications.find(p => p.id === id);
    if (!item) return;

    editingPublicationId = id;
    document.getElementById('publicationId').value = item.id;
    document.getElementById('publicationTitle').value = item.title;
    document.getElementById('publicationCategory').value = item.category;
    document.getElementById('publicationAuthor').value = item.author || '';
    document.getElementById('publicationDate').value = item.date;
    document.getElementById('publicationImage').value = item.image || '';
    document.getElementById('publicationExcerpt').value = item.excerpt || '';
    document.getElementById('publicationContent').value = item.content || '';
    document.getElementById('publicationModalTitle').textContent = 'Edit Publication';
    new bootstrap.Modal(document.getElementById('publicationModal')).show();
}

function savePublication() {
    const title = document.getElementById('publicationTitle').value.trim();
    const category = document.getElementById('publicationCategory').value.trim();
    const author = document.getElementById('publicationAuthor').value.trim();
    const date = document.getElementById('publicationDate').value;
    const image = document.getElementById('publicationImage').value.trim() || 'https://placehold.co/200x200/0ea5e9/ffffff?text=Article';
    const excerpt = document.getElementById('publicationExcerpt').value.trim();
    const content = document.getElementById('publicationContent').value.trim();

    if (!title || !category || !author || !date || !excerpt || !content) {
        showAdminToast('Please fill in all required fields', 'error');
        return;
    }

    let publications = SCITData.getPublications();

    if (editingPublicationId) {
        const idx = publications.findIndex(p => p.id == editingPublicationId);
        if (idx !== -1) {
            publications[idx] = { ...publications[idx], title, category, author, date, image, excerpt, content };
            SCITData.addActivity(`Updated publication: "${title}"`);
            showAdminToast('Publication updated successfully');
        }
    } else {
        const newId = publications.length > 0 ? Math.max(...publications.map(p => p.id)) + 1 : 1;
        publications.push({ id: newId, title, category, author, date, image, excerpt, content });
        SCITData.addActivity(`Added publication: "${title}"`);
        showAdminToast('Publication added successfully');
    }

    SCITData.setPublications(publications);
    triggerFrontendUpdate('publications');
    bootstrap.Modal.getInstance(document.getElementById('publicationModal'))?.hide();
    loadPublicationsTable();
    loadDashboardStats();
}

function deletePublication(id) {
    if (!confirm('Are you sure you want to delete this publication?')) return;
    let publications = SCITData.getPublications();
    const item = publications.find(p => p.id === id);
    publications = publications.filter(p => p.id !== id);
    SCITData.setPublications(publications);
    SCITData.addActivity(`Deleted publication: "${item ? item.title : id}"`);
    triggerFrontendUpdate('publications');
    showAdminToast('Publication deleted');
    loadPublicationsTable();
    loadDashboardStats();
}

// ============================================
// EVENTS MANAGEMENT
// ============================================
let editingEventId = null;

function loadEventsTable() {
    const events = SCITData.getEvents();
    const tbody = document.getElementById('eventsTableBody');
    if (!tbody) return;

    if (events.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center py-4 text-muted">No events found. Click "Add Event" to create one. </td></tr>';
        return;
    }

    tbody.innerHTML = events.map(item => `
        <tr>
            <td><strong>${escapeHtml(item.title)}</strong></td>
            <td><span class="badge-category">${escapeHtml(item.category)}</span></td>
            <td>${item.day || ''} ${item.month || ''} ${item.fullDate ? '(' + formatDate(item.fullDate) + ')' : ''}</td>
            <td>${escapeHtml(item.time || '-')}</td>
            <td>${escapeHtml(item.location || '-')}</td>
            <td>${escapeHtml(item.audience || '-')}</td>
            <td>
                <button class="btn-action btn-edit" onclick="editEvent(${item.id})" title="Edit"><i class="bi bi-pencil-fill"></i></button>
                <button class="btn-action btn-delete" onclick="deleteEvent(${item.id})" title="Delete"><i class="bi bi-trash-fill"></i></button>
            </td>
        </tr>
    `).join('');
}

function openEventModal() {
    editingEventId = null;
    document.getElementById('eventForm')?.reset();
    document.getElementById('eventId').value = '';
    document.getElementById('eventModalTitle').textContent = 'Add Event';
    document.getElementById('eventFullDate').value = new Date().toISOString().split('T')[0];
    new bootstrap.Modal(document.getElementById('eventModal')).show();
}

function editEvent(id) {
    const events = SCITData.getEvents();
    const item = events.find(e => e.id === id);
    if (!item) return;

    editingEventId = id;
    document.getElementById('eventId').value = item.id;
    document.getElementById('eventTitle').value = item.title;
    document.getElementById('eventCategory').value = item.category;
    document.getElementById('eventDay').value = item.day || '';
    document.getElementById('eventMonth').value = item.month || '';
    document.getElementById('eventFullDate').value = item.fullDate || '';
    document.getElementById('eventTime').value = item.time || '';
    document.getElementById('eventLocation').value = item.location || '';
    document.getElementById('eventDesc').value = item.desc || '';
    document.getElementById('eventAudience').value = item.audience || '';
    document.getElementById('eventModalTitle').textContent = 'Edit Event';
    new bootstrap.Modal(document.getElementById('eventModal')).show();
}

function saveEvent() {
    const title = document.getElementById('eventTitle').value.trim();
    const category = document.getElementById('eventCategory').value;
    const day = document.getElementById('eventDay').value.trim();
    const month = document.getElementById('eventMonth').value.trim().toUpperCase();
    const fullDate = document.getElementById('eventFullDate').value;
    const time = document.getElementById('eventTime').value.trim();
    const location = document.getElementById('eventLocation').value.trim();
    const desc = document.getElementById('eventDesc').value.trim();
    const audience = document.getElementById('eventAudience').value.trim();

    if (!title || !fullDate || !desc) {
        showAdminToast('Please fill in all required fields', 'error');
        return;
    }

    const derivedDay = day || new Date(fullDate).getDate().toString();
    const monthNames = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
    const derivedMonth = month || monthNames[new Date(fullDate).getMonth()];

    let events = SCITData.getEvents();

    if (editingEventId) {
        const idx = events.findIndex(e => e.id == editingEventId);
        if (idx !== -1) {
            events[idx] = { ...events[idx], title, category, day: derivedDay, month: derivedMonth, fullDate, time, location, desc, audience };
            SCITData.addActivity(`Updated event: "${title}"`);
            showAdminToast('Event updated successfully');
        }
    } else {
        const newId = events.length > 0 ? Math.max(...events.map(e => e.id)) + 1 : 1;
        events.push({ id: newId, title, category, day: derivedDay, month: derivedMonth, fullDate, time, location, desc, audience });
        SCITData.addActivity(`Added event: "${title}"`);
        showAdminToast('Event added successfully');
    }

    SCITData.setEvents(events);
    triggerFrontendUpdate('events');
    bootstrap.Modal.getInstance(document.getElementById('eventModal'))?.hide();
    loadEventsTable();
    loadDashboardStats();
}

function deleteEvent(id) {
    if (!confirm('Are you sure you want to delete this event?')) return;
    let events = SCITData.getEvents();
    const item = events.find(e => e.id === id);
    events = events.filter(e => e.id !== id);
    SCITData.setEvents(events);
    SCITData.addActivity(`Deleted event: "${item ? item.title : id}"`);
    triggerFrontendUpdate('events');
    showAdminToast('Event deleted');
    loadEventsTable();
    loadDashboardStats();
}

// ============================================
// PAGE CONTENT EDITOR
// ============================================
function loadPageEditor() {
    const pages = SCITData.getPages();

    setVal('homeHeroTitle', pages.home?.heroTitle);
    setVal('homeHeroSubtitle', pages.home?.heroSubtitle);
    setVal('homeAboutText', pages.home?.aboutText);
    setVal('homeAccordion1Title', pages.home?.accordion1Title);
    setVal('homeAccordion1Body', pages.home?.accordion1Body);
    setVal('homeAccordion1Tags', pages.home?.accordion1Tags);
    setVal('homeAccordion2Title', pages.home?.accordion2Title);
    setVal('homeAccordion2Body', pages.home?.accordion2Body);
    setVal('homeAccordion2Tags', pages.home?.accordion2Tags);
    setVal('homeAccordion3Title', pages.home?.accordion3Title);
    setVal('homeAccordion3Body', pages.home?.accordion3Body);
    setVal('homeAccordion3Tags', pages.home?.accordion3Tags);
    setVal('homePromoHeading', pages.home?.promoHeading);
    setVal('homePromoDescription', pages.home?.promoDescription);
    setVal('homePromoButtonText', pages.home?.promoButtonText);

    setVal('aboutDescription', pages.about?.description);
    setVal('aboutMission', pages.about?.mission);
    setVal('aboutVision', pages.about?.vision);
    for (let i = 1; i <= 6; i++) {
        setVal(`aboutWhatWeDo${i}Title`, pages.about?.[`whatWeDo${i}Title`]);
        setVal(`aboutWhatWeDo${i}Desc`, pages.about?.[`whatWeDo${i}Desc`]);
    }

    setVal('newsTicker1', pages.news?.ticker1);
    setVal('newsTicker2', pages.news?.ticker2);
    setVal('newsTicker3', pages.news?.ticker3);
    setVal('newsTicker4', pages.news?.ticker4);

    setVal('contactAddress', pages.contact?.address);
    setVal('contactPhone', pages.contact?.phone);
    setVal('contactEmail', pages.contact?.email);
    setVal('contactOfficeHours', pages.contact?.officeHours);
    setVal('contactFacebook', pages.contact?.facebook);

    setVal('programOverviewText', pages.program?.overviewText);
    for (let i = 1; i <= 4; i++) {
        setVal(`programYear${i}Title`, pages.program?.[`year${i}Title`]);
        setVal(`programYear${i}Desc`, pages.program?.[`year${i}Desc`]);
        setVal(`programYear${i}Subjects`, pages.program?.[`year${i}Subjects`]);
        setVal(`programYear${i}Activities`, pages.program?.[`year${i}Activities`]);
    }

    setVal('officersBannerSubtitle', pages.officers?.bannerSubtitle);

    setVal('publicationsNewsletterTitle', pages.publications?.newsletterTitle);
    setVal('publicationsNewsletterDesc', pages.publications?.newsletterDesc);
    setVal('publicationsNewsletterLatestIssue', pages.publications?.newsletterLatestIssue);
    setVal('publicationsWriteCtaText', pages.publications?.writeCtaText);
}

function savePageContent(page) {
    let pages = SCITData.getPages();

    if (page === 'home') {
        pages.home = {
            heroTitle: getVal('homeHeroTitle'),
            heroSubtitle: getVal('homeHeroSubtitle'),
            aboutText: getVal('homeAboutText'),
            accordion1Title: getVal('homeAccordion1Title'),
            accordion1Body: getVal('homeAccordion1Body'),
            accordion1Tags: getVal('homeAccordion1Tags'),
            accordion2Title: getVal('homeAccordion2Title'),
            accordion2Body: getVal('homeAccordion2Body'),
            accordion2Tags: getVal('homeAccordion2Tags'),
            accordion3Title: getVal('homeAccordion3Title'),
            accordion3Body: getVal('homeAccordion3Body'),
            accordion3Tags: getVal('homeAccordion3Tags'),
            promoHeading: getVal('homePromoHeading'),
            promoDescription: getVal('homePromoDescription'),
            promoButtonText: getVal('homePromoButtonText')
        };
    } else if (page === 'about') {
        pages.about = {
            description: getVal('aboutDescription'),
            mission: getVal('aboutMission'),
            vision: getVal('aboutVision'),
            whatWeDo1Title: getVal('aboutWhatWeDo1Title'),
            whatWeDo1Desc: getVal('aboutWhatWeDo1Desc'),
            whatWeDo2Title: getVal('aboutWhatWeDo2Title'),
            whatWeDo2Desc: getVal('aboutWhatWeDo2Desc'),
            whatWeDo3Title: getVal('aboutWhatWeDo3Title'),
            whatWeDo3Desc: getVal('aboutWhatWeDo3Desc'),
            whatWeDo4Title: getVal('aboutWhatWeDo4Title'),
            whatWeDo4Desc: getVal('aboutWhatWeDo4Desc'),
            whatWeDo5Title: getVal('aboutWhatWeDo5Title'),
            whatWeDo5Desc: getVal('aboutWhatWeDo5Desc'),
            whatWeDo6Title: getVal('aboutWhatWeDo6Title'),
            whatWeDo6Desc: getVal('aboutWhatWeDo6Desc')
        };
    } else if (page === 'news') {
        pages.news = {
            ticker1: getVal('newsTicker1'),
            ticker2: getVal('newsTicker2'),
            ticker3: getVal('newsTicker3'),
            ticker4: getVal('newsTicker4')
        };
    } else if (page === 'contact') {
        pages.contact = {
            address: getVal('contactAddress'),
            phone: getVal('contactPhone'),
            email: getVal('contactEmail'),
            officeHours: getVal('contactOfficeHours'),
            facebook: getVal('contactFacebook')
        };
    } else if (page === 'program') {
        pages.program = {
            overviewText: getVal('programOverviewText'),
            year1Title: getVal('programYear1Title'),
            year1Desc: getVal('programYear1Desc'),
            year1Subjects: getVal('programYear1Subjects'),
            year1Activities: getVal('programYear1Activities'),
            year2Title: getVal('programYear2Title'),
            year2Desc: getVal('programYear2Desc'),
            year2Subjects: getVal('programYear2Subjects'),
            year2Activities: getVal('programYear2Activities'),
            year3Title: getVal('programYear3Title'),
            year3Desc: getVal('programYear3Desc'),
            year3Subjects: getVal('programYear3Subjects'),
            year3Activities: getVal('programYear3Activities'),
            year4Title: getVal('programYear4Title'),
            year4Desc: getVal('programYear4Desc'),
            year4Subjects: getVal('programYear4Subjects'),
            year4Activities: getVal('programYear4Activities')
        };
    } else if (page === 'officers') {
        pages.officers = {
            bannerSubtitle: getVal('officersBannerSubtitle')
        };
    } else if (page === 'publications') {
        pages.publications = {
            newsletterTitle: getVal('publicationsNewsletterTitle'),
            newsletterDesc: getVal('publicationsNewsletterDesc'),
            newsletterLatestIssue: getVal('publicationsNewsletterLatestIssue'),
            writeCtaText: getVal('publicationsWriteCtaText')
        };
    }

    SCITData.setPages(pages);
    SCITData.addActivity(`Updated ${page} page content`);
    triggerFrontendUpdate('pages');
    showAdminToast(`${page.charAt(0).toUpperCase() + page.slice(1)} page content saved`);
}

// ============================================
// CONTACT MESSAGES
// ============================================
function loadMessagesTable() {
    const messages = SCITData.getMessages();
    const tbody = document.getElementById('messagesTableBody');
    if (!tbody) return;

    if (messages.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center py-4 text-muted">No messages yet. Messages from the contact form will appear here. </td></tr>';
        return;
    }

    tbody.innerHTML = messages.map(msg => `
        <tr>
            <td><strong>${escapeHtml(msg.name || 'Anonymous')}</strong><br><small class="text-muted">${escapeHtml(msg.email || '-')}</small></td>
            <td>${escapeHtml(msg.subject || 'General Inquiry')}</td>
            <td>${escapeHtml((msg.message || '').substring(0, 80))}${(msg.message || '').length > 80 ? '...' : ''}</td>
            <td>${msg.timestamp || '-'}</td>
            <td>${!msg.read ? '<span class="badge bg-primary">New</span>' : '<span class="badge bg-secondary">Read</span>'}</td>
            <td>
                <button class="btn-action btn-edit" onclick="viewMessage(${msg.id})" title="View"><i class="bi bi-eye-fill"></i></button>
                <button class="btn-action btn-delete" onclick="deleteMessage(${msg.id})" title="Delete"><i class="bi bi-trash-fill"></i></button>
            </td>
        </tr>
    `).join('');
}

function viewMessage(id) {
    const messages = SCITData.getMessages();
    const msg = messages.find(m => m.id === id);
    if (!msg) return;

    if (!msg.read) {
        msg.read = true;
        SCITData.setMessages(messages);
        loadMessagesTable();
        loadDashboardStats();
    }

    alert(`From: ${msg.name}\nEmail: ${msg.email}\nPhone: ${msg.phone || 'N/A'}\nSubject: ${msg.subject}\n\nMessage:\n${msg.message}\n\nSent: ${msg.timestamp}`);
}

function deleteMessage(id) {
    if (!confirm('Delete this message?')) return;
    let messages = SCITData.getMessages();
    messages = messages.filter(m => m.id !== id);
    SCITData.setMessages(messages);
    SCITData.addActivity(`Deleted message ID ${id}`);
    showAdminToast('Message deleted');
    loadMessagesTable();
    loadDashboardStats();
}

// ============================================
// SETTINGS
// ============================================
function changePassword() {
    const current = document.getElementById('currentPass').value;
    const newPass = document.getElementById('newPass').value;
    const confirm = document.getElementById('confirmPass').value;
    const storedPass = SCITData.getPassword();

    if (current !== storedPass) {
        showAdminToast('Current password is incorrect', 'error');
        return;
    }
    if (newPass.length < 4) {
        showAdminToast('Password must be at least 4 characters', 'error');
        return;
    }
    if (newPass !== confirm) {
        showAdminToast('New passwords do not match', 'error');
        return;
    }

    localStorage.setItem(SCIT_STORAGE.password, newPass);
    document.getElementById('currentPass').value = '';
    document.getElementById('newPass').value = '';
    document.getElementById('confirmPass').value = '';
    SCITData.addActivity('Admin password changed');
    showAdminToast('Password updated successfully');
}

// ============================================
// DATA EXPORT / IMPORT / RESET
// ============================================
function exportData() {
    const data = SCITData.exportAll();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `scit_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    SCITData.addActivity('Exported all site data');
    showAdminToast('Data exported successfully');
}

function importData(input) {
    const file = input.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            SCITData.importAll(data);
            SCITData.addActivity('Imported site data from backup');
            showAdminToast('Data imported successfully! Refreshing...');
            setTimeout(() => location.reload(), 1200);
        } catch (err) {
            showAdminToast('Invalid backup file', 'error');
        }
    };
    reader.readAsText(file);
    input.value = '';
}

function resetData() {
    if (!confirm('WARNING: This will reset ALL data to default values. This cannot be undone. Continue?')) return;
    if (!confirm('Are you absolutely sure? All your changes will be lost.')) return;

    SCITData.resetAll();
    SCITData.addActivity('Reset all data to defaults');
    triggerFrontendUpdate('all');
    showAdminToast('All data reset to defaults');
    setTimeout(() => location.reload(), 1000);
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
function setVal(id, value) {
    const el = document.getElementById(id);
    if (el) el.value = value || '';
}

function getVal(id) {
    const el = document.getElementById(id);
    return el ? el.value.trim() : '';
}

function formatDate(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const user = document.getElementById('adminUser').value.trim();
            const pass = document.getElementById('adminPass').value;
            const storedPass = SCITData.getPassword();

            if (user === 'admin' && pass === storedPass) {
                localStorage.setItem(SCIT_STORAGE.session, 'active');
                document.getElementById('loginError').style.display = 'none';
                showDashboard();
                SCITData.addActivity('Admin logged in');
                showAdminToast('Welcome back, Administrator!');
            } else {
                document.getElementById('loginError').style.display = 'block';
                document.getElementById('adminPass').value = '';
            }
        });
    }

    document.querySelectorAll('.sidebar-nav .nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            showSection(section);
        });
    });

    const toggleBtn = document.getElementById('sidebarToggle');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', function() {
            document.querySelector('.admin-sidebar').classList.toggle('open');
        });
    }

    checkAdminSession();
});