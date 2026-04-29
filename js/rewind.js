document.addEventListener('DOMContentLoaded', () => {
    // --------------------------------------------------------
    // PÁGINA REWIND (Ediciones Anteriores Modal)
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
});
