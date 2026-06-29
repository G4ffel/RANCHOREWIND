document.addEventListener('DOMContentLoaded', () => {
    // --------------------------------------------------------
    // PÁGINA DE INTEGRANTES (integrantes.html)
    // --------------------------------------------------------
    const integrantesGrid = document.getElementById('integrantesGrid');
    const integranteModal = document.getElementById('integranteModal');
    const closeIntegranteModalBtn = document.getElementById('closeIntegranteModal');

    let integrantesData = [];
    let activeMember = null;

    if (integrantesGrid) {
        const loadIntegrantes = async () => {
            try {
                const response = await fetch('/integrantes/api/');
                if (!response.ok) throw new Error('Error al cargar integrantes');
                integrantesData = await response.json();
                renderIntegrantes(integrantesData);
            } catch (error) {
                console.error('Error al cargar integrantes:', error);
            }
        };

        const renderIntegrantes = (data) => {
            const mainGrid = document.getElementById('integrantesGrid');
            const honoraryGrid = document.getElementById('mencionGrid');
            
            if (mainGrid) mainGrid.innerHTML = '';
            if (honoraryGrid) honoraryGrid.innerHTML = '';
            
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
                    activeMember = person;
                    const modalBg = document.getElementById('modalIntegranteBg');
                    const modalName = document.getElementById('modalIntegranteName');
                    const modalRole = document.getElementById('modalIntegranteRole');
                    const modalDesc = document.getElementById('modalIntegranteDesc');
                    const modalInfoRole = document.getElementById('modalInfoRole');
                    const modalInfoIntegration = document.getElementById('modalInfoIntegration');
                    const vidObj = document.getElementById('modalIntegranteVideo');
                    const participationsList = document.getElementById('modalParticipations');

                    if (modalBg) {
                        modalBg.innerHTML = '';
                        if (person.backgroundVideo) {
                            modalBg.style.backgroundImage = 'none';
                            const video = document.createElement('video');
                            video.className = 'modal-video-bg';
                            video.src = person.backgroundVideo;
                            video.autoplay = true;
                            video.loop = true;
                            video.muted = true;
                            video.playsInline = true;
                            modalBg.appendChild(video);
                        } else {
                            const bgImage = person.cover || person.image;
                            modalBg.style.backgroundImage = `url('${bgImage}')`;
                        }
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

                if (person.isHonorary) {
                    if (honoraryGrid) honoraryGrid.appendChild(card);
                } else {
                    if (mainGrid) mainGrid.appendChild(card);
                }
            });
        };

        // Render inicial desde la API
        loadIntegrantes();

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

        // --- Admin Form and Modal Handlers ---
        const addMemberBtn = document.getElementById('addMemberBtn');
        const addMemberModal = document.getElementById('addMemberModal');
        const closeAddMemberModalBtn = document.getElementById('closeAddMemberModal');
        const addMemberForm = document.getElementById('addMemberForm');

        if (addMemberBtn && addMemberModal) {
            addMemberBtn.addEventListener('click', () => {
                addMemberModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        }

        if (closeAddMemberModalBtn && addMemberModal) {
            const pills = document.querySelectorAll('.rewind-tag-pill:not(.edit-rewind-tag-pill)');
            const hiddenInput = document.getElementById('selectedParticipations');

            pills.forEach(pill => {
                pill.addEventListener('click', () => {
                    pill.classList.toggle('active');
                    const activeValues = Array.from(pills)
                        .filter(p => p.classList.contains('active'))
                        .map(p => p.getAttribute('data-value'));
                    if (hiddenInput) {
                        hiddenInput.value = activeValues.join(', ');
                    }
                });
            });

            const closeAddModal = () => {
                addMemberModal.classList.remove('active');
                document.body.style.overflow = '';
                if (addMemberForm) addMemberForm.reset();
                const checkbox = document.getElementById('memberIsHonorary');
                if (checkbox) checkbox.checked = false;
                pills.forEach(p => p.classList.add('active'));
                if (hiddenInput) {
                    hiddenInput.value = "Rancho Rewind I, Rancho Rewind II, Rancho Rewind III, Rancho Rewind IV, Rancho Rewind V";
                }
            };

            closeAddMemberModalBtn.addEventListener('click', closeAddModal);

            addMemberModal.addEventListener('click', (e) => {
                if (e.target === addMemberModal) {
                    closeAddModal();
                }
            });

            if (addMemberForm) {
                addMemberForm.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    
                    const formData = new FormData(addMemberForm);
                    formData.set('is_honorary', document.getElementById('memberIsHonorary').checked);
                    
                    try {
                        const response = await fetch('/integrantes/api/add/', {
                            method: 'POST',
                            body: formData,
                            headers: {
                                'X-CSRFToken': formData.get('csrfmiddlewaretoken')
                            }
                        });
                        
                        const result = await response.json();
                        if (response.ok && result.status === 'ok') {
                            closeAddModal();
                            loadIntegrantes();
                        } else {
                            alert('Error: ' + (result.error || 'No se pudo crear el integrante.'));
                        }
                    } catch (error) {
                        console.error('Error:', error);
                        alert('Error en la conexión con el servidor.');
                    }
                });
            }
        }

        // --- Admin Edit Modal Handlers ---
        const editMemberBtnFromModal = document.getElementById('editMemberBtnFromModal');
        const editMemberModal = document.getElementById('editMemberModal');
        const closeEditMemberModalBtn = document.getElementById('closeEditMemberModal');
        const editMemberForm = document.getElementById('editMemberForm');
        
        const editPills = document.querySelectorAll('.edit-rewind-tag-pill');
        const editHiddenInput = document.getElementById('editSelectedParticipations');

        editPills.forEach(pill => {
            pill.addEventListener('click', () => {
                pill.classList.toggle('active');
                const activeValues = Array.from(editPills)
                    .filter(p => p.classList.contains('active'))
                    .map(p => p.getAttribute('data-value'));
                if (editHiddenInput) {
                    editHiddenInput.value = activeValues.join(', ');
                }
            });
        });

        if (editMemberBtnFromModal && editMemberModal) {
            editMemberBtnFromModal.addEventListener('click', () => {
                if (!activeMember) return;
                
                document.getElementById('editMemberId').value = activeMember.id;
                document.getElementById('editMemberName').value = activeMember.name;
                document.getElementById('editMemberNickname').value = activeMember.nickname || '';
                document.getElementById('editMemberRole').value = activeMember.role;
                document.getElementById('editMemberIntegration').value = activeMember.integration;
                document.getElementById('editMemberDesc').value = activeMember.desc;
                const honoraryCheckbox = document.getElementById('editMemberIsHonorary');
                if (honoraryCheckbox) honoraryCheckbox.checked = activeMember.isHonorary || false;
                
                editPills.forEach(pill => {
                    const val = pill.getAttribute('data-value');
                    if (activeMember.participations.includes(val)) {
                        pill.classList.add('active');
                    } else {
                        pill.classList.remove('active');
                    }
                });
                
                if (editHiddenInput) {
                    editHiddenInput.value = activeMember.participations.join(', ');
                }
                
                if (editMemberForm) {
                    document.getElementById('editMemberImage').value = '';
                    document.getElementById('editMemberBackgroundFile').value = '';
                    document.getElementById('editMemberVideo').value = '';
                }
                
                const detailsModal = document.getElementById('integranteModal');
                if (detailsModal) {
                    detailsModal.classList.remove('active');
                    const vidObj = document.getElementById('modalIntegranteVideo');
                    if (vidObj) vidObj.pause();
                    const modalBg = document.getElementById('modalIntegranteBg');
                    if (modalBg) modalBg.innerHTML = '';
                }
                
                editMemberModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        }

        if (closeEditMemberModalBtn && editMemberModal) {
            const closeEditModal = () => {
                editMemberModal.classList.remove('active');
                document.body.style.overflow = '';
                if (editMemberForm) editMemberForm.reset();
                const checkbox = document.getElementById('editMemberIsHonorary');
                if (checkbox) checkbox.checked = false;
            };

            closeEditMemberModalBtn.addEventListener('click', closeEditModal);

            editMemberModal.addEventListener('click', (e) => {
                if (e.target === editMemberModal) {
                    closeEditModal();
                }
            });

            if (editMemberForm) {
                editMemberForm.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    
                    const formData = new FormData(editMemberForm);
                    formData.set('is_honorary', document.getElementById('editMemberIsHonorary').checked);
                    
                    try {
                        const response = await fetch('/integrantes/api/edit/', {
                            method: 'POST',
                            body: formData,
                            headers: {
                                'X-CSRFToken': formData.get('csrfmiddlewaretoken')
                            }
                        });
                        
                        const result = await response.json();
                        if (response.ok && result.status === 'ok') {
                            closeEditModal();
                            loadIntegrantes();
                        } else {
                            alert('Error: ' + (result.error || 'No se pudo editar el integrante.'));
                        }
                    } catch (error) {
                        console.error('Error:', error);
                        alert('Error en la conexión con el servidor.');
                    }
                });
            }
        }
    }

    if (closeIntegranteModalBtn && integranteModal) {
        const closeModal = () => {
            integranteModal.classList.remove('active');
            document.body.style.overflow = '';
            const vidObj = document.getElementById('modalIntegranteVideo');
            if (vidObj) vidObj.pause();

            const modalBg = document.getElementById('modalIntegranteBg');
            if (modalBg) {
                modalBg.innerHTML = '';
            }
        };

        closeIntegranteModalBtn.addEventListener('click', closeModal);

        integranteModal.addEventListener('click', (e) => {
            if (e.target === integranteModal) {
                closeModal();
            }
        });
    }
});
