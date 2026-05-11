// ═════════════════════════════════════════════════════════════
// SISTEMA DE MÚSICA
// ═════════════════════════════════════════════════════════════

class MusicSystem {
    constructor() {
        this.loginMusic = document.getElementById('music-login');
        this.mainMusic = document.getElementById('music-main');
        
        // Configurar volumen inicial
        this.loginMusic.volume = 0.3; // Volumen bajo elegante
        this.mainMusic.volume = 0;     // Empieza en 0 para fade in
        
        // Permitir reproducción automática con sonido silenciado si es necesario
        this.loginMusic.muted = false;
        this.mainMusic.muted = false;
    }

    playLoginMusic() {
        try {
            // Detener música principal si está sonando
            this.mainMusic.pause();
            this.mainMusic.currentTime = 0;
            
            // Reproducir música login
            this.loginMusic.currentTime = 0;
            this.loginMusic.loop = true; // Loop infinito hasta login
            
            const playPromise = this.loginMusic.play();
            
            if (playPromise !== undefined) {
                playPromise
                    .then(() => {
                        console.log('🎵 Música login reproduciéndose...');
                    })
                    .catch(error => {
                        console.log('⚠️ Autoplay bloqueado. Usuario debe interactuar primero.');
                        // El navegador permite play() después de user interaction
                    });
            }
        } catch (error) {
            console.log('Error reproduciendo música login:', error);
        }
    }

    stopLoginMusic(callback) {
        // Fade out de música login
        const fadeOut = setInterval(() => {
            if (this.loginMusic.volume > 0) {
                this.loginMusic.volume = Math.max(0, this.loginMusic.volume - 0.05);
            } else {
                clearInterval(fadeOut);
                this.loginMusic.pause();
                this.loginMusic.currentTime = 0;
                this.loginMusic.loop = false;
                if (callback) callback();
            }
        }, 100);
    }

    playMainMusic() {
        try {
            // Detener música login
            this.loginMusic.pause();
            this.loginMusic.currentTime = 0;
            
            // Preparar música principal
            this.mainMusic.currentTime = 0;
            this.mainMusic.loop = true; // Loop infinito
            this.mainMusic.volume = 0;  // Empezar en 0
            
            const playPromise = this.mainMusic.play();
            
            if (playPromise !== undefined) {
                playPromise
                    .then(() => {
                        // Fade in de música main
                        this.fadeInMainMusic();
                        console.log('🎵 Música main reproduciéndose...');
                    })
                    .catch(error => {
                        console.log('Error reproduciendo música main:', error);
                    });
            }
        } catch (error) {
            console.log('Error en playMainMusic:', error);
        }
    }

    fadeInMainMusic() {
        const fadeIn = setInterval(() => {
            if (this.mainMusic.volume < 0.3) {
                this.mainMusic.volume = Math.min(0.3, this.mainMusic.volume + 0.02);
            } else {
                clearInterval(fadeIn);
                console.log('🎵 Música main a volumen normal');
            }
        }, 100);
    }

    setVolume(element, volume) {
        element.volume = Math.max(0, Math.min(1, volume));
    }

    toggleMute() {
        this.loginMusic.muted = !this.loginMusic.muted;
        this.mainMusic.muted = !this.mainMusic.muted;
    }
}

// Instancia global de música
let musicSystem;

// ═════════════════════════════════════════════════════════════
// SISTEMA DE PARTÍCULAS FLOTANTES
// ═════════════════════════════════════════════════════════════

class ParticleSystem {
    constructor() {
        this.particles = [];
        this.container = document.getElementById('particles-container');
    }

    createSparkle(x, y) {
        const particle = document.createElement('div');
        particle.className = 'particle sparkle';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        
        const size = Math.random() * 6 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        const duration = Math.random() * 1000 + 500;
        particle.style.animation = `sparkleFloat ${duration}ms ease-out forwards`;
        
        this.container.appendChild(particle);
        
        setTimeout(() => particle.remove(), duration);
    }

    createMultipleSparkles(x, y, count = 5) {
        for (let i = 0; i < count; i++) {
            const offsetX = (Math.random() - 0.5) * 100;
            const offsetY = (Math.random() - 0.5) * 100;
            setTimeout(() => {
                this.createSparkle(x + offsetX, y + offsetY);
            }, Math.random() * 200);
        }
    }
}

// ═════════════════════════════════════════════════════════════
// CUSTOM CURSOR
// ═════════════════════════════════════════════════════════════

class CustomCursor {
    constructor() {
        this.cursor = document.getElementById('custom-cursor');
        this.x = 0;
        this.y = 0;
        this.particles = new ParticleSystem();
        
        document.addEventListener('mousemove', (e) => this.move(e));
    }

    move(e) {
        this.x = e.clientX;
        this.y = e.clientY;
        
        this.cursor.style.left = (this.x - 6) + 'px';
        this.cursor.style.top = (this.y - 6) + 'px';
        
        // Partículas ocasionales
        if (Math.random() < 0.3) {
            this.particles.createSparkle(this.x, this.y);
        }
    }
}

// ═════════════════════════════════════════════════════════════
// SISTEMA DE CORAZONES CAYENDO
// ═════════════════════════════════════════════════════════════

class FallingHearts {
    constructor() {
        this.container = document.getElementById('hearts-container');
        this.hearts = ['❤️', '💗', '💕', '💖', '💝'];
        this.isActive = false;
    }

    start() {
        this.isActive = true;
        this.spawnHearts();
    }

    stop() {
        this.isActive = false;
    }

    spawnHearts() {
        if (!this.isActive) return;
        
        const heart = document.createElement('div');
        heart.className = 'falling-heart';
        heart.textContent = this.hearts[Math.floor(Math.random() * this.hearts.length)];
        
        const x = Math.random() * window.innerWidth;
        heart.style.left = x + 'px';
        heart.style.top = '-50px';
        
        const duration = Math.random() * 3000 + 4000;
        heart.style.animation = `heartFall ${duration}ms linear forwards`;
        
        this.container.appendChild(heart);
        
        setTimeout(() => heart.remove(), duration);
        
        // Siguiente corazón
        setTimeout(() => this.spawnHearts(), Math.random() * 500 + 300);
    }
}

// ═════════════════════════════════════════════════════════════
// LOGIN SYSTEM
// ═════════════════════════════════════════════════════════════

class LoginSystem {
    constructor() {
        this.form = document.getElementById('login-form');
        this.usernameInput = document.getElementById('username');
        this.passwordInput = document.getElementById('password');
        this.loginScreen = document.getElementById('login-screen');
        this.mainScreen = document.getElementById('main-screen');
        this.hintsBtn = document.getElementById('hints-btn');
        this.hintsModal = document.getElementById('hints-modal');
        this.closeHintsBtn = document.getElementById('close-hints');
        this.particles = new ParticleSystem();
        
        // CREDENCIALES CORRECTAS
        this.correctUsername = 'PUDIN DE ALIM';
        this.correctPassword = 'La mujer de mi PUDIN';
        
        this.setupEventListeners();
    }

    setupEventListeners() {
        this.form.addEventListener('submit', (e) => this.handleLogin(e));
        this.hintsBtn.addEventListener('click', () => this.openHints());
        this.closeHintsBtn.addEventListener('click', () => this.closeHints());
        this.hintsModal.addEventListener('click', (e) => {
            if (e.target === this.hintsModal) this.closeHints();
        });
    }

    handleLogin(e) {
        e.preventDefault();
        
        const username = this.usernameInput.value.trim();
        const password = this.passwordInput.value.trim();
        
        if (username === this.correctUsername && password === this.correctPassword) {
            this.successLogin();
        } else {
            this.errorLogin();
        }
    }

    successLogin() {
        // Efecto de éxito
        this.particles.createMultipleSparkles(
            window.innerWidth / 2,
            window.innerHeight / 2,
            20
        );
        
        // Desactivar inputs
        this.usernameInput.disabled = true;
        this.passwordInput.disabled = true;
        
        // Transición cinematográfica
        this.transitionToMain();
    }

    errorLogin() {
        // Vibración del formulario
        this.form.style.animation = 'none';
        setTimeout(() => {
            this.form.style.animation = 'shake 0.5s ease-in-out';
        }, 10);
        
        // Limpiar inputs
        this.passwordInput.value = '';
        this.passwordInput.focus();
        
        // Mensaje de error
        alert('Contraseña incorrecta 💔\n\nIntenta de nuevo, mi amor...');
    }

    openHints() {
        this.hintsModal.classList.add('active');
        this.particles.createMultipleSparkles(
            window.innerWidth / 2,
            window.innerHeight / 2,
            8
        );
    }

    closeHints() {
        this.hintsModal.classList.remove('active');
    }

    transitionToMain() {
        // Fade out login Y música login simultáneamente
        musicSystem.stopLoginMusic(() => {
            // Cuando termina fade out de música login...
            // Reproducir música main
            musicSystem.playMainMusic();
        });
        
        // Transición visual
        setTimeout(() => {
            this.loginScreen.classList.add('hidden');
            this.mainScreen.classList.add('active');
            
            // Iniciar sistema de corazones
            fallingHearts.start();
            
            // Iniciar experiencia principal
            mainExperience.start();
        }, 500);
    }
}

// ═════════════════════════════════════════════════════════════
// MAIN EXPERIENCE
// ═════════════════════════════════════════════════════════════

class MainExperience {
    constructor() {
        this.siBtn = document.querySelector('.si-btn');
        this.noBtn = document.querySelector('.no-btn');
        this.responseMsg = document.getElementById('response-message');
        this.letterSection = document.querySelector('.letter-section');
        this.gallerySection = document.querySelector('.gallery-section');
        this.letterContent = document.getElementById('letter-content');
        this.particles = new ParticleSystem();
        this.isStarted = false;
        
        this.setupEventListeners();
    }

    setupEventListeners() {
        this.siBtn.addEventListener('click', () => this.handleSiResponse());
        this.noBtn.addEventListener('click', () => this.handleNoResponse());
    }

    start() {
        if (this.isStarted) return;
        this.isStarted = true;
        
        // Mostrar mensaje principal con efecto
        this.showMainMessage();
    }

    showMainMessage() {
        // Ya está visible por CSS, solo agregamos efectos
        console.log('Experiencia iniciada 💗');
    }

    handleSiResponse() {
        const message = "Entonces tendré que recordarte todos los días cuánto te amo ❤️";
        this.showResponse(message);
    }

    handleNoResponse() {
        const message = "Sabía que mi niña hermosa confiaba en mí 💗";
        this.showResponse(message);
    }

    showResponse(message) {
        // Crear explosión de corazones
        this.particles.createMultipleSparkles(
            window.innerWidth / 2,
            window.innerHeight / 2,
            25
        );
        
        // Mostrar mensaje con efecto typing
        this.responseMsg.classList.remove('hidden');
        this.responseMsg.textContent = '';
        
        let index = 0;
        const typeMessage = () => {
            if (index < message.length) {
                this.responseMsg.textContent += message[index];
                index++;
                setTimeout(typeMessage, 50);
            } else {
                // Después de mostrar respuesta, mostrar carta
                setTimeout(() => this.showLetter(), 2000);
            }
        };
        
        typeMessage();
    }

    showLetter() {
        // Desactivar botones
        this.siBtn.disabled = true;
        this.noBtn.disabled = true;
        
        // Mostrar sección de carta
        this.letterSection.classList.add('active');
        
        // Escribir carta con efecto typing
        this.typewriterEffect();
        
        // Después de la carta, mostrar galería
        setTimeout(() => {
            this.gallerySection.classList.add('active');
            
            // Crear explosión final de partículas
            this.particles.createMultipleSparkles(
                window.innerWidth / 2,
                window.innerHeight / 2,
                30
            );
        }, 8000);
    }

    typewriterEffect() {
        const text = `Mi amor,

Qué semana tuvimos… una semana demasiado divertida, llena de conversaciones lindas, de momentos intensos y de sentirte cada vez más cerca de mí. Y sí amor, no voy a mentirte… hubo temas demasiado explícitos que me encantaron JAJAJA, me hiciste sentir demasiado feliz de poder compartir esa confianza contigo. Me encanta que podamos hablar de todo, sin discusiones, sin tensión, solo siendo nosotros.

A veces siento que no tengo mucho que decirte, pero luego me doy cuenta de que contigo hasta el silencio se siente bonito. Porque tú eres hermosa, un ángel, demasiado divina. Tu presencia sola ya hace que todo se sienta diferente.

Yo sé que pronto nos veremos… y haremos muchísimas cosas amor, PERO MUCHÍSIMAS COSASSSS JEJEJE. Y sinceramente nunca había sentido la necesidad de cuidar tanto a alguien hasta que llegaste tú a mi vida. Me aterra imaginarte llorando, triste, molesta conmigo o con la vida, me preocupa que no comas, que estés sola o que te sientas mal. Porque ahora mi mente piensa en ti todo el tiempo… en cuidarte, protegerte y amar muy bien a la niña hermosa que vive dentro de ti.

Eres mía amor, eres mi prioridad. Tu salud, tu tranquilidad y tu felicidad son mi prioridad. Te amo mi amor. Amo tus ojos, tus labios, tu alma, tu manera de ser, tu sonrisa… amo absolutamente todo de ti. Y me gustas exactamente tal y como eres.

ERES PERFECTA ante mis ojos y ante los ojos de Dios. El Señor te hizo como una obra hermosa, divina y única, y sé que cualquiera que vea tu corazón puede darse cuenta de eso. Eres un ejemplo claro de belleza y perfección para mí.

Te amo demasiado mi amor.
Tengamos un hermoso inicio de semana juntos, aunque sea a la distancia.

Con muchísimo, muchísimo amorrrr 💗

Tu pudín,
Alim`;
        
        this.letterContent.textContent = '';
        let index = 0;
        
        const type = () => {
            if (index < text.length) {
                this.letterContent.textContent += text[index];
                
                // Scroll automático
                this.letterContent.scrollTop = this.letterContent.scrollHeight;
                
                // Velocidad variable según caracteres
                let delay = 30;
                if (text[index] === '\n') delay = 100;
                
                index++;
                setTimeout(type, delay);
            }
        };
        
        type();
    }
}

// ═════════════════════════════════════════════════════════════
// INICIALIZACIÓN
// ═════════════════════════════════════════════════════════════

let customCursor;
let particleSystem;
let fallingHearts;
let loginSystem;
let mainExperience;

window.addEventListener('DOMContentLoaded', () => {
    // Inicializar PRIMERO el sistema de música
    musicSystem = new MusicSystem();
    
    // Intentar reproducir música login
    // Nota: Los navegadores modernos pueden requerir user interaction
    musicSystem.playLoginMusic();
    
    // Agregar listener para permitir autoplay después de cualquier click
    document.addEventListener('click', () => {
        if (musicSystem.loginMusic.paused) {
            musicSystem.playLoginMusic();
        }
    }, { once: true });
    
    // Inicializar otros sistemas
    customCursor = new CustomCursor();
    particleSystem = new ParticleSystem();
    fallingHearts = new FallingHearts();
    loginSystem = new LoginSystem();
    mainExperience = new MainExperience();
    
    // Crear partículas flotantes de fondo
    createBackgroundParticles();
});

// ═════════════════════════════════════════════════════════════
// PARTÍCULAS DE FONDO
// ═════════════════════════════════════════════════════════════

function createBackgroundParticles() {
    const container = document.getElementById('particles-container');
    
    setInterval(() => {
        if (document.getElementById('login-screen').classList.contains('active')) {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            
            const particle = document.createElement('div');
            particle.className = 'particle sparkle';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.opacity = Math.random() * 0.5 + 0.3;
            
            const size = Math.random() * 3 + 1;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            
            const duration = Math.random() * 3000 + 2000;
            particle.style.animation = `sparkleFloat ${duration}ms ease-out forwards`;
            
            container.appendChild(particle);
            
            setTimeout(() => particle.remove(), duration);
        }
    }, 300);
}

// Sistema de música completamente integrado en clase MusicSystem
// No se necesitan funciones adicionales

// ═════════════════════════════════════════════════════════════
// ANIMACIÓN CSS SHAKE (para error)
// ═════════════════════════════════════════════════════════════

const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
        20%, 40%, 60%, 80% { transform: translateX(10px); }
    }
    
    @keyframes sparkleFloat {
        to {
            transform: translateY(-100px) translateX(var(--tx, 0));
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ═════════════════════════════════════════════════════════════
// RESPONSIVE ADJUSTMENTS
// ═════════════════════════════════════════════════════════════

window.addEventListener('resize', () => {
    // Ajustar responsive
});

// ═════════════════════════════════════════════════════════════
// PREVENIR CIERTAS ACCIONES
// ═════════════════════════════════════════════════════════════

document.addEventListener('contextmenu', (e) => {
    // Permitir menú contextual, solo es una carta de amor
});
