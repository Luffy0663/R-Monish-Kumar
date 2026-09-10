/**
 * CYBERNETIC HUD & INTERACTIVE CANVAS ENGINE
 * High-performance, hardware-accelerated animations
 */

// ==========================================
// 1. DYNAMIC NEON CONSTELLATION CANVAS
// ==========================================
const canvas = document.getElementById('canvas-bg');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];
const particleCount = 70;
const connectionDistance = 140;

const mouse = {
    x: null,
    y: null,
    radius: 160
};

function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
    
    // Position ambient glow
    const glow = document.getElementById('cursor-glow');
    if (glow) {
        glow.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    }
});

window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
});

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.8;
        this.vy = (Math.random() - 0.5) * 0.8;
        this.radius = Math.random() * 1.6 + 0.8;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx = -this.vx;
        if (this.y < 0 || this.y > height) this.vy = -this.vy;

        // Mouse displacement
        if (mouse.x !== null && mouse.y !== null) {
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < mouse.radius) {
                const force = (mouse.radius - dist) / mouse.radius;
                const angle = Math.atan2(dy, dx);
                this.x -= Math.cos(angle) * force * 3;
                this.y -= Math.sin(angle) * force * 3;
            }
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 240, 255, 0.65)';
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#00f0ff';
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

function initParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}
initParticles();

function renderParticles() {
    ctx.clearRect(0, 0, width, height);

    // Update & connect
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < connectionDistance) {
                const alpha = (1 - dist / connectionDistance) * 0.25;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
                ctx.lineWidth = 1;
                ctx.stroke();
            }
        }
    }

    requestAnimationFrame(renderParticles);
}
renderParticles();

// ==========================================
// 2. TEXT SCRAMBLER EFFECT (DECRYPT EFFECT)
// ==========================================
class TextScramble {
    constructor(el) {
        this.el = el;
        this.chars = '!<>-_\\/[]{}—=+*^?#________010101';
        this.update = this.update.bind(this);
    }

    setText(newText) {
        const oldText = this.el.innerText;
        const length = Math.max(oldText.length, newText.length);
        const promise = new Promise((resolve) => (this.resolve = resolve));
        this.queue = [];

        for (let i = 0; i < length; i++) {
            const from = oldText[i] || '';
            const to = newText[i] || '';
            const start = Math.floor(Math.random() * 30);
            const end = start + Math.floor(Math.random() * 30);
            this.queue.push({ from, to, start, end });
        }

        cancelAnimationFrame(this.frameRequest);
        this.frame = 0;
        this.update();
        return promise;
    }

    update() {
        let output = '';
        let complete = 0;

        for (let i = 0, n = this.queue.length; i < n; i++) {
            let { from, to, start, end, char } = this.queue[i];

            if (this.frame >= end) {
                complete++;
                output += to;
            } else if (this.frame >= start) {
                if (!char || Math.random() < 0.28) {
                    char = this.randomChar();
                    this.queue[i].char = char;
                }
                output += `<span class="prompt-arrow">${char}</span>`;
            } else {
                output += from;
            }
        }

        this.el.innerHTML = output;

        if (complete === this.queue.length) {
            this.resolve();
        } else {
            this.frameRequest = requestAnimationFrame(this.update);
            this.frame++;
        }
    }

    randomChar() {
        return this.chars[Math.floor(Math.random() * this.chars.length)];
    }
}

const scramblerTarget = document.getElementById('scrambler-text');
if (scramblerTarget) {
    const scrambler = new TextScramble(scramblerTarget);
    const phrases = [
        'MSc Data Science Scholar',
        'Ex-Cloud Engineer @ LTIMindtree',
        'SharePoint & M365 Specialist',
        'Applied AI & Deep Learning Researcher'
    ];

    let counter = 0;
    const nextPhrase = () => {
        scrambler.setText(phrases[counter]).then(() => {
            setTimeout(nextPhrase, 3000);
        });
        counter = (counter + 1) % phrases.length;
    };
    nextPhrase();
}

// ==========================================
// 3. 3D GYROSCOPIC TILT PHYSICS ON CARDS
// ==========================================
const tiltCards = document.querySelectorAll('.tilt-card');

tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -7;
        const rotateY = ((x - centerX) / centerX) * 7;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
});

// ==========================================
// 4. INTERACTIVE TERMINAL SIMULATOR
// ==========================================
const termInput = document.getElementById('terminal-input');
const termBody = document.getElementById('terminal-body');

const COMMANDS = {
    help: `Available commands:
  - skills   : Technical arsenal & languages
  - exp      : Academic & professional trajectory
  - awards   : National competitions & presentations
  - certs    : Verified technical accreditations
  - whoami   : Identity & affiliation details
  - clear    : Wipe console buffer`,
    skills: `Cloud & Infra : SharePoint Server, SharePoint Online (M365), AWS Cloud Foundations
Languages     : Python, Java, C, C++, C#, JavaScript, HTML
AI & ML       : TensorFlow, GPT-2, Face Recognition, Hand Tracking
Tools         : Git, Docker, Raspberry Pi, Pygame`,
    exp: `Current  : MSc Data Science @ St. Claret College, Bengaluru
Past Role: Cloud Engineer @ LTIMindtree (SharePoint Server & M365 Administration)
Past Edu : BCA @ St. Joseph's University (2022-2025 | CGPA: 6.96)`,
    awards: `★ 2nd Place - Data Analytics : Datamaze 2024, Christ University (National Level)
★ 2nd Place - Programming    : Datamaze 2024, Christ University (National Level)
★ Conference Presentation    : "Deep Learning Frontiers", ICCTIT St. Joseph's (Mar 2025)
★ Conference Presentation    : "Exploring Innovations in Deep Learning", Media Nexus-2024`,
    certs: `★ AWS Academy Cloud Foundations (Sept 2024)
★ Hands-on AI with TensorFlow (Oct 2023)
★ AI Types & Fundamentals (Oct 2023)
★ Cybersecurity Awareness (Aug 2024)
★ Hospital Management ICU - Infosys (Oct 2024)`,
    whoami: `Operator   : R Monish Kumar
Affiliation: St. Claret College (MSc Data Science)
Background : Former Cloud Engineer (LTIMindtree)
Location   : Bengaluru, Karnataka, India`,
    clear: ''
};

if (termInput) {
    termInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const rawVal = termInput.value.trim().toLowerCase();
            termInput.value = '';

            if (!rawVal) return;

            if (rawVal === 'clear') {
                const rows = termBody.querySelectorAll('.term-row:not(.input-row), .term-response');
                rows.forEach(r => r.remove());
                return;
            }

            // Append command history
            const userRow = document.createElement('div');
            userRow.className = 'term-row';
            userRow.innerHTML = `<span class="term-user">visitor@monish-cloud:~$</span> <span class="term-cmd">${escapeHTML(rawVal)}</span>`;

            const resp = document.createElement('div');
            resp.className = 'term-response';

            if (COMMANDS[rawVal]) {
                resp.textContent = COMMANDS[rawVal];
            } else {
                resp.textContent = `bash: command not found: ${rawVal}. Type 'help' for instructions.`;
            }

            const inputRow = termBody.querySelector('.input-row');
            termBody.insertBefore(userRow, inputRow);
            termBody.insertBefore(resp, inputRow);
            termBody.scrollTop = termBody.scrollHeight;
        }
    });
}

function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
}

// ==========================================
// 5. TOAST NOTIFICATIONS & COPY UTILITY
// ==========================================
function copyToClipboard(text, label) {
    navigator.clipboard.writeText(text).then(() => {
        showToast(`<i class="fas fa-check-circle" style="color: var(--neon-emerald)"></i> ${label} copied to memory buffer`);
    }).catch(() => {
        showToast(`<i class="fas fa-triangle-exclamation" style="color: var(--neon-amber)"></i> Access restricted`);
    });
}

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.innerHTML = message;
    toast.classList.add('active');

    setTimeout(() => {
        toast.classList.remove('active');
    }, 3200);
}

// ==========================================
// 6. FORM HANDLER SIMULATION
// ==========================================
function handleFormSubmit(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;

    btn.innerHTML = `<i class="fas fa-circle-notch fa-spin"></i> TRANSMITTING...`;
    btn.disabled = true;

    setTimeout(() => {
        showToast(`<i class="fas fa-satellite-dish" style="color: var(--neon-cyan)"></i> Signal dispatched successfully`);
        e.target.reset();
        btn.innerHTML = originalText;
        btn.disabled = false;
    }, 1500);
}

// ==========================================
// 7. NAVIGATION & ACTIVE SCROLL TRACKER
// ==========================================
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');
const mobileToggle = document.getElementById('mobile-toggle');
const navLinksContainer = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;
        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        navLinksContainer.classList.toggle('mobile-open');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('mobile-open');
        });
    });
}