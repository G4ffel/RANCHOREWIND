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
});
