// 1. Menu Hambúrguer (Mobile)
const menuToggle = document.getElementById('mobile-menu');
const navList = document.querySelector('.nav-list');

menuToggle.addEventListener('click', () => {
    navList.classList.toggle('active');
});

document.querySelectorAll('.nav-list a').forEach(link => {
    link.addEventListener('click', () => {
        navList.classList.remove('active');
    });
});

// 2. Rolagem suave compensando o cabeçalho fixo
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            e.preventDefault();
            const headerHeight = document.querySelector('header').offsetHeight;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// 3. Ampliação de imagens (Lightbox) para Galeria e Carrossel
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('imgExpanded');
const modalCaption = document.getElementById('modalCaption');
const closeModalBtn = document.querySelector('.close-modal');

function abrirModal(imgElement) {
    modal.style.display = 'flex';
    modalImg.src = imgElement.src;
    modalCaption.textContent = imgElement.alt || '';
    document.body.style.overflow = 'hidden';
}

function fecharModal() {
    modal.style.display = 'none';
    document.body.style.overflow = '';
}

document.querySelectorAll('.zoomable').forEach(img => {
    img.addEventListener('click', () => abrirModal(img));
});

// Permite clicar no card inteiro da grade da galeria
document.querySelectorAll('.galeria-item').forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        if (img) abrirModal(img);
    });
});

closeModalBtn.addEventListener('click', fecharModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) fecharModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'flex') {
        fecharModal();
    }
});

// 4. Carrossel com indicadores (bolinhas) e navegação por teclado
const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
const btnNext = document.querySelector('.carousel-btn.next');
const btnPrev = document.querySelector('.carousel-btn.prev');
const dotsContainer = document.getElementById('carouselDots');

let currentIndex = 0;

// Cria as bolinhas indicadoras automaticamente conforme a quantidade de slides
slides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.classList.add('dot');
    dot.setAttribute('aria-label', `Ir para foto ${index + 1}`);
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => moveCarousel(index));
    dotsContainer.appendChild(dot);
});

const dots = Array.from(dotsContainer.children);

function moveCarousel(index) {
    if (index < 0) {
        currentIndex = slides.length - 1;
    } else if (index >= slides.length) {
        currentIndex = 0;
    } else {
        currentIndex = index;
    }

    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
    });
}

btnNext.addEventListener('click', () => moveCarousel(currentIndex + 1));
btnPrev.addEventListener('click', () => moveCarousel(currentIndex - 1));