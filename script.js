// 開卡邏輯
const openBtn = document.getElementById('open-btn');
const overlay = document.getElementById('envelope-overlay');
const mainContent = document.getElementById('main-content');
const card = document.getElementById('card');

openBtn.addEventListener('click', () => {
    overlay.classList.add('removed');
    mainContent.classList.remove('hidden');
    // 開卡時放一發煙火
    setTimeout(() => {
        createFirework(window.innerWidth / 2, window.innerHeight / 2);
    }, 500);
});

// 移除 3D 視差傾斜邏輯
// 已根據使用者要求取消

// 表情符號噴發系統 (支援觸控位置)
const emojis = ['🎂', '✨', '💖', '🎁', '🎉', '🌸', '🍭'];
const interactiveName = document.querySelector('.interactive-name');

// 父母賀詞專屬動畫
const dadBtn = document.getElementById('dad-btn');
const momBtn = document.getElementById('mom-btn');

function spawnSpecialEffect(x, y, symbols, count, speedFactor = 1, fadeOutSpeed = 0.01) {
    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.innerText = symbols[Math.floor(Math.random() * symbols.length)];
        p.style.position = 'fixed';
        p.style.left = x + 'px';
        p.style.top = y + 'px';
        p.style.fontSize = Math.random() * 20 + 20 + 'px';
        p.style.pointerEvents = 'none';
        p.style.zIndex = '1000';
        p.style.transition = `all ${1 + Math.random()}s cubic-bezier(0.25, 0.46, 0.45, 0.94)`;
        document.body.appendChild(p);

        const destX = x + (Math.random() - 0.5) * 400;
        const destY = y + (Math.random() - 0.5) * 600 + 200; // 往下掉
        const rotate = (Math.random() - 0.5) * 720;

        requestAnimationFrame(() => {
            p.style.transform = `translate(${destX - x}px, ${destY - y}px) rotate(${rotate}deg)`;
            p.style.opacity = '0';
        });

        setTimeout(() => p.remove(), 2000);
    }
}

// 爸爸：金幣噴發
dadBtn.addEventListener('click', (e) => {
    const moneySymbols = ['💰', '💵', '🧧', '💎', '🪙'];
    // 噴發感：向上後落下
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const p = document.createElement('div');
            p.innerText = moneySymbols[Math.floor(Math.random() * moneySymbols.length)];
            p.style.position = 'fixed';
            p.style.left = e.clientX + 'px';
            p.style.top = e.clientY + 'px';
            p.style.fontSize = '30px';
            p.style.pointerEvents = 'none';
            p.style.zIndex = '1000';
            p.style.transition = 'all 1.5s ease-out';
            document.body.appendChild(p);

            const destX = e.clientX + (Math.random() - 0.5) * 400;
            const destY = e.clientY - 300 - Math.random() * 200; // 向上噴發

            requestAnimationFrame(() => {
                p.style.transform = `translate(${destX - e.clientX}px, ${destY - e.clientY}px) rotate(360deg)`;
                p.style.opacity = '0';
            });
            setTimeout(() => p.remove(), 1500);
        }, i * 50);
    }
    createFirework(e.clientX, e.clientY); // 加上原本的煙火增加氣勢
});

// 媽媽：花瓣愛心輕鬆飄落
momBtn.addEventListener('click', (e) => {
    const beautySymbols = ['🌸', '💖', '✨', '🍃', '🌹', '🦋'];
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const p = document.createElement('div');
            p.innerText = beautySymbols[Math.floor(Math.random() * beautySymbols.length)];
            p.style.position = 'fixed';
            p.style.left = (Math.random() * window.innerWidth) + 'px'; // 全螢幕飄落
            p.style.top = '-50px';
            p.style.fontSize = '25px';
            p.style.pointerEvents = 'none';
            p.style.zIndex = '1000';
            p.style.transition = `all ${3 + Math.random() * 2}s linear`; // 緩慢
            document.body.appendChild(p);

            requestAnimationFrame(() => {
                p.style.transform = `translate(${(Math.random() - 0.5) * 200}px, ${window.innerHeight + 100}px) rotate(360deg)`;
                p.style.opacity = '0.3';
            });
            setTimeout(() => p.remove(), 5000);
        }, i * 200);
    }
});

// 原有粒子系統優化...
const container = document.getElementById('canvas-container');
const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d');
container.appendChild(canvas);

let particles = [];
const particleCount = 100;
const colors = ['#f7a8b8', '#ffccf9', '#ffd700', '#ffffff'];

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
resize();

class Particle {
    constructor() {
        this.init();
    }

    init() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        ctx.fill();
    }
}

function initParticles() {
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}

// 煙火效果相關
function createFirework(x, y) {
    const fireworkCount = 20;
    for (let i = 0; i < fireworkCount; i++) {
        const p = new Particle();
        p.x = x;
        p.y = y;
        const angle = (Math.PI * 2 / fireworkCount) * i;
        const force = Math.random() * 2 + 1;
        p.speedX = Math.cos(angle) * force;
        p.speedY = Math.sin(angle) * force;
        p.size = Math.random() * 2 + 1;
        p.opacity = 1;

        // 煙火粒子會消失
        const originalUpdate = p.update.bind(p);
        p.update = () => {
            originalUpdate();
            p.opacity -= 0.01;
        };

        particles.push(p);

        // 移除已消失的粒子
        setTimeout(() => {
            const index = particles.indexOf(p);
            if (index > -1) particles.splice(index, 1);
        }, 1500);
    }
}

// 點擊觸發煙火
window.addEventListener('mousedown', (e) => {
    createFirework(e.clientX, e.clientY);
});

// 自動隨機煙火
setInterval(() => {
    const x = Math.random() * canvas.width;
    const y = Math.random() * (canvas.height * 0.5);
    createFirework(x, y);
}, 3000);

initParticles();
animate();

// 滑鼠移動時粒子微擾 (簡單互動)
window.addEventListener('mousemove', (e) => {
    particles.forEach(p => {
        const dx = e.clientX - p.x;
        const dy = e.clientY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
            p.x -= dx * 0.01;
            p.y -= dy * 0.01;
        }
    });
});

// Lightbox 相片放大功能
const photo = document.getElementById('hsinwei-photo');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeLightbox = document.querySelector('.close-lightbox');

photo.addEventListener('click', () => {
    lightbox.style.display = "flex";
    setTimeout(() => {
        lightbox.classList.add('show');
    }, 10);
    lightboxImg.src = photo.src;
});

const hideLightbox = () => {
    lightbox.classList.remove('show');
    setTimeout(() => {
        lightbox.style.display = "none";
    }, 300);
};

closeLightbox.addEventListener('click', hideLightbox);
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        hideLightbox();
    }
});
