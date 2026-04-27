// ==========================================
// 1. GESTÃO DE DADOS (ARRAY DE OBJETOS)
// ==========================================
const benefitsData = [
    { icon: "fas fa-brain", title: "Pensamento lógico", desc: "Divide problemas complexos, testa soluções e aprende com erros." },
    { icon: "fas fa-lightbulb", title: "Criatividade", desc: "Cria jogos, animações e aplicativos com Scratch e outras ferramentas." },
    { icon: "fas fa-chalkboard-user", title: "Aprendizado ativo", desc: "Metodologias ativas onde se aprende fazendo." },
    { icon: "fas fa-chart-line", title: "Preparação mercado", desc: "Áreas tech e profissões tradicionais exigem softwares." },
    { icon: "fas fa-people-arrows", title: "Trabalho em equipe", desc: "Colaboração e persistência diante de desafios." }
];

const carouselData = [
    { text: "“Scratch transformou minhas aulas: alunos criam histórias interativas.” - Professora Ana", imgIcon: "fas fa-star" },
    { text: "“Programar me ensinou a resolver problemas de forma organizada.” - João, 14 anos", imgIcon: "fas fa-rocket" },
    { text: "“IA + programação = novo letramento digital.” - Especialista em Educação", imgIcon: "fas fa-microchip" }
];

const accordionData = [
    { question: "Como a IA se conecta com programação?", answer: "Ensinar programação ajuda alunos a entender algoritmos e o funcionamento básico das IAs, usando-as de forma crítica." },
    { question: "Qual o impacto da IA nos próximos 5 anos?", answer: "Ensino personalizado, automação de tarefas para professores e novos desafios como plágio e pensamento crítico." },
    { question: "Programação é só para futuros programadores?", answer: "Não! Desenvolve raciocínio, autonomia e capacidade de resolver problemas, úteis em qualquer profissão." }
];

// ==========================================
// 2. RENDERIZAÇÃO DINÂMICA
// ==========================================
function renderBenefits() {
    const container = document.getElementById('benefitsGrid');
    if (!container) return;
    container.innerHTML = '';
    benefitsData.forEach(item => {
        const card = document.createElement('article');
        card.className = 'card reveal';
        card.setAttribute('aria-label', item.title);
        card.innerHTML = `
            <i class="${item.icon}" aria-hidden="true"></i>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
        `;
        container.appendChild(card);
    });
}

function renderCarousel() {
    const track = document.getElementById('carouselTrack');
    if (!track) return;
    track.innerHTML = '';
    carouselData.forEach((item, idx) => {
        const slide = document.createElement('div');
        slide.className = 'carousel-item';
        slide.setAttribute('aria-label', `Depoimento ${idx+1}`);
        slide.innerHTML = `
            <i class="${item.imgIcon}" style="font-size: 2rem; color: var(--primary);"></i>
            <p style="font-size: 1.2rem; margin-top: 1rem;">${item.text}</p>
        `;
        track.appendChild(slide);
    });
    initCarousel();
}

function renderAccordion() {
    const accordionContainer = document.getElementById('accordion');
    if (!accordionContainer) return;
    accordionContainer.innerHTML = '';
    accordionData.forEach((item, index) => {
        const accordionItem = document.createElement('div');
        accordionItem.className = 'accordion-item';
        accordionItem.innerHTML = `
            <div class="accordion-header" role="button" tabindex="0" aria-expanded="false" aria-controls="content-${index}">
                <span>${item.question}</span>
                <i class="fas fa-chevron-down" aria-hidden="true"></i>
            </div>
            <div class="accordion-content" id="content-${index}">
                <p>${item.answer}</p>
            </div>
        `;
        accordionContainer.appendChild(accordionItem);
    });
    initAccordion();
}

// ==========================================
// 3. CARROSSEL FUNCIONAL
// ==========================================
let currentIndex = 0;
let track, items, totalItems, dots = [];

function initCarousel() {
    track = document.getElementById('carouselTrack');
    if (!track) return;
    items = document.querySelectorAll('.carousel-item');
    totalItems = items.length;
    if (totalItems === 0) return;
    createDots();
    updateCarousel();
    document.getElementById('prevBtn')?.addEventListener('click', () => moveSlide(-1));
    document.getElementById('nextBtn')?.addEventListener('click', () => moveSlide(1));
}
function createDots() {
    const dotsContainer = document.getElementById('carouselDots');
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalItems; i++) {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
        dots.push(dot);
    }
}
function updateCarousel() {
    if (!track || items.length === 0) return;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentIndex);
    });
}
function moveSlide(direction) {
    currentIndex = (currentIndex + direction + totalItems) % totalItems;
    updateCarousel();
}
function goToSlide(index) {
    currentIndex = index;
    updateCarousel();
}

// ==========================================
// 4. ACORDEÃO
// ==========================================
function initAccordion() {
    const headers = document.querySelectorAll('.accordion-header');
    headers.forEach(header => {
        header.addEventListener('click', function() {
            const parent = this.parentElement;
            parent.classList.toggle('active');
            const expanded = parent.classList.contains('active');
            this.setAttribute('aria-expanded', expanded);
            const icon = this.querySelector('i');
            if (icon) icon.style.transform = expanded ? 'rotate(180deg)' : 'rotate(0)';
        });
        // Acessibilidade teclado
        header.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                header.click();
            }
        });
    });
}

// ==========================================
// 5. ACESSIBILIDADE: FONT SIZE + ALTO CONTRASTE
// ==========================================
let currentFontScale = 1;
function setFontScale(scale) {
    currentFontScale = Math.min(1.4, Math.max(0.8, scale));
    document.body.style.setProperty('--font-scale', currentFontScale);
    localStorage.setItem('fontScale', currentFontScale);
}
function increaseFont() { setFontScale(currentFontScale + 0.1); }
function decreaseFont() { setFontScale(currentFontScale - 0.1); }
function resetFont() { setFontScale(1); }

function toggleHighContrast() {
    document.body.classList.toggle('high-contrast');
    const isHighContrast = document.body.classList.contains('high-contrast');
    localStorage.setItem('highContrast', isHighContrast);
    const btn = document.getElementById('contrastToggle');
    if (btn) btn.setAttribute('aria-label', isHighContrast ? 'Desativar alto contraste' : 'Ativar alto contraste');
}

// Carregar preferências salvas
function loadAccessibilityPrefs() {
    const savedFont = localStorage.getItem('fontScale');
    if (savedFont) setFontScale(parseFloat(savedFont));
    const savedContrast = localStorage.getItem('highContrast') === 'true';
    if (savedContrast) document.body.classList.add('high-contrast');
}

// ==========================================
// 6. SCROLL REVEAL (animação suave)
// ==========================================
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    reveals.forEach(el => observer.observe(el));
}

// ==========================================
// 7. BOTÃO CTA (rolagem suave)
// ==========================================
function setupCta() {
    const cta = document.getElementById('ctaButton');
    if (cta) {
        cta.addEventListener('click', () => {
            document.getElementById('benefits')?.scrollIntoView({ behavior: 'smooth' });
        });
    }
    const finalBtn = document.querySelector('.cta-final .btn-primary');
    if (finalBtn) {
        finalBtn.addEventListener('click', () => alert('Obrigado pelo interesse! Vamos transformar a educação.'));
    }
}

// ==========================================
// 8. INICIALIZAÇÃO
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    renderBenefits();
    renderCarousel();
    renderAccordion();
    setupCta();
    loadAccessibilityPrefs();
    initScrollReveal();
    
    // Eventos de acessibilidade
    document.getElementById('increaseFont')?.addEventListener('click', increaseFont);
    document.getElementById('decreaseFont')?.addEventListener('click', decreaseFont);
    document.getElementById('resetFont')?.addEventListener('click', resetFont);
    document.getElementById('contrastToggle')?.addEventListener('click', toggleHighContrast);
});