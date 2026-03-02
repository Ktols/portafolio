// ===== Configuración inicial =====
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLanguage();
    initNavbar();
    initTypingEffect();
    initParticles();
    initScrollAnimations();
    initSkillBars();
    initCounters();
    initBackToTop();
    // initContactForm(); // Comentado: ahora se usa botón de WhatsApp
    initSmoothScroll();
});

// ===== Tema Oscuro/Claro =====
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    
    // Cargar tema guardado
    const savedTheme = localStorage.getItem('theme') || 'light';
    html.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('#themeToggle i');
    icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
}

// ===== Sistema de Idiomas =====
function initLanguage() {
    const langToggle = document.getElementById('langToggle');
    const langText = langToggle.querySelector('.lang-text');
    
    // Cargar idioma guardado o detectar idioma del navegador
    const savedLang = localStorage.getItem('language') || (navigator.language.startsWith('es') ? 'es' : 'en');
    changeLanguage(savedLang);
    
    langToggle.addEventListener('click', () => {
        const currentLang = document.documentElement.getAttribute('lang') || 'es';
        const newLang = currentLang === 'es' ? 'en' : 'es';
        changeLanguage(newLang);
    });
}

function changeLanguage(lang) {
    const html = document.documentElement;
    html.setAttribute('lang', lang);
    localStorage.setItem('language', lang);
    
    // Actualizar botón de idioma
    const langText = document.querySelector('.lang-text');
    langText.textContent = lang === 'es' ? 'EN' : 'ES';
    
    // Actualizar enlace de descarga de CV
    const cvLink = document.querySelector('a[download]');
    if (cvLink) {
        cvLink.href = lang === 'es' ? 'CV Emmanuel Salazar.pdf' : 'CV QA Lead - Emmanuel Salazar (English).pdf';
    }
    
    // Actualizar textos con data-i18n
    updateTexts(lang);
    
    // Actualizar typing effect con nuevo idioma
    updateTypingEffect(lang);
}

function updateTexts(lang) {
    const t = translations[lang];
    
    // Actualizar todos los elementos con data-i18n
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const keys = element.getAttribute('data-i18n').split('.');
        let value = t;
        
        for (const key of keys) {
            value = value[key];
        }
        
        if (value) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = value;
            } else {
                element.textContent = value;
            }
        }
    });
    
    // Actualizar contenido HTML específico (con HTML dentro)
    updateComplexContent(lang);
}

function updateComplexContent(lang) {
    const t = translations[lang];
    
    // Hero Section
    const greeting = document.querySelector('.greeting');
    const heroButton = document.querySelector('.hero-buttons .btn-primary span');
    const cvButton = document.querySelector('.hero-buttons .btn-secondary span');
    const scrollText = document.querySelector('.scroll-indicator span');
    
    if (greeting) greeting.textContent = t.hero.greeting;
    if (heroButton) heroButton.textContent = t.hero.cta;
    if (cvButton) cvButton.textContent = t.hero.downloadCV;
    if (scrollText) scrollText.textContent = t.hero.scroll;
    
    // About Section
    const aboutLead = document.querySelector('.about-text .lead');
    const aboutP1 = document.querySelector('.about-text p:nth-of-type(2)');
    const aboutP2 = document.querySelector('.about-text p:nth-of-type(3)');
    
    if (aboutLead) aboutLead.textContent = t.about.lead;
    if (aboutP1) aboutP1.textContent = t.about.paragraph1;
    if (aboutP2) aboutP2.textContent = t.about.paragraph2;
    
    // Stats
    const statLabels = document.querySelectorAll('.stat-label');
    if (statLabels[0]) statLabels[0].textContent = t.about.yearsExp;
    if (statLabels[1]) statLabels[1].textContent = t.about.certifications;
    if (statLabels[2]) statLabels[2].textContent = t.about.languages;
    
    // Experience Section
    updateExperienceSection(lang);
    
    // Skills Section  
    updateSkillsSection(lang);
    
    // Projects Section
    updateProjectsSection(lang);
    
    // Contact Section
    updateContactSection(lang);
    
    // Footer
    const footerText = document.querySelector('.footer-text');
    const footerCopyright = document.querySelector('.footer-copyright');
    
    if (footerText) {
        footerText.innerHTML = t.footer.designedBy + ' <span class="highlight">Emmanuel Salazar</span>';
    }
    if (footerCopyright) {
        footerCopyright.textContent = '© 2026 Emmanuel. ' + t.footer.rights;
    }
}

function updateExperienceSection(lang) {
    const t = translations[lang];
    
    // Encora
    const encoraTitle = document.querySelector('.timeline-item:nth-of-type(1) .timeline-title');
    const encoraCompany = document.querySelector('.timeline-item:nth-of-type(1) .timeline-company');
    const encoraDate = document.querySelector('.timeline-item:nth-of-type(1) .timeline-date');
    const encoraDesc = document.querySelector('.timeline-item:nth-of-type(1) .timeline-description');
    
    if (encoraTitle) encoraTitle.textContent = t.experience.encora.title;
    if (encoraCompany) encoraCompany.textContent = t.experience.encora.company;
    if (encoraDate) encoraDate.textContent = t.experience.encora.date.replace('Presente', t.experience.present);
    if (encoraDesc) {
        encoraDesc.innerHTML = `
            ${t.experience.encora.desc1}<br>
            ${t.experience.encora.desc2}<br>
            ${t.experience.encora.desc3}<br>
            ${t.experience.encora.desc4}
        `;
    }
    
    // Dynamic Devs
    const dynamicTitle = document.querySelector('.timeline-item:nth-of-type(2) .timeline-title');
    const dynamicCompany = document.querySelector('.timeline-item:nth-of-type(2) .timeline-company');
    const dynamicDate = document.querySelector('.timeline-item:nth-of-type(2) .timeline-date');
    const dynamicDesc = document.querySelector('.timeline-item:nth-of-type(2) .timeline-description');
    
    if (dynamicTitle) dynamicTitle.textContent = t.experience.dynamic.title;
    if (dynamicCompany) dynamicCompany.textContent = t.experience.dynamic.company;
    if (dynamicDate) dynamicDate.textContent = t.experience.dynamic.date;
    if (dynamicDesc) {
        dynamicDesc.innerHTML = `
            ${t.experience.dynamic.desc1}<br>
            ${t.experience.dynamic.desc2}<br>
            ${t.experience.dynamic.desc3}<br>
            ${t.experience.dynamic.desc4}<br>
            ${t.experience.dynamic.desc5}
        `;
    }
    
    // NTT DATA
    const nttTitle = document.querySelector('.timeline-item:nth-of-type(3) .timeline-title');
    const nttCompany = document.querySelector('.timeline-item:nth-of-type(3) .timeline-company');
    const nttDate = document.querySelector('.timeline-item:nth-of-type(3) .timeline-date');
    const nttDesc = document.querySelector('.timeline-item:nth-of-type(3) .timeline-description');
    
    if (nttTitle) nttTitle.textContent = t.experience.ntt.title;
    if (nttCompany) nttCompany.textContent = t.experience.ntt.company;
    if (nttDate) nttDate.textContent = t.experience.ntt.date;
    if (nttDesc) {
        nttDesc.innerHTML = `
            ${t.experience.ntt.desc1}<br>
            ${t.experience.ntt.desc2}<br>
            ${t.experience.ntt.desc3}<br>
            ${t.experience.ntt.desc4}
        `;
    }
    
    // EMDEIN
    const emdeinTitle = document.querySelector('.timeline-item:nth-of-type(4) .timeline-title');
    const emdeinCompany = document.querySelector('.timeline-item:nth-of-type(4) .timeline-company');
    const emdeinDate = document.querySelector('.timeline-item:nth-of-type(4) .timeline-date');
    const emdeinDesc = document.querySelector('.timeline-item:nth-of-type(4) .timeline-description');
    
    if (emdeinTitle) emdeinTitle.textContent = t.experience.emdein.title;
    if (emdeinCompany) emdeinCompany.textContent = t.experience.emdein.company;
    if (emdeinDate) emdeinDate.textContent = t.experience.emdein.date;
    if (emdeinDesc) {
        emdeinDesc.innerHTML = `
            ${t.experience.emdein.desc1}<br>
            ${t.experience.emdein.desc2}<br>
            ${t.experience.emdein.desc3}
        `;
    }
}

function updateSkillsSection(lang) {
    const t = translations[lang];
    
    const categoryTitles = document.querySelectorAll('.category-title');
    if (categoryTitles[0]) categoryTitles[0].childNodes[2].textContent = ' ' + t.skills.qaAutomation;
    if (categoryTitles[1]) categoryTitles[1].childNodes[2].textContent = ' ' + t.skills.fintech;
    if (categoryTitles[2]) categoryTitles[2].childNodes[2].textContent = ' ' + t.skills.devops;
    if (categoryTitles[3]) categoryTitles[3].childNodes[2].textContent = ' ' + t.skills.management;
}

function updateProjectsSection(lang) {
    const t = translations[lang];
    
    // Badges confidenciales
    const confBadges = document.querySelectorAll('.project-badge-confidential span:last-child');
    confBadges.forEach(badge => {
        badge.textContent = t.projects.confidential;
    });
    
    // DevSecOps
    const devSecOpsCategory = document.querySelector('.project-card:nth-of-type(1) .project-category');
    const devSecOpsTitle = document.querySelector('.project-card:nth-of-type(1) .project-title');
    const devSecOpsDesc = document.querySelector('.project-card:nth-of-type(1) .project-description');
    
    if (devSecOpsCategory) devSecOpsCategory.textContent = t.projects.devSecOps.category;
    if (devSecOpsTitle) devSecOpsTitle.textContent = t.projects.devSecOps.title;
    if (devSecOpsDesc) devSecOpsDesc.textContent = t.projects.devSecOps.description;
    
    // YumitPay
    const yumitCategory = document.querySelector('.project-card:nth-of-type(2) .project-category');
    const yumitTitle = document.querySelector('.project-card:nth-of-type(2) .project-title');
    const yumitDesc = document.querySelector('.project-card:nth-of-type(2) .project-description');
    
    if (yumitCategory) yumitCategory.textContent = t.projects.yumit.category;
    if (yumitTitle) yumitTitle.textContent = t.projects.yumit.title;
    if (yumitDesc) yumitDesc.textContent = t.projects.yumit.description;
    
    // Gepeto
    const gepetoCategory = document.querySelector('.project-card:nth-of-type(3) .project-category');
    const gepetoTitle = document.querySelector('.project-card:nth-of-type(3) .project-title');
    const gepetoDesc = document.querySelector('.project-card:nth-of-type(3) .project-description');
    
    if (gepetoCategory) gepetoCategory.textContent = t.projects.gepeto.category;
    if (gepetoTitle) gepetoTitle.textContent = t.projects.gepeto.title;
    if (gepetoDesc) gepetoDesc.textContent = t.projects.gepeto.description;
    
    // Mobile
    const mobileCategory = document.querySelector('.project-card:nth-of-type(4) .project-category');
    const mobileTitle = document.querySelector('.project-card:nth-of-type(4) .project-title');
    const mobileDesc = document.querySelector('.project-card:nth-of-type(4) .project-description');
    
    if (mobileCategory) mobileCategory.textContent = t.projects.mobile.category;
    if (mobileTitle) mobileTitle.textContent = t.projects.mobile.title;
    if (mobileDesc) mobileDesc.textContent = t.projects.mobile.description;
    
    // RESTful
    const restfulCategory = document.querySelector('.project-card:nth-of-type(5) .project-category');
    const restfulTitle = document.querySelector('.project-card:nth-of-type(5) .project-title');
    const restfulDesc = document.querySelector('.project-card:nth-of-type(5) .project-description');
    
    if (restfulCategory) restfulCategory.textContent = t.projects.restful.category;
    if (restfulTitle) restfulTitle.textContent = t.projects.restful.title;
    if (restfulDesc) restfulDesc.textContent = t.projects.restful.description;
}

function updateContactSection(lang) {
    const t = translations[lang];
    
    const contactSubtitle = document.querySelector('.contact-subtitle');
    const contactText = document.querySelector('.contact-text');
    const contactEmail = document.querySelector('.contact-item:nth-of-type(1) h4');
    const contactLinkedIn = document.querySelector('.contact-item:nth-of-type(2) h4');
    const contactLocation = document.querySelector('.contact-item:nth-of-type(3) h4');
    const contactLocationValue = document.querySelector('.contact-item:nth-of-type(3) p');
    const ctaText = document.querySelector('.contact-cta-text');
    const whatsappBtn = document.querySelector('.btn-whatsapp span');
    const responseTime = document.querySelector('.contact-note');
    
    if (contactSubtitle) contactSubtitle.textContent = t.contact.subtitle;
    if (contactText) contactText.textContent = t.contact.text;
    if (contactEmail) contactEmail.textContent = t.contact.email;
    if (contactLinkedIn) contactLinkedIn.textContent = t.contact.linkedin;
    if (contactLocation) contactLocation.textContent = t.contact.location;
    if (contactLocationValue) contactLocationValue.textContent = t.contact.locationValue;
    if (ctaText) ctaText.textContent = t.contact.ctaText;
    if (whatsappBtn) whatsappBtn.textContent = t.contact.whatsappBtn;
    if (responseTime) responseTime.textContent = t.contact.responseTime;
}

function updateTypingEffect(lang) {
    // Se recreará el efecto de tipeo con los nuevos textos
    const typingElement = document.getElementById('typingText');
    if (typingElement) {
        typingElement.textContent = '';
        // La función initTypingEffect se encargará de usar el idioma correcto
    }
}

// ===== Navbar =====
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        animateToggle();
    });
    
    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            
            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    });
    
    // Highlight active section
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(l => l.classList.remove('active'));
                if (navLink) navLink.classList.add('active');
            }
        });
    });
}

function animateToggle() {
    const spans = document.querySelectorAll('.nav-toggle span');
    const isActive = document.getElementById('navMenu').classList.contains('active');
    
    if (isActive) {
        spans[0].style.transform = 'rotate(45deg) translateY(10px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translateY(-10px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
}

// ===== Efecto de escritura =====
function initTypingEffect() {
    const typingText = document.getElementById('typingText');
    const lang = document.documentElement.getAttribute('lang') || 'es';
    
    const textsES = [
        'QA Lead | ISTQB® CTFL',
        'DevOps & DevSecOps Engineer',
        'Ingeniero de Sistemas Titulado',
        'Fintech & Blockchain Testing Specialist',
        'AI Testing Expert',
        'Test Automation Architect'
    ];
    
    const textsEN = [
        'QA Lead | ISTQB® CTFL',
        'DevOps & DevSecOps Engineer',
        'Certified Systems Engineer',
        'Fintech & Blockchain Testing Specialist',
        'AI Testing Expert',
        'Test Automation Architect'
    ];
    
    const texts = lang === 'es' ? textsES : textsEN;
    
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 150;
    
    function type() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            typingText.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typingText.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 150;
        }
        
        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            typingSpeed = 2000;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
        }
        
        setTimeout(type, typingSpeed);
    }
    
    type();
}

// ===== Partículas animadas =====
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 5 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = `rgba(102, 126, 234, ${Math.random() * 0.5})`;
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${Math.random() * 10 + 5}s infinite ease-in-out`;
        
        particlesContainer.appendChild(particle);
    }
    
    // Agregar animación CSS dinámicamente
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% {
                transform: translateY(0) translateX(0);
                opacity: 0.3;
            }
            25% {
                transform: translateY(-30px) translateX(20px);
                opacity: 1;
            }
            50% {
                transform: translateY(-60px) translateX(-10px);
                opacity: 0.5;
            }
            75% {
                transform: translateY(-30px) translateX(-20px);
                opacity: 0.8;
            }
        }
    `;
    document.head.appendChild(style);
}

// ===== Animaciones al hacer scroll =====
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Animar barras de habilidades cuando sean visibles
                if (entry.target.classList.contains('skill-category')) {
                    animateSkillBars(entry.target);
                }
                
                // Animar contadores cuando sean visibles
                if (entry.target.classList.contains('stat-item') && !entry.target.dataset.counted) {
                    const statNumber = entry.target.querySelector('.stat-number');
                    if (statNumber) {
                        animateCounter(statNumber);
                        entry.target.dataset.counted = 'true';
                    }
                }
            }
        });
    }, observerOptions);
    
    // Observar elementos
    document.querySelectorAll('.timeline-item, .project-card, .skill-category, .stat-item').forEach(el => {
        observer.observe(el);
    });
}

// ===== Barras de habilidades =====
function initSkillBars() {
    // Se animan cuando son visibles (ver initScrollAnimations)
}

function animateSkillBars(skillCategory) {
    const skillBars = skillCategory.querySelectorAll('.skill-progress');
    
    skillBars.forEach(bar => {
        const progress = bar.dataset.progress;
        setTimeout(() => {
            bar.style.width = progress + '%';
        }, 100);
    });
}

// ===== Contadores animados =====
function initCounters() {
    // Se animan cuando son visibles (ver initScrollAnimations)
}

function animateCounter(element) {
    const target = parseInt(element.dataset.target);
    const duration = 2000;
    const step = target / (duration / 16); // 60fps
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ===== Botón Volver Arriba =====
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== Formulario de contacto =====
// Comentado: Se reemplazó el formulario por un botón de WhatsApp
/*
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Obtener valores del formulario
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        // Aquí puedes agregar la lógica para enviar el formulario
        // Por ejemplo, usando fetch() para enviar a un servidor
        console.log('Formulario enviado:', formData);
        
        // Mostrar mensaje de éxito
        showNotification('¡Mensaje enviado con éxito! Te responderé pronto.', 'success');
        
        // Limpiar formulario
        form.reset();
    });
}
*/

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#f56565'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.5s ease, slideOutRight 0.5s ease 3s;
        font-weight: 600;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3500);
    
    // Agregar animaciones
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    if (!document.querySelector('style[data-notifications]')) {
        style.setAttribute('data-notifications', 'true');
        document.head.appendChild(style);
    }
}

// ===== Scroll suave =====
function initSmoothScroll() {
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
}

// ===== Parallax effect =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-background');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ===== Cursor personalizado (opcional) =====
function initCustomCursor() {
    const cursor = document.createElement('div');
    cursor.style.cssText = `
        width: 20px;
        height: 20px;
        border: 2px solid var(--primary-color);
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.2s ease;
    `;
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
    });
    
    document.querySelectorAll('a, button').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
        });
    });
}

// ===== Preloader (opcional) =====
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 1000);
    }
});

// ===== Easter Egg: Konami Code =====
let konamiCode = [];
const konamiSequence = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'b', 'a'
];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    document.body.style.animation = 'rainbow 2s infinite';
    showNotification('🎉 ¡Código Konami activado! 🎮', 'success');
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    setTimeout(() => {
        document.body.style.animation = '';
    }, 5000);
}

// ===== Lazy loading de imágenes =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===== Funciones de utilidad =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ===== Console Art =====
console.log(`
%c
╔═══════════════════════════════════════╗
║                                       ║
║   🚀 Emmanuel Salazar Portfolio 🚀   ║
║   QA Lead | DevOps & DevSecOps        ║
║   Ingeniero de Sistemas (UPC)         ║
║   ISTQB® CTFL Certified               ║
║                                       ║
║  Desarrollado con ❤️ y ☕           ║
║                                       ║
║  +9 años liderando QA & DevOps        ║
║  Fintech | Blockchain | IA Testing    ║
║  ¡Contáctame!                         ║
║                                       ║
╚═══════════════════════════════════════╝
`, 'color: #667eea; font-size: 14px; font-weight: bold;');

console.log('%c¿Te gusta explorar el código? ¡Me agradas! 👨‍💻', 'color: #764ba2; font-size: 16px; font-weight: bold;');
console.log('%c"Quality is not an act, it is a habit." - Aristotle', 'color: #f093fb; font-size: 12px; font-style: italic;');
console.log('%cPrueba presionar: ⬆️ ⬆️ ⬇️ ⬇️ ⬅️ ➡️ ⬅️ ➡️ B A', 'color: #f093fb; font-size: 12px;');
