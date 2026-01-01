// Navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = link.getAttribute('href');
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        document.querySelector(target).classList.add('active');
        link.classList.add('active');
    });
});

// Theme Toggle
const themeToggle = document.getElementById('themeIcon');
const body = document.body;
themeToggle.addEventListener('click', () => {
    body.dataset.theme = body.dataset.theme === 'light' ? 'dark' : 'light';
    themeToggle.className = body.dataset.theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
});

// Animate Skills on Scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.skill-progress').forEach(bar => {
                bar.style.width = bar.style.width || '0%';
            });
        }
    });
});

document.querySelectorAll('.skill-card').forEach(card => observer.observe(card));

// Typing Animation Restart
function restartTyping() {
    const typingEls = document.querySelectorAll('.typing');
    typingEls.forEach(el => {
        el.style.animation = 'none';
        el.offsetHeight;
        el.style.animation = 'typing 3s steps(40, end), blink 0.75s infinite';
    });
}
