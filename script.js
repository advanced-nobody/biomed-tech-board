document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initScrollReveal();
    initNavbar();
    initParallax();
    initPageTransitions();
    initSmoothScroll();
    initStatsCounter();
});

function initParticles() {
    const container = document.getElementById('particles-container');
    if (!container) return;

    const particleCount = 30;
    const colors = ['#00d4ff', '#00ffcc', '#0ff0fc'];

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 6 + 2;
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            background: ${color};
            animation-duration: ${Math.random() * 20 + 15}s;
            animation-delay: ${Math.random() * -20}s;
        `;
        
        container.appendChild(particle);
    }
}

function initScrollReveal() {
    const elements = document.querySelectorAll('.scroll-reveal');
    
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

function initNavbar() {
    const nav = document.querySelector('nav');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    links.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        links.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }
}

function initParallax() {
    const heroShapes = document.querySelectorAll('.hero-shape');
    const blobs = document.querySelectorAll('.floating-blob');
    
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                
                heroShapes.forEach((shape, index) => {
                    const speed = 0.1 + (index * 0.05);
                    shape.style.transform = `translateY(${scrollY * speed}px) rotate(${scrollY * 0.02}deg)`;
                });
                
                blobs.forEach((blob, index) => {
                    const speed = 0.05 + (index * 0.02);
                    blob.style.transform = `translateY(${scrollY * speed}px)`;
                });
                
                ticking = false;
            });
            
            ticking = true;
        }
    });

    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth - 0.5;
        const mouseY = e.clientY / window.innerHeight - 0.5;
        
        heroShapes.forEach((shape, index) => {
            const moveX = mouseX * (20 + index * 10);
            const moveY = mouseY * (20 + index * 10);
            shape.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    });
}

function initPageTransitions() {
    const overlay = document.querySelector('.page-transition-overlay');
    const links = document.querySelectorAll('a[href$=".html"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            if (href.startsWith('http') || href.startsWith('//')) return;
            
            e.preventDefault();
            
            document.body.classList.add('page-transitioning');
            if (overlay) {
                overlay.classList.add('active');
            }
            
            setTimeout(() => {
                window.location.href = href;
            }, 400);
        });
    });

    window.addEventListener('pageshow', (e) => {
        if (e.persisted) {
            document.body.classList.remove('page-transitioning');
            if (overlay) {
                overlay.classList.remove('active');
            }
        }
    });

    setTimeout(() => {
        document.body.style.opacity = '1';
        if (overlay) {
            overlay.classList.remove('active');
        }
    }, 100);
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

const cards = document.querySelectorAll('.tech-card');
cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

const tableRows = document.querySelectorAll('.comparison-table tbody tr');
tableRows.forEach((row, index) => {
    row.style.animationDelay = `${index * 0.1}s`;
});

window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    const animatedStats = new Set();

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animatedStats.has(entry.target)) {
                animatedStats.add(entry.target);
                const target = parseFloat(entry.target.getAttribute('data-target'));
                animateStatNumber(entry.target, target);
            }
        });
    }, {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    });

    statNumbers.forEach(stat => {
        observer.observe(stat);
    });
}

function animateStatNumber(element, target) {
    const duration = 2000; // 2 seconds
    const startTime = performance.now();
    const startValue = 0;
    const isDecimal = target % 1 !== 0;
    const decimals = isDecimal ? 1 : 0;

    function formatNumber(num) {
        if (isDecimal) {
            return num.toFixed(decimals);
        } else {
            return Math.floor(num).toLocaleString('en-US');
        }
    }

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function (ease-out)
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentValue = startValue + (target - startValue) * easeOut;
        
        element.textContent = formatNumber(currentValue);
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            // Ensure final value is set correctly
            element.textContent = formatNumber(target);
        }
    }

    requestAnimationFrame(update);
}
