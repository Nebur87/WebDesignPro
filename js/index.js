/**
 * ARCHIVO PRINCIPAL DE JAVASCRIPT
 * Contiene funcionalidades comunes a todas las páginas
 * Autor: Estudiante
 * Fecha: 2024
 */

// Esperar a que el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    console.log('WebDesign Pro - JavaScript cargado correctamente');
    
    // Inicializar funcionalidades comunes
    initHamburgerMenu();
    initNavigation();
    initScrollEffects();
    loadNews();
});

/**
 * Inicializa el menú hamburguesa para móviles
 */
function initHamburgerMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!hamburger || !navMenu) return;
    
    // Crear overlay para cerrar menú al hacer clic fuera
    const overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    overlay.id = 'nav-overlay';
    document.body.appendChild(overlay);
    
    // Toggle del menú hamburguesa
    hamburger.addEventListener('click', function() {
        toggleMobileMenu();
    });
    
    // Cerrar menú al hacer clic en overlay
    overlay.addEventListener('click', function() {
        closeMobileMenu();
    });
    
    // Cerrar menú al hacer clic en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            closeMobileMenu();
        });
    });
    
    // Cerrar menú con tecla Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeMobileMenu();
        }
    });
    
    // Ajustar menú al cambiar tamaño de ventana
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            closeMobileMenu();
        }
    });
}

/**
 * Abre/cierra el menú móvil
 */
function toggleMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const overlay = document.getElementById('nav-overlay');
    
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    overlay.classList.toggle('active');
    
    // Prevenir scroll del body cuando el menú está abierto
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

/**
 * Cierra el menú móvil
 */
function closeMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const overlay = document.getElementById('nav-overlay');
    
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

/**
 * Inicializa la navegación y efectos del header
 */
function initNavigation() {
    const header = document.getElementById('header');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Efecto de scroll en el header
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = '#ffffff';
            header.style.backdropFilter = 'none';
        }
    });
    
    // Smooth scroll para enlaces internos
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Si es un enlace a una sección de la misma página
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(href);
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

/**
 * Inicializa efectos de scroll y animaciones
 */
function initScrollEffects() {
    // Observador para animaciones al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar elementos que necesitan animación
    const animatedElements = document.querySelectorAll('.service-card, .news-card, .about-content, .contact-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

/**
 * Datos de noticias de respaldo (para evitar problemas de CORS)
 */
const fallbackNews = {
    "noticias": [
        {
            "id": 1,
            "titulo": "Nuevas Tendencias en Diseño Web 2024",
            "extracto": "Descubre las últimas tendencias en diseño web que marcarán el año 2024. Desde colores vibrantes hasta animaciones sutiles.",
            "fecha": "2024-10-15",
            "imagen": "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=200&fit=crop&q=80",
            "enlace": "#",
            "categoria": "tendencias"
        },
        {
            "id": 2,
            "titulo": "La Importancia del SEO en E-commerce",
            "extracto": "Aprende cómo optimizar tu tienda online para mejorar su posicionamiento en buscadores y aumentar las ventas.",
            "fecha": "2024-10-08",
            "imagen": "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=200&fit=crop&q=80",
            "enlace": "#",
            "categoria": "seo"
        },
        {
            "id": 3,
            "titulo": "Aplicaciones Web Progresivas: El Futuro es Hoy",
            "extracto": "Las PWA están revolucionando la experiencia móvil. Conoce sus ventajas y cómo pueden beneficiar a tu negocio.",
            "fecha": "2024-09-30",
            "imagen": "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=200&fit=crop&q=80",
            "enlace": "#",
            "categoria": "tecnologia"
        },
        {
            "id": 4,
            "titulo": "Consejos para Mejorar la Velocidad de tu Web",
            "extracto": "La velocidad de carga es crucial para el éxito online. Te compartimos técnicas efectivas para optimizar tu sitio web.",
            "fecha": "2024-09-22",
            "imagen": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop&q=80",
            "enlace": "#",
            "categoria": "rendimiento"
        },
        {
            "id": 5,
            "titulo": "Diseño Responsive: Más Importante que Nunca",
            "extracto": "Con el aumento del tráfico móvil, tener un diseño adaptable es esencial. Exploramos las mejores prácticas actuales.",
            "fecha": "2024-09-15",
            "imagen": "https://images.unsplash.com/photo-1541462608143-67571c6738dd?w=400&h=200&fit=crop&q=80",
            "enlace": "#",
            "categoria": "diseño"
        },
        {
            "id": 6,
            "titulo": "Seguridad Web: Protege tu Sitio y tus Usuarios",
            "extracto": "La ciberseguridad es fundamental en el desarrollo web. Conoce las medidas básicas para mantener tu sitio seguro.",
            "fecha": "2024-09-10",
            "imagen": "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=200&fit=crop&q=80",
            "enlace": "#",
            "categoria": "seguridad"
        }
    ]
};

/**
 * Carga las noticias desde el archivo JSON o datos de respaldo
 */
function loadNews() {
    const newsContainer = document.getElementById('news-container');
    
    // Solo ejecutar si estamos en la página de inicio
    if (!newsContainer) return;
    
    // Simular una pequeña demora para mostrar el loading
    setTimeout(() => {
        // Intentar cargar desde archivo JSON primero
        fetch('data/noticias.json')
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json();
            })
            .then(data => {
                console.log('Noticias cargadas desde archivo JSON');
                displayNews(data.noticias);
            })
            .catch(error => {
                console.warn('No se pudo cargar noticias.json (probablemente por CORS), usando datos de respaldo:', error);
                // Usar datos de respaldo si hay error de CORS
                displayNews(fallbackNews.noticias);
            });
    }, 1000);
}

/**
 * Muestra las noticias en el contenedor
 * @param {Array} noticias - Array de objetos noticia
 */
function displayNews(noticias) {
    const newsContainer = document.getElementById('news-container');
    
    if (!noticias || noticias.length === 0) {
        newsContainer.innerHTML = '<p class="no-news">No hay noticias disponibles en este momento.</p>';
        return;
    }
    
    let newsHTML = '';
    
    noticias.forEach((noticia, index) => {
        // Obtener imagen de placeholder temática o usar imagen definida
        const imageUrl = getNewsImage(noticia);
        
        newsHTML += `
            <article class="news-card" style="animation-delay: ${(index + 1) * 0.1}s">
                <div class="news-image">
                    <img src="${imageUrl}" alt="${noticia.titulo}" 
                         loading="lazy"
                         onerror="handleImageError(this)"
                         style="width:100%; height:200px; object-fit:cover; border-radius: 8px 8px 0 0;">
                </div>
                <div class="news-content">
                    <div class="news-date">
                        <i class="fas fa-calendar"></i> ${formatDate(noticia.fecha)}
                    </div>
                    <h3 class="news-title">${noticia.titulo}</h3>
                    <p class="news-excerpt">${noticia.extracto}</p>
                    <a href="${noticia.enlace || '#'}" class="news-link" target="_blank">
                        Leer más <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </article>
        `;
    });
    
    newsContainer.innerHTML = newsHTML;
}

/**
 * Muestra un mensaje de error al cargar noticias
 */
function showNewsError() {
    const newsContainer = document.getElementById('news-container');
    newsContainer.innerHTML = `
        <div class="news-error">
            <i class="fas fa-exclamation-triangle"></i>
            <p>Error al cargar las noticias. Por favor, inténtalo más tarde.</p>
        </div>
    `;
}

/**
 * Obtiene la imagen apropiada para una noticia
 * @param {Object} noticia - Objeto noticia
 * @returns {string} URL de la imagen
 */
function getNewsImage(noticia) {
    // Si la noticia tiene una imagen específica, usarla
    if (noticia.imagen && !noticia.imagen.includes('img/noticia')) {
        return noticia.imagen;
    }
    
    // Mapear categorías a imágenes temáticas
    const imageMap = {
        'tendencias': 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=200&fit=crop&q=80',
        'seo': 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=200&fit=crop&q=80',
        'tecnologia': 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=200&fit=crop&q=80',
        'rendimiento': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop&q=80',
        'diseño': 'https://images.unsplash.com/photo-1541462608143-67571c6738dd?w=400&h=200&fit=crop&q=80',
        'seguridad': 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=200&fit=crop&q=80'
    };
    
    // Obtener imagen por categoría o usar imagen genérica
    const defaultImages = [
        'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=200&fit=crop&q=80',
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=200&fit=crop&q=80',
        'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=200&fit=crop&q=80',
        'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=400&h=200&fit=crop&q=80',
        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=200&fit=crop&q=80',
        'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&h=200&fit=crop&q=80'
    ];
    
    return imageMap[noticia.categoria] || defaultImages[noticia.id % defaultImages.length] || defaultImages[0];
}

/**
 * Formatea una fecha en formato español
 * @param {string} dateString - Fecha en formato ISO
 * @returns {string} Fecha formateada
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return date.toLocaleDateString('es-ES', options);
}

/**
 * Genera un color aleatorio para las imágenes placeholder
 * @returns {string} Color hexadecimal
 */
function getRandomColor() {
    const colors = ['#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#34495e'];
    return colors[Math.floor(Math.random() * colors.length)];
}

/**
 * Utilidad para mostrar notificaciones toast
 * @param {string} message - Mensaje a mostrar
 * @param {string} type - Tipo de notificación (success, error, info)
 */
function showToast(message, type = 'info') {
    // Crear elemento toast
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
        max-width: 300px;
        font-size: 14px;
        display: flex;
        align-items: center;
        gap: 10px;
    `;
    
    // Icono según el tipo
    const icon = type === 'success' ? 'fas fa-check-circle' : 
                 type === 'error' ? 'fas fa-exclamation-circle' : 
                 'fas fa-info-circle';
    
    toast.innerHTML = `<i class="${icon}"></i> ${message}`;
    
    document.body.appendChild(toast);
    
    // Animar entrada
    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(0)';
    }, 100);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

/**
 * Utilidad para validar email
 * @param {string} email - Email a validar
 * @returns {boolean} True si es válido
 */
function validateEmail(email) {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return emailRegex.test(email);
}

/**
 * Utilidad para sanitizar HTML
 * @param {string} str - String a sanitizar
 * @returns {string} String sanitizado
 */
function sanitizeHTML(str) {
    const temp = document.createElement('div');
    temp.textContent = str;
    return temp.innerHTML;
}

/**
 * Maneja errores de carga de imágenes
 * @param {HTMLImageElement} img - Elemento imagen que falló
 */
function handleImageError(img) {
    // Lista de imágenes de respaldo
    const fallbackImages = [
        'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=200&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=200&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=200&fit=crop&crop=center'
    ];
    
    // Evitar bucles infinitos
    if (img.getAttribute('data-fallback-attempt')) {
        // Si ya intentó con respaldo, usar color sólido
        img.style.backgroundColor = '#3498db';
        img.style.display = 'flex';
        img.style.alignItems = 'center';
        img.style.justifyContent = 'center';
        img.alt = 'Imagen no disponible';
        return;
    }
    
    // Marcar que ya intentó con respaldo
    img.setAttribute('data-fallback-attempt', 'true');
    
    // Usar primera imagen de respaldo
    img.src = fallbackImages[0];
}

// Exportar funciones globales (para compatibilidad con otros scripts)
window.WebDesignPro = {
    showToast,
    validateEmail,
    sanitizeHTML,
    formatDate,
    handleImageError,
    toggleMobileMenu,
    closeMobileMenu
};