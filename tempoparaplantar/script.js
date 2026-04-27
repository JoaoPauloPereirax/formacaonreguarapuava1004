// ============================================
// DADOS (ARRAY DE OBJETOS)
// ============================================

// Cards de Importância
const importanceData = [
    {
        icon: "bi bi-calendar-week",
        title: "Planejamento da Safra",
        description: "Defina a melhor época para plantar cada cultura baseado nas condições climáticas previstas."
    },
    {
        icon: "bi bi-droplet",
        title: "Irrigação Eficiente",
        description: "Economize água e recursos irrigando apenas quando necessário com previsões precisas."
    },
    {
        icon: "bi bi-flower1",
        title: "Proteção da Colheita",
        description: "Previna-se contra geadas, secas e tempestades protegendo sua produção."
    },
    {
        icon: "bi bi-graph-up",
        title: "Maximização de Lucros",
        description: "Colha no momento certo e evite perdas com tomadas de decisão baseadas em dados."
    }
];

// Cultivos por Estação (CORRIGIDO - Dados completos)
const culturesData = {
    spring: {
        name: "Primavera",
        icon: "bi bi-flower1",
        cultures: [
            { name: "Milho Verde", period: "Setembro a Novembro", temp: "18°C - 28°C", tips: "Solo bem drenado" },
            { name: "Feijão", period: "Agosto a Outubro", temp: "20°C - 25°C", tips: "Evitar geadas tardias" },
            { name: "Soja", period: "Outubro a Dezembro", temp: "20°C - 30°C", tips: "Plantar após as chuvas" },
            { name: "Abóbora", period: "Setembro a Novembro", temp: "22°C - 28°C", tips: "Espaçamento de 2m" }
        ]
    },
    summer: {
        name: "Verão",
        icon: "bi bi-sun",
        cultures: [
            { name: "Arroz", period: "Dezembro a Fevereiro", temp: "22°C - 32°C", tips: "Alta umidade" },
            { name: "Mandioca", period: "Novembro a Janeiro", temp: "20°C - 28°C", tips: "Solo arenoso" },
            { name: "Abacaxi", period: "Dezembro a Março", temp: "24°C - 30°C", tips: "Proteger do sol forte" },
            { name: "Melancia", period: "Dezembro a Janeiro", temp: "22°C - 30°C", tips: "Irrigação regular" }
        ]
    },
    autumn: {
        name: "Outono",
        icon: "bi bi-leaf",
        cultures: [
            { name: "Trigo", period: "Março a Maio", temp: "15°C - 22°C", tips: "Resiste ao frio" },
            { name: "Cevada", period: "Abril a Junho", temp: "12°C - 20°C", tips: "Colher antes da geada" },
            { name: "Aveia", period: "Março a Maio", temp: "14°C - 21°C", tips: "Boa cobertura de solo" },
            { name: "Centeno", period: "Abril a Junho", temp: "12°C - 18°C", tips: "Muito resistente" }
        ]
    },
    winter: {
        name: "Inverno",
        icon: "bi bi-snow",
        cultures: [
            { name: "Alho", period: "Junho a Agosto", temp: "8°C - 15°C", tips: "Proteger da geada" },
            { name: "Cebola", period: "Maio a Julho", temp: "10°C - 18°C", tips: "Dias curtos" },
            { name: "Ervilha", period: "Junho a Setembro", temp: "12°C - 18°C", tips: "Amarração necessária" },
            { name: "Couve-flor", period: "Maio a Agosto", temp: "10°C - 16°C", tips: "Solo fértil" }
        ]
    }
};

// Galeria de Imagens (placeholders com Unsplash)
const galleryData = [
    {
        image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=300&fit=crop",
        caption: "Plantação de Soja em Pinhão",
        alt: "Plantação de soja verde"
    },
    {
        image: "https://images.unsplash.com/photo-1592982537447-6f2a6a0a7eb2?w=400&h=300&fit=crop",
        caption: "Colheita do Milho",
        alt: "Colheita de milho"
    },
    {
        image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop",
        caption: "Campos Agricultáveis",
        alt: "Campos de plantio"
    },
    {
        image: "https://images.unsplash.com/photo-1595009974597-96d6a6f4f545?w=400&h=300&fit=crop",
        caption: "Tecnologia no Campo",
        alt: "Agricultura tecnológica"
    }
];

// Depoimentos
const testimonialsData = [
    {
        name: "João da Silva",
        role: "Produtor de Soja",
        text: "Com as previsões do AgroClima, consegui aumentar minha produtividade em 30% evitando plantar em períodos de seca.",
        rating: 5
    },
    {
        name: "Maria Oliveira",
        role: "Agricultora Familiar",
        text: "As informações sobre geada salvaram minha plantação de alho. Ferramenta indispensável!",
        rating: 5
    },
    {
        name: "Carlos Mendes",
        role: "Engenheiro Agrônomo",
        text: "A integração futura com a Simepar trará ainda mais precisão. Excelente iniciativa para a região de Pinhão.",
        rating: 4
    }
];

// FAQ Acordeão
const faqData = [
    {
        question: "Como a previsão do tempo impacta diretamente minha colheita?",
        answer: "A previsão ajuda a evitar perdas por geadas, secas ou excesso de chuvas, além de definir a melhor janela para plantio e colheita, podendo aumentar a produtividade em até 40%."
    },
    {
        question: "Quando a API da Simepar estará disponível?",
        answer: "Estamos em fase de integração. Em breve você terá dados em tempo real da região de Pinhão-PR diretamente no nosso site, com previsões horárias e alertas meteorológicos."
    },
    {
        question: "Quais cultivos são mais recomendados para Pinhão-PR?",
        answer: "Milho, soja, feijão, trigo e hortaliças de inverno são os mais adaptados ao clima da região, com atenção às épocas de geada entre maio e agosto."
    },
    {
        question: "O serviço é gratuito?",
        answer: "Sim! Nosso objetivo é democratizar o acesso à informação climática para pequenos e médios agricultores da região. Totalmente gratuito!"
    }
];

// Previsões para o Carrossel
const weatherForecasts = [
    { day: "Segunda", temp: "22°C", condition: "Ensolarado", icon: "bi bi-sun", rain: "0%" },
    { day: "Terça", temp: "20°C", condition: "Parcialmente Nublado", icon: "bi bi-cloud-sun", rain: "10%" },
    { day: "Quarta", temp: "18°C", condition: "Chuvoso", icon: "bi bi-cloud-rain", rain: "80%" },
    { day: "Quinta", temp: "19°C", condition: "Nublado", icon: "bi bi-cloud", rain: "30%" },
    { day: "Sexta", temp: "21°C", condition: "Ensolarado", icon: "bi bi-sun", rain: "5%" },
    { day: "Sábado", temp: "23°C", condition: "Ensolarado", icon: "bi bi-sun", rain: "0%" },
    { day: "Domingo", temp: "20°C", condition: "Tempestade", icon: "bi bi-cloud-lightning-rain", rain: "90%" }
];

// Quiz Questions
const quizQuestions = [
    {
        question: "Qual a temperatura ideal para plantar MILHO na região de Pinhão-PR?",
        options: ["12°C - 18°C", "18°C - 28°C", "28°C - 35°C", "5°C - 12°C"],
        correct: 1,
        explanation: "O milho se desenvolve melhor entre 18°C e 28°C, com temperaturas abaixo de 12°C prejudicando a germinação."
    },
    {
        question: "Qual a melhor estação para plantar TRIGO em Pinhão-PR?",
        options: ["Primavera", "Verão", "Outono", "Inverno"],
        correct: 2,
        explanation: "O trigo é plantado no outono (Março a Maio) pois tolera temperaturas mais amenas e aproveita as chuvas da estação."
    },
    {
        question: "O que a API da Simepar trará para o AgroClima?",
        options: ["Previsão do tempo em tempo real", "Dados de mercado", "Receitas culinárias", "Preço dos insumos"],
        correct: 0,
        explanation: "A API da Simepar fornecerá dados meteorológicos precisos e atualizados da região de Pinhão-PR."
    },
    {
        question: "Qual cultura é mais resistente às geadas de inverno?",
        options: ["Milho", "Soja", "Alho", "Abacaxi"],
        correct: 2,
        explanation: "O alho é plantado no inverno e tolera temperaturas entre 8°C e 15°C, sendo resistente a geadas leves."
    },
    {
        question: "Qual o principal benefício de usar previsão do tempo na agricultura?",
        options: ["Aumentar custos", "Reduzir produtividade", "Evitar perdas e planejar melhor", "Complicar o plantio"],
        correct: 2,
        explanation: "A previsão do tempo permite planejar plantio, colheita, irrigação e proteção contra eventos climáticos extremos."
    }
];

// ============================================
// RENDERIZAÇÃO DINÂMICA
// ============================================

// Renderizar Cards de Importância
function renderImportance() {
    const grid = document.getElementById('importanceGrid');
    if (!grid) return;
    
    grid.innerHTML = importanceData.map(item => `
        <div class="importance-card">
            <i class="${item.icon}" aria-hidden="true"></i>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
        </div>
    `).join('');
}

// Renderizar Abas de Cultivos (CORRIGIDO)
function renderTabs() {
    const container = document.getElementById('tabContents');
    if (!container) return;
    
    const seasons = ['spring', 'summer', 'autumn', 'winter'];
    
    container.innerHTML = seasons.map(season => {
        const data = culturesData[season];
        return `
            <div class="tab-content" data-season="${season}">
                <div class="culture-grid">
                    ${data.cultures.map(culture => `
                        <div class="culture-card">
                            <h3><i class="${data.icon}"></i> ${culture.name}</h3>
                            <div class="period">📅 ${culture.period}</div>
                            <div>🌡️ ${culture.temp}</div>
                            <div>💡 Dica: ${culture.tips}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }).join('');
    
    // Ativar primeira aba
    const firstTab = document.querySelector('.tab-content');
    if (firstTab) firstTab.classList.add('active');
}

// Renderizar Galeria
function renderGallery() {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;
    
    grid.innerHTML = galleryData.map(item => `
        <div class="gallery-item">
            <img src="${item.image}" alt="${item.alt}" class="gallery-image" loading="lazy">
            <div class="gallery-caption">
                <p>${item.caption}</p>
            </div>
        </div>
    `).join('');
}

// Renderizar Depoimentos
function renderTestimonials() {
    const grid = document.getElementById('testimonialsGrid');
    if (!grid) return;
    
    grid.innerHTML = testimonialsData.map(item => `
        <div class="testimonial-card">
            <i class="bi bi-quote" aria-hidden="true"></i>
            <p>"${item.text}"</p>
            <h4>${item.name}</h4>
            <small>${item.role}</small>
            <div>${'⭐'.repeat(item.rating)}</div>
        </div>
    `).join('');
}

// Renderizar Acordeão
function renderAccordion() {
    const container = document.getElementById('accordionContainer');
    if (!container) return;
    
    container.innerHTML = faqData.map((item, index) => `
        <div class="accordion-item" data-accordion-index="${index}">
            <button class="accordion-header" aria-expanded="false">
                <span>${item.question}</span>
                <i class="bi bi-chevron-down" aria-hidden="true"></i>
            </button>
            <div class="accordion-content">
                <p>${item.answer}</p>
            </div>
        </div>
    `).join('');
    
    // Adicionar evento de clique para acordeão
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', function() {
            const item = this.closest('.accordion-item');
            const isActive = item.classList.contains('active');
            
            document.querySelectorAll('.accordion-item').forEach(acc => {
                acc.classList.remove('active');
                acc.querySelector('.accordion-header')?.setAttribute('aria-expanded', 'false');
            });
            
            if (!isActive) {
                item.classList.add('active');
                this.setAttribute('aria-expanded', 'true');
            }
        });
    });
}

// ============================================
// CARROSSEL
// ============================================
let currentSlide = 0;
let carouselTrack;

function renderCarousel() {
    const track = document.getElementById('weatherCarousel');
    if (!track) return;
    
    track.innerHTML = weatherForecasts.map(forecast => `
        <div class="weather-card">
            <i class="${forecast.icon}" aria-hidden="true"></i>
            <h3>${forecast.day}</h3>
            <p class="temp"><strong>${forecast.temp}</strong></p>
            <p>${forecast.condition}</p>
            <small>💧 ${forecast.rain} chance de chuva</small>
        </div>
    `).join('');
    
    carouselTrack = track;
    updateCarousel();
    createIndicators();
}

function updateCarousel() {
    if (!carouselTrack) return;
    const cardWidth = document.querySelector('.weather-card')?.offsetWidth || 300;
    const gap = 24;
    const slideWidth = cardWidth + gap;
    carouselTrack.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
    updateIndicators();
}

function createIndicators() {
    const indicatorsContainer = document.getElementById('carouselIndicators');
    if (!indicatorsContainer) return;
    
    indicatorsContainer.innerHTML = '';
    for (let i = 0; i < weatherForecasts.length; i++) {
        const indicator = document.createElement('button');
        indicator.classList.add('indicator');
        indicator.setAttribute('aria-label', `Slide ${i + 1}`);
        indicator.addEventListener('click', () => {
            currentSlide = i;
            updateCarousel();
        });
        indicatorsContainer.appendChild(indicator);
    }
    updateIndicators();
}

function updateIndicators() {
    const indicators = document.querySelectorAll('.indicator');
    indicators.forEach((ind, idx) => {
        if (idx === currentSlide) {
            ind.classList.add('active');
        } else {
            ind.classList.remove('active');
        }
    });
}

function nextSlide() {
    const maxSlides = weatherForecasts.length;
    const visibleSlides = window.innerWidth < 768 ? 1 : (window.innerWidth < 1024 ? 2 : 3);
    const maxIndex = Math.max(0, maxSlides - visibleSlides);
    if (currentSlide < maxIndex) {
        currentSlide++;
        updateCarousel();
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        updateCarousel();
    }
}

// ============================================
// QUIZ INTERATIVO
// ============================================
let currentQuestion = 0;
let userAnswers = new Array(quizQuestions.length).fill(null);
let quizLocked = false;

function renderQuiz() {
    if (!quizLocked && userAnswers[currentQuestion] !== null) {
        // Se já respondeu, mostrar opção selecionada
        highlightSelectedOption();
    }
    
    const question = quizQuestions[currentQuestion];
    const questionDiv = document.getElementById('quizQuestion');
    const optionsDiv = document.getElementById('quizOptions');
    
    questionDiv.innerHTML = `<i class="bi bi-question-circle-fill"></i> ${question.question}`;
    
    optionsDiv.innerHTML = question.options.map((opt, idx) => `
        <button class="quiz-option ${userAnswers[currentQuestion] === idx ? 'selected' : ''} ${quizLocked ? 'disabled' : ''}" 
                data-opt-index="${idx}"
                ${quizLocked ? 'disabled' : ''}>
            ${String.fromCharCode(65 + idx)}. ${opt}
        </button>
    `).join('');
    
    // Adicionar eventos às opções
    if (!quizLocked) {
        document.querySelectorAll('.quiz-option').forEach(btn => {
            btn.addEventListener('click', () => {
                if (quizLocked) return;
                const selectedIdx = parseInt(btn.dataset.optIndex);
                userAnswers[currentQuestion] = selectedIdx;
                renderQuiz(); // Re-render para mostrar selecionado
                updateProgress();
            });
        });
    }
    
    updateButtons();
    updateProgress();
}

function updateProgress() {
    const answeredCount = userAnswers.filter(a => a !== null).length;
    const progress = (answeredCount / quizQuestions.length) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
    document.getElementById('quizCounter').innerHTML = `Questão ${currentQuestion + 1} de ${quizQuestions.length}`;
    
    const score = calculateScore();
    document.getElementById('quizScore').innerHTML = `⭐ Pontuação: ${score}/${quizQuestions.length}`;
}

function calculateScore() {
    let score = 0;
    userAnswers.forEach((answer, idx) => {
        if (answer === quizQuestions[idx].correct) {
            score++;
        }
    });
    return score;
}

function updateButtons() {
    const prevBtn = document.getElementById('prevQuestion');
    const nextBtn = document.getElementById('nextQuestion');
    const restartBtn = document.getElementById('restartQuiz');
    
    prevBtn.disabled = currentQuestion === 0;
    
    if (currentQuestion === quizQuestions.length - 1) {
        nextBtn.innerHTML = '✅ Finalizar Quiz';
    } else {
        nextBtn.innerHTML = 'Próxima ▶';
    }
    
    if (quizLocked) {
        nextBtn.style.display = 'none';
        prevBtn.style.display = 'none';
        restartBtn.style.display = 'inline-flex';
    } else {
        nextBtn.style.display = 'inline-flex';
        prevBtn.style.display = 'inline-flex';
        restartBtn.style.display = 'none';
    }
}

function highlightSelectedOption() {
    // Função auxiliar para mostrar resposta correta/errada no final
    const options = document.querySelectorAll('.quiz-option');
    const correctIdx = quizQuestions[currentQuestion].correct;
    const userAnswer = userAnswers[currentQuestion];
    
    options.forEach((opt, idx) => {
        opt.classList.remove('correct', 'wrong');
        if (idx === correctIdx) {
            opt.classList.add('correct');
        }
        if (userAnswer !== null && idx === userAnswer && userAnswer !== correctIdx) {
            opt.classList.add('wrong');
        }
    });
}

function showFinalResult() {
    const score = calculateScore();
    const total = quizQuestions.length;
    const percentage = (score / total) * 100;
    
    const resultDiv = document.getElementById('quizResult');
    resultDiv.classList.add('show');
    
    if (percentage >= 80) {
        resultDiv.className = 'quiz-result show success';
        resultDiv.innerHTML = `
            <i class="bi bi-trophy-fill"></i>
            <h3>Parabéns! 🎉</h3>
            <p>Você acertou ${score} de ${total} questões (${percentage}%)</p>
            <p>Excelente conhecimento sobre clima e agricultura! Continue assim!</p>
        `;
    } else if (percentage >= 50) {
        resultDiv.className = 'quiz-result show warning';
        resultDiv.innerHTML = `
            <i class="bi bi-emoji-smile"></i>
            <h3>Bom trabalho! 👍</h3>
            <p>Você acertou ${score} de ${total} questões (${percentage}%)</p>
            <p>Revise as dicas e tente novamente para melhorar!</p>
        `;
    } else {
        resultDiv.className = 'quiz-result show warning';
        resultDiv.innerHTML = `
            <i class="bi bi-book"></i>
            <h3>Vamos aprender mais! 📚</h3>
            <p>Você acertou ${score} de ${total} questões (${percentage}%)</p>
            <p>Que tal revisar as informações sobre épocas de plantio e temperaturas ideais?</p>
        `;
    }
    
    quizLocked = true;
    updateButtons();
}

function nextQuestion() {
    if (currentQuestion < quizQuestions.length - 1) {
        currentQuestion++;
        renderQuiz();
    } else {
        // Finalizar quiz
        showFinalResult();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuiz();
    }
}

function restartQuiz() {
    currentQuestion = 0;
    userAnswers = new Array(quizQuestions.length).fill(null);
    quizLocked = false;
    document.getElementById('quizResult').classList.remove('show');
    renderQuiz();
}

// ============================================
// ACESSIBILIDADE
// ============================================
function initAccessibility() {
    let currentScale = 1;
    
    const decreaseBtn = document.getElementById('decrease-font');
    const resetBtn = document.getElementById('reset-font');
    const increaseBtn = document.getElementById('increase-font');
    
    decreaseBtn?.addEventListener('click', () => {
        if (currentScale > 0.8) {
            currentScale -= 0.1;
            document.documentElement.style.setProperty('--font-scale', currentScale);
        }
    });
    
    resetBtn?.addEventListener('click', () => {
        currentScale = 1;
        document.documentElement.style.setProperty('--font-scale', currentScale);
    });
    
    increaseBtn?.addEventListener('click', () => {
        if (currentScale < 1.5) {
            currentScale += 0.1;
            document.documentElement.style.setProperty('--font-scale', currentScale);
        }
    });
    
    const contrastBtn = document.getElementById('high-contrast-toggle');
    contrastBtn?.addEventListener('click', () => {
        document.body.classList.toggle('high-contrast');
        localStorage.setItem('highContrast', document.body.classList.contains('high-contrast'));
    });
    
    if (localStorage.getItem('highContrast') === 'true') {
        document.body.classList.add('high-contrast');
    }
}

// ============================================
// SCROLL REVEAL
// ============================================
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    revealElements.forEach(el => observer.observe(el));
}

// ============================================
// SISTEMA DE ABAS (Eventos)
// ============================================
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const season = btn.getAttribute('data-season');
            
            tabButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            tabContents.forEach(content => content.classList.remove('active'));
            
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            
            const activeTab = Array.from(tabContents).find(
                content => content.getAttribute('data-season') === season
            );
            if (activeTab) activeTab.classList.add('active');
        });
    });
}

// ============================================
// MENU MOBILE
// ============================================
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.main-nav');
    
    menuBtn?.addEventListener('click', () => {
        nav?.classList.toggle('active');
        menuBtn.setAttribute('aria-expanded', nav?.classList.contains('active'));
    });
}

// ============================================
// SCROLL PARA QUIZ
// ============================================
function initScrollToQuiz() {
    const scrollBtn = document.getElementById('scrollToQuiz');
    const quizSection = document.getElementById('quiz');
    
    scrollBtn?.addEventListener('click', () => {
        quizSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
}

// ============================================
// INICIALIZAÇÃO
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    renderImportance();
    renderTabs();
    renderGallery();
    renderTestimonials();
    renderAccordion();
    renderCarousel();
    renderQuiz();
    
    initAccessibility();
    initScrollReveal();
    initTabs();
    initMobileMenu();
    initScrollToQuiz();
    
    // Carrossel eventos
    document.querySelector('.prev-btn')?.addEventListener('click', prevSlide);
    document.querySelector('.next-btn')?.addEventListener('click', nextSlide);
    
    // Quiz eventos
    document.getElementById('nextQuestion')?.addEventListener('click', nextQuestion);
    document.getElementById('prevQuestion')?.addEventListener('click', prevQuestion);
    document.getElementById('restartQuiz')?.addEventListener('click', restartQuiz);
    
    // Demo button
    document.getElementById('weather-demo')?.addEventListener('click', () => {
        alert('🌤️ Em breve: Integração com API da Simepar para dados em tempo real da região de Pinhão-PR!');
    });
    
    // Ajustar carrossel no resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => updateCarousel(), 200);
    });
});