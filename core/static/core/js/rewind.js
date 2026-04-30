document.addEventListener('DOMContentLoaded', () => {
    // --------------------------------------------------------
    // PÁGINA REWIND (Ediciones Anteriores Modal)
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
                    // Truco de compatibilidad: usamos un origin falso y mute=1 para intentar saltar el bloqueo de file://
                    editionVideoIframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&rel=0&enablejsapi=1&origin=http://localhost:8080&widgetid=1&start=${startSeconds}`;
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
});
