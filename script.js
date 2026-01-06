// Menu Mobile Toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuToggle.innerHTML = navMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Fechar menu ao clicar em um link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
}

// Slider de Depoimentos
const depoimentoCards = document.querySelectorAll('.depoimento-card');
const dots = document.querySelectorAll('.dot');
const prevButton = document.querySelector('.depoimento-prev');
const nextButton = document.querySelector('.depoimento-next');

let currentSlide = 0;
let slideInterval;

function showSlide(n) {
    // Esconde todos os slides
    depoimentoCards.forEach(card => {
        card.classList.remove('active');
    });
    
    // Remove a classe active de todos os dots
    dots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    // Atualiza o índice do slide atual
    currentSlide = (n + depoimentoCards.length) % depoimentoCards.length;
    
    // Mostra o slide atual
    depoimentoCards[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

// Inicializa o slider
if (depoimentoCards.length > 0) {
    showSlide(0);
    
    // Adiciona eventos aos botões de navegação
    if (prevButton) {
        prevButton.addEventListener('click', () => {
            showSlide(currentSlide - 1);
            resetSlideInterval();
        });
    }
    
    if (nextButton) {
        nextButton.addEventListener('click', () => {
            showSlide(currentSlide + 1);
            resetSlideInterval();
        });
    }
    
    // Adiciona eventos aos dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            resetSlideInterval();
        });
    });
    
    // Auto-avance dos slides
    function startSlideInterval() {
        slideInterval = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 5000);
    }
    
    function resetSlideInterval() {
        clearInterval(slideInterval);
        startSlideInterval();
    }
    
    startSlideInterval();
}

// Efeito de scroll suave para links âncora
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Header com efeito de scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 5px 20px rgba(74, 44, 26, 0.1)';
        header.style.padding = '10px 0';
    } else {
        header.style.boxShadow = '0 2px 20px rgba(74, 44, 26, 0.05)';
        header.style.padding = '15px 0';
    }
});

// Animação de entrada dos elementos ao rolar
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observar elementos para animação
document.addEventListener('DOMContentLoaded', function() {
    // Adiciona classe inicial para animação
    const sections = document.querySelectorAll('.section');
    const cards = document.querySelectorAll('.produto-card, .galeria-item, .stat');
    const sobreImagem = document.querySelector('.sobre-imagem');
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        observer.observe(section);
    });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        observer.observe(card);
    });
    
    if (sobreImagem) {
        sobreImagem.style.opacity = '0';
        sobreImagem.style.transform = 'translateX(20px)';
        sobreImagem.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(sobreImagem);
    }
    
    // Função para aplicar animação
    const animateIn = function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translate(0)';
            }
        });
    };
    
    const animationObserver = new IntersectionObserver(animateIn, observerOptions);
    
    sections.forEach(section => {
        animationObserver.observe(section);
    });
    
    cards.forEach(card => {
        animationObserver.observe(card);
    });
    
    if (sobreImagem) {
        animationObserver.observe(sobreImagem);
    }
    
    // Inicializa a animação do hero
    setTimeout(() => {
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }
    }, 300);
});

// Preenche automaticamente o ano no rodapé
document.addEventListener('DOMContentLoaded', function() {
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});