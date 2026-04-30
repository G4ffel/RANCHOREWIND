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
            name: "Matias",
            nickname: "Gaffel",
            role: "EDITOR",
            integration: "2017",
            image: "/static/core/img/polanco-img.png",
            cover: "/static/core/img/polanco-cover.png",
            poster: "/static/core/img/polanco-img.png",
            desc: "aweoneitor",
            video: "/static/core/vid/polanco-clip.mp4",
            participations: ["Rancho Rewind I", "Rancho Rewind II", "Rancho Rewind III", "Rancho Rewind IV", "Rancho Rewind V"]
        },
        {
            id: 2,
            name: "MIGUEL",
            nickname: "MickeyTurbinas",
            role: "MIGUEL",
            integration: "2015",
            image: "/static/core/img/miguel-img.png",
            cover: "/static/core/img/miguel-cover.png",
            poster: "/static/core/img/miguel-img.png",
            desc: "SOY EL MIGUEL",
            video: "https://www.w3schools.com/html/mov_bbb.mp4",
            participations: ["Rancho Rewind I", "Rancho Rewind II", "Rancho Rewind III", "Rancho Rewind IV", "Rancho Rewind V"]
        },
        {
            id: 3,
            name: "Camilo",
            nickname: "JoePino",
            role: "Rage baiter",
            integration: "2015",
            image: "/static/core/img/joepino-img.png",
            cover: "/static/core/img/joepino-cover.png",
            poster: "/static/core/img/joepino-img.png",
            desc: "ULTRA GAY",
            video: "https://www.w3schools.com/html/mov_bbb.mp4",
            participations: ["Rancho Rewind I", "Rancho Rewind II", "Rancho Rewind III", "Rancho Rewind IV", "Rancho Rewind V"]
        },
        {
            id: 4,
            name: "Moreno",
            nickname: "Hiroi",
            role: "OTAKU SUPREMO",
            integration: "2017",
            image: "/static/core/img/moreno-img.png",
            cover: "/static/core/img/moreno-cover.png",
            poster: "/static/core/img/moreno-img.png",
            desc: "NEGRO OTAKU Y VIRGEN",
            video: "https://www.w3schools.com/html/mov_bbb.mp4",
            participations: ["Rancho Rewind I", "Rancho Rewind II", "Rancho Rewind III", "Rancho Rewind IV", "Rancho Rewind V"]
        },
        {
            id: 5,
            name: "Juan Pablo",
            nickname: "Waripo",
            role: "Juan",
            integration: "2015",
            image: "/static/core/img/juan-img.png",
            cover: "/static/core/img/juan-cover.png",
            poster: "/static/core/img/juan-img.png",
            desc: "EL JUAN",
            video: "https://www.w3schools.com/html/mov_bbb.mp4",
            participations: ["Rancho Rewind I", "Rancho Rewind II", "Rancho Rewind III", "Rancho Rewind IV", "Rancho Rewind V"]
        },
        {
            id: 6,
            name: "Italo",
            nickname: "TORINO90Z",
            role: "BOT",
            integration: "2017",
            image: "/static/core/img/italo-img.png",
            cover: "/static/core/img/italo-cover.png",
            poster: "/static/core/img/italo-img.png",
            desc: "THE BOT MAN / IRON MAN/ CIBORG",
            video: "https://www.w3schools.com/html/mov_bbb.mp4",
            participations: ["Rancho Rewind I", "Rancho Rewind II", "Rancho Rewind III", "Rancho Rewind IV", "Rancho Rewind V"]
        },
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
                            <p>${person.nickname || person.role}</p>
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

                    if (modalBg) {
                        const bgImage = person.cover || person.image;
                        modalBg.style.backgroundImage = `url('${bgImage}')`;
                    }
                    if (modalName) modalName.textContent = person.name;
                    if (modalRole) modalRole.textContent = person.nickname || person.name;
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
