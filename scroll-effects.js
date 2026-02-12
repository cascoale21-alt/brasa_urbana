// Efectos de scroll para Brasa Urbana

class ScrollEffects {
    constructor() {
        this.init();
    }
    
    init() {
        // Inicializar cuando el DOM esté listo
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setupEffects());
        } else {
            this.setupEffects();
        }
    }
    
    setupEffects() {
        // Verificar si GSAP está disponible
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            this.setupGSAPEffects();
        } else {
            this.setupNativeEffects();
        }
        
        // Efectos de parallax
        this.setupParallax();
        
        // Efecto de quemado al scroll
        this.setupBurnEffect();
        
        // Observador de intersección para elementos
        this.setupIntersectionObserver();
    }
    
    setupGSAPEffects() {
        // Animación de texto hero
        gsap.from('.hero-title .line', {
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true
            },
            y: 100,
            opacity: 0,
            stagger: 0.2,
            ease: 'power2.out'
        });
        
        // Animación de botón CTA
        gsap.from('.cta-button', {
            scrollTrigger: {
                trigger: '.hero',
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: 'back.out(1.7)'
        });
        
        // Animación de tarjetas de social proof
        gsap.utils.toArray('.proof-card').forEach((card, i) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                delay: i * 0.1,
                ease: 'power2.out'
            });
        });
        
        // Animación de elementos del menú
        gsap.utils.toArray('.menu-item').forEach((item, i) => {
            gsap.from(item, {
                scrollTrigger: {
                    trigger: item,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                },
                x: i % 2 === 0 ? -100 : 100,
                opacity: 0,
                duration: 0.8,
                delay: i * 0.1,
                ease: 'power2.out'
            });
        });
        
        // Animación de pasos de reserva
        gsap.from('.booking-steps', {
            scrollTrigger: {
                trigger: '.booking-section',
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            scale: 0.9,
            opacity: 0,
            duration: 1,
            ease: 'power2.out'
        });
    }
    
    setupNativeEffects() {
        // Fallback para cuando GSAP no está disponible
        window.addEventListener('scroll', () => {
            this.handleNativeScroll();
        });
    }
    
    setupParallax() {
        const parallaxLayers = document.querySelectorAll('.parallax-layer');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            parallaxLayers.forEach((layer, index) => {
                const speed = 0.3 + (index * 0.1);
                const yPos = -(scrolled * speed);
                layer.style.transform = `translate3d(0, ${yPos}px, 0)`;
            });
        });
    }
    
    setupBurnEffect() {
        // Crear elementos de fuego para efecto al scroll
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const burnOverlay = document.createElement('div');
            burnOverlay.className = 'burn-overlay';
            burnOverlay.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: linear-gradient(45deg, 
                    transparent 30%, 
                    rgba(255, 69, 0, 0.1) 40%,
                    rgba(255, 215, 0, 0.05) 50%,
                    transparent 70%);
                pointer-events: none;
                opacity: 0;
                z-index: 1;
                transition: opacity 0.5s ease;
            `;
            section.appendChild(burnOverlay);
            
            // Observador de intersección para activar efecto
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        burnOverlay.style.opacity = '1';
                        setTimeout(() => {
                            burnOverlay.style.opacity = '0';
                        }, 1000);
                    }
                });
            }, { threshold: 0.3 });
            
            observer.observe(section);
        });
    }
    
    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Efecto específico para diferentes elementos
                    if (entry.target.classList.contains('proof-card')) {
                        this.animateCard(entry.target);
                    } else if (entry.target.classList.contains('menu-item')) {
                        this.animateMenuItem(entry.target);
                    }
                }
            });
        }, observerOptions);
        
        // Observar elementos
        const elementsToObserve = document.querySelectorAll(
            '.proof-card, .menu-item, .form-step, .info-column'
        );
        
        elementsToObserve.forEach(el => {
            el.classList.add('scroll-reveal');
            observer.observe(el);
        });
    }
    
    animateCard(card) {
        card.style.transform = 'translateY(20px)';
        card.style.opacity = '0';
        
        setTimeout(() => {
            card.style.transition = 'transform 0.6s ease, opacity 0.6s ease';
            card.style.transform = 'translateY(0)';
            card.style.opacity = '1';
        }, 100);
    }
    
    animateMenuItem(item) {
        item.style.transform = 'scale(0.9)';
        item.style.opacity = '0';
        
        setTimeout(() => {
            item.style.transition = 'transform 0.6s ease, opacity 0.6s ease';
            item.style.transform = 'scale(1)';
            item.style.opacity = '1';
        }, 150);
    }
    
    handleNativeScroll() {
        // Efectos nativos de scroll
        const scrollPosition = window.pageYOffset;
        const windowHeight = window.innerHeight;
        
        // Actualizar navegación
        this.updateNavigation(scrollPosition);
        
        // Efecto de opacidad en hero
        const hero = document.querySelector('.hero');
        if (hero) {
            const heroHeight = hero.offsetHeight;
            const opacity = 1 - (scrollPosition / heroHeight * 0.5);
            hero.style.opacity = Math.max(0.5, opacity);
        }
    }
    
    updateNavigation(scrollPosition) {
        const navbar = document.querySelector('.navbar');
        const heroHeight = document.querySelector('.hero').offsetHeight;
        
        if (scrollPosition > heroHeight * 0.1) {
            navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.9)';
            navbar.style.boxShadow = 'none';
        }
        
        // Resaltar enlace activo
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }
}

// Inicializar efectos de scroll
document.addEventListener('DOMContentLoaded', () => {
    new ScrollEffects();
});