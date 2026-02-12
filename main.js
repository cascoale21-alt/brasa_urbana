// Main JavaScript para Brasa Urbana

// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar cursor personalizado
    initCustomCursor();
    
    // Inicializar menú móvil
    initMobileMenu();
    
    // Inicializar video del hero
    initHeroVideo();
    
    // Inicializar contadores dinámicos
    initDynamicCounters();
    
    // Inicializar carrusel de menú
    initMenuCarousel();
    
    // Scroll suave para enlaces de navegación
    initSmoothScroll();
});

// Cursor personalizado - efecto linterna
function initCustomCursor() {
    const cursor = document.querySelector('.cursor-light');
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    // Efecto al hacer hover en elementos interactivos
    const interactiveElements = document.querySelectorAll('a, button, .menu-item, .celebration-option, .table-option');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
            cursor.style.background = 'radial-gradient(circle, var(--color-primary) 0%, transparent 70%)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.background = 'radial-gradient(circle, var(--color-secondary) 0%, transparent 70%)';
        });
    });
}

// Menú móvil
function initMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.querySelector('.nav-menu');
    
    menuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuBtn.classList.toggle('active');
        
        // Animación de hamburguesa a X
        const spans = menuBtn.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
    
    // Cerrar menú al hacer clic en un enlace
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuBtn.classList.remove('active');
            
            const spans = menuBtn.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });
}

// Video del hero con controles de volumen
function initHeroVideo() {
    const video = document.querySelector('.hero-video');
    const volumeBtn = document.getElementById('volumeBtn');
    const volumeSlider = document.getElementById('volumeSlider');
    const volumeIcon = volumeBtn.querySelector('.volume-icon');
    
    // Control de volumen con slider
    volumeSlider.addEventListener('input', (e) => {
        const volume = e.target.value / 100;
        video.volume = volume;
        
        // Cambiar icono según el volumen
        if (volume === 0) {
            volumeIcon.innerHTML = '<path d="M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z"/>';
        } else {
            volumeIcon.innerHTML = '<path d="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z"/>';
        }
    });
    
    // Botón de mute/unmute
    volumeBtn.addEventListener('click', () => {
        if (video.volume > 0) {
            video.volume = 0;
            volumeSlider.value = 0;
            volumeIcon.innerHTML = '<path d="M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.52L15,18.73L19,20L20.73,18.27L5.27,3M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z"/>';
        } else {
            video.volume = 0.5;
            volumeSlider.value = 50;
            volumeIcon.innerHTML = '<path d="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z"/>';
        }
    });
}

// Contadores dinámicos
function initDynamicCounters() {
    const viewersCount = document.getElementById('viewers-count');
    const tablesCount = document.getElementById('tables-count');
    
    // Simular personas viendo el menú (entre 25-50)
    let currentViewers = 42;
    setInterval(() => {
        const change = Math.random() > 0.5 ? 1 : -1;
        const newCount = Math.max(25, Math.min(50, currentViewers + change));
        
        if (newCount !== currentViewers) {
            currentViewers = newCount;
            animateCounter(viewersCount, currentViewers);
        }
    }, 3000);
    
    // Simular mesas disponibles (entre 0-5)
    let currentTables = 3;
    setInterval(() => {
        const change = Math.random() > 0.7 ? -1 : (Math.random() > 0.5 ? 1 : 0);
        const newCount = Math.max(0, Math.min(5, currentTables + change));
        
        if (newCount !== currentTables) {
            currentTables = newCount;
            animateCounter(tablesCount, currentTables);
        }
    }, 5000);
    
    // Animación suave para contadores
    function animateCounter(element, newValue) {
        const current = parseInt(element.textContent);
        const difference = newValue - current;
        const step = difference > 0 ? 1 : -1;
        let temp = current;
        
        const interval = setInterval(() => {
            temp += step;
            element.textContent = temp;
            
            if (temp === newValue) {
                clearInterval(interval);
            }
        }, 50);
    }
}

// Carrusel de menú horizontal
function initMenuCarousel() {
    const carouselTrack = document.getElementById('carouselTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    // Datos de ejemplo para el menú
    const menuItems = [
        {
            id: 1,
            title: "Tomahawk Prime",
            description: "Corte premium 45 días maduración",
            price: "€89",
            image: "assets/images/menu-plate-1.jpg"
        },
        {
            id: 2,
            title: "Costilla de Buey",
            description: "Cocción lenta 8 horas al carbón",
            price: "€65",
            image: "assets/images/menu-plate-2.jpg"
        },
        {
            id: 3,
            title: "Solomillo Wagyu",
            description: "Máxima marmoleo A5",
            price: "€125",
            image: "assets/images/menu-plate-3.jpg"
        },
        {
            id: 4,
            title: "Chuleta de Cordero",
            description: "Hierbas provenzales y romero",
            price: "€55",
            image: "assets/images/menu-plate-4.jpg"
        },
        {
            id: 5,
            title: "Parrillada Urbana",
            description: "Selección de los mejores cortes",
            price: "€145",
            image: "assets/images/menu-plate-1.jpg"
        }
    ];
    
    // Generar elementos del menú
    menuItems.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item heat-glow';
        menuItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="menu-item-image" loading="lazy">
            <div class="menu-item-content">
                <h3 class="menu-item-title">${item.title}</h3>
                <p class="menu-item-description">${item.description}</p>
                <p class="menu-item-price">${item.price}</p>
            </div>
            <div class="menu-item-smoke smoke-effect"></div>
        `;
        carouselTrack.appendChild(menuItem);
    });
    
    // Variables para el carrusel
    let currentPosition = 0;
    const itemWidth = 300 + 32; // Ancho + gap
    const maxPosition = -(itemWidth * (menuItems.length - 3));
    
    // Función para mover el carrusel
    function moveCarousel(direction) {
        if (direction === 'next') {
            currentPosition = Math.max(currentPosition - itemWidth, maxPosition);
        } else {
            currentPosition = Math.min(currentPosition + itemWidth, 0);
        }
        
        carouselTrack.style.transform = `translateX(${currentPosition}px)`;
        
        // Actualizar estado de los botones
        prevBtn.disabled = currentPosition === 0;
        nextBtn.disabled = currentPosition === maxPosition;
    }
    
    // Event listeners para los botones
    prevBtn.addEventListener('click', () => moveCarousel('prev'));
    nextBtn.addEventListener('click', () => moveCarousel('next'));
    
    // Swipe para dispositivos táctiles
    let touchStartX = 0;
    let touchEndX = 0;
    
    carouselTrack.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    carouselTrack.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        
        if (touchStartX - touchEndX > swipeThreshold) {
            // Swipe izquierda
            moveCarousel('next');
        } else if (touchEndX - touchStartX > swipeThreshold) {
            // Swipe derecha
            moveCarousel('prev');
        }
    }
    
    // Efecto hover con chispas
    const menuItemsElements = document.querySelectorAll('.menu-item');
    menuItemsElements.forEach(item => {
        item.addEventListener('mouseenter', (e) => {
            createSparks(e.currentTarget);
        });
    });
    
    function createSparks(element) {
        const rect = element.getBoundingClientRect();
        const numSparks = 5;
        
        for (let i = 0; i < numSparks; i++) {
            const spark = document.createElement('div');
            spark.className = 'spark';
            
            // Posición aleatoria dentro del elemento
            const x = Math.random() * rect.width;
            const y = Math.random() * rect.height;
            
            // Dirección aleatoria
            const angle = Math.random() * Math.PI * 2;
            const distance = 50 + Math.random() * 100;
            const sparkX = Math.cos(angle) * distance;
            const sparkY = Math.sin(angle) * distance;
            
            spark.style.setProperty('--spark-x', `${sparkX}px`);
            spark.style.setProperty('--spark-y', `${sparkY}px`);
            spark.style.left = `${x}px`;
            spark.style.top = `${y}px`;
            
            element.appendChild(spark);
            
            // Remover después de la animación
            setTimeout(() => {
                spark.remove();
            }, 1500);
        }
    }
}

// Scroll suave
function initSmoothScroll() {
    const reservaBtn = document.getElementById('reservaBtn');
    
    reservaBtn.addEventListener('click', () => {
        document.getElementById('reservation').scrollIntoView({
            behavior: 'smooth'
        });
    });
}

// Optimización de imágenes lazy loading
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
});