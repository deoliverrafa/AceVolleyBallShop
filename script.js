// ===== ACE VOLLEYBALL SHOP - JavaScript =====

document.addEventListener('DOMContentLoaded', () => {
    // Inicializa todas as funcionalidades
    initScrollAnimations();
    initSmoothScroll();
    initHeaderScroll();
    initCart();
    initNewsletterForm();
    initProductHover();
});

// ===== ANIMAÇÕES DE SCROLL =====
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elementos para animar
    const animateElements = document.querySelectorAll(
        '.product-card, .feature-card, .contact-card, .stat-card, .about-feature, .section-header'
    );

    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        observer.observe(el);
    });

    // Adiciona estilo de animação
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
    `;
    document.head.appendChild(style);
}

// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== HEADER SCROLL EFFECT =====
function initHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Adiciona sombra quando rola
        if (currentScroll > 50) {
            header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
        } else {
            header.style.boxShadow = 'none';
        }

        // Esconde/mostra header ao rolar
        if (currentScroll > lastScroll && currentScroll > 300) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }

        lastScroll = currentScroll;
    });

    // Adiciona transição suave
    header.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
}

// ===== CARRINHO DE COMPRAS =====
function initCart() {
    let cartItems = [];
    const cartCountElement = document.querySelector('.cart-count');
    const addToCartButtons = document.querySelectorAll('.btn-add-cart');

    addToCartButtons.forEach((button, index) => {
        button.addEventListener('click', () => {
            // Pega informações do produto
            const productCard = button.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            const productPrice = productCard.querySelector('.price-current').textContent;

            // Adiciona ao carrinho
            cartItems.push({
                id: index,
                name: productName,
                price: productPrice
            });

            // Atualiza contador
            updateCartCount();
            
            // Feedback visual
            showAddedToCartFeedback(button);
            
            // Animação do ícone do carrinho
            animateCartIcon();
        });
    });

    function updateCartCount() {
        cartCountElement.textContent = cartItems.length;
        cartCountElement.style.transform = 'scale(1.3)';
        setTimeout(() => {
            cartCountElement.style.transform = 'scale(1)';
        }, 200);
    }

    function showAddedToCartFeedback(button) {
        const originalText = button.textContent;
        button.textContent = '✓ Adicionado!';
        button.style.background = '#10B981';
        button.style.color = 'white';
        button.style.borderColor = '#10B981';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
            button.style.color = '';
            button.style.borderColor = '';
        }, 2000);
    }

    function animateCartIcon() {
        const cartBtn = document.querySelector('.cart-btn');
        cartBtn.style.transform = 'scale(1.2) rotate(10deg)';
        setTimeout(() => {
            cartBtn.style.transform = 'scale(1) rotate(0deg)';
        }, 300);
    }

    // Click no carrinho
    document.querySelector('.cart-btn').addEventListener('click', () => {
        if (cartItems.length === 0) {
            showNotification('Seu carrinho está vazio!', 'info');
        } else {
            const total = cartItems.length;
            showNotification(`Você tem ${total} ${total === 1 ? 'item' : 'itens'} no carrinho!`, 'success');
        }
    });
}

// ===== FORMULÁRIO NEWSLETTER =====
function initNewsletterForm() {
    const form = document.querySelector('.cta-form');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = form.querySelector('input[type="email"]');
        const email = emailInput.value;

        if (email && isValidEmail(email)) {
            showNotification('🎉 Obrigado! Você receberá seu cupom de 10% em breve!', 'success');
            emailInput.value = '';
            
            // Animação de sucesso
            const button = form.querySelector('button');
            button.textContent = '✓ Enviado!';
            setTimeout(() => {
                button.textContent = 'Quero meu desconto!';
            }, 3000);
        } else {
            showNotification('Por favor, insira um e-mail válido.', 'error');
        }
    });

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
}

// ===== HOVER DOS PRODUTOS =====
function initProductHover() {
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Parallax suave nas imagens
            const img = card.querySelector('.img-main');
            if (img) {
                img.style.transform = 'scale(1.1)';
            }
        });

        card.addEventListener('mouseleave', () => {
            const img = card.querySelector('.img-main');
            if (img) {
                img.style.transform = 'scale(1)';
            }
        });

        // Efeito de brilho ao mover o mouse
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // Adiciona estilo do efeito de brilho
    const style = document.createElement('style');
    style.textContent = `
        .product-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: radial-gradient(
                600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
                rgba(255, 107, 53, 0.1),
                transparent 40%
            );
            pointer-events: none;
            opacity: 0;
            transition: opacity 0.3s;
            z-index: 1;
            border-radius: inherit;
        }
        
        .product-card:hover::before {
            opacity: 1;
        }
    `;
    document.head.appendChild(style);
}

// ===== SISTEMA DE NOTIFICAÇÕES =====
function showNotification(message, type = 'info') {
    // Remove notificação existente
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Cria nova notificação
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Estilos da notificação
    Object.assign(notification.style, {
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        padding: '16px 24px',
        borderRadius: '12px',
        color: 'white',
        fontWeight: '500',
        zIndex: '9999',
        transform: 'translateY(100px)',
        opacity: '0',
        transition: 'all 0.3s ease',
        maxWidth: '90%',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)'
    });

    // Cores por tipo
    const colors = {
        success: '#10B981',
        error: '#EF4444',
        info: '#3B82F6'
    };
    notification.style.background = colors[type] || colors.info;

    document.body.appendChild(notification);

    // Anima entrada
    requestAnimationFrame(() => {
        notification.style.transform = 'translateY(0)';
        notification.style.opacity = '1';
    });

    // Remove após 4 segundos
    setTimeout(() => {
        notification.style.transform = 'translateY(100px)';
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// ===== PARALLAX SUTIL NO HERO =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroImage = document.querySelector('.floating-ball');
    
    if (hero && heroImage && scrolled < window.innerHeight) {
        heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// ===== CONTADOR ANIMADO =====
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = counter.textContent;
        const numericValue = parseFloat(target.replace(/[^0-9.]/g, ''));
        const suffix = target.replace(/[0-9.]/g, '');
        
        if (!isNaN(numericValue)) {
            let current = 0;
            const increment = numericValue / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= numericValue) {
                    counter.textContent = target;
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current) + suffix;
                }
            }, 30);
        }
    });
}

// Inicia contadores quando a seção fica visível
const statsSection = document.querySelector('.about-stats');
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statsObserver.observe(statsSection);
}

// ===== LOADING SUAVE DAS IMAGENS =====
document.querySelectorAll('.product-image img').forEach(img => {
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.5s ease';
    
    if (img.complete) {
        img.style.opacity = '1';
    } else {
        img.addEventListener('load', () => {
            img.style.opacity = '1';
        });
    }
});

console.log('🏐 Ace Volleyball Shop - Landing Page Carregada!');

