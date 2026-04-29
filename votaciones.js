document.addEventListener('DOMContentLoaded', () => {
    // --------------------------------------------------------
    // PÁGINA DE VOTACIONES (Votaciones.html) - Acordeón
    // --------------------------------------------------------
    const categoryHeaders = document.querySelectorAll('.category-header-bar');
    
    if (categoryHeaders.length > 0) {
        categoryHeaders.forEach(header => {
            header.addEventListener('click', () => {
                const item = header.parentElement;
                item.classList.toggle('active');
            });
        });
    }

    const nomineeCards = document.querySelectorAll('.nominee-card');
    
    if (nomineeCards.length > 0) {
        nomineeCards.forEach(card => {
            const voteBtn = card.querySelector('.vote-btn');
            
            card.addEventListener('click', () => {
                const parentGrid = card.closest('.nominees-grid');
                
                if (parentGrid) {
                    const siblingCards = parentGrid.querySelectorAll('.nominee-card');
                    siblingCards.forEach(c => {
                        c.classList.remove('selected');
                        const btn = c.querySelector('.vote-btn');
                        if (btn) btn.textContent = 'VOTAR';
                    });
                }
                
                card.classList.add('selected');
                if (voteBtn) voteBtn.textContent = 'VOTADO ✓';
            });
        });
    }
});
