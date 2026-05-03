// Маппинг фигур к секциям
const pieceToSection = {
    'wr1': 'hero',
    'wn1': 'about',
    'wb1': 'services',
    'wq': 'portfolio',
    'wk': 'contacts',
    'wb2': 'testimonials',
    'wn2': 'blog',
    'wr2': 'faq',
    'wp1': 'hero',
    'wp2': 'about',
    'wp3': 'services',
    'wp4': 'portfolio',
    'wp5': 'contacts',
    'wp6': 'testimonials',
    'wp7': 'blog',
    'wp8': 'faq'
};

// Текущая активная секция
let currentSection = 'hero';

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    initChessBoard();
    initSections();
    initBackButton();
});

// Инициализация шахматной доски
function initChessBoard() {
    const pieces = document.querySelectorAll('.piece');
    
    pieces.forEach(piece => {
        piece.addEventListener('click', handlePieceClick);
    });
}

// Обработка клика по фигуре
function handlePieceClick(e) {
    const piece = e.currentTarget;
    const pieceId = piece.dataset.piece;
    const targetSection = pieceToSection[pieceId];
    
    if (!targetSection) return;
    
    // Анимация взятия фигуры
    capturePiece(piece);
    
    // Переход к секции
    setTimeout(() => {
        showSection(targetSection, { showBackButton: true });
        hideChessBoard();
    }, 400);
}

// Анимация взятия фигуры
function capturePiece(piece) {
    // Добавляем класс для анимации
    piece.classList.add('captured');
    
    // Создаем эффект частиц
    createParticles(piece);
    
    // Обновляем индикатор хода
    updateMoveIndicator(piece);
    
    // Удаляем фигуру после анимации
    setTimeout(() => {
        piece.style.display = 'none';
    }, 800);
}

// Создание эффекта частиц
function createParticles(piece) {
    const rect = piece.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const angle = (Math.PI * 2 * i) / 12;
        const distance = 50 + Math.random() * 30;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        particle.style.left = centerX + 'px';
        particle.style.top = centerY + 'px';
        particle.style.setProperty('--tx', tx + 'px');
        particle.style.setProperty('--ty', ty + 'px');
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
}

// Обновление индикатора хода
function updateMoveIndicator(piece) {
    const indicator = document.getElementById('moveIndicator');
    const sectionName = getSectionName(pieceToSection[piece.dataset.piece]);
    indicator.innerHTML = `<span class="move-text">Ход: ${sectionName}</span>`;
}

// Получение названия секции
function getSectionName(sectionId) {
    const names = {
        'hero': 'Главная',
        'about': 'О нас',
        'services': 'Услуги',
        'portfolio': 'Портфолио',
        'contacts': 'Контакты',
        'testimonials': 'Отзывы',
        'blog': 'Блог',
        'faq': 'FAQ'
    };
    return names[sectionId] || sectionId;
}

// Показать секцию
function showSection(sectionId, options = {}) {
    const { showBackButton = false } = options;

    // Скрываем текущую секцию
    const currentSectionEl = document.getElementById(currentSection);
    if (currentSectionEl) {
        currentSectionEl.classList.remove('active');
    }

    // Показываем новую секцию
    const newSectionEl = document.getElementById(sectionId);
    if (newSectionEl) {
        newSectionEl.classList.add('active');
        currentSection = sectionId;
    }

    const backBtn = document.getElementById('backToBoard');
    if (showBackButton) {
        backBtn.classList.add('visible');
    } else {
        backBtn.classList.remove('visible');
    }
}

// Скрыть шахматную доску
function hideChessBoard() {
    const board = document.getElementById('chessBoard');
    board.classList.add('hidden');
}

// Показать шахматную доску
function showChessBoard() {
    const board = document.getElementById('chessBoard');
    board.classList.remove('hidden');
    
    // Восстанавливаем все фигуры
    const pieces = document.querySelectorAll('.piece');
    pieces.forEach(piece => {
        piece.style.display = 'flex';
        piece.classList.remove('captured');
    });
}

// Инициализация секций
function initSections() {
    showSection('hero', { showBackButton: false });
}

// Инициализация кнопки возврата
function initBackButton() {
    const backButton = document.getElementById('backToBoard');
    backButton.addEventListener('click', () => {
        // Скрываем текущую секцию
        const currentSectionEl = document.getElementById(currentSection);
        if (currentSectionEl) {
            currentSectionEl.classList.remove('active');
        }
        
        // Показываем доску
        showChessBoard();
        
        // Скрываем кнопку возврата
        backButton.classList.remove('visible');
        
        // Сбрасываем индикатор хода
        document.getElementById('moveIndicator').innerHTML = 
            '<span class="move-text">Сделайте ход</span>';
    });
}

// Обработка формы контактов
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Спасибо за ваше сообщение! В реальном проекте здесь будет отправка формы.');
    });
}