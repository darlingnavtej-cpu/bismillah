// ===== DOM Elements =====
const heartsContainer = document.getElementById('hearts-container');
const starsContainer = document.getElementById('stars-container');
const typewriter = document.getElementById('typewriter');
const envelope = document.getElementById('envelope');
const yesBtn = document.getElementById('yes-btn');
const celebration = document.getElementById('celebration');

// ===== Typewriter Effect =====
const phrases = [
    "Captured My Heart",
    "Become My Everything",
    "Made Me Believe in Love",
    "Completed My Prayers"
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function typewriterEffect() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        typewriter.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
    } else {
        typewriter.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
    }
    
    if (!isDeleting && charIndex === currentPhrase.length) {
        typeSpeed = 2000; // Pause at end
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500;
    }
    
    setTimeout(typewriterEffect, typeSpeed);
}

// Start typewriter effect
setTimeout(typewriterEffect, 1500);

// ===== Floating Hearts =====
const heartEmojis = ['💕', '💗', '💖', '💝', '❤️', '🤍', '💜', '🌸'];

function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';
    heart.style.fontSize = (Math.random() * 1 + 1) + 'rem';
    
    heartsContainer.appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, 12000);
}

// Create hearts periodically
setInterval(createFloatingHeart, 800);

// Initial hearts
for (let i = 0; i < 8; i++) {
    setTimeout(createFloatingHeart, i * 300);
}

// ===== Stars Background =====
function createStars() {
    const numStars = 50;
    for (let i = 0; i < numStars; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 2 + 's';
        star.style.animationDuration = (Math.random() * 2 + 1) + 's';
        starsContainer.appendChild(star);
    }
}

createStars();

// ===== Scroll Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right').forEach(el => {
    scrollObserver.observe(el);
});

// ===== Quote Carousel =====
const quoteCards = document.querySelectorAll('.quote-card');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');
let currentQuote = 0;
let autoSlideInterval;

function showQuote(index) {
    quoteCards.forEach((card, i) => {
        card.classList.remove('active');
        dots[i].classList.remove('active');
        if (i === index) {
            card.classList.add('active');
            dots[i].classList.add('active');
        }
    });
}

function nextQuote() {
    currentQuote = (currentQuote + 1) % quoteCards.length;
    showQuote(currentQuote);
}

function prevQuote() {
    currentQuote = (currentQuote - 1 + quoteCards.length) % quoteCards.length;
    showQuote(currentQuote);
}

function startAutoSlide() {
    autoSlideInterval = setInterval(nextQuote, 5000);
}

function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
}

// Event listeners for carousel
nextBtn.addEventListener('click', () => {
    nextQuote();
    resetAutoSlide();
});

prevBtn.addEventListener('click', () => {
    prevQuote();
    resetAutoSlide();
});

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentQuote = index;
        showQuote(currentQuote);
        resetAutoSlide();
    });
});

// Start auto-slide
startAutoSlide();

// ===== Envelope Animation =====
envelope.addEventListener('click', () => {
    envelope.classList.toggle('opened');
});

// ===== Yes Button - Celebration =====
yesBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    
    // Show celebration
    celebration.classList.add('active');
    
    // Create celebration hearts
    createCelebrationHearts();
    
    // Play celebration sound (optional - uncomment if you add audio)
    // playSound();
});

function createCelebrationHearts() {
    const celebrationHeartsContainer = celebration.querySelector('.celebration-hearts');
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.bottom = '-50px';
            heart.style.fontSize = (Math.random() * 2 + 1.5) + 'rem';
            heart.style.animation = `floatUp ${Math.random() * 3 + 4}s ease-out forwards`;
            heart.style.animationDelay = Math.random() * 0.5 + 's';
            
            celebrationHeartsContainer.appendChild(heart);
        }, i * 100);
    }
}

// ===== Smooth Scroll for Navigation =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== Parallax Effect on Hero =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-content');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
        hero.style.opacity = 1 - (scrolled / 700);
    }
});

// ===== Add sparkle effect on reason cards =====
document.querySelectorAll('.reason-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        createSparkle(this);
    });
});

function createSparkle(element) {
    const sparkle = document.createElement('div');
    sparkle.innerHTML = '✨';
    sparkle.style.position = 'absolute';
    sparkle.style.fontSize = '1.5rem';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.top = Math.random() * 100 + '%';
    sparkle.style.left = Math.random() * 100 + '%';
    sparkle.style.animation = 'sparkleAnim 0.6s ease-out forwards';
    
    element.style.position = 'relative';
    element.appendChild(sparkle);
    
    setTimeout(() => sparkle.remove(), 600);
}

// Add sparkle animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkleAnim {
        0% { opacity: 1; transform: scale(0) rotate(0deg); }
        50% { opacity: 1; transform: scale(1.2) rotate(180deg); }
        100% { opacity: 0; transform: scale(0.5) rotate(360deg); }
    }
`;
document.head.appendChild(style);

// ===== Preloader Effect (Optional) =====
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// ===== Console Easter Egg =====
console.log('%c💕 Made with love for someone special 💕', 
    'color: #722f37; font-size: 20px; font-weight: bold;');
console.log('%c"And among His Signs is that He created for you mates from among yourselves..."', 
    'color: #d4a574; font-style: italic;');
