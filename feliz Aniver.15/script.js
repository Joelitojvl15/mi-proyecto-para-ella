const canvas = document.getElementById('birthday-canvas');
const ctx = canvas.getContext('2d');
const loginContainer = document.getElementById('loginContainer');
const passwordInput = document.getElementById('passwordInput');
const loginBtn = document.getElementById('loginBtn');
const passwordError = document.getElementById('passwordError');
const finalLetterContainer = document.getElementById('finalLetterContainer');

const PASSWORD = '15/12/23';

loginBtn.addEventListener('click', () => {
    if (passwordInput.value === PASSWORD) {
        loginContainer.classList.add('hidden');
        setTimeout(() => {
            loginContainer.style.display = 'none';
            startImageRain();
        }, 1000);
    } else {
        passwordError.textContent = 'Contraseña incorrecta. ¡Intenta de nuevo!';
    }
});

let particles = [];
let hue = 0;
let fireworksActive = false;
let imageRainInterval;

function Particle(x, y, hue) {
    this.x = x; this.y = y; this.hue = hue;
    this.velocity = { x: (Math.random() - 0.5) * 5, y: (Math.random() - 0.5) * 5 };
    this.alpha = 1; this.friction = 0.95; this.size = Math.random() * 2 + 1;
}
Particle.prototype.update = function() {
    this.velocity.x *= this.friction; this.velocity.y *= this.friction;
    this.x += this.velocity.x; this.y += this.velocity.y; this.alpha -= 0.015;
}
Particle.prototype.draw = function() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
    ctx.fillStyle = `hsla(${this.hue}, 100%, 50%, ${this.alpha})`;
    ctx.fill();
}
function createFirework(x, y) {
    hue = Math.random() * 360;
    for (let i = 0; i < 100; i++) { particles.push(new Particle(x, y, hue)); }
}
function animate() {
    requestAnimationFrame(animate);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    particles.forEach((particle, index) => {
        if (particle.alpha > 0) { particle.update(); particle.draw(); }
        else { particles.splice(index, 1); }
    });
}
finalLetterContainer.addEventListener('click', (event) => { createFirework(event.clientX, event.clientY); });
setInterval(() => {
    if (fireworksActive) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        createFirework(x, y);
    }
}, 1000);
animate();

function startImageRain() {
    // Genera automáticamente los nombres de los 46 archivos
    const images = [];
    for (let i = 1; i <= 46; i++) {
        images.push(`images/${i}.jpeg`);
    }

    let imageCount = 0;
    imageRainInterval = setInterval(() => {
        if (imageCount >= 100) { clearInterval(imageRainInterval); return; }
        const img = document.createElement('img');
        img.src = images[Math.floor(Math.random() * images.length)];
        img.className = 'falling-image';
        img.style.left = `${Math.random() * (window.innerWidth - 50)}px`;
        img.style.animationDuration = `${Math.random() * 2 + 3}s`;
        img.style.animationDelay = `${Math.random()}s`;
        document.body.appendChild(img);
        imageCount++;
    }, 150);

    setTimeout(() => {
        clearInterval(imageRainInterval);
        document.querySelectorAll('.falling-image').forEach(img => img.remove());
        showFinalLetter();
    }, 15000);
}

function showFinalLetter() {
    finalLetterContainer.style.display = 'block';
    finalLetterContainer.classList.add('visible');
    fireworksActive = true;
}