// STATE
let chapter = 1;
let noAttempts = 0;
let maybeAttempts = 0;
let noBtnMoved = false;

// MESSAGES
const echoMessages = [
    "Wait... are you sure? 🌙",
    "My heart is waiting... 💫",
    "Please reconsider... ✨",
    "I believe in us 🌟",
    "Give love a chance... 💕",
    "You make me complete 🦋",
    "Together we shine brighter ⭐",
    "My heart chose you 💝",
    "You're my everything 🌸",
    "Please say yes... 🥺",
    "I need you 💗",
    "You're my universe 🌌",
    "Forever starts with yes 💫",
    "Choose us, choose love 💖"
];

const contemplationMessages = [
    "Take all the time you need... ⏳",
    "I'll wait for you, always 🌙",
    "Your heart knows the answer ✨",
    "Listen to what your soul whispers 💫",
    "I'm here, whenever you're ready 🌟",
    "Our story is just beginning 💕",
    "You feel it too, don't you? 💝",
    "The stars are aligned for us ⭐"
];

// DOM
const elements = {
    yesBtn1: document.getElementById('yesBtn1'),
    noBtn: document.getElementById('noBtn'),
    echo1: document.getElementById('echo1'),
    yesBtn2: document.getElementById('yesBtn2'),
    maybeBtn: document.getElementById('maybeBtn'),
    echo2: document.getElementById('echo2'),
    restartBtn: document.getElementById('restartBtn'),
    timestamp: document.getElementById('timestamp'),
    particles: document.getElementById('particles'),
    celebration: document.getElementById('celebration')
};

// PARTICLE MAGIC
function initParticles() {
    const canvas = elements.particles;
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = Math.min(60, Math.floor(canvas.width / 15));
    
    class MagicParticle {
        constructor() {
            this.reset();
        }
        
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.opacity = Math.random() * 0.5 + 0.3;
            this.color = this.randomColor();
        }
        
        randomColor() {
            const colors = [
                'rgba(255, 179, 186, ',
                'rgba(224, 187, 228, ',
                'rgba(255, 218, 185, ',
                'rgba(255, 204, 203, '
            ];
            return colors[Math.floor(Math.random() * colors.length)];
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
        
        draw() {
            ctx.fillStyle = this.color + this.opacity + ')';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    for (let i = 0; i < particleCount; i++) {
        particles.push(new MagicParticle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        particles.forEach((p1, i) => {
            particles.slice(i + 1).forEach(p2 => {
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 120) {
                    ctx.strokeStyle = `rgba(255, 179, 186, ${0.15 * (1 - distance / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            });
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// NAVIGATION
function transitionTo(chapterNum) {
    const chapters = document.querySelectorAll('.chapter');
    chapters.forEach(c => c.classList.remove('active'));
    
    setTimeout(() => {
        const target = document.getElementById(`chapter${chapterNum}`);
        if (target) {
            target.classList.add('active');
            chapter = chapterNum;
            
            if (chapterNum === 3) {
                setTimeout(beginCelebration, 600);
            }
        }
    }, 400);
}

// CHAPTER 1: NO BUTTON ESCAPE
function escapeNo() {
    const noBtn = elements.noBtn;
    const yesBtn = elements.yesBtn1;
    
    noAttempts++;
    
    // Show message
    const msgIndex = (noAttempts - 1) % echoMessages.length;
    elements.echo1.textContent = echoMessages[msgIndex];
    elements.echo1.style.opacity = '1';
    
    // Move to body ONCE to escape parent transforms
    if (!noBtnMoved) {
        document.body.appendChild(noBtn);
        noBtnMoved = true;
    }
    
    // Get dimensions
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const btnW = 180;
    const btnH = 56;
    
    // Calculate safe position
    const margin = 60;
    const minX = margin;
    const maxX = vw - btnW - margin;
    const minY = margin;
    const maxY = vh - btnH - margin;
    
    let newX = minX + Math.random() * (maxX - minX);
    let newY = minY + Math.random() * (maxY - minY);
    
    newX = Math.max(minX, Math.min(newX, maxX));
    newY = Math.max(minY, Math.min(newY, maxY));
    
    // Apply position
    noBtn.style.position = 'fixed';
    noBtn.style.left = newX + 'px';
    noBtn.style.top = newY + 'px';
    noBtn.style.zIndex = '9999';
    noBtn.style.transform = 'none';
    noBtn.style.transition = 'left 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55), top 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    
    // Enhance yes button
    if (noAttempts === 3) {
        yesBtn.style.transform = 'scale(1.1)';
        yesBtn.style.boxShadow = '0 15px 50px rgba(255, 107, 157, 0.4)';
    } else if (noAttempts === 6) {
        yesBtn.style.transform = 'scale(1.18)';
    } else if (noAttempts === 10) {
        yesBtn.style.transform = 'scale(1.25)';
        noBtn.querySelector('.choice-text').textContent = '🥺 Please...';
    } else if (noAttempts === 15) {
        yesBtn.style.transform = 'scale(1.35)';
        noBtn.querySelector('.choice-text').textContent = '💕 Okay okay!';
    }
}

function acceptLove1() {
    const noBtn = elements.noBtn;
    
    createHeartBurst(elements.yesBtn1);
    elements.yesBtn1.style.transform = 'scale(0.95)';
    
    // HIDE NO BUTTON COMPLETELY
    noBtn.style.display = 'none';
    
    setTimeout(() => {
        transitionTo(2);
        elements.yesBtn1.style.transform = '';
    }, 400);
}

// CHAPTER 2: MAYBE BUTTON
function contemplate() {
    const maybeBtn = elements.maybeBtn;
    const yesBtn = elements.yesBtn2;
    
    maybeAttempts++;
    
    maybeBtn.classList.add('shake');
    setTimeout(() => maybeBtn.classList.remove('shake'), 400);
    
    const msgIndex = (maybeAttempts - 1) % contemplationMessages.length;
    elements.echo2.textContent = contemplationMessages[msgIndex];
    elements.echo2.style.opacity = '1';
    
    const currentSize = parseFloat(window.getComputedStyle(maybeBtn).fontSize);
    if (currentSize > 13) {
        maybeBtn.style.fontSize = `${currentSize - 1.2}px`;
        maybeBtn.style.padding = '1rem 2rem';
    }
    
    if (maybeAttempts === 2) {
        yesBtn.style.transform = 'scale(1.1)';
    } else if (maybeAttempts === 4) {
        yesBtn.style.transform = 'scale(1.18)';
    } else if (maybeAttempts === 7) {
        yesBtn.style.transform = 'scale(1.28)';
        maybeBtn.querySelector('.choice-text').textContent = '💫 I surrender...';
    }
}

function acceptLove2() {
    createHeartBurst(elements.yesBtn2);
    elements.yesBtn2.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        transitionTo(3);
    }, 400);
}

// CHAPTER 3: CELEBRATION
function beginCelebration() {
    const now = new Date();
    const options = { 
        weekday: 'long',
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    elements.timestamp.textContent = now.toLocaleDateString('en-US', options);
    
    launchCelebration();
    setTimeout(createMultipleBursts, 1200);
}

// CELEBRATION EFFECTS
function launchCelebration() {
    const canvas = elements.celebration;
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const colors = [
        '#FFB3BA', '#FFD700', '#FF69B4', '#E0BBE4',
        '#FFDAB9', '#FFA500', '#FF1493', '#DDA0DD'
    ];
    const emojis = ['💕', '💗', '💖', '💝', '💓', '💞', '❤️', '✨', '🌟', '💫', '⭐', '🎉'];
    
    class Confetti {
        constructor() {
            this.reset();
        }
        
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = -20;
            this.size = Math.random() * 10 + 6;
            this.speedY = Math.random() * 4 + 2;
            this.speedX = (Math.random() - 0.5) * 3;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.emoji = emojis[Math.floor(Math.random() * emojis.length)];
            this.isEmoji = Math.random() > 0.4;
            this.rotation = Math.random() * 360;
            this.rotationSpeed = (Math.random() - 0.5) * 8;
            this.opacity = 1;
        }
        
        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.rotation += this.rotationSpeed;
            
            if (this.y > canvas.height + 100) {
                this.reset();
            }
        }
        
        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.translate(this.x, this.y);
            ctx.rotate((this.rotation * Math.PI) / 180);
            
            if (this.isEmoji) {
                ctx.font = `${this.size * 2.5}px Arial`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(this.emoji, 0, 0);
            } else {
                ctx.fillStyle = this.color;
                ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            }
            
            ctx.restore();
        }
    }
    
    for (let i = 0; i < 100; i++) {
        particles.push(new Confetti());
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }
    
    animate();
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// HEART BURST MAGIC
function createHeartBurst(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const hearts = ['💕', '💗', '💖', '💝', '💓', '💞', '✨', '🌟'];
    const count = 16;
    
    for (let i = 0; i < count; i++) {
        const heart = document.createElement('div');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            font-size: ${Math.random() * 10 + 20}px;
            pointer-events: none;
            z-index: 99999;
        `;
        document.body.appendChild(heart);
        
        const angle = (360 / count) * i;
        const distance = Math.random() * 50 + 100;
        const rad = (angle * Math.PI) / 180;
        const endX = centerX + Math.cos(rad) * distance;
        const endY = centerY + Math.sin(rad) * distance;
        
        const animation = heart.animate([
            { 
                transform: 'translate(0, 0) scale(0) rotate(0deg)', 
                opacity: 1 
            },
            { 
                transform: `translate(${endX - centerX}px, ${endY - centerY}px) scale(1.5) rotate(${Math.random() * 360}deg)`, 
                opacity: 0 
            }
        ], {
            duration: 1200,
            easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
        });
        
        animation.onfinish = () => heart.remove();
    }
}

function createMultipleBursts() {
    for (let i = 0; i < 6; i++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            createBurstAt(x, y);
        }, i * 350);
    }
}

function createBurstAt(x, y) {
    const hearts = ['💕', '💗', '💖', '💝', '✨', '🌟', '💫', '⭐'];
    const count = 12;
    
    for (let i = 0; i < count; i++) {
        const heart = document.createElement('div');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            font-size: ${Math.random() * 12 + 24}px;
            pointer-events: none;
            z-index: 99999;
        `;
        document.body.appendChild(heart);
        
        const angle = (360 / count) * i;
        const distance = Math.random() * 40 + 80;
        const rad = (angle * Math.PI) / 180;
        const endX = x + Math.cos(rad) * distance;
        const endY = y + Math.sin(rad) * distance;
        
        const animation = heart.animate([
            { 
                transform: 'translate(0, 0) scale(0)', 
                opacity: 1 
            },
            { 
                transform: `translate(${endX - x}px, ${endY - y}px) scale(1.3)`, 
                opacity: 0 
            }
        ], {
            duration: 1000,
            easing: 'ease-out'
        });
        
        animation.onfinish = () => heart.remove();
    }
}

// EVENT LISTENERS
function bindEvents() {
    // Chapter 1
    elements.yesBtn1.addEventListener('click', acceptLove1);
    
    elements.noBtn.addEventListener('mouseenter', escapeNo);
    elements.noBtn.addEventListener('click', (e) => {
        e.preventDefault();
        escapeNo();
    });
    elements.noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        escapeNo();
    }, { passive: false });
    
    // Chapter 2
    elements.yesBtn2.addEventListener('click', acceptLove2);
    elements.maybeBtn.addEventListener('click', contemplate);
    
    // Chapter 3
    elements.restartBtn.addEventListener('click', () => {
        location.reload();
    });
}

// INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    bindEvents();
    transitionTo(1);
});