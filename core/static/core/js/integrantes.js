document.addEventListener('DOMContentLoaded', () => {
    // --------------------------------------------------------
    // PÁGINA DE INTEGRANTES (integrantes.html)
    // --------------------------------------------------------
    const integrantesGrid = document.getElementById('integrantesGrid');
    const integranteModal = document.getElementById('integranteModal');
    const closeIntegranteModalBtn = document.getElementById('closeIntegranteModal');

    // Datos de integrantes con participaciones
    const integrantesData = [
        {
            id: 1,
            name: "Matias Polanco",
            role: "Fundador / Host",
            integration: "2020",
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            desc: "El creador original de Rancho Rewind. Conocido por sus intros épicas y su dedicación para unir a toda la comunidad año tras año en una celebración sin igual.",
            video: "https://www.w3schools.com/html/mov_bbb.mp4",
            participations: ["Rancho Rewind I", "Rancho Rewind II", "Rancho Rewind III", "Rancho Rewind IV", "Rancho Rewind V"]
        },
        {
            id: 2,
            name: "El Primo",
            role: "Co-Host / Creador",
            integration: "2021",
            image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            desc: "La mano derecha del evento. Responsable de recopilar los clips más graciosos de la temporada y de mantener viva la energía del chat durante toda la transmisión.",
            video: "https://www.w3schools.com/html/mov_bbb.mp4",
            participations: ["Rancho Rewind II", "Rancho Rewind III", "Rancho Rewind IV", "Rancho Rewind V"]
        },
        {
            id: 3,
            name: "La Jefa",
            role: "Productora",
            integration: "2023",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            desc: "La mente maestra detrás de cámaras. Se encarga de que todo el evento fluya sin problemas técnicos, gestionando la calidad y los invitados especiales.",
            video: "https://www.w3schools.com/html/mov_bbb.mp4",
            participations: ["Rancho Rewind IV", "Rancho Rewind V"]
        },
        {
            id: 4,
            name: "Ninja Oscuro",
            role: "Editor Estrella",
            integration: "2020",
            image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            desc: "El hechicero de Premiere Pro. Pasa horas sin dormir para asegurarse de que las transiciones sean perfectas, épicas y dignas de un premio Óscar.",
            video: "https://www.w3schools.com/html/mov_bbb.mp4",
            participations: ["Rancho Rewind I", "Rancho Rewind II", "Rancho Rewind III", "Rancho Rewind IV", "Rancho Rewind V"]
        },
        {
            id: 5,
            name: "Chica Gamer",
            role: "Caster",
            integration: "2022",
            image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            desc: "La voz de los torneos. Con su energía inigualable, relata los mejores momentos de la comunidad con pasión y conocimiento.",
            video: "https://www.w3schools.com/html/mov_bbb.mp4",
            participations: ["Rancho Rewind III", "Rancho Rewind IV", "Rancho Rewind V"]
        },
        {
            id: 6,
            name: "Señor Acero",
            role: "Diseñador 3D",
            integration: "2021",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            desc: "El genio detrás de la estética. Cada estatuilla, animación y overlay metálico que ves en pantalla fue forjado por él.",
            video: "https://www.w3schools.com/html/mov_bbb.mp4",
            participations: ["Rancho Rewind II", "Rancho Rewind V"]
        }
    ];

    if (integrantesGrid) {
        let currentIntegrantes = [...integrantesData];

        const renderIntegrantes = (data) => {
            integrantesGrid.innerHTML = '';
            data.forEach(person => {
                const card = document.createElement('div');
                card.className = 'integrante-banner';
                card.style.backgroundImage = `url('${person.image}')`;
                card.innerHTML = `
                    <div class="integrante-banner-content">
                        <div class="integrante-banner-info">
                            <h3>${person.name}</h3>
                            <p>${person.role}</p>
                        </div>
                    </div>
                `;
                
                card.addEventListener('click', () => {
                    const modalBg = document.getElementById('modalIntegranteBg');
                    const modalName = document.getElementById('modalIntegranteName');
                    const modalRole = document.getElementById('modalIntegranteRole');
                    const modalDesc = document.getElementById('modalIntegranteDesc');
                    const modalInfoRole = document.getElementById('modalInfoRole');
                    const modalInfoIntegration = document.getElementById('modalInfoIntegration');
                    const vidObj = document.getElementById('modalIntegranteVideo');
                    const participationsList = document.getElementById('modalParticipations');
                    
                    if (modalBg) modalBg.style.backgroundImage = `url('${person.image}')`;
                    if (modalName) modalName.textContent = person.name;
                    if (modalRole) modalRole.textContent = `La Leyenda de ${person.role}`;
                    if (modalInfoRole) modalInfoRole.textContent = person.role;
                    if (modalInfoIntegration) modalInfoIntegration.textContent = person.integration;
                    if (modalDesc) modalDesc.textContent = person.desc;
                    
                    // Renderizar participaciones (ahora en la columna vertical del bottom)
                    if (participationsList) {
                        participationsList.innerHTML = '';
                        person.participations.forEach(part => {
                            const tag = document.createElement('div');
                            tag.className = 'participation-tag';
                            tag.innerHTML = `<span>•</span> ${part}`;
                            participationsList.appendChild(tag);
                        });
                    }

                    if (vidObj) {
                        vidObj.src = person.video;
                        vidObj.load();
                    }
                    
                    integranteModal.classList.add('active');
                    document.body.style.overflow = 'hidden';
                    
                    // Reset scroll to top
                    const modalContent = document.querySelector('.integrante-modal-content');
                    if (modalContent) modalContent.scrollTop = 0;
                });

                integrantesGrid.appendChild(card);
            });
        };

        // Render inicial
        renderIntegrantes(currentIntegrantes);

        // Búsqueda
        const searchInput = document.getElementById('memberSearch');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const term = e.target.value.toLowerCase();
                const filtered = integrantesData.filter(p => 
                    p.name.toLowerCase().includes(term) || 
                    p.role.toLowerCase().includes(term)
                );
                renderIntegrantes(filtered);
            });
        }

        // Ordenar
        const sortSelect = document.getElementById('memberSort');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                const val = e.target.value;
                let sorted = [...integrantesData];
                if (val === 'name') {
                    sorted.sort((a, b) => a.name.localeCompare(b.name));
                } else if (val === 'role') {
                    sorted.sort((a, b) => a.role.localeCompare(b.role));
                }
                renderIntegrantes(sorted);
            });
        }
    }

    if (closeIntegranteModalBtn && integranteModal) {
        const closeModal = () => {
            integranteModal.classList.remove('active');
            document.body.style.overflow = '';
            const vidObj = document.getElementById('modalIntegranteVideo');
            if (vidObj) vidObj.pause();
        };

        closeIntegranteModalBtn.addEventListener('click', closeModal);

        integranteModal.addEventListener('click', (e) => {
            if (e.target === integranteModal) {
                closeModal();
            }
        });
    }
});
