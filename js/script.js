// Gallery Navigation
let currentGalleryPosition = 0;
const galleryTrack = document.querySelector('.gallery-track');
const galleryItems = document.querySelectorAll('.gallery-item');

function moveGallery(direction) {
    if (!galleryTrack || galleryItems.length === 0) return;

    const itemWidth = galleryItems[0].offsetWidth;
    const gap = 20;
    const moveDistance = itemWidth + gap;
    const maxPosition = -(galleryItems.length - 3) * moveDistance;

    currentGalleryPosition += direction * moveDistance;

    // Boundary checks
    if (currentGalleryPosition > 0) {
        currentGalleryPosition = 0;
    }
    if (currentGalleryPosition < maxPosition) {
        currentGalleryPosition = maxPosition;
    }

    galleryTrack.style.transform = `translateX(${currentGalleryPosition}px)`;
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Form submission handler
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Basic form validation
        const requiredFields = this.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                field.style.borderColor = '#ff6b35';
            } else {
                field.style.borderColor = '#ddd';
            }
        });

        if (isValid) {
            alert('Thank you for your request! We will contact you soon.');
            this.reset();
        } else {
            alert('Please fill in all required fields.');
        }
    });
}

// Button click handlers for "Get Your Free Estimate" buttons
document.querySelectorAll('.btn-primary').forEach(button => {
    button.addEventListener('click', function(e) {
        if (this.textContent.includes('Get Your Free Estimate') ||
            this.textContent.includes('Free Estimate')) {
            e.preventDefault();
            const contactSection = document.querySelector('.contact-section');
            if (contactSection) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = contactSection.offsetTop - navHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.background = '#1a1a1acc';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = '#1a1a1a';
        navbar.style.backdropFilter = 'none';
    }

    lastScroll = currentScroll;
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll(
        '.feature-card, .service-card, .gallery-item, .coverage-item'
    );

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Responsive gallery adjustment
function adjustGalleryForMobile() {
    const width = window.innerWidth;
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (width <= 768) {
        // Reset position on mobile
        currentGalleryPosition = 0;
        if (galleryTrack) {
            galleryTrack.style.transform = 'translateX(0)';
        }
    }
}

window.addEventListener('resize', adjustGalleryForMobile);
adjustGalleryForMobile();

// Phone number click tracking (for analytics)
document.querySelectorAll('[href^="tel:"]').forEach(link => {
    link.addEventListener('click', function() {
        console.log('Phone number clicked:', this.getAttribute('href'));
        // Add analytics tracking here if needed
    });
});
