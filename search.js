// SCIT Universal Search Engine
// Searches across all pages: News, Officers, Programs, About, Contact

const searchDB = [
  // ─── NEWS ARTICLES ───
  { title: "SCIT Tech Summit 2025 Breaks Attendance Record", content: "Over 500 students and industry professionals gathered for the biggest tech event in the region, featuring keynote speeches and startup pitches. Exhibit hall showcased 25 student projects ranging from AI-powered agriculture tools to blockchain-based voting systems.", category: "Events", url: "news.html", page: "News", date: "August 15, 2025" },
  { title: "SCIT Team Wins 1st Place at CodeFest Hackathon", content: "A team of third-year BSIT students developed an award-winning telemedicine app for rural communities, taking home the grand prize. Team MedConnect built a telemedicine mobile application designed for rural communities without reliable internet.", category: "Competitions", url: "news.html", page: "News", date: "September 24, 2025" },
  { title: "SCIT Partners with Google for Student Certification", content: "A new partnership gives SCIT students free access to Google Cloud training and certification exams, boosting career readiness. Access to Qwiklabs, Google Cloud Skills Boost, and mentorship from Google-certified trainers.", category: "Partnerships", url: "news.html", page: "News", date: "October 5, 2025" },
  { title: "Digital Literacy Outreach Reaches 1,000 Residents", content: "SCIT volunteers celebrated a milestone after teaching basic computer skills to over 1,000 residents across Davao del Sur barangays. Program has sent student volunteers to 15 barangays since 2019.", category: "Community", url: "news.html", page: "News", date: "November 12, 2025" },
  { title: "BSIT Dominates Inter-Program Sports Fest 2025", content: "The BSIT program claimed the overall championship trophy after winning gold in basketball, e-sports, and the cheerdance competition. Ended BSCRIM's three-year winning streak.", category: "Sports", url: "news.html", page: "News", date: "November 20, 2025" },
  { title: "SCIT Celebrates Graduation of 120 IT Professionals", content: "The Class of 2025 marched into the industry with 95% already employed or in OJT placements before graduation day. 120 BSIT graduates received diplomas.", category: "Graduation", url: "news.html", page: "News", date: "December 20, 2025" },
  { title: "SCIT Launches AI and Machine Learning Track for BSIT", content: "A specialized track in Artificial Intelligence and Machine Learning is now available for 3rd and 4th year BSIT students. Courses in Deep Learning, NLP, Computer Vision, and AI Ethics using TensorFlow and PyTorch.", category: "Programs", url: "news.html", page: "News", date: "January 10, 2026" },
  { title: "SCIT Career Fair 2026 Connects 400+ Students with Employers", content: "Over 30 companies participated in the annual SCIT Career Fair, conducting on-the-spot interviews and extending 150 job offers to graduating students. Accenture, IBM, Pointwest attended.", category: "Events", url: "news.html", page: "News", date: "February 14, 2026" },
  { title: "SCIT Cybersecurity Team Qualifies for National CTF Finals", content: "After dominating the regional qualifiers, the SCIT Cybersecurity Club secured a spot in the National Capture The Flag Championship in Manila. Only school from Davao Region to qualify.", category: "Competitions", url: "news.html", page: "News", date: "March 5, 2026" },
  { title: "Microsoft Partners with SCIT for Azure Student Developer Program", content: "SCIT students now receive free Azure credits, Visual Studio Enterprise subscriptions, and mentorship from Microsoft MVPs. Azure Student Developer Program launched.", category: "Partnerships", url: "news.html", page: "News", date: "March 22, 2026" },
  { title: "SCIT E-Waste Collection Drive Collects 2 Tons of Electronics", content: "The annual SCIT E-Waste Drive successfully collected over 2,000 kg of old electronics for proper recycling and refurbishment. Partnered with DENR-accredited e-waste recycler.", category: "Community", url: "news.html", page: "News", date: "April 8, 2026" },
  { title: "SCIT Capstone Expo 2026 Showcases 45 Innovative Projects", content: "Graduating students presented their capstone projects to industry judges, with 12 projects receiving investment offers and 8 being patented. Best project was AgriScan AI.", category: "Programs", url: "news.html", page: "News", date: "April 25, 2026" },

  // ─── OFFICERS ───
  { title: "Ravenala L. Regidor - President", content: "President of SCIT. Leadership is not about being in charge. It is about taking care of those in your charge. 3rd Year BSIT Student. SCIT A.Y. 2025-2026.", category: "Officer", url: "about.html", page: "About" },
  { title: "Mary Chielo D. Palamos - Vice President", content: "Vice President of SCIT. A great leader inspires others to dream more, learn more, do more, and become more. 3rd Year BSIT Student. SCIT A.Y. 2025-2026.", category: "Officer", url: "about.html", page: "About" },
  { title: "Keilah T. Capiña - Secretary", content: "Secretary of SCIT. Behind every successful council is a foundation of clear communication and meticulous organization. 3rd Year BSIT Student. Manages all SCIT correspondence, meeting minutes, and official records.", category: "Officer", url: "about.html", page: "About" },
  { title: "Teodelyn P. Escaño - Internal Treasurer", content: "Internal Treasurer of SCIT. Every peso entrusted to SCIT is a peso invested in our future. 3rd Year BSIT Student. Maintains detailed financial records and ensures compliance with institutional policies.", category: "Officer", url: "about.html", page: "About" },
  { title: "Sheihenle M. Tampon - External Treasurer", content: "External Treasurer of SCIT. Building relationships is just as important as building code. 3rd Year BSIT Student. Manages all external funding, sponsorships, and partnership agreements for SCIT.", category: "Officer", url: "about.html", page: "About" },
  { title: "Angel Indira S. Guiritan - Internal Auditor", content: "Internal Auditor of SCIT. Integrity is doing the right thing, even when no one is watching. 3rd Year BSIT Student. Conducts regular audits of SCIT's financial records and operational procedures.", category: "Officer", url: "about.html", page: "About" },
  { title: "Prince Jerald E. Ubas - External Auditor", content: "External Auditor of SCIT. Accountability is the glue that binds commitment to results. 3rd Year BSIT Student. Ensures that SCIT's external partnerships and financial dealings are handled with integrity.", category: "Officer", url: "about.html", page: "About" },
  { title: "Nor-Ain E. Sampiano - Public Information Officer", content: "PIO of SCIT. Information is power, but only when it reaches the right people at the right time. 3rd Year BSIT Student. Manages all SCIT communications across Facebook, Instagram, email, and the official website.", category: "Officer", url: "about.html", page: "About" },

  // ─── PROGRAMS / YEAR LEVELS ───
  { title: "1st Year BSIT - Foundation Year", content: "Introduction to Computing, Computer Programming 1 and 2, Discrete Mathematics, Web Design & Development, Digital Logic Design, Computer Hardware & Servicing. Activities: Freshmen Orientation, Basic Coding Workshop, PC Assembly Lab, Tree Planting.", category: "Program", url: "home.html", page: "Home" },
  { title: "2nd Year BSIT - Intermediate Year", content: "Data Structures & Algorithms, Object-Oriented Programming Java C Sharp, Database Management Systems MySQL PostgreSQL, Networking 1 CCNA Fundamentals, Operating Systems, Human-Computer Interaction. Activities: Programming Competition, Database Hackathon, Network Lab Expo, Tech Talk Series.", category: "Program", url: "home.html", page: "Home" },
  { title: "3rd Year BSIT - Advanced Year", content: "Advanced Software Engineering, Information Assurance & Security, Web Development Frameworks React Laravel, Mobile Application Development, Data Analytics & Visualization, Cloud Computing AWS Azure, IT Project Management, Capstone Project 1. Activities: Cybersecurity CTF, Mobile App Showcase, Cloud Workshop, Data Analytics Case Study.", category: "Program", url: "home.html", page: "Home" },
  { title: "4th Year BSIT - Capstone & Internship Year", content: "Capstone Project 2 Implementation & Defense, IT Practicum On-the-Job Training 486 Hours, Emerging Technologies AI Blockchain IoT, Professional Ethics & IT Laws, Systems Integration & Architecture, IT Governance & Risk Management, Portfolio Development. Activities: Capstone Expo, Industry Immersion, Certification Bootcamp, Graduation.", category: "Program", url: "home.html", page: "Home" },

  // ─── ABOUT / HOME SECTIONS ───
  { title: "Quality Education", content: "SCIT is committed to delivering top-tier technical education that meets global standards. Industry-Aligned Curriculum, Certified Faculty, Modern Labs, Internship Programs. Our curriculum is continuously updated to align with industry demands.", category: "About", url: "home.html", page: "Home" },
  { title: "Student Leadership", content: "We cultivate the next generation of leaders by providing platforms for student governance, event management, and community outreach. Student Governance, Event Management, Mentorship, Public Speaking. Leadership training seminars and mentorship programs.", category: "About", url: "home.html", page: "Home" },
  { title: "Tech Innovation", content: "Innovation is at the heart of SCIT. We encourage students to build real-world projects, participate in hackathons, and develop solutions for local community problems. IoT Lab, Startup Incubation, Research Projects. Innovation hub provides cutting-edge tools.", category: "About", url: "home.html", page: "Home" },
  { title: "Mission", content: "To provide accessible, quality, and technical education to students in Davao del Sur and surrounding communities. Empower IT students through leadership development, innovation, and community engagement. Ensure they graduate as globally competitive professionals.", category: "About", url: "about.html", page: "About" },
  { title: "Vision", content: "To be a leading polytechnic institution producing globally competitive graduates equipped with technical and professional skills. SCIT envisions a future where every IT student has access to world-class education, industry connections, and opportunities to innovate.", category: "About", url: "about.html", page: "About" },
  { title: "Academic Support", content: "We organize tutoring sessions, study groups, and review classes to help students excel in their coursework. Peer mentoring connects upperclassmen with freshmen for guidance.", category: "What We Do", url: "about.html", page: "About" },
  { title: "Tech Competitions", content: "From hackathons to programming contests, we provide platforms for students to showcase their skills, win prizes, and gain recognition in the tech community.", category: "What We Do", url: "about.html", page: "About" },
  { title: "Career Development", content: "Resume workshops, mock interviews, career fairs, and company visits prepare students for the professional world and connect them with potential employers.", category: "What We Do", url: "about.html", page: "About" },
  { title: "Community Service", content: "Our outreach programs bring digital literacy to underserved communities, repair computers for local schools, and volunteer for environmental causes.", category: "What We Do", url: "about.html", page: "About" },
  { title: "Leadership Training", content: "We conduct seminars on public speaking, project management, team building, and organizational skills to develop the next generation of tech leaders.", category: "What We Do", url: "about.html", page: "About" },
  { title: "Innovation Hub", content: "Our innovation lab provides access to IoT devices, 3D printers, and cloud resources. Students can experiment, build prototypes, and turn ideas into reality.", category: "What We Do", url: "about.html", page: "About" },
  { title: "SCIT History", content: "Founded in 2015, SCIT has grown from a small group of passionate IT students into one of the most active and influential student organizations in the Polytechnic College of Davao del Sur. We represent over 500 students across all year levels of the BSIT program.", category: "About", url: "about.html", page: "About" },

  // ─── CONTACT ───
  { title: "Contact SCIT", content: "Mac Arthur Highway, Digos City, Davao del Sur, Philippines, 8002. Phone: 0948 857 9416. Email: scitbsit1986@gmail.com. Office Hours: Monday to Friday 8AM-5PM, Saturday 8AM-12PM.", category: "Contact", url: "contact.html", page: "Contact" },
  { title: "SCIT Facebook Page", content: "Follow us on Facebook at facebook.com/scitpcdds for the latest updates, events, and announcements from the Student Council of Information Technology.", category: "Contact", url: "contact.html", page: "Contact" },
  { title: "Send a Message to SCIT", content: "Contact form for general inquiry, events and activities, partnership and sponsorship, membership and joining SCIT, feedback and suggestions.", category: "Contact", url: "contact.html", page: "Contact" }
];

let currentSearchResults = [];

function openSearchModal() {
    const modal = document.getElementById('searchModal');
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        const input = document.getElementById('universalSearchInput');
        if (input) {
            input.focus();
            input.value = '';
        }
        renderSearchResults('');
    }
}

function closeSearchModal() {
    const modal = document.getElementById('searchModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
}

function performSearch(query) {
    if (!query || query.trim().length === 0) {
        currentSearchResults = [];
        return [];
    }

    const terms = query.toLowerCase().trim().split(/\s+/).filter(t => t.length > 0);

    const results = searchDB.map(item => {
        let score = 0;
        const titleLower = item.title.toLowerCase();
        const contentLower = item.content.toLowerCase();
        const categoryLower = item.category.toLowerCase();
        const pageLower = item.page.toLowerCase();

        terms.forEach(term => {
            if (titleLower.includes(term)) score += 10;
            if (categoryLower.includes(term)) score += 6;
            if (contentLower.includes(term)) score += 3;
            if (pageLower.includes(term)) score += 2;
            if ((titleLower + ' ' + contentLower).includes(term)) score += 1;
        });

        // Exact phrase bonus
        const fullText = titleLower + ' ' + contentLower;
        if (fullText.includes(query.toLowerCase())) score += 5;

        return { ...item, score };
    }).filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 20);

    currentSearchResults = results;
    return results;
}

function highlightText(text, query) {
    if (!query || !text) return text;
    const terms = query.toLowerCase().trim().split(/\s+/).filter(t => t.length > 0);
    let highlighted = text;
    terms.forEach(term => {
        if (term.length < 2) return;
        const regex = new RegExp('(' + term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
        highlighted = highlighted.replace(regex, '<mark>$1</mark>');
    });
    return highlighted;
}

function renderSearchResults(query) {
    const resultsContainer = document.getElementById('searchResults');
    const countLabel = document.getElementById('searchResultCount');

    if (!resultsContainer) return;

    const results = performSearch(query);

    if (countLabel) {
        countLabel.textContent = query.trim().length === 0 
            ? 'Type to search across all pages...' 
            : `${results.length} result${results.length !== 1 ? 's' : ''} found`;
    }

    if (results.length === 0) {
        if (query.trim().length === 0) {
            resultsContainer.innerHTML = `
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
        } else {
            resultsContainer.innerHTML = `
                <div class="search-no-results">
                    <i class="bi bi-inbox"></i>
                    <h6>No results found</h6>
                    <p>Try different keywords like "events", "officers", "program", or "contact".</p>
                </div>
            `;
        }
        return;
    }

    resultsContainer.innerHTML = results.map((item, index) => `
        <a href="${item.url}" target="_self" class="search-result-item" data-index="${index}" onclick="closeSearchModal()">
            <div class="search-result-header">
                <span class="search-result-category">${item.category}</span>
                <span class="search-result-page"><i class="bi bi-folder me-1"></i>${item.page}</span>
            </div>
            <h6 class="search-result-title">${highlightText(item.title, query)}</h6>
            <p class="search-result-desc">${highlightText(item.content.substring(0, 150) + (item.content.length > 150 ? '...' : ''), query)}</p>
            ${item.date ? `<span class="search-result-date"><i class="bi bi-calendar3 me-1"></i>${item.date}</span>` : ''}
        </a>
    `).join('');
}

function setSearchQuery(query) {
    const input = document.getElementById('universalSearchInput');
    if (input) {
        input.value = query;
        renderSearchResults(query);
        input.focus();
    }
}

// Initialize search when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Attach to navbar search forms (prevent default and open modal)
    const navbarForms = document.querySelectorAll('.poly-navbar form[role="search"]');
    navbarForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const input = form.querySelector('input[type="search"]');
            if (input) {
                openSearchModal();
                setTimeout(() => {
                    const modalInput = document.getElementById('universalSearchInput');
                    if (modalInput && input.value) {
                        modalInput.value = input.value;
                        renderSearchResults(input.value);
                    }
                }, 50);
            }
        });
    });

    // Also attach to search button clicks
    const searchBtns = document.querySelectorAll('.search-btn');
    searchBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const form = btn.closest('form');
            const input = form ? form.querySelector('input[type="search"]') : null;
            openSearchModal();
            if (input && input.value) {
                setTimeout(() => {
                    const modalInput = document.getElementById('universalSearchInput');
                    if (modalInput) {
                        modalInput.value = input.value;
                        renderSearchResults(input.value);
                    }
                }, 50);
            }
        });
    });

    // Keyboard shortcut: Ctrl+K or / to open search
    document.addEventListener('keydown', function(e) {
        if ((e.ctrlKey && (e.key === 'k' || e.key === 'K')) || e.key === '/') {
            e.preventDefault();
            openSearchModal();
        }
        if (e.key === 'Escape') {
            closeSearchModal();
        }
    });

    // Close on backdrop click
    const modal = document.getElementById('searchModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) closeSearchModal();
        });
    }

    // Real-time search as user types
    const modalInput = document.getElementById('universalSearchInput');
    if (modalInput) {
        modalInput.addEventListener('input', function(e) {
            renderSearchResults(e.target.value);
            SearchResults(e.target.value);
        });
    }
});