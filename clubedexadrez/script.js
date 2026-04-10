// ============================================
// 1. GESTÃO DE DADOS (Arrays de Objetos)
// CONTEÚDO DO CLUBE MORSKI
// ============================================

// Dados para o Carrossel (Atividades do Clube)
const benefitsData = [
    { title: "♟️ Aulas Semanais", desc: "Toda quarta-feira às 15h. Aprenda desde o básico até estratégias avançadas." },
    { title: "🏆 Torneios Internos", desc: "Competições amigáveis a cada bimestre com premiação simbólica." },
    { title: "📚 Biblioteca Online", desc: "Acesso gratuito a livros, videoaulas e puzzles classificados." },
    { title: "👥 Grupos de Estudo", desc: "Forme equipes para análise de partidas famosas e treinos." },
    { title: "🎯 Rating Morski", desc: "Sistema interno de pontuação para acompanhar seu progresso." },
    { title: "🌐 Simulados Online", desc: "Pratique com alunos de outras escolas parceiras." }
];

// Dados para a Galeria (Material do Clube)
const galleryData = [
    { icon: "📘", title: "Apostila do Iniciante", description: "Material exclusivo com 20 lições para quem está começando." },
    { icon: "♛", title: "Grandes Mestres", description: "Biografias e partidas comentadas dos maiores enxadristas." },
    { icon: "🧩", title: "Puzzles Morski", description: "100 desafios táticos criados pelos professores do clube." },
    { icon: "🎥", title: "Aulas Gravadas", description: "Acervo com todas as aulas de 2024 disponível para membros." },
    { icon: "📅", title: "Calendário de Eventos", description: "Torneios, palestras e workshops agendados para 2025." },
    { icon: "🏅", title: "Certificados", description: "Certificação de participação e desempenho por nível." }
];

// Dados para o Acordeão (Informações do Clube)
const faqData = [
    { question: "Quando e onde acontecem os encontros?", answer: "As aulas acontecem todas as quartas-feiras, das 15h às 17h, na Sala 42 do bloco B. Os torneios especiais ocorrem aos sábados, uma vez por mês." },
    { question: "Precisa ter experiência para participar?", answer: "Não! O Clube Morski acolhe iniciantes absolutos até jogadores avançados. Temos turmas separadas por nível de conhecimento." },
    { question: "Como faço para me inscrever?", answer: "Envie um e-mail para clube.morski@colegio.edu.br ou procure o professor João na sala dos professores. As inscrições são gratuitas e abertas o ano todo." },
    { question: "Preciso levar meu próprio tabuleiro?", answer: "O clube fornece todo o material necessário: tabuleiros, peças e relógios. Basta trazer sua vontade de aprender!" },
    { question: "Há taxa de participação?", answer: "Não! Todas as atividades do Clube Morski são totalmente gratuitas para alunos do Colégio Morski." },
    { question: "Posso participar de competições externas?", answer: "Sim! Os melhores colocados nos torneios internos são convidados a representar o colégio em competições municipais e estaduais." }
];

// ============================================
// 2. EFEITO DE DIGITAÇÃO (TYPING EFFECT)
// ============================================
function initTypingEffect() {
    const titles = [
        "Clube Morski",
        "Estratégia e Diversão",
        "Aprenda Xadrez",
        "Faça Amigos",
        "Desafie-se"
    ];
    
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingElement = document.getElementById('typing-title');
    const subtitleElement = document.getElementById('dynamic-subtitle');
    
    if (!typingElement) return;
    
    function typeEffect() {
        const currentTitle = titles[titleIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentTitle.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentTitle.substring(0, charIndex + 1);
            charIndex++;
        }
        
        // Atualizar subtítulo simultaneamente
        if (subtitleElement) {
            subtitleElement.textContent = typingElement.textContent;
        }
        
        if (!isDeleting && charIndex === currentTitle.length) {
            isDeleting = true;
            setTimeout(typeEffect, 2000);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
            setTimeout(typeEffect, 500);
        } else {
            const speed = isDeleting ? 50 : 100;
            setTimeout(typeEffect, speed);
        }
    }
    
    typeEffect();
}

// ============================================
// 3. MENU HAMBURGUER
// ============================================
function initHamburgerMenu() {
    const hamburger = document.getElementById('hamburgerBtn');
    const nav = document.getElementById('mainNav');
    
    if (!hamburger || !nav) return;
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        nav.classList.toggle('active');
        const isExpanded = nav.classList.contains('active');
        hamburger.setAttribute('aria-expanded', isExpanded);
        
        // Prevenir scroll quando menu estiver aberto
        if (isExpanded) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });
    
    // Fechar menu ao clicar em um link
    const navLinks = nav.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            nav.classList.remove('active');
            document.body.style.overflow = '';
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });
}

// ============================================
// 4. VÍDEO DE BOAS-VINDAS
// ============================================
// ============================================
// 4. VÍDEO DE BOAS-VINDAS (CORRIGIDO)
// ============================================
function initVideoSection() {
    const videoPlaceholder = document.getElementById('videoPlaceholder');
    const iframe = document.getElementById('welcomeVideo');
    
    if (!videoPlaceholder || !iframe) return;
    
    // CORREÇÃO: Converter link do YouTube para formato embed
    // Link original: https://www.youtube.com/watch?v=nYhFI55MiBc
    // Link embed: https://www.youtube.com/embed/nYhFI55MiBc
    
    const videoId = "vxwBfxo8PjE"; // ID do vídeo
    const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
    
    // Configurar o vídeo automaticamente quando a página carregar
    // Comente esta linha se quiser que o vídeo só carregue ao clicar
    iframe.src = embedUrl;
    
    // Esconder o overlay quando o vídeo carregar
    const overlay = videoPlaceholder.querySelector('.video-overlay');
    if (overlay) {
        overlay.style.display = 'none';
    }
}

// ============================================
// 5. RENDERIZAÇÃO DINÂMICA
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
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleAccordion(item);
            }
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
// 6. CARROSSEL FUNCIONAL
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
    if (indicatorsContainer) {
        indicatorsContainer.innerHTML = '';
        for (let i = 0; i < totalCards; i++) {
            const dot = document.createElement('div');
            dot.classList.add('indicator');
            dot.dataset.index = i;
            dot.addEventListener('click', () => goToSlide(i));
            indicatorsContainer.appendChild(dot);
        }
        indicators = document.querySelectorAll('.indicator');
    }
    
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

function goToSlide(index) {
    currentIndex = index;
    updateCarousel();
}

function updateCarousel() {
    if (!cards.length) return;
    const cardWidth = cards[0]?.offsetWidth + 16; // 16px gap
    if (track) track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    
    if (indicators) {
        indicators.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }
}

// ============================================
// 7. SCROLL REVEAL (Animações)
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
// 8. ACESSIBILIDADE: FONTE + ALTO CONTRASTE
// ============================================
function initAccessibility() {
    const increaseBtn = document.getElementById('increase-font');
    const decreaseBtn = document.getElementById('decrease-font');
    const contrastBtn = document.getElementById('high-contrast-toggle');
    
    let currentFontLevel = 0; // 0: normal, 1: large, 2: xlarge
    
    // Carregar preferência salva de fonte
    const savedFontLevel = localStorage.getItem('fontLevel');
    if (savedFontLevel !== null) {
        currentFontLevel = parseInt(savedFontLevel);
        updateFontLevel();
    }
    
    increaseBtn?.addEventListener('click', () => {
        if (currentFontLevel < 2) {
            currentFontLevel++;
            updateFontLevel();
            localStorage.setItem('fontLevel', currentFontLevel);
        }
    });
    
    decreaseBtn?.addEventListener('click', () => {
        if (currentFontLevel > 0) {
            currentFontLevel--;
            updateFontLevel();
            localStorage.setItem('fontLevel', currentFontLevel);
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
        if (contrastBtn) contrastBtn.setAttribute('aria-pressed', isHighContrast);
    });
    
    // Recuperar preferência salva de contraste
    const savedContrast = localStorage.getItem('highContrast') === 'true';
    if (savedContrast) {
        document.body.classList.add('high-contrast');
        if(contrastBtn) contrastBtn.setAttribute('aria-pressed', 'true');
    }
}

// ============================================
// 9. RESIZE EVENT PARA CARROSSEL
// ============================================
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        if (track) updateCarousel();
        // Fechar menu hamburguer em resize para desktop
        if (window.innerWidth > 768) {
            const hamburger = document.getElementById('hamburgerBtn');
            const nav = document.getElementById('mainNav');
            if (hamburger && nav && nav.classList.contains('active')) {
                hamburger.classList.remove('active');
                nav.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    }, 250);
});

// ============================================
// 10. BOTÃO DE INSCRIÇÃO (Interatividade)
// ============================================
function initSubscriptionButton() {
    const subscribeBtn = document.querySelector('.btn-primary');
    if (subscribeBtn) {
        subscribeBtn.addEventListener('click', () => {
            alert('📧 Para se inscrever, envie um e-mail para: clube.morski@colegio.edu.br\n\nOu procure o professor Carlos na sala dos professores!');
        });
    }
}

// ============================================
// 11. INICIALIZAÇÃO GERAL
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initTypingEffect();
    initHamburgerMenu();
    initVideoSection();
    renderBenefitsCarousel();
    renderGallery();
    renderAccordion();
    initCarousel();
    initScrollReveal();
    initAccessibility();
    initSubscriptionButton();
    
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