document.addEventListener('DOMContentLoaded', () => {
    // --------------------------------------------------------
    // PÁGINA DE VOTACIONES - Acordeón
    // --------------------------------------------------------
    const categoryHeaders = document.querySelectorAll('.category-header-bar');
    
    categoryHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            item.classList.toggle('active');
        });
    });

    // --------------------------------------------------------
    // PREVISUALIZACIÓN DE CLIPS (MODAL)
    // --------------------------------------------------------
    const clipModal = document.getElementById('clipPreviewModal');
    const closeClipModal = document.getElementById('closeClipModal');
    const previewVideo = document.getElementById('previewVideo');
    const nomineeImages = document.querySelectorAll('.btn-preview-clip');

    nomineeImages.forEach(img => {
        img.addEventListener('click', (e) => {
            e.stopPropagation();
            
            // Intentar obtener el video del propio elemento o de la tarjeta padre
            let videoUrl = img.getAttribute('data-video');
            if (!videoUrl) {
                const card = img.closest('.nominee-card');
                if (card) videoUrl = card.getAttribute('data-video');
            }
            
            if (videoUrl) {
                previewVideo.src = videoUrl;
                clipModal.classList.add('active');
                previewVideo.play();
            }
        });
    });

    // Cerrar Modal de Video
    if (closeClipModal) {
        closeClipModal.addEventListener('click', () => {
            clipModal.classList.remove('active');
            previewVideo.pause();
            previewVideo.src = "";
        });
    }

    // Cerrar al hacer clic fuera
    window.addEventListener('click', (e) => {
        if (e.target === clipModal) {
            clipModal.classList.remove('active');
            previewVideo.pause();
            previewVideo.src = "";
        }
    });
});
