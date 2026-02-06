// PrajWare IT Solutions - Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // Navbar scroll effect
    const navbar = document.getElementById('mainNav');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loading');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all animated elements
    document.querySelectorAll('.animate__animated').forEach(el => {
        observer.observe(el);
    });

    // Form submission handler
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            
            // Show success message
            alert('Thank you for your interest! We will contact you soon.');
            
            // Reset form
            contactForm.reset();
        });
    }

    // Add hover effect to cards
    const cards = document.querySelectorAll('.feature-card, .ecosystem-card, .metric-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.hero-section');
        if (parallax) {
            parallax.style.transform = 'translateY(' + (scrolled * 0.5) + 'px)';
        }
    });

    
    // ==========================================
    // FUNCTION 2: COUNTER ANIMATION
    // ==========================================
    // REPLACE the animateCounter function (around line 89-106)

    function animateCounter(element, target, duration) {
        let start = 0;
        const suffix = element.textContent.includes('%') ? '%' : 
                    element.textContent.includes('+') ? '+' : '';
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target + suffix;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start) + suffix;
            }
        }, 16); 
    }

    
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                animateCounter(counter, target, 2000);
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.metric-number').forEach(counter => {
        counterObserver.observe(counter);
    }); 


    // Mobile menu close on link click
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 992 && navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        });
    });

    // Add loading class to elements
    setTimeout(() => {
        document.querySelectorAll('.animate__animated').forEach(el => {
            el.classList.add('loading');
        });
    }, 100);

    
    // ==========================================
    // FUNCTION 1: PRODUCT TAB IMAGE SWITCHING
    // ==========================================
    // REPLACE the existing product tab code (around line 139-152)

    const productTabs = document.querySelectorAll('.product-tab');
    const productImage = document.querySelector('.product-device img');

    const productImages = {
        'invoice': 'images/laptop-phone.png',
        'payroll': 'images/payroll-mockup.png',
        'purchase': 'images/purchase-mockup.png',
        'tasks': 'images/tasks-mockup.png'
    };

    productTabs.forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            productTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            const productType = this.textContent.trim().toLowerCase();
            
            if (productImage && productImages[productType]) {
                productImage.style.opacity = '0';
                productImage.style.transform = 'scale(0.95)';
                
                setTimeout(() => {
                    productImage.src = productImages[productType];
                    productImage.style.opacity = '1';
                    productImage.style.transform = 'scale(1)';
                }, 300);
            }
        });
    });


    // Lazy loading for images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // Add animation to solution items
    const solutionItems = document.querySelectorAll('.solution-item');
    const solutionImage = document.getElementById('solutionImage');
    
    // Image mapping for different solutions
    const solutionImages = {
        'restaurant': 'images/solution-restaurant.svg',
        'payroll': 'images/solution-payroll.svg',
        'tasks': 'images/solution-tasks.svg',
        'invoice': 'images/solution-invoice.svg',
        'automation': 'images/solution-automation.svg'
    };
    
    solutionItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        
        // Add click handler for interactive image switching
        item.addEventListener('click', function() {
            // Remove active class from all items
            solutionItems.forEach(i => i.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Get solution type from data attribute
            const solutionType = this.getAttribute('data-solution');
            
            // Change image with fade effect
            if (solutionImage && solutionImages[solutionType]) {
                solutionImage.style.opacity = '0';
                
                setTimeout(() => {
                    solutionImage.src = solutionImages[solutionType];
                    solutionImage.style.opacity = '1';
                }, 300);
            }
        });
    });

    // Fade in hero section
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    
    if (heroTitle && heroSubtitle) {
        setTimeout(() => {
            heroTitle.style.opacity = '0';
            heroSubtitle.style.opacity = '0';
            heroTitle.style.transform = 'translateY(20px)';
            heroSubtitle.style.transform = 'translateY(20px)';
            heroTitle.style.transition = 'all 0.8s ease';
            heroSubtitle.style.transition = 'all 0.8s ease';
            
            setTimeout(() => {
                heroTitle.style.opacity = '1';
                heroTitle.style.transform = 'translateY(0)';
                
                setTimeout(() => {
                    heroSubtitle.style.opacity = '1';
                    heroSubtitle.style.transform = 'translateY(0)';
                }, 300);
            }, 100);
        }, 100);
    }

    console.log('PrajWare IT Solutions - Website Loaded Successfully!');
});

// Preloader (if needed)
window.addEventListener('load', function() {
    document.body.classList.add('loaded'); 
}); 