document.addEventListener('DOMContentLoaded', () => {
    // --------------------------------------------------------
    // LÓGICA DE INVITADO / AUTH (HOME)
    // --------------------------------------------------------
    const authModal = document.getElementById('authModal');
    const closeModal = document.getElementById('closeModal');
    const navLinks = document.querySelectorAll('.nav-links a');
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const modalTitle = document.getElementById('modalTitle');
    const submitBtn = document.querySelector('.submit-btn');

    // Función para mostrar el modal en modo específico
    const openAuth = (mode) => {
        if (!authModal) return;
        
        authModal.classList.add('active');
        if (mode === 'login') {
            authModal.classList.add('is-login');
            if (modalTitle) modalTitle.textContent = "Iniciar Sesión";
            if (submitBtn) submitBtn.textContent = "Entrar";
        } else {
            authModal.classList.remove('is-login');
            if (modalTitle) modalTitle.textContent = "Registro";
            if (submitBtn) submitBtn.textContent = "Completar Registro";
        }
    };

    // Botones de la barra de navegación
    if (loginBtn) {
        loginBtn.addEventListener('click', () => openAuth('login'));
    }
    if (registerBtn) {
        registerBtn.addEventListener('click', () => openAuth('register'));
    }

    // Bloquear enlaces de navegación y pedir login
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            openAuth('login'); // Pedir login para otras secciones
        });
    });

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            authModal.classList.remove('active');
        });
    }

    // --------------------------------------------------------
    // PÁGINA HOME (Ediciones Anteriores Modal) - FUNCIONAL PARA INVITADOS
    // --------------------------------------------------------
    const editionCards = document.querySelectorAll('.edition-card');
    const editionVideoModal = document.getElementById('editionVideoModal');
    const closeEditionVideoModal = document.getElementById('closeEditionVideoModal');
    const editionVideoPlayer = document.getElementById('editionVideoPlayer');
    const editionModalTitle = document.getElementById('editionModalTitle');

    if (editionCards.length > 0 && editionVideoModal) {
        editionCards.forEach(card => {
            card.addEventListener('click', () => {
                const titleElement = card.querySelector('h3');
                const title = titleElement ? titleElement.textContent : 'Rewind';
                if (editionModalTitle) {
                    editionModalTitle.textContent = title;
                }
                editionVideoModal.classList.add('active');
                if (editionVideoPlayer) {
                    editionVideoPlayer.play().catch(e => console.log('Auto-play prevented', e));
                }
            });
        });

        const closeEdModal = () => {
            editionVideoModal.classList.remove('active');
            if (editionVideoPlayer) {
                editionVideoPlayer.pause();
            }
        };

        if (closeEditionVideoModal) {
            closeEditionVideoModal.addEventListener('click', closeEdModal);
        }

        editionVideoModal.addEventListener('click', (e) => {
            if (e.target === editionVideoModal) {
                closeEdModal();
            }
        });
    }

    // Trailer principal funcional
    const mainPlayBtn = document.getElementById('playBtn');
    const mainVideo = document.querySelector('.video-wrapper video');
    if (mainPlayBtn && mainVideo) {
        mainPlayBtn.addEventListener('click', () => {
            mainVideo.play();
            document.querySelector('.video-wrapper').classList.add('playing');
        });
    }
});
