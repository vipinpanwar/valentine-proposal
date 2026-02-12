const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const message = document.getElementById('message');
const container = document.querySelector('.container');
const buttonsContainer = document.querySelector('.buttons');

let noClickCount = 0;
let isTransformed = false;

// Create particles on load
createParticles();
createFloatingHearts();
createSparkles();

// Make No button run away on hover BEFORE clicking
noBtn.addEventListener('mouseenter', handleNoButtonHover);
noBtn.addEventListener('touchstart', handleNoButtonHover);

function handleNoButtonHover(e) {
    if (isTransformed) return;

    // Make button run away!
    moveNoButtonAway();
}

// Handle "No" button clicks
noBtn.addEventListener('click', (e) => {
    e.preventDefault();

    if (isTransformed) {
        handleYesClick();
        return;
    }

    noClickCount++;

    if (noClickCount === 1) {
        noBtn.innerText = "tu pagal hai kya? 😤";
        message.innerText = "Soch lo ache se! 🥺";
        message.style.opacity = 1;

        noBtn.style.animation = 'shake 0.5s';
        setTimeout(() => {
            noBtn.style.animation = '';
        }, 500);

        yesBtn.style.transform = 'scale(1.3)';

    } else if (noClickCount === 2) {
        noBtn.innerText = "maar khayege! 😠";
        message.innerText = "Ab bas bhi karo! Please... 💔";

        noBtn.style.animation = 'shake 0.5s';
        setTimeout(() => {
            noBtn.style.animation = '';
        }, 500);

        yesBtn.style.transform = 'scale(1.6)';

        // After 2 clicks, transform on next hover
        setTimeout(() => {
            noBtn.addEventListener('mouseenter', transformOnHover);
            noBtn.addEventListener('touchstart', transformOnHover);
        }, 600);
    }

    // Move away after click too
    setTimeout(() => {
        moveNoButtonAway();
    }, 100);
});

function transformOnHover() {
    if (!isTransformed && noClickCount >= 2) {
        transformNoToYes();
    }
}

function moveNoButtonAway() {
    if (isTransformed) return;

    // Add running class for absolute positioning
    noBtn.classList.add('running');

    const containerRect = buttonsContainer.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    // Calculate safe boundaries within the buttons container
    const maxX = containerRect.width - btnRect.width - 40;
    const maxY = 80; // Keep it within reasonable vertical range

    // Generate random position, avoiding the center where Yes button is
    let randomX = Math.random() * maxX;
    let randomY = Math.random() * maxY - 40;

    // Ensure it doesn't overlap with Yes button (roughly center position)
    const centerX = containerRect.width / 2 - btnRect.width / 2;
    if (Math.abs(randomX - centerX) < 100) {
        randomX = randomX < centerX ? randomX - 80 : randomX + 80;
    }

    // Apply position with smooth transition
    noBtn.style.position = 'absolute';
    noBtn.style.left = Math.max(0, Math.min(randomX, maxX)) + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.transition = 'all 0.3s ease';
}

function transformNoToYes() {
    isTransformed = true;

    noBtn.innerText = "YES OF COURSE! 💖";
    noBtn.style.background = 'linear-gradient(45deg, #4CAF50, #45a049)';
    noBtn.style.color = 'white';
    noBtn.style.transform = 'scale(1.4)';
    noBtn.style.boxShadow = '0 8px 25px rgba(76, 175, 80, 0.6), 0 0 40px rgba(76, 175, 80, 0.4)';
    noBtn.style.animation = 'pulse 1s infinite';
    noBtn.style.cursor = 'pointer';
    noBtn.style.position = 'relative';
    noBtn.style.left = '0';
    noBtn.style.top = '0';

    message.innerText = "That's more like it! 😊💕";

    // Create celebration particles
    createBurstParticles(noBtn);
}

// Handle "Yes" button click
yesBtn.addEventListener('click', handleYesClick);

function handleYesClick() {
    // Create massive particle burst
    createMassiveBurst();

    setTimeout(() => {
        document.body.innerHTML = `
            <div class="particles-container" id="particles"></div>
            <div class="floating-hearts-bg" id="floatingHearts"></div>
            <div class="container celebration">
                <h1 class="odiya-text glow-text" style="font-size: 2.5rem;">🎉 Yay! I knew it! 🎉</h1>
                <h2 class="english-sub" style="font-size: 1.3rem; margin-top: 1rem;">Happy Valentine's Day!</h2>
                <div class="names">
                    <span class="name">Shreya Das</span>
                    <span class="heart">❤️</span>
                </div>
                <img src="https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif" alt="Celebration" style="width: 100%; max-width: 300px; border-radius: 20px; margin: 20px 0; box-shadow: 0 10px 40px rgba(255, 77, 109, 0.5);">
                <p style="font-size: 1.5rem; color: var(--primary-color); font-family: 'Pacifico', cursive; margin-top: 20px; animation: namesPulse 2s ease-in-out infinite;">
                    You made my day! 💕✨
                </p>
                <p style="font-size: 1.1rem; color: #590d22; margin-top: 15px; font-style: italic;">
                    I love you so much! 🌹
                </p>
            </div>
        `;

        // Restart all effects
        createParticles();
        createFloatingHearts();
        createConfetti();
        createHeartExplosion();
    }, 300);
}

// Particle system
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;

    setInterval(() => {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
        particle.style.animationDelay = Math.random() * 2 + 's';
        particlesContainer.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 8000);
    }, 300);
}

// Floating hearts
function createFloatingHearts() {
    const heartsContainer = document.getElementById('floatingHearts');
    if (!heartsContainer) return;

    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.innerHTML = ['❤️', '💕', '💖', '💗', '💝'][Math.floor(Math.random() * 5)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6000);
    }, 500);
}

// Sparkles around title
function createSparkles() {
    const sparklesContainer = document.getElementById('sparkles');
    if (!sparklesContainer) return;

    setInterval(() => {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDelay = Math.random() + 's';
        sparklesContainer.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 1500);
    }, 400);
}

// Confetti effect
function createConfetti() {
    const colors = ['#ff4d6d', '#ff8fa3', '#ffd700', '#ff69b4', '#ff1493', '#00ff00', '#00ffff'];

    setInterval(() => {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = Math.random() * 10 + 5 + 'px';
        confetti.style.height = Math.random() * 10 + 5 + 'px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-20px';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '1000';
        confetti.style.opacity = '0.8';
        confetti.style.animation = 'particleFloat 4s linear';
        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 4000);
    }, 100);
}

// Heart explosion effect
function createHeartExplosion() {
    setInterval(() => {
        const heart = document.createElement('div');
        heart.innerHTML = '💖';
        heart.style.position = 'fixed';
        heart.style.fontSize = Math.random() * 30 + 15 + 'px';
        heart.style.left = '50%';
        heart.style.top = '50%';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '1000';

        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 200 + 100;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;

        let x = 0, y = 0;
        const animation = setInterval(() => {
            x += vx * 0.016;
            y += vy * 0.016 + 50 * 0.016;
            heart.style.transform = `translate(${x}px, ${y}px) rotate(${x}deg)`;
            heart.style.opacity = Math.max(0, 1 - y / 500);
        }, 16);

        document.body.appendChild(heart);

        setTimeout(() => {
            clearInterval(animation);
            heart.remove();
        }, 3000);
    }, 250);
}

// Burst particles from element
function createBurstParticles(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.innerHTML = '✨';
        particle.style.position = 'fixed';
        particle.style.left = centerX + 'px';
        particle.style.top = centerY + 'px';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '10000';
        particle.style.fontSize = '20px';

        const angle = (Math.PI * 2 * i) / 30;
        const velocity = Math.random() * 100 + 50;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;

        let x = 0, y = 0, opacity = 1;
        const animation = setInterval(() => {
            x += vx * 0.016;
            y += vy * 0.016;
            opacity -= 0.02;
            particle.style.transform = `translate(${x}px, ${y}px)`;
            particle.style.opacity = opacity;

            if (opacity <= 0) {
                clearInterval(animation);
                particle.remove();
            }
        }, 16);

        document.body.appendChild(particle);
    }
}

// Massive burst on Yes click
function createMassiveBurst() {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    for (let i = 0; i < 80; i++) {
        const particle = document.createElement('div');
        particle.innerHTML = ['❤️', '💕', '💖', '✨', '⭐', '🌟'][Math.floor(Math.random() * 6)];
        particle.style.position = 'fixed';
        particle.style.left = centerX + 'px';
        particle.style.top = centerY + 'px';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '10000';
        particle.style.fontSize = Math.random() * 30 + 15 + 'px';

        const angle = (Math.PI * 2 * i) / 80;
        const velocity = Math.random() * 300 + 100;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;

        let x = 0, y = 0, opacity = 1;
        const animation = setInterval(() => {
            x += vx * 0.016;
            y += vy * 0.016;
            opacity -= 0.015;
            particle.style.transform = `translate(${x}px, ${y}px) rotate(${x * 2}deg)`;
            particle.style.opacity = opacity;

            if (opacity <= 0) {
                clearInterval(animation);
                particle.remove();
            }
        }, 16);

        document.body.appendChild(particle);
    }
}
