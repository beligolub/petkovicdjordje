// Initialize GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Custom Cursor
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');
const interactiveElements = document.querySelectorAll('a, button, .portfolio-item');

let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Direct position for the inner dot
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
});

// Smooth follower logic using requestAnimationFrame for better performance
function renderCursor() {
    // Lerp (Linear interpolation)
    cursorX += (mouseX - cursorX) * 0.15;
    cursorY += (mouseY - cursorY) * 0.15;
    
    follower.style.left = cursorX + 'px';
    follower.style.top = cursorY + 'px';
    
    requestAnimationFrame(renderCursor);
}
renderCursor();

// Hover effect on interactive elements
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        document.body.classList.add('cursor-hover');
    });
    el.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-hover');
    });
});

// Hide cursor when leaving window
document.addEventListener('mouseleave', () => {
    cursor.style.display = 'none';
    follower.style.display = 'none';
});
document.addEventListener('mouseenter', () => {
    cursor.style.display = 'block';
    follower.style.display = 'block';
});

// Intro Animations
const tl = gsap.timeline();

tl.from(".nav-links li", {
    y: -20,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: "power3.out",
    delay: 0.2
})
.from(".logo", {
    opacity: 0,
    duration: 0.8
}, "-=0.8")
.from(".hero-title", {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power4.out"
}, "-=0.4")
.from(".hero-subtitle", {
    y: 20,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
}, "-=0.6")
.to(".signature-svg", {
    opacity: 1,
    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    duration: 1.5,
    ease: "power2.inOut"
}, "-=0.4")
.from(".cta-btn", {
    opacity: 0,
    scale: 0.9,
    duration: 0.5,
    ease: "back.out(1.7)"
}, "-=1.0")
.from(".image-wrapper", {
    x: 100,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out",
    rotation: 5
}, "-=1.5");


// Scroll Animations

// About Section
gsap.from(".about-content .section-title", {
    scrollTrigger: {
        trigger: ".about-section",
        start: "top 80%",
    },
    y: 50,
    opacity: 0,
    duration: 0.8
});

gsap.from(".about-text", {
    scrollTrigger: {
        trigger: ".about-section",
        start: "top 70%",
    },
    y: 30,
    opacity: 0,
    duration: 0.8
});



// Portfolio Dynamic Generation (Auto-load from assets folder)
const portfolioGrid = document.getElementById('dynamic-portfolio-grid');

// Modal Logic elements
const modalOverlay = document.getElementById('video-modal');
const closeModalBtn = document.querySelector('.close-modal');
const modalVideoTitle = document.getElementById('modal-video-title');
const modalBadgesContainer = document.querySelector('.modal-badges');
const modalVideoDesc = document.getElementById('modal-video-desc');

// Translation system setup
const uiTranslations = {
    en: {
        "nav-home": "Home",
        "nav-about": "About",
        "nav-portfolio": "Portfolio",
        "nav-contact": "Contact",
        "hero-subtitle": "Premium Video Editing & Post-Production",
        "hero-cta": "View Work",
        "about-title": "About Me",
        "about-text": "I am a video editor with an eye for detail. I focus on delivering high-quality, dynamic videos that capture attention. From fast-paced social media ads to longer formats, every frame is carefully selected and processed.",
        "portfolio-title": "My Work",
        "contact-title": "Let's <br> collaborate.",
        "contact-desc": "Have a project in mind? Ask a question and I'll respond as soon as possible.",
        "form-name": "Your Name",
        "form-name-placeholder": "e.g. John Doe",
        "form-email": "Your Email",
        "form-email-placeholder": "john@example.com",
        "form-message": "Message",
        "form-message-placeholder": "Describe your project...",
        "form-submit": "Send Message",
        "footer-text": "&copy; 2026 Đorđe Petković. All rights reserved.",
        "new-project": "New Project",
        "coming-soon": "Coming Soon",
        "soon-badge": "Soon",
        "browser-support": "Your browser does not support the HTML5 video tag.",
        "success-title": "Message Sent!",
        "success-desc": "Thank you for reaching out. I will get back to you as soon as possible."
    },
    sr: {
        "nav-home": "Početna",
        "nav-about": "O meni",
        "nav-portfolio": "Radovi",
        "nav-contact": "Kontakt",
        "hero-subtitle": "Premium Video Montaža & Postprodukcija",
        "hero-cta": "Vidi Radove",
        "about-title": "O Meni",
        "about-text": "Ja sam video editor sa okom za detalje. Fokusiran sam na isporučivanje visoko-kvalitetnih, dinamičnih video materijala koji privlače pažnju. Od brzih reklama za društvene mreže do dužih formata, svaki kadar je pažljivo odabran i obrađen.",
        "portfolio-title": "Moji Radovi",
        "contact-title": "Hajde da <br> sarađujemo.",
        "contact-desc": "Imaš projekat na umu? Postavi pitanje i odgovoriću u najkraćem roku.",
        "form-name": "Tvoje Ime",
        "form-name-placeholder": "Npr. Marko Marković",
        "form-email": "Tvoj Email",
        "form-email-placeholder": "marko@primer.com",
        "form-message": "Poruka",
        "form-message-placeholder": "Opiši svoj projekat...",
        "form-submit": "Pošalji Poruku",
        "footer-text": "&copy; 2026 Đorđe Petković. Sva prava zadržana.",
        "new-project": "Novi Projekat",
        "coming-soon": "U pripremi",
        "soon-badge": "Uskoro",
        "browser-support": "Vaš pretraživač ne podržava HTML5 video tag.",
        "success-title": "Poruka Poslata!",
        "success-desc": "Hvala na javljanju. Odgovoriću ti u najkraćem roku."
    }
};

const videoDetails = {
    en: {
        1: {
            title: "YouTube Shorts Portfolio",
            subtitle: "Social Media Editing",
            badges: ["Premiere Pro", "CapCut", "Color Grading"],
            description: `
                <p>A professionally edited YouTube Shorts video designed to maximize viewer retention from the very first second.</p>
                <p><strong>Focus & Techniques:</strong></p>
                <ul>
                    <li>Dynamic pacing and a strong hook in the first 3 seconds</li>
                    <li>Sound design (SFX) synchronization for high viewer immersion</li>
                    <li>Modern, stylized, animated subtitles tailored for mobile feeds</li>
                </ul>
            `
        },
        2: {
            title: "Neymar Jr - Skill & Magic",
            subtitle: "Football Edit / DaVinci Resolve",
            badges: ["DaVinci Resolve", "Color Grading", "Sound Design", "VFX"],
            description: `
                <p>An energetic and fast-paced sports tribute video dedicated to the Brazilian football virtuoso Neymar Jr. The entire project was created, compiled, and finalized in <strong>DaVinci Resolve</strong>.</p>
                <p><strong>Key Editing Highlights:</strong></p>
                <ul>
                    <li><strong>Advanced Color Grading:</strong> Applied a custom cinematic color profile to give the raw clips a saturated, premium aesthetic.</li>
                    <li><strong>Beat Syncing:</strong> Frames are meticulously aligned to the musical rhythm frame-by-frame, driving intense visual momentum.</li>
                    <li><strong>Sound Design:</strong> Added ambient stadium crowds, custom whooshes, and realistic ball contact sound effects to place the viewer right on the field.</li>
                    <li><strong>Fluid Transitions & VFX:</strong> Integrated modern, sleek transitions and subtle visual enhancements that naturally follow the player's movement.</li>
                </ul>
            `
        },
        3: {
            title: `"Miserable Girl" - Music Video`,
            subtitle: "Music Video / DaVinci Resolve",
            badges: ["DaVinci Resolve", "Multicam (9 cams)", "Color Grading", "Syncing"],
            description: `
                <p>A professional music video edit for the track <strong>"Miserable Girl"</strong>. The entire project was compiled, color-matched, and edited using <strong>DaVinci Resolve</strong>.</p>
                <p><strong>Technical Challenges & Solutions:</strong></p>
                <ul>
                    <li><strong>9-Camera Multicam Edit:</strong> The core challenge was handling footage captured from 9 distinct angles simultaneously. A robust multicam workflow was established in DaVinci to ensure quick, rhythmic, and fluid cuts that match the energy of the performance while maintaining perfect visual continuity.</li>
                    <li><strong>Precise Audio Syncing:</strong> Synchronized all raw video tracks with the final studio audio master track, ensuring lip-syncing and instrumental performances are accurate to the millisecond.</li>
                    <li><strong>Color Matching & Grading:</strong> Since different cameras were used on set, color profiles were meticulously balanced to achieve absolute uniformity, followed by a stylized film grade that matches the raw mood of the track.</li>
                </ul>
            `
        },
        4: {
            title: `Michael Jackson - "They Don't Care About Us" (Gym Edit)`,
            subtitle: "Tribute Edit / DaVinci Resolve",
            badges: ["DaVinci Resolve", "Color Grading", "VFX & Motion Graphics", "Sound Design"],
            description: `
                <p>A high-energy, fast-paced commercial gym edit produced for a fitness client. The entire post-production, sound design, and color grading were executed in <strong>DaVinci Resolve</strong>.</p>
                <p><strong>Key Highlights of the Project:</strong></p>
                <ul>
                    <li><strong>Dynamic Motion Graphics:</strong> Integrated modern, sleek text animations and kinetic typography that sync perfectly with the movement of the athlete.</li>
                    <li><strong>Cinematic Color Grading:</strong> Enhanced the industrial gym atmosphere by using high-contrast, moody tones to highlight the intensity of the workout.</li>
                    <li><strong>Sound Design (SFX):</strong> Synchronized heavy bass drops, clanking metal sounds, and athlete breathing to elevate the overall motivational energy of the video.</li>
                    <li><strong>Seamless Speed Ramping:</strong> Used advanced speed ramps to shift between slow-motion form focus and explosive, fast-tempo actions.</li>
                </ul>
            `
        },
        5: {
            title: "TikTok / Reels / Commercial",
            subtitle: "Coming Soon",
            badges: ["DaVinci Resolve", "Premiere Pro", "After Effects"],
            description: `<p>Coming soon! I am working on a new creative project for social media feeds or commercial advertising.</p>`
        }
    },
    sr: {
        1: {
            title: "YouTube Shorts Portfolio",
            subtitle: "Social Media Montaža",
            badges: ["Premiere Pro", "CapCut", "Color Grading"],
            description: `
                <p>Profesionalno montiran YouTube Shorts video sa ciljem maksimalnog zadržavanja pažnje gledalaca (audience retention).</p>
                <p><strong>Fokus i tehnike:</strong></p>
                <ul>
                    <li>Dinamičan rez i brz ritam u prve 3 sekunde (Hook)</li>
                    <li>Sinhronizacija zvučnih efekata (SFX) za bolju imerziju</li>
                    <li>Moderni, čitljivi titlovi sa animacijama</li>
                </ul>
            `
        },
        2: {
            title: "Neymar Jr - Skill & Magic",
            subtitle: "Fudbalski Edit / DaVinci Resolve",
            badges: ["DaVinci Resolve", "Color Grading", "Sound Design", "VFX"],
            description: `
                <p>Izuzetan video edit posvećen brazilskom fudbalskom mađioničaru Nejmaru (Neymar Jr). Ceo projekat je kompletno kreiran, montiran i obrađen u moćnom <strong>DaVinci Resolve</strong> softveru.</p>
                <p><strong>Ključne stavke edita:</strong></p>
                <ul>
                    <li><strong>Napredni Color Grading:</strong> Primenjen je profesionalni stil boja kako bi snimci dobili filmsku (cinematic) i živopisnu estetiku.</li>
                    <li><strong>Beat Syncing:</strong> Kadrovi su savršeno sinhronizovani sa ritmom muzike frejm po frejm, stvarajući neverovatnu dinamiku.</li>
                    <li><strong>Dizajn Zvuka (Sound Design):</strong> Dodati su ambijentalni zvuci stadiona, huk navijača i realističan zvuk udarca lopte kako bi se gledalac osećao kao da je na terenu.</li>
                    <li><strong>Glatke Tranzicije i VFX:</strong> Korišćene su moderne tranzicije i suptilni efekti koji prate kretanje igrača.</li>
                </ul>
            `
        },
        3: {
            title: `"Miserable Girl" - Muzički Spot`,
            subtitle: "Muzički Spot / DaVinci Resolve",
            badges: ["DaVinci Resolve", "Multicam (9 kamera)", "Color Grading", "Syncing"],
            description: `
                <p>Profesionalni muzički spot za pesmu <strong>"Miserable Girl"</strong>. Kompletan projekat je montiran, sinhronizovan i kolorisan u <strong>DaVinci Resolve</strong> softveru.</p>
                <p><strong>Glavni tehnički izazovi i rešenja:</strong></p>
                <ul>
                    <li><strong>Multicam montaža od 9 kamera:</strong> Najveći izazov je bio rad sa materijalom snimljenim iz 9 različitih uglova istovremeno. Korišćen je napredni multicam workflow u DaVinciju kako bi se obezbedila brza, ritmična i dinamična montaža koja prati energiju i tempo pesme, uz zadržavanje vizuelnog kontinuiteta.</li>
                    <li><strong>Precizna audio sinhronizacija:</strong> Svi video izvori su savršeno sinhronizovani sa finalnim studijskim audio snimkom (audio masterom) kako bi se osiguralo da svaki pokret usana i odsvirani ton budu tačni u milisekundu.</li>
                    <li><strong>Usklađivanje i Color Grading:</strong> Pošto su korišćene različite kamere, urađeno je pažljivo ujednačavanje boja (matching color profiles), a zatim je primenjen jedinstveni, stilizovani filmski color grade koji naglašava sirovu emociju i vajb pesme.</li>
                </ul>
            `
        },
        4: {
            title: `Michael Jackson - "They Don't Care About Us" (Gym Edit)`,
            subtitle: "Tribute Edit / DaVinci Resolve",
            badges: ["DaVinci Resolve", "Color Grading", "VFX i animacije", "Dizajn Zvuka"],
            description: `
                <p>Visokoenergetski komercijalni gym edit kreiran za fitnes klijenta. Kompletna postprodukcija, dizajn zvuka i korekcija boja su urađeni u softveru <strong>DaVinci Resolve</strong>.</p>
                <p><strong>Glavni detalji projekta:</strong></p>
                <ul>
                    <li><strong>Dinamične i moderne animacije:</strong> Integrisana je kinetička tipografija i moderni tekstualni efekti koji prate pokrete sportiste i savršeno se uklapaju u vizuelni stil.</li>
                    <li><strong>Filmski Color Grading:</strong> Naglašena je industrijska atmosfera teretane korišćenjem visokokontrastnih tonova kako bi se istakao intenzitet treninga.</li>
                    <li><strong>Dizajn Zvuka (SFX):</strong> Sinhronizovani teški basovi, zvuk gvožđa i disanje sportiste za maksimalan motivacioni efekat.</li>
                    <li><strong>Glavni Speed Ramping:</strong> Korišćene su napredne promene brzine snimka (ramping) za dinamičan prelaz između usporenih detalja i eksplozivnih pokreta.</li>
                </ul>
            `
        },
        5: {
            title: "TikTok / Reels / Komercijalni Video",
            subtitle: "U pripremi",
            badges: ["DaVinci Resolve", "Premiere Pro", "After Effects"],
            description: `<p>Uskoro! Radim na novom kreativnom projektu za društvene mreže ili promotivnom oglasu za klijente.</p>`
        }
    }
};

// Default language is English (EN)
let currentLang = localStorage.getItem('portfolio-lang') || 'en';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('portfolio-lang', lang);
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
    
    // Translate standard text nodes
    document.querySelectorAll('[data-translate]').forEach(el => {
        const key = el.getAttribute('data-translate');
        if (uiTranslations[lang] && uiTranslations[lang][key]) {
            el.innerHTML = uiTranslations[lang][key];
        }
    });
    
    // Translate placeholders
    document.querySelectorAll('[data-translate-placeholder]').forEach(el => {
        const key = el.getAttribute('data-translate-placeholder');
        if (uiTranslations[lang] && uiTranslations[lang][key]) {
            el.setAttribute('placeholder', uiTranslations[lang][key]);
        }
    });
    
    // Update language dropdown item visual active states
    document.querySelectorAll('.lang-dropdown li').forEach(item => {
        if (item.getAttribute('data-lang') === lang) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    
    // Update language select button text
    const currentLangText = document.getElementById('current-lang-text');
    if (currentLangText) {
        currentLangText.textContent = lang.toUpperCase();
    }
    
    // Dynamic dynamic videos loading to apply translated titles/descriptions/overlays
    loadDynamicVideos();
}

// Hardcoded YouTube project links and their corresponding assets folder thumbnails
const videoProjects = [
    {
        id: 1,
        videoUrl: "https://youtu.be/7Y3Y_sVbOa4",
        thumbName: "thumb1"
    },
    {
        id: 2,
        videoUrl: "https://youtu.be/9mhbRsInPoo",
        thumbName: "thumb2"
    },
    {
        id: 3,
        videoUrl: "https://youtu.be/X2Xqm2vU_3c",
        thumbName: "thumb3"
    },
    {
        id: 4,
        videoUrl: "https://youtube.com/shorts/HuUos_OZtNc?feature=share",
        thumbName: "thumb4"
    }
];

async function loadDynamicVideos() {
    if (!portfolioGrid) return;
    
    const loadedVideos = [];
    
    const checkImage = (url) => new Promise(resolve => {
        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = url;
    });

    for (const project of videoProjects) {
        const index = project.id;
        const thumbJpg = `assets/${project.thumbName}.jpg`;
        const thumbPng = `assets/${project.thumbName}.png`;
        const thumbWebp = `assets/${project.thumbName}.webp`;
        const thumbJpeg = `assets/${project.thumbName}.jpeg`;
        
        let finalThumb = null;
        if (await checkImage(thumbJpg)) {
            finalThumb = thumbJpg;
        } else if (await checkImage(thumbPng)) {
            finalThumb = thumbPng;
        } else if (await checkImage(thumbWebp)) {
            finalThumb = thumbWebp;
        } else if (await checkImage(thumbJpeg)) {
            finalThumb = thumbJpeg;
        }
        
        const details = (videoDetails[currentLang] && videoDetails[currentLang][index]) || {
            title: currentLang === 'en' ? `Video Project ${index}` : `Video Projekat ${index}`,
            subtitle: currentLang === 'en' ? "Video Editing" : "Video Montaža",
            badges: ["Video Editing"],
            description: ""
        };
        
        loadedVideos.push({
            id: `video-${index}`,
            title: details.title,
            subtitle: details.subtitle,
            videoUrl: project.videoUrl,
            customThumb: finalThumb,
            badges: details.badges,
            description: details.description
        });
    }
    
    // Render the grid, we want at least 4 items to keep the layout looking good
    portfolioGrid.innerHTML = '';
    const totalItems = Math.max(4, loadedVideos.length);
    const defaultThumbnails = [
        'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80'
    ];
    
    for (let i = 0; i < totalItems; i++) {
        const video = loadedVideos[i];
        const isComingSoon = !video;
        
        const itemEl = document.createElement('div');
        itemEl.className = `portfolio-item ${isComingSoon ? 'coming-soon' : ''}`;
        
        // Assign a thumbnail
        let thumbUrl = defaultThumbnails[i % defaultThumbnails.length];
        if (video && video.customThumb) {
            thumbUrl = video.customThumb;
        }
        
        itemEl.style.backgroundImage = `url('${thumbUrl}')`;
        itemEl.style.backgroundSize = 'cover';
        itemEl.style.backgroundPosition = 'center';
        
        const overlayTitle = video ? video.title : uiTranslations[currentLang]["new-project"];
        const overlaySubtitle = video ? video.subtitle : uiTranslations[currentLang]["coming-soon"];
        
        let overlayHTML = `
            <div class="portfolio-overlay">
                <h3>${overlayTitle}</h3>
                <p>${overlaySubtitle}</p>
                <a href="#" class="play-btn" data-video-id="${video ? video.id : ''}"><i class="fa-solid fa-play"></i></a>
            </div>
        `;
        
        if (isComingSoon) {
            overlayHTML += `<div class="coming-soon-badge">${uiTranslations[currentLang]["soon-badge"]}</div>`;
        }
        
        itemEl.innerHTML = overlayHTML;
        portfolioGrid.appendChild(itemEl);
    }
    
    // Add interactive elements for custom cursor
    const newInteractiveElements = portfolioGrid.querySelectorAll('a, .portfolio-item');
    newInteractiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
    
    // Play buttons event delegation
    portfolioGrid.addEventListener('click', (e) => {
        const playBtn = e.target.closest('.play-btn');
        if (playBtn) {
            e.preventDefault();
            const videoId = playBtn.getAttribute('data-video-id');
            const videoData = loadedVideos.find(v => v.id === videoId);
            
            if (videoData) {
                // Populate Modal
                modalVideoTitle.textContent = videoData.title;
                modalVideoDesc.innerHTML = videoData.description;
                
                // Populate Badges
                modalBadgesContainer.innerHTML = '';
                const badges = videoData.badges || ["Video Editing"];
                badges.forEach(badge => {
                    const span = document.createElement('span');
                    span.className = 'skill-tag';
                    span.textContent = badge;
                    modalBadgesContainer.appendChild(span);
                });
                
                // Dynamically build and set video player in modal (YouTube iframe or HTML5 video tag fallback)
                const videoContainer = document.querySelector('.video-container');
                if (videoContainer) {
                    const videoUrl = videoData.videoUrl;
                    if (videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be')) {
                        // Extract YouTube Video ID
                        let youtubeId = '';
                        if (videoUrl.includes('youtu.be/')) {
                            youtubeId = videoUrl.split('youtu.be/')[1].split('?')[0];
                        } else if (videoUrl.includes('youtube.com/shorts/')) {
                            youtubeId = videoUrl.split('youtube.com/shorts/')[1].split('?')[0];
                        } else if (videoUrl.includes('v=')) {
                            youtubeId = videoUrl.split('v=')[1].split('&')[0];
                        }
                        
                        videoContainer.innerHTML = `
                            <iframe 
                                src="https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1" 
                                title="YouTube video player" 
                                frameborder="0" 
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                                referrerpolicy="strict-origin-when-cross-origin"
                                allowfullscreen>
                            </iframe>
                        `;
                    } else {
                        // Native video player fallback
                        videoContainer.innerHTML = `
                            <video controls autoplay preload="metadata">
                                <source src="${videoUrl}" type="video/mp4">
                                Vaš pretraživač ne podržava video tag.
                            </video>
                        `;
                    }
                }
                
                // Show Modal
                modalOverlay.classList.add('active');
                document.body.classList.add('modal-open');
                
                // Hide custom cursor temporarily for video controls
                cursor.style.display = 'none';
                follower.style.display = 'none';
            }
        }
    });
    
    // Refresh GSAP ScrollTrigger so it recognizes the newly injected DOM elements
    ScrollTrigger.refresh();
    
    // Apply GSAP animations to the newly generated grid
    gsap.from(".portfolio-item", {
        scrollTrigger: {
            trigger: ".portfolio-grid",
            start: "top 80%",
        },
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
    });
}

// Close Modal
function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.classList.remove('modal-open');
    
    // Stop and clear the player container content (stops YouTube iframe background playback)
    const videoContainer = document.querySelector('.video-container');
    if (videoContainer) {
        const videoElement = videoContainer.querySelector('video');
        if (videoElement) {
            videoElement.pause();
        }
        videoContainer.innerHTML = '';
    }
    
    cursor.style.display = 'block';
    follower.style.display = 'block';
}

if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
}

// Close modal on click outside content
if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });
}

// Contact Section
gsap.from(".contact-info", {
    scrollTrigger: {
        trigger: ".contact-section",
        start: "top 80%",
    },
    x: -50,
    opacity: 0,
    duration: 0.8
});

gsap.from(".contact-form", {
    scrollTrigger: {
        trigger: ".contact-section",
        start: "top 80%",
    },
    x: 50,
    opacity: 0,
    duration: 0.8
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
            window.scrollTo({
                top: target.offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Language Selector Toggle Menu & Selection Interaction
const langToggleBtn = document.getElementById('lang-toggle-btn');
const langDropdownMenu = document.getElementById('lang-dropdown-menu');

if (langToggleBtn && langDropdownMenu) {
    langToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langDropdownMenu.classList.toggle('active');
    });
    
    document.addEventListener('click', () => {
        langDropdownMenu.classList.remove('active');
    });
    
    langDropdownMenu.querySelectorAll('li').forEach(item => {
        item.addEventListener('click', (e) => {
            const selectedLang = e.target.getAttribute('data-lang');
            setLanguage(selectedLang);
        });
    });
}

// Formsubmit AJAX Submission Handler with Premium Success Animations
const contactForm = document.getElementById('contact-form');
const contactSuccessMsg = document.getElementById('contact-success-msg');

if (contactForm && contactSuccessMsg) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalBtnText = submitBtn.innerHTML;
        
        // Show loading state with Font Awesome spinner icon
        if (currentLang === 'en') {
            submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Sending...';
        } else {
            submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Slanje...';
        }
        submitBtn.disabled = true;
        
        try {
            const formData = new FormData(contactForm);
            // Append format parameter for AJAX response
            formData.append('_json', 'true');
            
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                // Animate form fading out smoothly
                contactForm.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                contactForm.style.opacity = '0';
                contactForm.style.transform = 'scale(0.95)';
                
                setTimeout(() => {
                    contactForm.style.display = 'none';
                    contactSuccessMsg.classList.add('active');
                    
                    // Premium GSAP success message entrance animation
                    gsap.from("#contact-success-msg .success-icon", {
                        scale: 0,
                        rotation: -180,
                        duration: 0.8,
                        ease: "back.out(1.7)"
                    });
                    gsap.from("#contact-success-msg h3, #contact-success-msg p", {
                        y: 35,
                        opacity: 0,
                        stagger: 0.2,
                        duration: 0.7,
                        delay: 0.25,
                        ease: "power3.out"
                    });
                }, 400);
            } else {
                throw new Error('Server returned an error response');
            }
        } catch (error) {
            console.error('AJAX Submit Error:', error);
            // Revert submit button state on failure
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
            
            if (currentLang === 'en') {
                alert('Oops! Something went wrong. Please try again or contact me directly via email.');
            } else {
                alert('Greška! Došlo je do problema sa slanjem poruke. Molim te pokušaj ponovo ili mi pošalji e-mail direktno.');
            }
        }
    });
}

// Mobile Hamburger Navigation Menu Toggle
const menuToggleBtn = document.getElementById('menu-toggle-btn');
const navLinksMenu = document.getElementById('nav-links-menu');
const menuIcon = menuToggleBtn ? menuToggleBtn.querySelector('i') : null;

if (menuToggleBtn && navLinksMenu && menuIcon) {
    menuToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = navLinksMenu.classList.toggle('active');
        menuToggleBtn.classList.toggle('active');
        
        if (isOpen) {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-xmark');
        } else {
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when clicking outside of it
    document.addEventListener('click', (e) => {
        if (!navLinksMenu.contains(e.target) && e.target !== menuToggleBtn) {
            navLinksMenu.classList.remove('active');
            menuToggleBtn.classList.remove('active');
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');
        }
    });

    // Close menu when a navigation link is clicked
    navLinksMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinksMenu.classList.remove('active');
            menuToggleBtn.classList.remove('active');
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');
        });
    });
}

// Initialize Language on page load
setLanguage(currentLang);
