
let gameActive = false;

let counterValue = 0;
let currentHue = 0;

const counterElement = document.querySelector(".count");
const coinImage = document.getElementById("coi");
const coinContainer = document.querySelector(".coin");
const startBtn = document.getElementById("startBtn");

// ===== ЗВЁЗДЫ =====
function createStars() {
    const starsContainer = document.querySelector('.stars');
    if (!starsContainer) return;

    const numberOfStars = 100;

    for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement('span');
        star.className = 'star';

        const size = Math.random() * 4 + 2;
        star.style.width = size + 'px';
        star.style.height = size + 'px';

        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';

        const duration = Math.random() * 10 + 10;
        star.style.animation = `floatStar ${duration}s linear infinite`;

        star.style.animationDelay = Math.random() * 5 + 's';

        star.style.opacity = Math.random() * 0.7 + 0.3;

        starsContainer.appendChild(star);
    }
}
document.addEventListener('DOMContentLoaded', createStars);

// ===== СЛУЧАЙНЫЙ ГРАДИЕНТ ДЛЯ ФОНА =====
function changeBackground() {
    // Генерируем два случайных цвета
    const randomColor1 = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    const randomColor2 = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    // Устанавливаем градиент (угол 145deg как в исходном CSS)
    document.body.style.background = `linear-gradient(145deg, ${randomColor1}, ${randomColor2})`;
}

// ===== СООБЩЕНИЕ GOOD / VERY GOOD =====
function showMilestoneMessage() {
    const messages = ['Good!', 'Very Good!'];
    const text = messages[Math.floor(Math.random() * messages.length)];

    const msg = document.createElement('div');
    msg.className = 'good-message';
    msg.textContent = text;
    document.body.appendChild(msg);

    setTimeout(() => {
        if (msg.parentNode) msg.remove();
    }, 1000);
}

// ===== СТАРТ =====
startBtn.addEventListener("click", function() {
    gameActive = true;

    startBtn.style.display = "none";

    counterValue = 0;
    currentHue = 0;
    counterElement.textContent = counterValue;
    coinImage.style.filter = "none";

    // Возвращаем исходный фон из CSS (удаляем инлайн-стиль)
    document.body.style.background = "";

    // Удаляем старые сообщения
    document.querySelectorAll(".good-message").forEach(el => el.remove());
    document.querySelectorAll(".plus-one").forEach(el => el.remove());
});

// ===== КЛИК ПО МОНЕТЕ =====
coinImage.addEventListener("click", function(e) {
    if (!gameActive) return;

    counterValue++;
    counterElement.textContent = counterValue;

    // Каждые 10 кликов — сообщение и смена фона
    if (counterValue % 10 === 0) {
        showMilestoneMessage();
        changeBackground();  // ← меняем фон
    }

    // Каждые 100 кликов меняем оттенок монеты
    if (counterValue % 100 === 0) {
        currentHue = (currentHue + 45) % 360;
    }

    // Подсветка монеты
    coinImage.style.filter = `hue-rotate(${currentHue}deg) drop-shadow(0 0 15px orangered)`;
    setTimeout(() => {
        coinImage.style.filter = `hue-rotate(${currentHue}deg)`;
    }, 150);

    // Эффект "+1"
    const rect = coinImage.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const leftPercent = (x / rect.width) * 100;
    const topPercent = (y / rect.height) * 100;

    createPlusOne(leftPercent, topPercent);
});

// ===== ПЛЮС-ОДИН =====
function createPlusOne(leftPercent, topPercent) {
    const plus = document.createElement("div");
    plus.className = "plus-one";
    plus.textContent = "+1";
    plus.style.left = leftPercent + "%";
    plus.style.top = topPercent + "%";
    coinContainer.appendChild(plus);

    setTimeout(() => {
        if (plus.parentNode) plus.remove();
    }, 800);
}

// ===== ПРИ НАВЕДЕНИИ =====
coinImage.addEventListener("mouseenter", function() {
    if (!gameActive) return;

    const leftPercent = Math.random() * 80 + 10;
    const topPercent = Math.random() * 80 + 10;
    createPlusOne(leftPercent, topPercent);
});