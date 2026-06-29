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

    // Bloquear tarjetas de asistentes y pedir login
    const attendeeCards = document.querySelectorAll('.attendee-card');
    attendeeCards.forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            openAuth('login');
        }, true);
    });

    // Bloquear ediciones anteriores y pedir login
    const editionCards = document.querySelectorAll('.edition-card');
    if (editionCards.length > 0) {
        editionCards.forEach(card => {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                openAuth('login');
            });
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
