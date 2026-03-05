/* ====================================================
   CHAJOY — Global Scripts
   ==================================================== */

// --- THEME ---
function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById("themeBtn");
    body.classList.toggle("dark-mode");
    const isDark = body.classList.contains("dark-mode");
    if (btn) btn.textContent = isDark ? "☀️ LIGHT" : "🌙 DARK";
    localStorage.setItem("theme", isDark ? "dark" : "light");
}

function applySavedTheme() {
    const saved = localStorage.getItem("theme");
    const btn = document.getElementById("themeBtn");
    if (saved === "dark") {
        document.body.classList.add("dark-mode");
        if (btn) btn.textContent = "☀️ LIGHT";
    }
}

// --- HAMBURGER ---
function initHamburger() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (!hamburger || !navLinks) return;
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        navLinks.classList.toggle('open');
    });
}

// --- SCROLL REVEAL ---
function initReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('visible'), i * 80);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// --- LOCATION STATUS ---
function updateLocationStatus() {
    function toMins(h, m) { return h * 60 + m; }
    const now = new Date();
    const dhaka = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Dhaka" }));
    const cur = dhaka.getHours() * 60 + dhaka.getMinutes();

    const baddaEl = document.getElementById("baddaStatus");
    if (baddaEl) {
        const isOpen = cur >= toMins(10, 0) && cur < toMins(23, 0);
        baddaEl.textContent = isOpen ? "OPEN NOW" : "CLOSED";
        baddaEl.className = "status-badge " + (isOpen ? "open" : "closed");
    }

    const mirpurEl = document.getElementById("mirpurStatus");
    if (mirpurEl) {
        const isOpen = cur >= toMins(11, 0) && cur < toMins(22, 0);
        mirpurEl.textContent = isOpen ? "OPEN NOW" : "CLOSED";
        mirpurEl.className = "status-badge " + (isOpen ? "open" : "closed");
    }
}

// --- MENU FILTER ---
function initMenuFilter() {
    const btns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.menu-card[data-tags]');
    if (!btns.length) return;

    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            cards.forEach(card => {
                const tags = card.dataset.tags || '';
                if (filter === 'all' || tags.includes(filter)) {
                    card.style.display = '';
                    card.style.animation = 'fadeSlideUp 0.4s ease both';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// --- QUIZ ---
const quizData = [
    {
        question: "What's your current mood? 🤔",
        options: [
            { label: "🍓 Sweet & fruity", value: "fruity" },
            { label: "🍫 Rich & indulgent", value: "rich" },
            { label: "🧊 Cool & refreshing", value: "refreshing" },
            { label: "🍵 Warm & cozy", value: "cozy" }
        ]
    },
    {
        question: "Pick your ideal texture:",
        options: [
            { label: "🍨 Creamy & smooth", value: "creamy" },
            { label: "🧋 Chewy pearls", value: "chewy" },
            { label: "🫧 Light & fizzy", value: "light" },
            { label: "🍦 Airy soft serve", value: "soft" }
        ]
    },
    {
        question: "Choose your vibe:",
        options: [
            { label: "☀️ Fun & playful", value: "playful" },
            { label: "🌙 Calm & relaxed", value: "calm" },
            { label: "🎉 Celebratory", value: "celebratory" },
            { label: "💪 Energy boost", value: "energy" }
        ]
    }
];

const quizResults = {
    fruity: { name: "Blueberry Fruit Tea", emoji: "🫐", desc: "Bright, tangy, and naturally sweet — just like your energy!" },
    rich: { name: "Brown Sugar Boba Sundae", emoji: "🍮", desc: "Deep, caramel-like warmth with chewy boba magic." },
    refreshing: { name: "Lychee Fruit Tea", emoji: "🍈", desc: "Delicate, floral, and perfectly chilled." },
    cozy: { name: "Taro Milk Tea", emoji: "💜", desc: "Velvety, earthy taro that feels like a hug in a cup." },
    creamy: { name: "Strawberry Sundae", emoji: "🍓", desc: "Luscious vanilla base with real strawberry drizzle." },
    chewy: { name: "Brown Sugar Boba Sundae", emoji: "🍮", desc: "Warm chewy pearls meet cold creamy bliss." },
    soft: { name: "Strawberry Sundae", emoji: "🍓", desc: "Light, dreamy, and undeniably delicious." },
    default: { name: "Captain's Special", emoji: "🐧", desc: "Our mascot's personal favorite — a secret delight!" }
};

let quizAnswers = [];
let currentQ = 0;

function initQuiz() {
    const quizEl = document.getElementById('quiz');
    if (!quizEl) return;
    renderQuiz();
}

function renderQuiz() {
    const quizEl = document.getElementById('quiz');
    if (!quizEl) return;

    if (currentQ >= quizData.length) {
        showResult();
        return;
    }

    const q = quizData[currentQ];
    const progress = quizData.map((_, i) =>
        `<div class="quiz-progress-dot ${i <= currentQ ? 'active' : ''}"></div>`
    ).join('');

    quizEl.innerHTML = `
        <div class="quiz-progress">${progress}</div>
        <div class="quiz-question">${q.question}</div>
        <div class="quiz-options">
            ${q.options.map(opt => `
                <button class="quiz-option" onclick="selectAnswer('${opt.value}')">${opt.label}</button>
            `).join('')}
        </div>
    `;
}

function selectAnswer(value) {
    quizAnswers.push(value);
    currentQ++;
    setTimeout(renderQuiz, 200);
}

function showResult() {
    const quizEl = document.getElementById('quiz');
    const key = quizAnswers[0] || 'default';
    const result = quizResults[key] || quizResults.default;

    quizEl.innerHTML = `
        <div class="quiz-result" style="display:block; text-align:center;">
            <span class="result-emoji">${result.emoji}</span>
            <h3>Your Perfect Match:</h3>
            <h2 style="font-family:'Fraunces',serif; font-size:2rem; color:#1a1a1a; margin-bottom:8px;">${result.name}</h2>
            <p style="color:#4a4a4a; margin-bottom:24px;">${result.desc}</p>
            <div class="coupon-badge">🎉 Show this for 10% OFF your first order!</div>
            <br><br>
            <button onclick="restartQuiz()" style="background:transparent; border:1.5px solid rgba(0,0,0,0.2); padding:9px 22px; border-radius:50px; cursor:pointer; font-weight:600; font-size:0.85rem; font-family:'Plus Jakarta Sans',sans-serif; color:#4a4a4a;">Try Again ↺</button>
        </div>
    `;
}

function restartQuiz() {
    quizAnswers = [];
    currentQ = 0;
    renderQuiz();
}

// --- COUNTER ANIMATION ---
function animateCounters() {
    document.querySelectorAll('[data-count]').forEach(el => {
        const target = parseInt(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        let current = 0;
        const step = Math.ceil(target / 60);
        const timer = setInterval(() => {
            current = Math.min(current + step, target);
            el.textContent = current + suffix;
            if (current >= target) clearInterval(timer);
        }, 25);
    });
}

// --- HERO PARALLAX ---
function initParallax() {
    const heroBg = document.querySelector('.hero-bg');
    if (!heroBg) return;
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        heroBg.style.transform = `scale(1.05) translateY(${scrolled * 0.3}px)`;
    }, { passive: true });
}

// --- INIT ---
document.addEventListener("DOMContentLoaded", () => {
    applySavedTheme();
    initHamburger();
    initReveal();
    initMenuFilter();
    updateLocationStatus();
    setInterval(updateLocationStatus, 60000);
    initQuiz();
    initParallax();

    // Animate counters when stats bar comes into view
    const statsBar = document.querySelector('.stats-bar');
    if (statsBar) {
        const obs = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                animateCounters();
                obs.disconnect();
            }
        }, { threshold: 0.5 });
        obs.observe(statsBar);
    }

    // Hero parallax start
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
        setTimeout(() => { heroBg.style.transform = 'scale(1)'; }, 100);
    }
});
