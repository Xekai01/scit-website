// SCIT_STORAGE Keys for localStorage
const SCIT_STORAGE = {
    news: 'scit_news',
    officers: 'scit_officers',
    events: 'scit_events',
    pages: 'scit_pages',
    messages: 'scit_messages',
    publications: 'scit_publications',
    activity: 'scit_activity',
    views: 'scit_views',
    password: 'scit_admin_password',
    session: 'scit_admin_session'
};

// ============================================
// DEFAULT NEWS
// ============================================
const DEFAULT_NEWS = [
    { 
        id: 1, 
        title: "SCIT Project Exhibit 2026", 
        category: "events", 
        date: "2026-05-21", 
        image: "ok.jpg", 
        summary: "Innovation meets creativity as BSIT students showcase their skills, systems, and groundbreaking IT projects!", 
        content: "The SCIT Project Exhibit 2026 is the culminating showcase for BSIT students to present their capstone projects." 
    },
    { 
        id: 2, 
        title: "IT Seminar 2026", 
        category: "announcements", 
        date: "2026-05-21", 
        image: "ok1.jpg", 
        summary: "We are inviting external participants and all interested individuals who want to gain valuable knowledge about the real IT industry!", 
        content: "The IT Seminar 2026 brings together industry leaders, tech professionals, and academic experts." 
    },
    { 
        id: 3, 
        title: "PSITS XI", 
        category: "achievements", 
        date: "2026-03-29", 
        image: "ok3.jpg", 
        summary: "Our team came in locked, focused, and ready to win—and they delivered!", 
        content: "The PCDS SCIT Basketball Men's 5x5 team delivered an outstanding performance at the PSITS XI Regional Tournament." 
    }
];

// ============================================
// DEFAULT PUBLICATIONS
// ============================================
const DEFAULT_PUBLICATIONS = [
    { 
        id: 1, 
        title: "MANAGEMENT Website Project for IM Subject", 
        category: "INFORMATION MANAGEMENT", 
        author: "Hannie Bea Pepe, 2nd Year BSIT", 
        date: "2026-04-10", 
        image: "img-article-1.jpg", 
        excerpt: "For our Information Management class, I built a website to practice organizing and presenting information online.", 
        content: "For our Information Management class, I built a website to practice organizing and presenting information online." 
    },
    { 
        id: 2, 
        title: "Group Website Project: IP Exhibit", 
        category: "INTEGRATIVE PROGRAMMING", 
        author: "Dimple Ares, 2nd Year BSIT", 
        date: "2026-04-20", 
        image: "img-article-2.jpg", 
        excerpt: "For our Integrative Programming class exhibit, we built a website to apply how different programming concepts connect.", 
        content: "For our Integrative Programming class exhibit, we built a website to apply how different programming concepts connect." 
    }
];

// ============================================
// DEFAULT EVENTS
// ============================================
const DEFAULT_EVENTS = [
    { 
        id: 1, 
        title: "SCIT Exhibit 2026", 
        category: "events", 
        day: "21", 
        month: "MAY", 
        fullDate: "2026-05-21", 
        time: "1:00 PM - 5:00 PM", 
        location: "PCDS Event Center", 
        desc: "Innovation meets creativity as BSIT students showcase their skills!", 
        audience: "All BSIT Students" 
    },
    { 
        id: 2, 
        title: "BSIT Orientation 2026", 
        category: "events", 
        day: "20", 
        month: "JUL", 
        fullDate: "2026-07-20", 
        time: "9:00 AM - 4:00 PM", 
        location: "AVH", 
        desc: "Get ready for your journey in the BSIT program!", 
        audience: "Open to all year levels" 
    }
];

// ============================================
// DEFAULT OFFICERS - CLEAN VERSION
// ============================================
const DEFAULT_OFFICERS = [
    { id: 1, name: "Ravenala L. Regidor", position: "President", year: "3rd Year BSIT", image: "img-president.jpg", speech: "Leadership is not about being in charge. It is about taking care of those in your charge.", about: "", achievements: "", facebook: "https://www.facebook.com/ARegidor", email: "scitbsit1986@gmail.com" },
    { id: 2, name: "Mary Chielo D. Palamos", position: "Vice President", year: "3rd Year BSIT", image: "img-vice-president.jpg", speech: "A great leader inspires others to dream more, learn more, do more, and become more.", about: "", achievements: "", facebook: "https://www.facebook.com/mrychlo.jne", email: "scitbsit1986@gmail.com" },
    { id: 3, name: "Keilah T. Capiña", position: "Secretary", year: "3rd Year BSIT", image: "img-secretary.jpg", speech: "Organization is the foundation of every successful endeavor.", about: "", achievements: "", facebook: "https://www.facebook.com/kielah.capina.7", email: "scitbsit1986@gmail.com" },
    { id: 4, name: "Teodelyn P. Escaño", position: "Internal Treasurer", year: "3rd Year BSIT", image: "img-internal-treasurer.jpg", speech: "Every peso entrusted to SCIT is a peso invested in our future.", about: "", achievements: "", facebook: "https://www.facebook.com/john.escano.946", email: "scitbsit1986@gmail.com" },
    { id: 5, name: "Sheihenle M. Tampon", position: "External Treasurer", year: "3rd Year BSIT", image: "img-external-treasurer.jpg", speech: "Building relationships is just as important as building code.", about: "", achievements: "", facebook: "https://www.facebook.com/pastil.ni.ate.beh", email: "scitbsit1986@gmail.com" },
    { id: 6, name: "Angel Indira S. Guiritan", position: "Internal Auditor", year: "2nd Year BSIT", image: "img-internal-auditor.jpg", speech: "Integrity is doing the right thing, even when no one is watching.", about: "", achievements: "", facebook: "https://www.facebook.com/andyndraa", email: "scitbsit1986@gmail.com" },
    { id: 7, name: "Prince Jerald E. Ubas", position: "External Auditor", year: "3rd Year BSIT", image: "img-external-auditor.jpg", speech: "Accountability is the glue that binds commitment to results.", about: "", achievements: "", facebook: "https://www.facebook.com/pejay.ubas", email: "scitbsit1986@gmail.com" },
    { id: 8, name: "Nor-Ain E. Sampiano", position: "Public Information Officer", year: "3rd Year BSIT", image: "img-p.i.o.jpg", speech: "Information is power, but only when it reaches the right people at the right time.", about: "", achievements: "", facebook: "https://www.facebook.com/ainsampiano", email: "scitbsit1986@gmail.com" },
    { id: 9, name: "Kurt Jefferson Roble", position: "1st Year A Representative", year: "1st Year BSIT", image: "1styearA-rep.jpg", speech: "Every detail matters in building a stronger organization.", about: "", achievements: "", facebook: "https://www.facebook.com/jefferson.s.roble.7", email: "scitbsit1986@gmail.com" },
    { id: 10, name: "Bryan Kent G. Dela Cerna", position: "1st Year A Peace Maker", year: "1st Year BSIT", image: "1styearA-p.m.jpg", speech: "Innovation and enterprise go hand in hand.", about: "", achievements: "", facebook: "https://www.facebook.com/delacerna.bryankent", email: "scitbsit1986@gmail.com" },
    { id: 11, name: "Rhina Mae P. Ponsica", position: "1st Year B Representative", year: "1st Year BSIT", image: "1styearB-rep.jpg", speech: "Every journey begins with a single step.", about: "", achievements: "", facebook: "https://www.facebook.com/maeponsica18", email: "scitbsit1986@gmail.com" },
    { id: 12, name: "Romeo II H. Gica", position: "1st Year B Peace Maker", year: "1st Year BSIT", image: "1styearB-p.m.jpg", speech: "Growth comes from embracing every challenge.", about: "", achievements: "", facebook: "https://www.facebook.com/azihibaya", email: "scitbsit1986@gmail.com" },
    { id: 13, name: "John Elizer V. Juanich", position: "2nd Year A Representative", year: "2nd Year BSIT", image: "2ndyearA-rep.jpg", speech: "Experience is the best teacher, and service is the best practice.", about: "", achievements: "", facebook: "https://www.facebook.com/johnelizer.juanich", email: "scitbsit1986@gmail.com" },
    { id: 14, name: "Hannie Bea Q. Pepe", position: "2nd Year B Peace Maker", year: "2nd Year BSIT", image: "2ndyearA-p.m.jpg", speech: "Leaving a legacy means paving the way for those who come next.", about: "", achievements: "", facebook: "https://www.facebook.com/profile.php?id=61588806972083", email: "scitbsit1986@gmail.com" },
    { id: 15, name: "Earl Roi B. Legazpi", position: "2nd Year B Representative", year: "2nd Year BSIT", image: "2ndyearB-rep.jpg", speech: "Knowledge shared is knowledge multiplied.", about: "", achievements: "", facebook: "https://www.facebook.com/earl.roi.2024", email: "scitbsit1986@gmail.com" },
    { id: 16, name: "Rajz Cedric Dela Cerna", position: "2nd Year Peace Maker", year: "2nd Year BSIT", image: "2ndyear-p.m.jpg", speech: "Great events don't just happen — they are crafted with passion.", about: "", achievements: "", facebook: "https://www.facebook.com/rajz.cedric", email: "scitbsit1986@gmail.com" },
    { id: 17, name: "AbdulHakim M. Mapandi", position: "3rd Year Representative", year: "3rd Year BSIT", image: "3rdyear-rep.jpg", speech: "Teamwork makes the dream work, on and off the field.", about: "", achievements: "", facebook: "https://www.facebook.com/hakim.mapandi.2025", email: "scitbsit1986@gmail.com" },
    { id: 18, name: "Benjie O. Dalmacio", position: "3rd Year Peace Maker", year: "3rd Year BSIT", image: "3rdyear-p.m.jpg", speech: "Diversity is our strength, culture is our identity.", about: "", achievements: "", facebook: "https://www.facebook.com/dalmacio.bnj", email: "scitbsit1986@gmail.com" },
    { id: 19, name: "Julven Jane Librea", position: "4th Year Representative", year: "4th Year BSIT", image: "4thyear-rep.jpg", speech: "Every post is an opportunity to inspire and connect.", about: "", achievements: "", facebook: "https://www.facebook.com/dyulven", email: "scitbsit1986@gmail.com" },
    { id: 20, name: "Angelyn Tesio", position: "4th Year Peace Maker", year: "4th Year BSIT", image: "4thyear-p.m.jpg", speech: "Behind every successful event is a solid plan and execution.", about: "", achievements: "", facebook: "https://www.facebook.com/angee.tesio", email: "scitbsit1986@gmail.com" },
    { id: 21, name: "Mareon Jhay Clyde S. Libre", position: "Head Committee", year: "3rd Year BSIT", image: "head-committee.jpg", speech: "Capturing moments today preserves our legacy for tomorrow.", about: "", achievements: "", facebook: "", email: "scitbsit1986@gmail.com" },
    { id: 22, name: "Adrian Diaz", position: "Photographer 1", year: "3rd Year BSIT", image: "photographer1.jpg", speech: "Reaching out to others strengthens our entire community.", about: "", achievements: "", facebook: "https://www.facebook.com/adrian09.diaz", email: "scitbsit1986@gmail.com" },
    { id: 23, name: "Amer Ordaneza", position: "Photographer 2", year: "2nd Year BSIT", image: "photographer2.jpg", speech: "Technology empowers us to turn ideas into reality.", about: "", achievements: "", facebook: "https://www.facebook.com/danza.amer", email: "scitbsit1986@gmail.com" },
    { id: 24, name: "Crystal Rhyze Ricaborda", position: "Journalist 1", year: "3rd Year BSIT", image: "journalist1.jpg", speech: "Words have the power to inform, inspire, and ignite change.", about: "", achievements: "", facebook: "", email: "scitbsit1986@gmail.com" },
    { id: 25, name: "Marianne M. Lumbab", position: "Journalist 2", year: "3rd Year BSIT", image: "journalist2.jpg", speech: "Every story matters and deserves to be told.", about: "", achievements: "", facebook: "", email: "scitbsit1986@gmail.com" }
];

// ============================================
// DEFAULT PAGES
// ============================================
const DEFAULT_PAGES = {
    home: {
        heroTitle: "PCDS SCIT – Student Council of<br>Information Technology",
        heroSubtitle: "Nurturing the Minds for a Better Tomorrow",
        aboutText: "The Student Council of Information Technology (SCIT) of Polytechnic College of Davao del Sur is dedicated to empowering IT students through leadership, innovation, and community service.",
        accordion1Title: "Quality Education",
        accordion1Body: "SCIT is committed to delivering top-tier technical education that meets global standards.",
        accordion1Tags: "Industry-Aligned Curriculum, Certified Faculty, Modern Labs, Internship Programs",
        accordion2Title: "Student Leadership",
        accordion2Body: "We cultivate the next generation of leaders by providing platforms for student governance.",
        accordion2Tags: "Student Governance, Event Management, Mentorship, Public Speaking",
        accordion3Title: "Tech Innovation",
        accordion3Body: "Innovation is at the heart of SCIT. We encourage students to build real-world projects.",
        accordion3Tags: "IoT Lab, Startup Incubation, Research Projects",
        promoHeading: "Ready to join SCIT?",
        promoDescription: "Secure your future in Information Technology. Limited slots available.",
        promoButtonText: "Join SCIT Now"
    },
    about: {
        description: "Founded in 2015, SCIT has grown from a small group of passionate IT students into one of the most active student organizations.",
        vision: "To be a leading educational institution in Southern Philippines, maximizing human potential through excellence and innovation.",
        mission: "The Polytechnic College of Davao del Sur, Inc. is committed to educational excellence through research and instruction.",
        whatWeDo1Title: "Academic Support",
        whatWeDo1Desc: "We organize tutoring sessions and study groups.",
        whatWeDo2Title: "Tech Competitions",
        whatWeDo2Desc: "From hackathons to programming contests.",
        whatWeDo3Title: "Career Development",
        whatWeDo3Desc: "Resume workshops and career fairs.",
        whatWeDo4Title: "Community Service",
        whatWeDo4Desc: "Digital literacy outreach programs.",
        whatWeDo5Title: "Leadership Training",
        whatWeDo5Desc: "Seminars on public speaking and team building.",
        whatWeDo6Title: "Innovation Hub",
        whatWeDo6Desc: "Access to IoT devices and cloud resources."
    },
    news: {
        ticker1: "Congrats to PSITS Basketball Team for winning 1st place!",
        ticker2: "Classes for A.Y. 2026-2027 will start this August.",
        ticker3: "Welcome to SCIT! Explore our latest student projects.",
        ticker4: "Tech Summit 2026 Prototype Exhibit is now live!"
    },
    contact: {
        address: "Mac Arthur Highway, Digos City, Davao del Sur, Philippines, 8002",
        phone: "0948 857 9416",
        email: "scitbsit1986@gmail.com",
        officeHours: "Monday – Friday: 8:00 AM – 5:00 PM, Saturday: 8:00 AM – 12:00 PM",
        facebook: "https://facebook.com/scitpcdds"
    },
    program: {
        overviewText: "The BSIT program prepares students for the rapidly evolving world of technology.",
        year1Title: "Foundation Year",
        year1Desc: "Build strong fundamentals in programming.",
        year1Subjects: "Intro to Computing, Programming 1 & 2, Web Design",
        year1Activities: "Freshmen Orientation, Coding Workshop",
        year2Title: "Intermediate Year",
        year2Desc: "Deep dive into software development and databases.",
        year2Subjects: "Data Structures, OOP, Database Management",
        year2Activities: "Programming Competition, Tech Talks",
        year3Title: "Advanced Year",
        year3Desc: "Specialization begins with advanced frameworks.",
        year3Subjects: "Software Engineering, Web Frameworks, Mobile Dev",
        year3Activities: "Cybersecurity CTF, Cloud Workshop",
        year4Title: "Capstone & Internship Year",
        year4Desc: "Culmination of your journey.",
        year4Subjects: "Capstone 2, OJT, Emerging Tech",
        year4Activities: "Capstone Expo, Certification Bootcamp"
    },
    officers: {
        bannerSubtitle: "Meet the student leaders guiding SCIT for A.Y. 2025–2026"
    },
    publications: {
        newsletterTitle: "SCIT Chronicle",
        newsletterDesc: "Showcasing the best of BSIT.",
        newsletterLatestIssue: "Jun 2025",
        writeCtaText: "Share your knowledge with the SCIT community."
    }
};

// ============================================
// SCITData Class
// ============================================
const SCITData = {
    getNews: function() {
        const data = localStorage.getItem(SCIT_STORAGE.news);
        return data ? JSON.parse(data) : JSON.parse(JSON.stringify(DEFAULT_NEWS));
    },
    setNews: function(news) {
        localStorage.setItem(SCIT_STORAGE.news, JSON.stringify(news));
        this.addActivity(`News updated: ${news.length} articles`);
        this.triggerLiveUpdate('news');
    },
    getOfficers: function() {
        const data = localStorage.getItem(SCIT_STORAGE.officers);
        return data ? JSON.parse(data) : JSON.parse(JSON.stringify(DEFAULT_OFFICERS));
    },
    setOfficers: function(officers) {
        localStorage.setItem(SCIT_STORAGE.officers, JSON.stringify(officers));
        this.addActivity(`Officers updated: ${officers.length} members`);
        this.triggerLiveUpdate('officers');
    },
    getEvents: function() {
        const data = localStorage.getItem(SCIT_STORAGE.events);
        return data ? JSON.parse(data) : JSON.parse(JSON.stringify(DEFAULT_EVENTS));
    },
    setEvents: function(events) {
        localStorage.setItem(SCIT_STORAGE.events, JSON.stringify(events));
        this.addActivity(`Events updated: ${events.length} events`);
        this.triggerLiveUpdate('events');
    },
    getPublications: function() {
        const data = localStorage.getItem(SCIT_STORAGE.publications);
        return data ? JSON.parse(data) : JSON.parse(JSON.stringify(DEFAULT_PUBLICATIONS));
    },
    setPublications: function(publications) {
        localStorage.setItem(SCIT_STORAGE.publications, JSON.stringify(publications));
        this.addActivity(`Publications updated: ${publications.length} articles`);
        this.triggerLiveUpdate('publications');
    },
    getPages: function() {
        const data = localStorage.getItem(SCIT_STORAGE.pages);
        return data ? JSON.parse(data) : JSON.parse(JSON.stringify(DEFAULT_PAGES));
    },
    setPages: function(pages) {
        localStorage.setItem(SCIT_STORAGE.pages, JSON.stringify(pages));
        this.addActivity(`Page content updated`);
        this.triggerLiveUpdate('pages');
    },
    getMessages: function() {
        const data = localStorage.getItem(SCIT_STORAGE.messages);
        return data ? JSON.parse(data) : [];
    },
    setMessages: function(messages) {
        localStorage.setItem(SCIT_STORAGE.messages, JSON.stringify(messages));
    },
    addMessage: function(message) {
        const messages = this.getMessages();
        const newId = messages.length > 0 ? Math.max(...messages.map(m => m.id)) + 1 : 1;
        messages.unshift({ id: newId, ...message, timestamp: new Date().toLocaleString(), read: false });
        this.setMessages(messages);
        this.addActivity(`New message from ${message.name}`);
    },
    getActivity: function() {
        const data = localStorage.getItem(SCIT_STORAGE.activity);
        return data ? JSON.parse(data) : [{ message: "System initialized", time: new Date().toLocaleString() }];
    },
    setActivity: function(activity) {
        localStorage.setItem(SCIT_STORAGE.activity, JSON.stringify(activity.slice(0, 30)));
    },
    addActivity: function(message) {
        const activity = this.getActivity();
        activity.unshift({ message, time: new Date().toLocaleString() });
        this.setActivity(activity);
    },
    getViews: function() {
        const data = localStorage.getItem(SCIT_STORAGE.views);
        return data ? parseInt(data) : 1247;
    },
    incrementViews: function() {
        const views = this.getViews() + 1;
        localStorage.setItem(SCIT_STORAGE.views, views);
        return views;
    },
    getPassword: function() {
        const data = localStorage.getItem(SCIT_STORAGE.password);
        return data || 'scit2025';
    },
    triggerLiveUpdate: function(type) {
        window.dispatchEvent(new CustomEvent('scit-data-updated', { detail: { type, timestamp: Date.now() } }));
        localStorage.setItem('scit_last_update', JSON.stringify({ type, timestamp: Date.now() }));
    },
    exportAll: function() {
        return {
            news: this.getNews(),
            officers: this.getOfficers(),
            events: this.getEvents(),
            publications: this.getPublications(),
            pages: this.getPages(),
            messages: this.getMessages(),
            activity: this.getActivity(),
            views: this.getViews()
        };
    },
    importAll: function(data) {
        if (data.news) this.setNews(data.news);
        if (data.officers) this.setOfficers(data.officers);
        if (data.events) this.setEvents(data.events);
        if (data.publications) this.setPublications(data.publications);
        if (data.pages) this.setPages(data.pages);
        if (data.messages) this.setMessages(data.messages);
        if (data.activity) this.setActivity(data.activity);
        if (data.views) localStorage.setItem(SCIT_STORAGE.views, data.views);
        this.addActivity('Data imported from backup');
    },
    resetAll: function() {
        localStorage.removeItem(SCIT_STORAGE.news);
        localStorage.removeItem(SCIT_STORAGE.officers);
        localStorage.removeItem(SCIT_STORAGE.events);
        localStorage.removeItem(SCIT_STORAGE.publications);
        localStorage.removeItem(SCIT_STORAGE.pages);
        localStorage.removeItem(SCIT_STORAGE.messages);
        localStorage.removeItem(SCIT_STORAGE.activity);
        localStorage.setItem(SCIT_STORAGE.views, 1247);
        this.setNews(DEFAULT_NEWS);
        this.setOfficers(DEFAULT_OFFICERS);
        this.setEvents(DEFAULT_EVENTS);
        this.setPublications(DEFAULT_PUBLICATIONS);
        this.setPages(DEFAULT_PAGES);
        this.setMessages([]);
    }
};