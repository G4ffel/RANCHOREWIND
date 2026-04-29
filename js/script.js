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
        if (currentPath.includes(link.getAttribute('href'))) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});
