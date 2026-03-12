// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    } else {
        navbar.style.boxShadow = 'none';
        navbar.style.background = 'rgba(255, 255, 255, 0.8)';
    }
});

// Mobile Burger Toggle
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('active_mobile');
    burger.classList.toggle('toggle');
});

// Review Slider Logic
const sliderTrack = document.getElementById('sliderTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
const totalSlides = 6; 

function updateSlider() {
    const cards = sliderTrack.querySelectorAll('.review-card-google');
    if (cards.length === 0) return;
    
    const isMobile = window.innerWidth <= 768;
    // On mobile: each card is 80% wide centered inside the container.
    // Scroll by the full container width so cards are always perfectly framed.
    const sliderContainer = sliderTrack.parentElement;
    const slideWidth = isMobile ? sliderContainer.offsetWidth : cards[0].offsetWidth + 24;
    sliderTrack.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
    
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

// Add click listeners to dots
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentSlide = index;
        updateSlider();
        resetAutoScroll();
    });
});

// Auto scroll logic
let autoScroll = setInterval(() => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
}, 3000);

// Reset auto scroll on manual interaction
function resetAutoScroll() {
    clearInterval(autoScroll);
    autoScroll = setInterval(() => {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlider();
    }, 3000);
}

if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlider();
        resetAutoScroll();
    });
}

if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateSlider();
        resetAutoScroll();
    });
}

// Add CSS for active_mobile toggle via JS (dynamic)
const style = document.createElement('style');
style.textContent = `
    @media (max-width: 768px) {
        .nav-links.active_mobile {
            display: flex !important;
            flex-direction: column;
            position: absolute;
            top: 80px;
            left: 0;
            width: 100%;
            background: white;
            padding: 2rem;
            box-shadow: 0 10px 20px rgba(0,0,0,0.1);
            animation: slideDown 0.3s ease-out forwards;
        }
        @keyframes slideDown {
            from { transform: translateY(-20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        .burger.toggle span:nth-child(1) { transform: rotate(-45deg) translate(-9px, 6px); }
        .burger.toggle span:nth-child(2) { opacity: 0; }
        .burger.toggle span:nth-child(3) { transform: rotate(45deg) translate(-8px, -6px); }
    }
`;
document.head.appendChild(style);

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const target = document.querySelector(targetId);
        if (target) {
            const offset = navbar.offsetHeight;
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = target.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            navLinks.classList.remove('active_mobile');
            burger.classList.remove('toggle');
        }
    });
});

// Form Submission Feedback
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = '<i class="ri-loader-4-line ri-spin"></i> Sending...';
        btn.disabled = true;

        setTimeout(() => {
            alert('Thank you! Your request has been sent. Our team will contact you shortly.');
            contactForm.reset();
            btn.innerHTML = originalText;
            btn.disabled = false;
        }, 1500);
    });
}

// Services Show More Logic
const showMoreBtn = document.getElementById('showMoreSvc');
const extraSvcs = document.querySelectorAll('.extra-svc');

if (showMoreBtn) {
    showMoreBtn.addEventListener('click', () => {
        const isHidden = extraSvcs.length > 0 && extraSvcs[0].style.display === 'none';
        
        extraSvcs.forEach((svc, index) => {
            if (isHidden) {
                svc.classList.add('reveal');
                svc.style.display = 'flex';
                // Add staggered delay for animation
                svc.style.animationDelay = `${(index % 11) * 0.1}s`;
            } else {
                svc.classList.remove('reveal');
                svc.style.display = 'none';
                svc.style.animationDelay = '0s';
            }
        });

        // Update Button Text and Icon
        if (isHidden) {
            showMoreBtn.innerHTML = 'Show Less <i class="ri-arrow-up-s-line"></i>';
        } else {
            showMoreBtn.innerHTML = 'Show More <i class="ri-arrow-down-s-line"></i>';
            const svcSection = document.getElementById('services');
            if (svcSection) svcSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// Number Counter Animation
const numbersSection = document.querySelector('.success-numbers');
const counters = document.querySelectorAll('.counter');
const floatCounters = document.querySelectorAll('.counter-float');

if (numbersSection) {
    let started = false;
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !started) {
            started = true;
            
            // Integer Counters (Services, Customers)
            counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16);
                
                let current = 0;
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.innerText = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCounter();
            });

            // Float Counters (Rating)
            floatCounters.forEach(counter => {
                const target = parseFloat(counter.getAttribute('data-target'));
                const duration = 2000;
                const increment = target / (duration / 16);
                
                let current = 0;
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.innerText = current.toFixed(2);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = target.toFixed(2);
                    }
                };
                updateCounter();
            });
        }
    }, { threshold: 0.2 });
    
    observer.observe(numbersSection);
}