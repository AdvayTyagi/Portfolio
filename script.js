// Typing Animation
const typingText = document.querySelector('.typing-text');
const words = ['Aspiring Software Engineer', 'Full Stack Developer', 'Tech Enthusiast'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000; // Pause at end
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500; // Pause before new word
    }

    setTimeout(type, typeSpeed);
}

// Start typing animation
document.addEventListener('DOMContentLoaded', () => {
    if (typingText) setTimeout(type, 1000);
});


// Mobile Navbar Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// Close mobile nav on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = hamburger.querySelector('i');
        if (icon) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
});

// Copy Email Button
const copyBtn = document.getElementById('copy-email');
const emailText = document.getElementById('email-address').textContent;

if (copyBtn) {
    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(emailText).then(() => {
            const icon = copyBtn.querySelector('i');
            icon.classList.remove('fa-copy');
            icon.classList.add('fa-check');
            copyBtn.style.color = '#FFFFE3';

            setTimeout(() => {
                icon.classList.remove('fa-check');
                icon.classList.add('fa-copy');
                copyBtn.style.color = '';
            }, 2000);
        });
    });
}



// Resume Download Placeholder logic
const resumeBtn = document.getElementById('resume-download');
if (resumeBtn) {
    resumeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Resume download functionality will be implemented once the PDF is uploaded.');
    });
}

// Project Details Modal
const projectDetails = {
    'notes-app': {
        category: 'Web Application',
        title: 'Notes App',
        image: './notes_app.png',
        alt: 'Notes App',
        overview: 'A clean and intuitive note-taking web application designed to help capture, organize, and revisit thoughts in a distraction-free workspace.',
        highlights: [
            'Minimalist card-based layout for quickly creating, editing, and managing notes.',
            'Persistent client-side storage so notes stay saved across browser sessions.',
            'Responsive interface built from scratch with semantic HTML, modern CSS, and vanilla JavaScript.'
        ],
        tech: ['HTML', 'CSS', 'JavaScript'],
        github: 'https://github.com/AdvayTyagi/Notes',
        demo: 'https://notesapp-mu-tawny.vercel.app'
    },
    'dischargeiq': {
        category: 'AI Healthcare App',
        title: 'DischargeIQ',
        image: './dischargeiq.svg',
        alt: 'DischargeIQ',
        overview: 'An AI-powered patient discharge education app that translates complex hospital discharge instructions into clear, plain-language steps and verifies comprehension with teach-back checks.',
        highlights: [
            'Simplifies medical discharge summaries into actionable daily care instructions tailored for readability.',
            'Generates interactive teach-back questions using the Gemini API to confirm real patient understanding.',
            'Cross-platform Flutter mobile client connected to a Node.js and Express backend service.'
        ],
        tech: ['Flutter', 'Node.js', 'Express', 'Gemini API'],
        github: 'https://github.com/AdvayTyagi/DischargeIQ'
    },
    'cinemagic': {
        category: 'Movie Discovery Web App',
        title: 'CineMagic',
        image: './cinemagic.svg',
        alt: 'CineMagic',
        overview: 'A cinema-inspired movie discovery web application for browsing trending films, ratings, genres, and trailers inside an atmospheric theater-style interface.',
        highlights: [
            'Explore trending releases with curated movie cards, genre filtering, and rating details.',
            'Integrated trailer preview and search experience for discovering films effortlessly.',
            'Built with modular vanilla JavaScript, responsive CSS layouts, and smooth hover/reveal interactions.'
        ],
        tech: ['HTML', 'CSS', 'JavaScript'],
        github: 'https://github.com/AdvayTyagi/CineMagic',
        demo: 'https://cine-magic-alpha.vercel.app/'
    }
};

const projectModal = document.getElementById('project-modal');
if (projectModal) {
    const modalBackdrop = projectModal.querySelector('.project-modal-backdrop');
    const modalCloseBtn = document.getElementById('project-modal-close');
    const modalImage = document.getElementById('modal-project-image');
    const modalCategory = document.getElementById('modal-project-category');
    const modalTitle = document.getElementById('modal-project-title');
    const modalOverview = document.getElementById('modal-project-overview');
    const modalHighlights = document.getElementById('modal-project-highlights');
    const modalTech = document.getElementById('modal-project-tech');
    const modalActions = document.getElementById('modal-project-actions');
    let lastFocusedCard = null;

    function openProjectModal(projectId, triggerEl) {
        const data = projectDetails[projectId];
        if (!data) return;

        lastFocusedCard = triggerEl || null;
        modalImage.src = data.image;
        modalImage.alt = data.alt;
        modalCategory.textContent = data.category;
        modalTitle.textContent = data.title;
        modalOverview.textContent = data.overview;

        modalHighlights.innerHTML = '';
        data.highlights.forEach((item) => {
            const li = document.createElement('li');
            li.textContent = item;
            modalHighlights.appendChild(li);
        });

        modalTech.innerHTML = '';
        data.tech.forEach((tag) => {
            const span = document.createElement('span');
            span.textContent = tag;
            modalTech.appendChild(span);
        });

        modalActions.innerHTML = '';
        if (data.github) {
            const githubLink = document.createElement('a');
            githubLink.href = data.github;
            githubLink.target = '_blank';
            githubLink.rel = 'noopener noreferrer';
            githubLink.className = 'btn-primary';
            githubLink.innerHTML = '<i class="fab fa-github"></i> View on GitHub';
            modalActions.appendChild(githubLink);
        }
        if (data.demo) {
            const demoLink = document.createElement('a');
            demoLink.href = data.demo;
            demoLink.target = '_blank';
            demoLink.rel = 'noopener noreferrer';
            demoLink.className = 'btn-secondary';
            demoLink.innerHTML = '<i class="fas fa-external-link-alt"></i> Live Demo';
            modalActions.appendChild(demoLink);
        }

        projectModal.classList.add('is-open');
        projectModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        modalCloseBtn.focus();
    }

    function closeProjectModal() {
        if (!projectModal.classList.contains('is-open')) return;
        projectModal.classList.remove('is-open');
        projectModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lastFocusedCard) {
            lastFocusedCard.focus();
            lastFocusedCard = null;
        }
    }

    document.querySelectorAll('.project-card[data-project]').forEach((card) => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.project-link')) return;
            openProjectModal(card.dataset.project, card);
        });

        card.addEventListener('keydown', (e) => {
            if (e.target.closest('.project-link')) return;
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openProjectModal(card.dataset.project, card);
            }
        });
    });

    modalCloseBtn.addEventListener('click', closeProjectModal);
    modalBackdrop.addEventListener('click', closeProjectModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeProjectModal();
        }
    });
}

// Background Canvas Animation (Dynamic Dots)
const canvas = document.getElementById('bg-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');

    let particlesArray;

    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        init();
    });

    // Particle class
    class Particle {
        constructor(x, y, directionX, directionY, size, color) {
            this.x = x;
            this.y = y;
            this.directionX = directionX;
            this.directionY = directionY;
            this.size = size;
            this.color = color;
        }
        // Draw particle
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fill();
        }
        // Update particle position
        update() {
            if (this.x > canvas.width || this.x < 0) {
                this.directionX = -this.directionX;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.directionY = -this.directionY;
            }
            this.x += this.directionX;
            this.y += this.directionY;
            this.draw();
        }
    }

    // Initialize particles array
    function init() {
        particlesArray = [];
        let numberOfParticles = (canvas.height * canvas.width) / 4500;

        if (window.innerWidth < 768) {
            numberOfParticles = (canvas.height * canvas.width) / 6000;
        }

        for (let i = 0; i < numberOfParticles; i++) {
            let size = (Math.random() * 5) + 2;
            let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
            let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
            let directionX = (Math.random() * 1) - 0.5;
            let directionY = (Math.random() * 1) - 0.5;
            let color = '#FFFFE3';

            particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
        }
    }

    // Animation loop
    function animate() {
        requestAnimationFrame(animate);
        ctx.clearRect(0, 0, innerWidth, innerHeight);

        // Dynamically set dot color based on theme
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        ctx.fillStyle = currentTheme === 'light' ? '#4A4A4A' : '#FFFFE3';

        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
    }

    // Start animation
    // init();
    // animate();
}