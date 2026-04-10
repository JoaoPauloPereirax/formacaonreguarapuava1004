// DATA SETS
const PECAS = [
    { nome: "Peão", desc: "A alma do xadrez, move-se para frente e captura em diagonal." },
    { nome: "Cavalo", desc: "A única peça que pula outras, movendo-se em 'L'." },
    { nome: "Torre", desc: "Domina linhas e colunas com movimentos retilíneos." },
    { nome: "Bispo", desc: "O mestre das diagonais." }
];

const MESTRES = [
    { nome: "Magnus Carlsen", bio: "Considerado um dos maiores de todos os tempos." },
    { nome: "Judit Polgár", bio: "A mulher mais forte da história do xadrez." },
    { nome: "Garry Kasparov", bio: "Liderou o ranking mundial por 20 anos." }
];

const FAQS = [
    { q: "Como ganhar no xadrez?", a: "O objetivo é colocar o Rei adversário em xeque-mate." },
    { q: "O que é o Roque?", a: "Um movimento especial envolvendo o Rei e uma das Torres." }
];

// INICIALIZAÇÃO
document.addEventListener('DOMContentLoaded', () => {
    renderPecas();
    renderMestres();
    renderFAQ();
    initAcessibilidade();
    initScrollReveal();
});

// RENDERIZAÇÃO DINÂMICA
function renderPecas() {
    const container = document.getElementById('grid-pecas');
    container.innerHTML = PECAS.map(p => `
        <article class="card">
            <h3>${p.nome}</h3>
            <p>${p.desc}</p>
        </article>
    `).join('');
}

function renderMestres() {
    const container = document.getElementById('carousel-content');
    container.innerHTML = MESTRES.map(m => `
        <div class="carousel-item">
            <h3>${m.nome}</h3>
            <p>${m.bio}</p>
        </div>
    `).join('');
}

function renderFAQ() {
    const container = document.getElementById('accordion-container');
    container.innerHTML = FAQS.map((f, i) => `
        <div class="accordion-item">
            <button class="accordion-header" aria-expanded="false" aria-controls="faq-${i}">
                ${f.q} <span>+</span>
            </button>
            <div id="faq-${i}" class="accordion-content">
                <p>${f.a}</p>
            </div>
        </div>
    `).join('');

    // Event Listeners para Acordeão
    document.querySelectorAll('.accordion-header').forEach(btn => {
        btn.addEventListener('click', () => {
            const content = btn.nextElementSibling;
            const isOpen = btn.getAttribute('aria-expanded') === 'true';
            btn.setAttribute('aria-expanded', !isOpen);
            content.classList.toggle('active');
        });
    });
}

// ACESSIBILIDADE: CONTROLE DE FONTE E CONTRASTE
function initAcessibilidade() {
    let currentFontSize = 16;
    
    document.getElementById('font-up').addEventListener('click', () => {
        currentFontSize += 2;
        document.documentElement.style.setProperty('--font-base', currentFontSize + 'px');
    });

    document.getElementById('font-down').addEventListener('click', () => {
        if(currentFontSize > 12) currentFontSize -= 2;
        document.documentElement.style.setProperty('--font-base', currentFontSize + 'px');
    });

    document.getElementById('btn-contraste').addEventListener('click', () => {
        document.body.classList.toggle('high-contrast');
    });
}

// CARROSSEL FUNCIONAL
let currentIndex = 0;
document.getElementById('next').addEventListener('click', () => {
    if (currentIndex < MESTRES.length - 1) currentIndex++;
    else currentIndex = 0;
    updateCarousel();
});

document.getElementById('prev').addEventListener('click', () => {
    if (currentIndex > 0) currentIndex--;
    else currentIndex = MESTRES.length - 1;
    updateCarousel();
});

function updateCarousel() {
    const track = document.getElementById('carousel-content');
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
}

// SCROLL REVEAL (Intersection Observer)
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}