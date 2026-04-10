// ============================================
// 1. GESTÃO DE DADOS (Arrays de Objetos)
// ============================================

// Dados para o Carrossel (Benefícios)
const benefitsData = [
    { title: "🧠 Memória", desc: "Melhora a capacidade de memorização e padrões." },
    { title: "🎯 Foco", desc: "Desenvolve concentração profunda e análise." },
    { title: "🤝 Social", desc: "Conecta pessoas de todas as idades e culturas." },
    { title: "⚡ Estratégia", desc: "Aprimora planejamento e tomada de decisão." },
    { title: "🎨 Criatividade", desc: "Estimula soluções originais e inovadoras." }
];

// Dados para a Galeria (Renderização Dinâmica)
const galleryData = [
    { icon: "📘", title: "Aberturas Clássicas", description: "Aprenda as principais aberturas como Italiana e Ruy Lopez." },
    { icon: "♟️", title: "Finais de Partida", description: "Técnicas essenciais para vencer no final do jogo." },
    { icon: "🧩", title: "Puzzles Diários", description: "Mais de 1000 desafios táticos organizados por nível." },
    { icon: "🎥", title: "Videoaulas", description: "Conteúdo exclusivo com grandes mestres." }
];

// Dados para o Acordeão (FAQ)
const faqData = [
    { question: "Preciso saber jogar xadrez para começar?", answer: "Não! Temos conteúdo do absoluto zero até níveis avançados." },
    { question: "A plataforma é gratuita?", answer: "Sim, possuimos uma camada gratuita com acesso a aulas e puzzles básicos." },
    { question: "Como funciona o modo alto contraste?", answer: "Clique no botão '🌓' no canto inferior direito. Tudo foi pensado para acessibilidade." },
    { question: "Posso usar no celular?", answer: "Sim! O site é 100% responsivo (mobile-first)." }
];

// ============================================
// 2. RENDERIZAÇÃO DINÂMICA
// ============================================

// Renderizar Carrossel
function renderBenefitsCarousel() {
    const track = document.getElementById('benefitsTrack');
    if (!track) return;
    
    track.innerHTML = benefitsData.map((item, index) => `
        <li class="carousel-card reveal" data-index="${index}">
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
        </li>
    `).join('');
}

// Renderizar Galeria (Grid)
function renderGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    if (!galleryGrid) return;
    
    galleryGrid.innerHTML = galleryData.map(item => `
        <article class="gallery-card reveal" role="article">
            <span class="gallery-icon" aria-hidden="true">${item.icon}</span>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
        </article>
    `).join('');
}

// Renderizar Acordeão (FAQ)
function renderAccordion() {
    const accordionContainer = document.getElementById('accordionFaq');
    if (!accordionContainer) return;
    
    accordionContainer.innerHTML = faqData.map((item, idx) => `
        <div class="accordion-item reveal" data-index="${idx}">
            <div class="accordion-header" role="button" tabindex="0" aria-expanded="false">
                <span>${item.question}</span>
                <span class="accordion-icon" aria-hidden="true">+</span>
            </div>
            <div class="accordion-content">
                <p>${item.answer}</p>
            </div>
        </div>
    `).join('');
    
    // Adicionar eventos aos acordeões
    document.querySelectorAll('.accordion-item').forEach(item => {
        const header = item.querySelector('.accordion-header');
        header.addEventListener('click', () => toggleAccordion(item));
        header.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') toggleAccordion(item);
        });
    });
}

function toggleAccordion(item) {
    const isActive = item.classList.contains('active');
    document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));
    if (!isActive) item.classList.add('active');
    
    // Atualizar ARIA
    const btn = item.querySelector('.accordion-header');
    btn.setAttribute('aria-expanded', !isActive);
}

// ============================================
// 3. CARROSSEL FUNCIONAL
// ============================================
let currentIndex = 0;
let track, cards, totalCards, nextBtn, prevBtn, indicators;

function initCarousel() {
    track = document.querySelector('.carousel-track');
    cards = document.querySelectorAll('.carousel-card');
    totalCards = cards.length;
    nextBtn = document.getElementById('nextBenefit');
    prevBtn = document.getElementById('prevBenefit');
    
    if (!track || totalCards === 0) return;
    
    // Criar indicadores dinamicamente
    const indicatorsContainer = document.getElementById('benefitsIndicators');
    indicatorsContainer.innerHTML = '';
    for (let i = 0; i < totalCards; i++) {
        const dot = document.createElement('div');
        dot.classList.add('indicator');
        dot.dataset.index = i;
        dot.addEventListener('click', () => goToSlide(i));
        indicatorsContainer.appendChild(dot);
    }
    indicators = document.querySelectorAll('.indicator');
    
    updateCarousel();
    
    if (nextBtn) nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % totalCards;
        updateCarousel();
    });
    
    if (prevBtn) prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + totalCards) % totalCards;
        updateCarousel();
    });
}

function updateCarousel() {
    const cardWidth = cards[0]?.offsetWidth + 16; // 16px gap
    track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    
    indicators.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
    });
}

// ============================================
// 4. SCROLL REVEAL (Animações)
// ============================================
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    
    reveals.forEach(el => observer.observe(el));
}

// ============================================
// 5. ACESSIBILIDADE: FONTE + ALTO CONTRASTE
// ============================================
function initAccessibility() {
    const increaseBtn = document.getElementById('increase-font');
    const decreaseBtn = document.getElementById('decrease-font');
    const contrastBtn = document.getElementById('high-contrast-toggle');
    
    let currentFontLevel = 0; // 0: normal, 1: large, 2: xlarge
    
    increaseBtn?.addEventListener('click', () => {
        if (currentFontLevel < 2) {
            currentFontLevel++;
            updateFontLevel();
        }
    });
    
    decreaseBtn?.addEventListener('click', () => {
        if (currentFontLevel > 0) {
            currentFontLevel--;
            updateFontLevel();
        }
    });
    
    function updateFontLevel() {
        document.body.classList.remove('font-large', 'font-xlarge');
        if (currentFontLevel === 1) document.body.classList.add('font-large');
        if (currentFontLevel === 2) document.body.classList.add('font-xlarge');
    }
    
    // Alto Contraste
    contrastBtn?.addEventListener('click', () => {
        document.body.classList.toggle('high-contrast');
        const isHighContrast = document.body.classList.contains('high-contrast');
        localStorage.setItem('highContrast', isHighContrast);
        contrastBtn.setAttribute('aria-pressed', isHighContrast);
    });
    
    // Recuperar preferência salva
    const savedContrast = localStorage.getItem('highContrast') === 'true';
    if (savedContrast) {
        document.body.classList.add('high-contrast');
        if(contrastBtn) contrastBtn.setAttribute('aria-pressed', 'true');
    }
}

// ============================================
// 6. RESIZE EVENT PARA CARROSSEL
// ============================================
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        if (track) updateCarousel();
    }, 250);
});

// ============================================
// 7. INICIALIZAÇÃO GERAL
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    renderBenefitsCarousel();
    renderGallery();
    renderAccordion();
    initCarousel();
    initScrollReveal();
    initAccessibility();
    
    // Scroll suave para navegação
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const target = document.getElementById(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});