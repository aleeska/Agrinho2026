// ==================== MENU TOGGLE ==================== //
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ==================== SMOOTH SCROLL ==================== //
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        navLinks.classList.remove('active');
    }
}

// ==================== INTERSECTION OBSERVER ==================== //
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideUp 0.6s ease forwards';
        }
    });
}, observerOptions);

// Observar cards e elementos
document.querySelectorAll('.card, .maquina-card, .beneficio-item, .numero-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ==================== FORM SUBMISSION ==================== //
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const nome = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        
        // Feedback visual
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '✓ Mensagem Enviada!';
        submitBtn.style.background = 'linear-gradient(135deg, #4caf50, #66bb6a)';
        
        // Limpar formulário
        contactForm.reset();
        
        // Restaurar botão após 3 segundos
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = '';
        }, 3000);
        
        // Log da mensagem
        console.log(`Mensagem recebida de ${nome} (${email})`);
    });
}

// ==================== NAVBAR ATIVA AO SCROLL ==================== //
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
    }
});

// ==================== EFEITOS PARALLAX ==================== //
window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        hero.style.backgroundPosition = `0 ${scrollPosition * 0.5}px`;
    }
});

// ==================== CONTADOR ANIMADO ==================== //
function animateCounter(element, target, duration = 2000) {
    let currentValue = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        currentValue += increment;
        if (currentValue >= target) {
            currentValue = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(currentValue);
    }, 16);
}

// Observador para contar números quando visíveis
const numberObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.counted) {
            entry.target.dataset.counted = 'true';
            const text = entry.target.textContent;
            const number = parseInt(text.replace(/\D/g, ''));
            animateCounter(entry.target, number);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.numero-card h3').forEach(el => {
    numberObserver.observe(el);
});

// ==================== RIPPLE EFFECT NOS BOTÕES ==================== //
const buttons = document.querySelectorAll('.cta-btn, .submit-btn');

buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// ==================== DARK MODE TOGGLE (Opcional) ==================== //
function initDarkModeToggle() {
    // Aqui você pode adicionar um toggle para dark mode
    // Este é um placeholder para funcionalidade futura
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    
    if (prefersDark.matches) {
        console.log('Usuário prefere tema escuro');
    }
}

initDarkModeToggle();

// ==================== LOADING ANIMATION ==================== //
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ==================== KEYBOARD NAVIGATION ==================== //
document.addEventListener('keydown', (e) => {
    // Navegar entre links com Tab
    if (e.key === 'Escape') {
        navLinks.classList.remove('active');
    }
});

// ==================== PERFORMANCE: LAZY LOADING ==================== //
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==================== VALIDAÇÃO DE FORMULÁRIO ==================== //
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Adicionar validação em tempo real ao formulário
const emailInput = contactForm?.querySelector('input[type="email"]');
if (emailInput) {
    emailInput.addEventListener('blur', () => {
        if (emailInput.value && !validateEmail(emailInput.value)) {
            emailInput.style.borderColor = '#d32f2f';
        } else {
            emailInput.style.borderColor = '#1b5e20';
        }
    });
}

// ==================== LOG INICIAL ==================== //
console.log('%c🌱 Bem-vindo ao Agro Forte!', 'color: #1b5e20; font-size: 16px; font-weight: bold;');
console.log('%cFuturo Sustentável • Produção • Inovação', 'color: #2e7d32; font-size: 12px;');
