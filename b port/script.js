/* ============================================
   BENITA'S PORTFOLIO - SCRIPTS
   ============================================ */

// --- TYPING EFFECT ---
const typingElement = document.getElementById('typing');
const phrases = [
    'A proud graduate',
    'SIWES Intern',
    "Henry's favorite annoyance",
    'Resilient soul',
    'Dreamer & go-getter',
    'Survivor of life\'s chaos'
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
        typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentPhrase.length) {
        speed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

// --- FLOATING PARTICLES ---
function createParticles() {
    const container = document.getElementById('particles');
    const colors = ['#e84393', '#6c5ce7', '#00cec9', '#fd79a8', '#a29bfe'];

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        const size = Math.random() * 6 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
        particle.style.animationDelay = (Math.random() * 10) + 's';

        container.appendChild(particle);
    }
}

createParticles();

// --- NAVBAR SCROLL ---
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- MOBILE MENU ---
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
});

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
    });
});

// --- ACTIVE NAV LINK ON SCROLL ---
const sections = document.querySelectorAll('section');

function updateActiveNav() {
    const scrollPos = window.scrollY + 200;

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
            document.querySelectorAll('.nav-links a').forEach(a => {
                a.classList.remove('active');
                if (a.getAttribute('href') === '#' + id) {
                    a.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// --- SCROLL REVEAL ANIMATIONS ---
function setupReveal() {
    const elements = document.querySelectorAll(
        '.about-grid, .timeline-item, .henry-spotlight, .friend-card, .gallery-upload-area, .gallery-item, .quote-card, .contact-grid, .stat, .henry-card'
    );

    elements.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(el => observer.observe(el));
}

setupReveal();

// --- BACK TO TOP ---
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// --- PHOTO GALLERY ---
const fileInput = document.getElementById('fileInput');
const galleryGrid = document.getElementById('galleryGrid');
const uploadArea = document.getElementById('uploadArea');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

// Drag and drop
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.querySelector('.upload-placeholder').classList.add('dragover');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.querySelector('.upload-placeholder').classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.querySelector('.upload-placeholder').classList.remove('dragover');
    handleFiles(e.dataTransfer.files);
});

fileInput.addEventListener('change', (e) => {
    handleFiles(e.target.files);
});

function handleFiles(files) {
    Array.from(files).forEach(file => {
        if (!file.type.startsWith('image/')) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            // Remove a placeholder if any exist
            const placeholder = galleryGrid.querySelector('.placeholder');
            if (placeholder) {
                placeholder.remove();
            }

            const item = document.createElement('div');
            item.classList.add('gallery-item');

            const img = document.createElement('img');
            img.src = e.target.result;
            img.alt = 'Gallery photo';

            const deleteBtn = document.createElement('button');
            deleteBtn.classList.add('delete-btn');
            deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
            deleteBtn.addEventListener('click', (ev) => {
                ev.stopPropagation();
                item.remove();
                // Add placeholder back if empty
                if (galleryGrid.children.length === 0) {
                    addPlaceholders();
                }
            });

            item.appendChild(img);
            item.appendChild(deleteBtn);

            // Open lightbox on click
            item.addEventListener('click', () => {
                lightboxImg.src = e.target.result;
                lightbox.classList.add('active');
            });

            galleryGrid.appendChild(item);
        };
        reader.readAsDataURL(file);
    });
}

function addPlaceholders() {
    for (let i = 0; i < 6; i++) {
        const item = document.createElement('div');
        item.classList.add('gallery-item', 'placeholder');
        item.innerHTML = '<div class="placeholder-content"><i class="fas fa-image"></i><p>Add a photo</p></div>';
        galleryGrid.appendChild(item);
    }
}

// Lightbox close
lightboxClose.addEventListener('click', () => {
    lightbox.classList.remove('active');
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        lightbox.classList.remove('active');
    }
});

// --- QUOTES ---
const quotes = [
    "Life has taught me that even in the hardest moments, there's always something beautiful waiting on the other side.",
    "I may not control everything, but I control how I react to everything.",
    "Every challenge I've faced has been a lesson wrapped in disguise.",
    "Henry would say I'm annoying. I say I'm persistent.",
    "The journey has been hectic, but I wouldn't trade the lessons for anything.",
    "Bravery isn't the absence of fear. It's being afraid and doing it anyway.",
    "Some people dream of great things. I'm busy disturbing Henry while working towards mine.",
    "Life in this country is tough, but so am I.",
    "Friends are the family you choose. And I chose well.",
    "The best is yet to come. I can feel it."
];

const quoteText = document.getElementById('quoteText');
const newQuoteBtn = document.getElementById('newQuote');
let lastQuoteIndex = -1;

function changeQuote() {
    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * quotes.length);
    } while (newIndex === lastQuoteIndex);

    lastQuoteIndex = newIndex;

    quoteText.style.opacity = '0';
    quoteText.style.transform = 'translateY(10px)';

    setTimeout(() => {
        quoteText.textContent = quotes[newIndex];
        quoteText.style.opacity = '1';
        quoteText.style.transform = 'translateY(0)';
    }, 300);
}

quoteText.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
newQuoteBtn.addEventListener('click', changeQuote);

// --- CONTACT FORM ---
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = contactForm.querySelector('button');
    const originalText = btn.innerHTML;

    btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
    btn.style.background = 'linear-gradient(135deg, #00b894, #00cec9)';
    btn.disabled = true;

    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
        btn.disabled = false;
        contactForm.reset();
    }, 2500);
});

// --- SMOOTH REVEAL TRANSITIONS FOR TIMELINE ---
const timelineItems = document.querySelectorAll('.timeline-item');
const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateX(0)';
        }
    });
}, { threshold: 0.2 });

timelineItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transition = 'all 0.8s cubic-bezier(0.25, 0.8, 0.25, 1)';

    if (item.classList.contains('left')) {
        item.style.transform = 'translateX(-50px)';
    } else {
        item.style.transform = 'translateX(50px)';
    }

    timelineObserver.observe(item);
});

// --- CURSOR GLOW EFFECT ON HERO ---
const hero = document.querySelector('.hero');

hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    hero.style.background = `
        radial-gradient(circle 300px at ${x}px ${y}px, rgba(232, 67, 147, 0.06) 0%, transparent 100%),
        radial-gradient(ellipse at 30% 50%, rgba(232, 67, 147, 0.08) 0%, transparent 60%),
        radial-gradient(ellipse at 70% 50%, rgba(108, 92, 231, 0.08) 0%, transparent 60%),
        var(--bg)
    `;
});
