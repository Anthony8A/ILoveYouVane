document.addEventListener('DOMContentLoaded', () => {

    // Seleccionamos los elementos que vamos a usar
    const envelope = document.getElementById('envelope');
    const letterModal = document.getElementById('letter-modal');
    const closeButton = document.getElementById('close-letter');
    const music = document.getElementById('bg-music');
    const musicToggle = document.getElementById('music-toggle');
    const container = document.querySelector('.main-container');

    let isMusicPlaying = false;

    // --- Lógica de la Música ---

    // Función para intentar reproducir la música
    function playMusic() {
        music.play().then(() => {
            isMusicPlaying = true;
            musicToggle.textContent = '⏸️';
        }).catch(error => {
            // La reproducción automática falló, esperamos interacción
            console.log("Reproducción automática bloqueada. Esperando clic.");
        });
    }

    // Intenta reproducir al cargar la página
    playMusic();

    // Si la música no se pudo iniciar, este evento la iniciará con el primer clic
    document.body.addEventListener('click', () => {
        if (!isMusicPlaying) {
            playMusic();
        }
    }, { once: true }); // 'once: true' hace que este evento solo se dispare una vez

    // Botón para pausar/reanudar la música
    musicToggle.addEventListener('click', (e) => {
        e.stopPropagation(); // Evita que el clic cierre la carta si está abierta
        if (isMusicPlaying) {
            music.pause();
            musicToggle.textContent = '🎵';
        } else {
            music.play();
            musicToggle.textContent = '⏸️';
        }
        isMusicPlaying = !isMusicPlaying;
    });

    // --- Lógica de la Carta ---

    // Muestra el sobre después de 3 segundos
    setTimeout(() => {
        envelope.style.display = 'block';
    }, 3000);

    // Al hacer clic en el sobre
    envelope.addEventListener('click', () => {
        letterModal.classList.remove('hidden');
        envelope.style.display = 'none'; // Oculta el sobre
    });

    // Al cerrar la carta
    closeButton.addEventListener('click', () => {
        letterModal.classList.add('hidden');
        envelope.style.display = 'block'; // Muestra el sobre de nuevo
    });

    // --- Efectos Dinámicos ---

    // Función para crear un corazón
    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤️';
        
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 2 + 3) + 's'; // Duración entre 3s y 5s
        
        container.appendChild(heart);
        
        // Remueve el corazón después de que termine su animación
        setTimeout(() => {
            heart.remove();
        }, 5000);
    }

    // Función para crear un "te amo"
    function createTeAmo() {
        const teAmo = document.createElement('div');
        teAmo.classList.add('te-amo');
        teAmo.innerText = 'te amo';
        
        teAmo.style.left = Math.random() * 90 + 'vw';
        teAmo.style.top = Math.random() * 90 + 'vh';
        
        container.appendChild(teAmo);
        
        // Remueve el texto después de 4 segundos
        setTimeout(() => {
            teAmo.remove();
        }, 4000);
    }

    // Función para crear una estrella fugaz
    function createShootingStar() {
        const star = document.createElement('div');
        star.classList.add('shooting-star');
        
        star.style.top = Math.random() * 50 + 'vh'; // Solo en la mitad superior
        star.style.left = Math.random() * 100 + 'vw';
        star.style.animationDelay = (Math.random() * 5) + 's'; // Retraso aleatorio
        
        container.appendChild(star);
        
        // Remueve la estrella después de su animación
        setTimeout(() => {
            star.remove();
        }, 8000); // 3s de animación + 5s de delay máximo
    }

    // Función para crear un sticker flotante
    function createSticker() {
        const sticker = document.createElement('div');
        sticker.classList.add('sticker');

        // 1. Elige un número de sticker al azar (del 1 al 20)
        const stickerNum = Math.floor(Math.random() * 20) + 1;
        // Asumimos que son .png para la transparencia
        sticker.style.backgroundImage = `url('stiker${stickerNum}.png')`; 
        
        // 2. Posición horizontal aleatoria
        sticker.style.left = Math.random() * 95 + 'vw';

        // 3. Duración (velocidad) aleatoria
        // Durará entre 8 y 13 segundos
        const duration = (Math.random() * 5 + 8); 
        sticker.style.animationDuration = duration + 's';

        // 4. Tamaño aleatorio
        // Tamaño entre 60px y 100px
        const size = (Math.random() * 40 + 60); 
        sticker.style.width = size + 'px';
        sticker.style.height = size + 'px';

        container.appendChild(sticker);
        
        // 5. Remueve el sticker después de que termine su animación
        setTimeout(() => {
            sticker.remove();
        }, duration * 1000); // Multiplica por 1000 para pasar de seg a milisegundos
    }

    // Inicia los intervalos para crear los efectos
    setInterval(createHeart, 800);
    setInterval(createTeAmo, 1500);
    setInterval(createSticker, 1000); // <-- AÑADE ESTA LÍNEA (1 sticker por segundo)**
    
    // Crea 5 estrellas fugaces al inicio con delays aleatorios
    for(let i = 0; i < 5; i++) {
        createShootingStar();
    }
});