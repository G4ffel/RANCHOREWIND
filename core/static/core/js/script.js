document.addEventListener('DOMContentLoaded', () => {
    // --------------------------------------------------------
    // LÓGICA GLOBAL (Barra de Navegación, etc.)
    // --------------------------------------------------------
    const mainNav = document.querySelector('.main-nav');
    
    // Efecto de scroll en la navegación
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            mainNav.classList.add('scrolled');
        } else {
            mainNav.classList.remove('scrolled');
        }
    });

    // Marcar enlace activo basado en la URL
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        // Si es el Home (URL raíz), la coincidencia debe ser exacta
        if (href === '/' || href === '/home/') {
            if (currentPath === href) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        } 
        // Para otras páginas, comprobamos si la ruta está incluida
        else if (currentPath.includes(href) && href !== '#') {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // --------------------------------------------------------
    // LÓGICA DE PERFIL DE USUARIO (MODAL)
    // --------------------------------------------------------
    const userProfileModal = document.getElementById('userProfileModal');
    const closeProfileModal = document.getElementById('closeProfileModal');
    const profileTriggers = document.querySelectorAll('.attendee-card, .clickable-profile');

    const openProfileModal = (data) => {
        if (!userProfileModal) return;
        
        document.getElementById('modalProfilePhoto').src = data.photo;
        document.getElementById('modalProfileName').textContent = data.fullname || data.username;
        document.getElementById('modalProfileNickname').textContent = `@${data.username}`;
        document.getElementById('modalProfileRole').textContent = data.role;
        document.getElementById('modalProfileJoined').textContent = `Miembro desde: ${data.joined}`;
        
        userProfileModal.classList.add('active');
    };

    profileTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            // Evitar que el clic en el botón de logout abra el perfil si el trigger es el nav-user
            if (e.target.closest('.logout-btn')) return;

            const target = trigger.dataset.username ? trigger : trigger.querySelector('[data-username]');
            const dataSource = trigger.dataset.username ? trigger : trigger; // Si el trigger mismo tiene los datos

            const data = {
                username: dataSource.dataset.username,
                fullname: dataSource.dataset.fullname,
                role: dataSource.dataset.role,
                joined: dataSource.dataset.joined,
                photo: dataSource.dataset.photo
            };
            openProfileModal(data);
        });
    });

    if (closeProfileModal) {
        closeProfileModal.addEventListener('click', () => {
            userProfileModal.classList.remove('active');
        });
    }

    if (userProfileModal) {
        userProfileModal.addEventListener('click', (e) => {
            if (e.target === userProfileModal) {
                userProfileModal.classList.remove('active');
            }
        });
    }
});
