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
        
        const authForm = document.getElementById('authForm');
        const registerOnlyFields = document.querySelectorAll('.register-only input');
        
        authModal.classList.add('active');
        if (mode === 'login') {
            authModal.classList.add('is-login');
            if (modalTitle) modalTitle.textContent = "Iniciar Sesión";
            if (submitBtn) submitBtn.textContent = "Entrar";
            if (authForm) authForm.action = "/login/";
            
            // Quitar 'required' de los campos de registro para poder loguear
            registerOnlyFields.forEach(input => input.removeAttribute('required'));
        } else {
            authModal.classList.remove('is-login');
            if (modalTitle) modalTitle.textContent = "Registro";
            if (submitBtn) submitBtn.textContent = "Completar Registro";
            if (authForm) authForm.action = "/register/";
            
            // Poner 'required' de vuelta (excepto foto que es opcional)
            registerOnlyFields.forEach(input => {
                if (input.type !== 'file') input.setAttribute('required', '');
            });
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
    const editionVideoIframe = document.getElementById('editionVideoIframe');
    const editionModalTitle = document.getElementById('editionModalTitle');

    if (editionCards.length > 0 && editionVideoModal) {
        editionCards.forEach(card => {
            card.addEventListener('click', () => {
                const titleElement = card.querySelector('h3');
                const title = titleElement ? titleElement.textContent : 'Rewind';
                const videoId = card.getAttribute('data-video-id');
                const startSeconds = card.getAttribute('data-start') || '0';

                if (editionModalTitle) {
                    editionModalTitle.textContent = title;
                }
                
                if (editionVideoIframe && videoId) {
                    const currentOrigin = window.location.origin;
                    editionVideoIframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&rel=0&start=${startSeconds}&origin=${currentOrigin}`;
                }

                editionVideoModal.classList.add('active');
            });
        });

        const closeEdModal = () => {
            editionVideoModal.classList.remove('active');
            if (editionVideoIframe) {
                editionVideoIframe.src = '';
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
