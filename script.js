document.addEventListener('DOMContentLoaded', () => {
    // --------------------------------------------------------
    // REPRODUCTOR DE VIDEO
    // --------------------------------------------------------
    const video = document.querySelector('video');
    const playBtn = document.getElementById('playBtn');
    const videoWrapper = document.querySelector('.video-wrapper');

    if (video && playBtn) {
        // Manejar el click en el botón de play overlay
        playBtn.addEventListener('click', () => {
            if (video.paused) {
                video.play();
                videoWrapper.classList.add('playing');
            }
        });

        // Mostrar overlay si el video se pausa
        video.addEventListener('pause', () => {
            videoWrapper.classList.remove('playing');
        });

        // Ocultar overlay si el video se reproduce (ej. desde los controles nativos)
        video.addEventListener('play', () => {
            videoWrapper.classList.add('playing');
        });
    }

    // --------------------------------------------------------
    // CONEXIÓN A BASE DE DATOS (Simulada para futura conexión)
    // --------------------------------------------------------
    // Aquí es donde realizarías tu fetch a tu API real, por ejemplo:
    // fetch('https://tu-api.com/attendees')
    //   .then(res => res.json())
    //   .then(data => renderAttendees(data))
    
    // Array de datos falsos de ejemplo basados en La Velada para demostrar cómo iterar la información
    const mockDatabaseResponse = [
        { id: 1, name: "Matias Polanco", role: "Organizador", type: "vip" },
        { id: 2, name: "Germán Garmendia", role: "Invitado Especial", type: "vip" },
        { id: 3, name: "Amouranth", role: "Invitada Especial", type: "vip" },
        { id: 4, name: "Ibai Llanos", role: "Host", type: "vip" },
        { id: 5, name: "Rivers", role: "Invitada Especial", type: "vip" },
        { id: 6, name: "Luzu", role: "Invitado Especial", type: "vip" },
        { id: 7, name: "Fernanfloo", role: "Invitado Especial", type: "vip" },
        { id: 8, name: "Ampeter", role: "Invitado", type: "vip" },
        { id: 9, name: "Papi Gavi", role: "Invitado", type: "vip" },
        { id: 10, name: "Carlos Ruiz", role: "Asistente", type: "guest" },
        { id: 11, name: "Ana Martínez", role: "Asistente", type: "guest" },
        { id: 12, name: "Diego Torres", role: "Staff Técnico", type: "staff" }
    ];

    const attendeesListContainer = document.getElementById('attendeesList');
    const attendeeCountEl = document.getElementById('attendeeCount');

    // Función para renderizar los asistentes en el HTML
    function renderAttendees(attendees) {
        if (!attendeesListContainer) return;
        
        attendeesListContainer.innerHTML = ''; // Limpiar el estado de carga "Cargando..."
        
        attendees.forEach(person => {
            // Configurar color de fondo del avatar según el tipo
            let avatarColor = '1E1E24'; // Color por defecto oscuro
            let badgeHtml = '';

            if (person.type === 'vip') {
                avatarColor = 'a855f7'; // Púrpura vibrante
                badgeHtml = '<span class="badge vip">VIP</span>';
            } else if (person.type === 'staff') {
                avatarColor = '581c87'; // Púrpura oscuro
                badgeHtml = '<span class="badge staff">Staff</span>';
            } else {
                badgeHtml = '<span class="badge guest">Regular</span>';
            }

            // Generar URL de avatar usando la API de ui-avatars para que no salgan imágenes rotas
            const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(person.name)}&background=${avatarColor}&color=fff&size=100`;

            // Crear elemento HTML dinámicamente
            const card = document.createElement('div');
            card.className = 'attendee-card';
            card.innerHTML = `
                <img src="${avatarUrl}" alt="${person.name}" class="avatar">
                <div class="attendee-info">
                    <h3>${person.name}</h3>
                    <p>${person.role}</p>
                </div>
                ${badgeHtml}
            `;
            
            attendeesListContainer.appendChild(card);
        });

        // Actualizar el contador de invitados
        if (attendeeCountEl) {
            attendeeCountEl.textContent = `${attendees.length} invitados confirmados`;
        }

        // Aplicar el efecto de brillo 3D a las tarjetas recién creadas
        apply3DEffectsToCards();
    }

    // --------------------------------------------------------
    // EFECTOS VISUALES 3D EN LAS TARJETAS
    // --------------------------------------------------------
    function apply3DEffectsToCards() {
        const cards = document.querySelectorAll('.attendee-card');
        cards.forEach(card => {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                // Un sutil degradado radial (estilo metálico) que sigue al cursor
                card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.background = 'rgba(255,255,255,0.03)';
            });
        });
    }

    // Simulamos un tiempo de carga de red de medio segundo antes de mostrar los datos
    setTimeout(() => {
        renderAttendees(mockDatabaseResponse);
    }, 500);

    // --------------------------------------------------------
    // MODAL DE REGISTRO / LOGIN
    // --------------------------------------------------------
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const authModal = document.getElementById('authModal');
    const closeModal = document.getElementById('closeModal');
    const modalTitle = document.getElementById('modalTitle');
    const authForm = document.getElementById('authForm');
    const submitBtn = document.querySelector('.submit-btn');

    function openModal(type) {
        if (!authModal) return;
        
        if (authForm) authForm.reset();
        
        if (type === 'login') {
            authModal.classList.add('is-login');
            modalTitle.textContent = 'Iniciar Sesión';
            submitBtn.textContent = 'Entrar';
            
            // Quitar el 'required' a los campos de registro para que HTML5 no bloquee el submit en login
            document.getElementById('firstName').removeAttribute('required');
            document.getElementById('lastName').removeAttribute('required');
            document.getElementById('confirmPassword').removeAttribute('required');
        } else {
            authModal.classList.remove('is-login');
            modalTitle.textContent = 'Registro';
            submitBtn.textContent = 'Completar Registro';
            
            // Volver a poner el 'required'
            document.getElementById('firstName').setAttribute('required', 'true');
            document.getElementById('lastName').setAttribute('required', 'true');
            document.getElementById('confirmPassword').setAttribute('required', 'true');
        }
        
        authModal.classList.add('active');
    }

    if (loginBtn) loginBtn.addEventListener('click', () => openModal('login'));
    if (registerBtn) registerBtn.addEventListener('click', () => openModal('register'));
    
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            authModal.classList.remove('active');
        });
    }

    // Cerrar clickeando fuera del contenido del modal
    if (authModal) {
        authModal.addEventListener('click', (e) => {
            if (e.target === authModal) {
                authModal.classList.remove('active');
            }
        });
    }

    // Manejar submit del formulario
    if (authForm) {
        authForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const isLogin = authModal.classList.contains('is-login');
            
            // Validación de contraseña en registro
            if (!isLogin) {
                const password = document.getElementById('password').value;
                const confirmPassword = document.getElementById('confirmPassword').value;
                
                if (password !== confirmPassword) {
                    alert('Las contraseñas no coinciden. Intenta de nuevo.');
                    return;
                }
            }
            
            // Simular carga
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Procesando...';
            
            setTimeout(() => {
                alert(isLogin ? '¡Sesión iniciada con éxito!' : '¡Registro completado con éxito!');
                authModal.classList.remove('active');
                submitBtn.textContent = originalText;
                authForm.reset();
            }, 1000);
        });
    }
    // --------------------------------------------------------
    // LÓGICA DE COUNTDOWN (Solo en inicio.html)
    // --------------------------------------------------------
    const countdownElement = document.getElementById('countdown');
    if (countdownElement) {
        // Establecer la fecha del evento (ej: 1 de Julio de 2026)
        const eventDate = new Date('July 1, 2026 19:00:00').getTime();

        const updateCountdown = () => {
            const now = new Date().getTime();
            const distance = eventDate - now;

            if (distance < 0) {
                countdownElement.innerHTML = '<h2 class="hero-title">¡EL EVENTO HA COMENZADO!</h2>';
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            document.getElementById('days').textContent = days.toString().padStart(2, '0');
            document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
            document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
            document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
        };

        // Actualizar cada segundo
        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    // --------------------------------------------------------
    // PÁGINA DE INTEGRANTES (integrantes.html)
    // --------------------------------------------------------
    const integrantesGrid = document.getElementById('integrantesGrid');
    const integranteModal = document.getElementById('integranteModal');
    const closeIntegranteModalBtn = document.getElementById('closeIntegranteModal');

    // Datos simulados de integrantes
    const integrantesData = [
        {
            id: 1,
            name: "Matias Polanco",
            role: "Fundador / Host",
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            desc: "El creador original de Rancho Rewind. Conocido por sus intros épicas y su dedicación para unir a toda la comunidad año tras año en una celebración sin igual.",
            video: "https://www.w3schools.com/html/mov_bbb.mp4"
        },
        {
            id: 2,
            name: "El Primo",
            role: "Co-Host / Creador",
            image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            desc: "La mano derecha del evento. Responsable de recopilar los clips más graciosos de la temporada y de mantener viva la energía del chat durante toda la transmisión.",
            video: "https://www.w3schools.com/html/mov_bbb.mp4"
        },
        {
            id: 3,
            name: "La Jefa",
            role: "Productora",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            desc: "La mente maestra detrás de cámaras. Se encarga de que todo el evento fluya sin problemas técnicos, gestionando la calidad y los invitados especiales.",
            video: "https://www.w3schools.com/html/mov_bbb.mp4"
        },
        {
            id: 4,
            name: "Ninja Oscuro",
            role: "Editor Estrella",
            image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            desc: "El hechicero de Premiere Pro. Pasa horas sin dormir para asegurarse de que las transiciones sean perfectas, épicas y dignas de un premio Óscar.",
            video: "https://www.w3schools.com/html/mov_bbb.mp4"
        },
        {
            id: 5,
            name: "Chica Gamer",
            role: "Caster",
            image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            desc: "La voz de los torneos. Con su energía inigualable, relata los mejores momentos de la comunidad con pasión y conocimiento.",
            video: "https://www.w3schools.com/html/mov_bbb.mp4"
        },
        {
            id: 6,
            name: "Señor Acero",
            role: "Diseñador 3D",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            desc: "El genio detrás de la estética. Cada estatuilla, animación y overlay metálico que ves en pantalla fue forjado por él.",
            video: "https://www.w3schools.com/html/mov_bbb.mp4"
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
                    document.getElementById('modalIntegranteLeftBg').style.backgroundImage = `url('${person.image}')`;
                    document.getElementById('modalIntegranteName').textContent = person.name;
                    document.getElementById('modalIntegranteRole').textContent = person.role;
                    document.getElementById('modalIntegranteDesc').textContent = person.desc;
                    
                    const vidObj = document.getElementById('modalIntegranteVideo');
                    if (vidObj) vidObj.src = person.video;
                    
                    integranteModal.classList.add('active');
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
        closeIntegranteModalBtn.addEventListener('click', () => {
            integranteModal.classList.remove('active');
            const vidObj = document.getElementById('modalIntegranteVideo');
            if(vidObj) vidObj.pause();
        });

        integranteModal.addEventListener('click', (e) => {
            if (e.target === integranteModal) {
                integranteModal.classList.remove('active');
                const vidObj = document.getElementById('modalIntegranteVideo');
                if(vidObj) vidObj.pause();
            }
        });
    }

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

    // --------------------------------------------------------
    // PÁGINA DE VOTACIONES (Votaciones.html) - Acordeón
    // --------------------------------------------------------
    const categoryHeaders = document.querySelectorAll('.category-header-bar');
    
    if (categoryHeaders.length > 0) {
        categoryHeaders.forEach(header => {
            header.addEventListener('click', () => {
                const item = header.parentElement;
                
                // Si queremos que solo se abra uno a la vez (opcional):
                // document.querySelectorAll('.category-item').forEach(i => {
                //     if(i !== item) i.classList.remove('active');
                // });
                
                item.classList.toggle('active');
            });
        });
    }

    const nomineeCards = document.querySelectorAll('.nominee-card');
    
    if (nomineeCards.length > 0) {
        nomineeCards.forEach(card => {
            const voteBtn = card.querySelector('.vote-btn');
            
            // Permitir clic tanto en el póster como en el botón
            card.addEventListener('click', () => {
                // Buscar la cuadrícula específica a la que pertenece esta tarjeta
                const parentGrid = card.closest('.nominees-grid');
                
                if (parentGrid) {
                    // Remover clase 'selected' solo de las tarjetas en esta misma categoría
                    const siblingCards = parentGrid.querySelectorAll('.nominee-card');
                    siblingCards.forEach(c => {
                        c.classList.remove('selected');
                        const btn = c.querySelector('.vote-btn');
                        if (btn) btn.textContent = 'VOTAR';
                    });
                }
                
                // Añadir clase 'selected' al clickeado
                card.classList.add('selected');
                if (voteBtn) voteBtn.textContent = 'VOTADO ✓';
            });
        });
    }

});
