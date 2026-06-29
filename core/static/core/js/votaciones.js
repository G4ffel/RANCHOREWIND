function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

document.addEventListener('DOMContentLoaded', () => {

    const categoryHeaders = document.querySelectorAll('.category-header-bar');
    categoryHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            item.classList.toggle('active');
        });
    });

    const clipModal = document.getElementById('clipPreviewModal');
    const closeClipModal = document.getElementById('closeClipModal');
    const previewVideo = document.getElementById('previewVideo');
    const nomineeImages = document.querySelectorAll('.btn-preview-clip');

    nomineeImages.forEach(img => {
        img.addEventListener('click', (e) => {
            e.stopPropagation();
            if (img.classList.contains('winner-avatar')) {
                const nomineeId = img.getAttribute('data-nominee-id');
                if (nomineeId) {
                    fetch('/activar_ganador/', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                            'X-CSRFToken': getCookie('csrftoken')
                        },
                        body: `nominee_id=${nomineeId}`
                    })
                    .then(res => res.json())
                    .then(data => {
                        if (data.status === 'success') alert("¡PREMIO ENVIADO!");
                    });
                }
            }

            let videoUrl = img.getAttribute('data-video');
            if (videoUrl) {
                previewVideo.src = videoUrl;
                clipModal.classList.add('active');
                previewVideo.play();
            }
        });
    });

    if (closeClipModal) {
        closeClipModal.addEventListener('click', () => {
            clipModal.classList.remove('active');
            previewVideo.pause();
            previewVideo.src = "";
        });
    }

    // --- LÓGICA DE ADMINISTRACIÓN (STAFF/SUPERUSER) ---
    
    // Helper to get CSRF token
    const csrfToken = getCookie('csrftoken');

    // --- Categorías ---
    const categoryModal = document.getElementById('categoryAdminModal');
    const categoryForm = document.getElementById('categoryForm');
    const addCategoryBtn = document.getElementById('addCategoryBtn');
    const closeCategoryModalBtn = document.getElementById('closeCategoryModal');
    
    if (addCategoryBtn && categoryModal) {
        addCategoryBtn.addEventListener('click', () => {
            if (categoryForm) categoryForm.reset();
            const modalIdInput = document.getElementById('categoryFormId');
            if (modalIdInput) modalIdInput.value = "";
            const modalTitle = document.getElementById('categoryModalTitle');
            if (modalTitle) modalTitle.textContent = "NUEVA CATEGORÍA";
            categoryModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    if (closeCategoryModalBtn && categoryModal) {
        const closeCategory = () => {
            categoryModal.classList.remove('active');
            document.body.style.overflow = '';
            if (categoryForm) categoryForm.reset();
        };
        closeCategoryModalBtn.addEventListener('click', closeCategory);
        categoryModal.addEventListener('click', (e) => {
            if (e.target === categoryModal) closeCategory();
        });
    }

    const editCategoryBtns = document.querySelectorAll('.edit-category-btn');
    editCategoryBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (!categoryModal) return;
            
            const catId = btn.getAttribute('data-id');
            const catTitle = btn.getAttribute('data-title');
            const catDesc = btn.getAttribute('data-description');
            
            const modalIdInput = document.getElementById('categoryFormId');
            const modalTitleInput = document.getElementById('categoryTitleInput');
            const modalDescInput = document.getElementById('categoryDescInput');
            const modalTitle = document.getElementById('categoryModalTitle');
            
            if (modalIdInput) modalIdInput.value = catId;
            if (modalTitleInput) modalTitleInput.value = catTitle;
            if (modalDescInput) modalDescInput.value = catDesc;
            if (modalTitle) modalTitle.textContent = "EDITAR CATEGORÍA";
            
            categoryModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    const deleteCategoryBtns = document.querySelectorAll('.delete-category-btn');
    deleteCategoryBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const catId = btn.getAttribute('data-id');
            if (confirm('¿Estás seguro de que deseas eliminar esta categoría y todos sus nominados?')) {
                const formData = new FormData();
                formData.append('id', catId);
                
                fetch('/votaciones/api/category/delete/', {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'X-CSRFToken': csrfToken
                    }
                })
                .then(res => res.json())
                .then(data => {
                    if (data.status === 'ok') {
                        window.location.reload();
                    } else {
                        alert('Error: ' + (data.error || 'No se pudo eliminar la categoría.'));
                    }
                })
                .catch(err => {
                    console.error(err);
                    alert('Error de conexión.');
                });
            }
        });
    });

    const toggleCategoryBtns = document.querySelectorAll('.toggle-category-btn');
    toggleCategoryBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const catId = btn.getAttribute('data-id');
            const isActive = btn.getAttribute('data-active') === 'true';
            const actionWord = isActive ? 'cerrar' : 'abrir';
            if (confirm(`¿Estás seguro de que deseas ${actionWord} la votación de esta categoría?`)) {
                const formData = new FormData();
                formData.append('category_id', catId);
                
                fetch('/votaciones/api/category/toggle/', {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'X-CSRFToken': csrfToken
                    }
                })
                .then(res => res.json())
                .then(data => {
                    if (data.status === 'ok') {
                        window.location.reload();
                    } else {
                        alert('Error: ' + (data.error || 'No se pudo cambiar el estado de la categoría.'));
                    }
                })
                .catch(err => {
                    console.error(err);
                    alert('Error de conexión.');
                });
            }
        });
    });

    if (categoryForm) {
        categoryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(categoryForm);
            const catId = formData.get('id');
            const url = catId ? '/votaciones/api/category/edit/' : '/votaciones/api/category/add/';
            
            fetch(url, {
                method: 'POST',
                body: formData,
                headers: {
                    'X-CSRFToken': csrfToken
                }
            })
            .then(res => res.json())
            .then(data => {
                if (data.status === 'ok') {
                    window.location.reload();
                } else {
                    alert('Error: ' + (data.error || 'No se pudo guardar la categoría.'));
                }
            })
            .catch(err => {
                console.error(err);
                alert('Error de conexión.');
            });
        });
    }

    // --- Nominados ---
    const nomineeModal = document.getElementById('nomineeAdminModal');
    const nomineeForm = document.getElementById('nomineeForm');
    const closeNomineeModalBtn = document.getElementById('closeNomineeModal');

    const addNomineeBtns = document.querySelectorAll('.add-nominee-card-btn');
    addNomineeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (!nomineeModal) return;
            if (nomineeForm) nomineeForm.reset();
            
            const catId = btn.getAttribute('data-category-id');
            const modalCatIdInput = document.getElementById('nomineeFormCategoryId');
            const modalIdInput = document.getElementById('nomineeFormId');
            const modalTitle = document.getElementById('nomineeModalTitle');
            
            const modalUserInput = document.getElementById('nomineeUserInput');
            if (modalCatIdInput) modalCatIdInput.value = catId;
            if (modalIdInput) modalIdInput.value = "";
            if (modalUserInput) modalUserInput.value = "";
            if (modalTitle) modalTitle.textContent = "NUEVO NOMINADO";
            
            nomineeModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    if (closeNomineeModalBtn && nomineeModal) {
        const closeNominee = () => {
            nomineeModal.classList.remove('active');
            document.body.style.overflow = '';
            if (nomineeForm) nomineeForm.reset();
        };
        closeNomineeModalBtn.addEventListener('click', closeNominee);
        nomineeModal.addEventListener('click', (e) => {
            if (e.target === nomineeModal) closeNominee();
        });
    }

    const editNomineeBtns = document.querySelectorAll('.edit-nominee-btn');
    editNomineeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (!nomineeModal) return;
            
            const nomId = btn.getAttribute('data-id');
            const nomName = btn.getAttribute('data-name');
            const catId = btn.getAttribute('data-category-id');
            
            const modalIdInput = document.getElementById('nomineeFormId');
            const modalCatIdInput = document.getElementById('nomineeFormCategoryId');
            const modalNameInput = document.getElementById('nomineeNameInput');
            const modalTitle = document.getElementById('nomineeModalTitle');
            
            const nomUserId = btn.getAttribute('data-user-id');
            const modalUserInput = document.getElementById('nomineeUserInput');
            if (modalIdInput) modalIdInput.value = nomId;
            if (modalCatIdInput) modalCatIdInput.value = catId;
            if (modalNameInput) modalNameInput.value = nomName;
            if (modalUserInput) modalUserInput.value = nomUserId || "";
            if (modalTitle) modalTitle.textContent = "EDITAR NOMINADO";
            
            nomineeModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    const deleteNomineeBtns = document.querySelectorAll('.delete-nominee-btn');
    deleteNomineeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const nomId = btn.getAttribute('data-id');
            if (confirm('¿Estás seguro de que deseas eliminar este nominado?')) {
                const formData = new FormData();
                formData.append('id', nomId);
                
                fetch('/votaciones/api/nominee/delete/', {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'X-CSRFToken': csrfToken
                    }
                })
                .then(res => res.json())
                .then(data => {
                    if (data.status === 'ok') {
                        window.location.reload();
                    } else {
                        alert('Error: ' + (data.error || 'No se pudo eliminar el nominado.'));
                    }
                })
                .catch(err => {
                    console.error(err);
                    alert('Error de conexión.');
                });
            }
        });
    });

    if (nomineeForm) {
        nomineeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(nomineeForm);
            const nomId = formData.get('id');
            const url = nomId ? '/votaciones/api/nominee/edit/' : '/votaciones/api/nominee/add/';
            
            fetch(url, {
                method: 'POST',
                body: formData,
                headers: {
                    'X-CSRFToken': csrfToken
                }
            })
            .then(res => res.json())
            .then(data => {
                if (data.status === 'ok') {
                    window.location.reload();
                } else {
                    alert('Error: ' + (data.error || 'No se pudo guardar el nominado.'));
                }
            })
            .catch(err => {
                console.error(err);
                alert('Error de conexión.');
            });
        });
    }

    const toggleVotacionesBtn = document.getElementById('toggleVotacionesBtn');
    if (toggleVotacionesBtn) {
        toggleVotacionesBtn.addEventListener('click', () => {
            const isActive = toggleVotacionesBtn.getAttribute('data-active') === 'true';
            const actionWord = isActive ? 'cerrar' : 'abrir';
            if (confirm(`¿Estás seguro de que deseas ${actionWord} las votaciones?`)) {
                fetch('/votaciones/api/toggle/', {
                    method: 'POST',
                    headers: {
                        'X-CSRFToken': csrfToken
                    }
                })
                .then(res => res.json())
                .then(data => {
                    if (data.status === 'ok') {
                        window.location.reload();
                    } else {
                        alert('Error: ' + (data.error || 'No se pudo cambiar el estado de las votaciones.'));
                    }
                })
                .catch(err => {
                    console.error(err);
                    alert('Error de conexión.');
                });
            }
        });
    }
});
