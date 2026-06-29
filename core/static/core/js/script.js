document.addEventListener('DOMContentLoaded', () => {
    // --------------------------------------------------------
    // LÓGICA GLOBAL (Barra de Navegación, etc.)
    // --------------------------------------------------------
    const mainNav = document.querySelector('.main-nav');
    
    // Efecto de scroll en la navegación
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            mainNav.classList.add('scrolled');
        } else {
            mainNav.classList.remove('scrolled');
        }
    });

    // Marcar enlace activo basado en la URL
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        // Si es el Home (URL raíz), la coincidencia debe ser exacta
        if (href === '/' || href === '/home/') {
            if (currentPath === href) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        } 
        // Para otras páginas, comprobamos si la ruta está incluida
        else if (currentPath.includes(href) && href !== '#') {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // --------------------------------------------------------
    // LÓGICA DE PERFIL DE USUARIO (MODAL)
    // --------------------------------------------------------
    const userProfileModal = document.getElementById('userProfileModal');
    const closeProfileModal = document.getElementById('closeProfileModal');
    const profileTriggers = document.querySelectorAll('.attendee-card, .clickable-profile');

    const openProfileModal = (data) => {
        if (!userProfileModal) return;
        
        document.getElementById('modalProfilePhoto').src = data.photo;
        document.getElementById('modalProfileName').textContent = data.fullname || data.username;
        document.getElementById('modalProfileNickname').textContent = `@${data.username}`;
        document.getElementById('modalProfileRole').textContent = data.role;
        document.getElementById('modalProfileJoined').textContent = `Integración: ${data.joined}`;
        
        // Cargar Premios dinámicamente
        const awardsList = document.getElementById('modalProfileAwardsList');
        if (awardsList) {
            awardsList.innerHTML = '<p style="color: var(--text-muted); font-size: 0.8rem; text-align: center; margin: 10px 0;">Cargando premios...</p>';
            
            fetch(`/perfil/api/premios/?username=${data.username}`)
                .then(response => {
                    if (!response.ok) throw new Error('Error al cargar premios');
                    return response.json();
                })
                .then(resData => {
                    awardsList.innerHTML = '';
                    if (resData.awards && resData.awards.length > 0) {
                        resData.awards.forEach(award => {
                            const item = document.createElement('div');
                            item.style = `
                                display: flex;
                                align-items: center;
                                justify-content: space-between;
                                background: rgba(255, 255, 255, 0.03);
                                padding: 8px 12px;
                                border-radius: 8px;
                                border: 1px solid rgba(255, 215, 0, 0.1);
                                margin-bottom: 5px;
                            `;
                            item.innerHTML = `
                                <div style="text-align: left;">
                                    <p style="margin: 0; font-size: 0.85rem; font-weight: 700; color: #fff; text-shadow: 0 0 10px rgba(255,215,0,0.1);">${award.category_title}</p>
                                    <p style="margin: 0; font-size: 0.75rem; color: var(--text-muted);">Con: ${award.nominee_name}</p>
                                </div>
                                <span style="font-size: 1.1rem; filter: drop-shadow(0 0 5px rgba(255, 215, 0, 0.4));">🏆</span>
                            `;
                            awardsList.appendChild(item);
                        });
                    } else {
                        awardsList.innerHTML = '<p style="color: var(--text-muted); font-size: 0.8rem; text-align: center; margin: 10px 0;">Ningún premio ganado aún.</p>';
                    }
                })
                .catch(err => {
                    console.error(err);
                    awardsList.innerHTML = '<p style="color: #ff4757; font-size: 0.8rem; text-align: center; margin: 10px 0;">Error al cargar premios</p>';
                });
        }
        
        userProfileModal.classList.add('active');
    };


    profileTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            // Evitar que el clic en el botón de logout abra el perfil si el trigger es el nav-user
            if (e.target.closest('.logout-btn')) return;

            const target = trigger.dataset.username ? trigger : trigger.querySelector('[data-username]');
            const dataSource = trigger.dataset.username ? trigger : trigger; // Si el trigger mismo tiene los datos

            const data = {
                username: dataSource.dataset.username,
                fullname: dataSource.dataset.fullname,
                role: dataSource.dataset.role,
                joined: dataSource.dataset.joined,
                photo: dataSource.dataset.photo
            };
            openProfileModal(data);
        });
    });

    if (closeProfileModal) {
        closeProfileModal.addEventListener('click', () => {
            userProfileModal.classList.remove('active');
        });
    }

    if (userProfileModal) {
        userProfileModal.addEventListener('click', (e) => {
            if (e.target === userProfileModal) {
                userProfileModal.classList.remove('active');
            }
        });
    }

    // --------------------------------------------------------
    // RADAR Y MENÚ DE NOTIFICACIONES GLOBAL
    // --------------------------------------------------------
    const bell = document.getElementById('awardBell');
    const menu = document.getElementById('notificationMenu');
    
    if (bell && menu) {
        bell.addEventListener('click', (e) => {
            e.stopPropagation();
            menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
        });
        window.addEventListener('click', () => {
            if (menu) menu.style.display = 'none';
        });
        menu.addEventListener('click', (e) => e.stopPropagation());
    }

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

    function openCongratsModal(categoryName, nomineeName) {
        // Remove any existing congrats modal
        const existing = document.getElementById('globalCongratsModal');
        if (existing) existing.remove();

        const modal = document.createElement('div');
        modal.id = 'globalCongratsModal';
        modal.className = 'modal-overlay active';
        modal.style = `
            position: fixed;
            top: 0; left: 0; width: 100vw; height: 100vh;
            background: rgba(1, 10, 19, 0.9);
            display: flex; align-items: center; justify-content: center;
            z-index: 9999;
            animation: fadeIn 0.3s ease;
        `;

        const content = document.createElement('div');
        content.className = 'glass-panel';
        content.style = `
            max-width: 500px;
            width: 90%;
            padding: 40px;
            border: 2px solid #ffd700;
            box-shadow: 0 0 50px rgba(255, 215, 0, 0.3);
            background: radial-gradient(circle at center, #1a1a2e 0%, #0d0611 100%);
            text-align: center;
            border-radius: 15px;
            position: relative;
            animation: scaleUp 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        `;

        const closeBtn = document.createElement('button');
        closeBtn.innerHTML = '&times;';
        closeBtn.style = `
            position: absolute;
            top: 15px; right: 20px;
            background: none; border: none;
            color: rgba(255,255,255,0.5);
            font-size: 2rem; cursor: pointer;
            transition: 0.3s;
        `;
        closeBtn.onclick = () => modal.remove();

        const cup = document.createElement('div');
        cup.innerHTML = '🏆';
        cup.style = `
            font-size: 5rem;
            margin-bottom: 20px;
            animation: floatCup 3s ease-in-out infinite;
            filter: drop-shadow(0 0 20px rgba(255, 215, 0, 0.8));
        `;

        const title = document.createElement('h2');
        title.textContent = '¡Felicidades!';
        title.style = `
            font-family: 'Montserrat', sans-serif;
            font-weight: 900;
            color: #ffd700;
            text-transform: uppercase;
            letter-spacing: 3px;
            font-size: 2.2rem;
            margin: 0 0 10px 0;
            text-shadow: 0 0 20px rgba(255, 215, 0, 0.4);
        `;

        const subtitle = document.createElement('p');
        subtitle.textContent = 'Has ganado un premio oficial en los Premios Rancho Rewind';
        subtitle.style = `
            font-family: 'Outfit', sans-serif;
            color: rgba(255,255,255,0.7);
            font-size: 0.95rem;
            margin-bottom: 30px;
        `;

        const details = document.createElement('div');
        details.style = `
            background: rgba(0, 0, 0, 0.4);
            border: 1px solid rgba(255, 215, 0, 0.15);
            padding: 20px;
            border-radius: 10px;
            margin-bottom: 30px;
            text-align: left;
        `;
        details.innerHTML = `
            <div style="margin-bottom: 15px;">
                <span style="color: #ffd700; font-size: 0.7rem; font-weight: bold; letter-spacing: 2px; text-transform: uppercase;">Categoría</span>
                <p style="color: #fff; font-family: 'Montserrat', sans-serif; font-size: 1.15rem; font-weight: 700; margin: 5px 0 0 0;">${categoryName}</p>
            </div>
            <div>
                <span style="color: #ffd700; font-size: 0.7rem; font-weight: bold; letter-spacing: 2px; text-transform: uppercase;">Clip Nominado</span>
                <p style="color: #fff; font-family: 'Montserrat', sans-serif; font-size: 1.15rem; font-weight: 700; margin: 5px 0 0 0;">${nomineeName}</p>
            </div>
        `;

        const btn = document.createElement('button');
        btn.textContent = '¡A CELEBRAR!';
        btn.style = `
            width: 100%;
            background: linear-gradient(135deg, #e5c060 0%, #c89b3c 100%);
            border: 1px solid #f0e6d2;
            color: #010a13;
            font-family: 'Montserrat', sans-serif;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 2px;
            padding: 15px;
            border-radius: 2px;
            cursor: pointer;
            transition: 0.3s;
            box-shadow: 0 0 20px rgba(200, 155, 60, 0.3);
        `;
        btn.onmouseover = () => {
            btn.style.background = 'linear-gradient(135deg, #f0e6d2 0%, #e5c060 100%)';
            btn.style.boxShadow = '0 0 30px rgba(200, 155, 60, 0.6)';
        };
        btn.onmouseout = () => {
            btn.style.background = 'linear-gradient(135deg, #e5c060 0%, #c89b3c 100%)';
            btn.style.boxShadow = '0 0 20px rgba(200, 155, 60, 0.3)';
        };
        btn.onclick = () => modal.remove();

        content.appendChild(closeBtn);
        content.appendChild(cup);
        content.appendChild(title);
        content.appendChild(subtitle);
        content.appendChild(details);
        content.appendChild(btn);
        modal.appendChild(content);
        document.body.appendChild(modal);

        if (!document.getElementById('congratsAnimationStyles')) {
            const styleSheet = document.createElement('style');
            styleSheet.id = 'congratsAnimationStyles';
            styleSheet.innerText = `
                @keyframes floatCup {
                    0%, 100% { transform: translateY(0) rotate(-5deg); }
                    50% { transform: translateY(-10px) rotate(5deg); }
                }
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes scaleUp {
                    from { transform: scale(0.8); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
            `;
            document.head.appendChild(styleSheet);
        }
    }

    function checkAwards() {
        fetch('/verificar_notificaciones/')
            .then(response => response.json())
            .then(data => {
                const badge = document.getElementById('bellBadge');
                const list = document.getElementById('notificationList');
                
                if (data.winner) {
                    if (badge) {
                        badge.innerText = data.unread_count;
                        badge.style.display = data.unread_count > 0 ? 'block' : 'none';
                    }
                    
                    if (list) {
                        list.innerHTML = '';
                        data.notifications.forEach(noti => {
                            const item = document.createElement('div');
                            item.className = 'noti-item';
                            
                            const opacityVal = noti.is_read ? '0.5' : '1';
                            const bgStyle = noti.is_read ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.06)';
                            
                            item.style = `padding: 10px; border-radius: 8px; background: ${bgStyle}; margin-bottom: 10px; cursor: pointer; border: 1px solid transparent; transition: 0.3s; opacity: ${opacityVal};`;
                            item.innerHTML = `
                                <div style="display: flex; align-items: center; gap: 10px;">
                                    <div style="font-size: 1.5rem;">🏆</div>
                                    <div style="text-align: left;">
                                        <p style="color: #ffd700; font-size: 0.75rem; font-weight: 900; margin: 0;">${noti.category}</p>
                                        <p style="color: #fff; font-size: 0.85rem; margin: 0;">Ganaste con: ${noti.nominee}</p>
                                    </div>
                                </div>
                            `;
                            item.onmouseover = () => {
                                if (!noti.is_read) item.style.borderColor = '#ffd700';
                            };
                            item.onmouseout = () => item.style.borderColor = 'transparent';
                            
                            item.onclick = () => {
                                openCongratsModal(noti.category, noti.nominee);
                                if (!noti.is_read) {
                                    marcarLeida(noti.id, item);
                                    noti.is_read = true;
                                }
                            };
                            list.appendChild(item);
                        });
                    }
                } else {
                    if (badge) badge.style.display = 'none';
                    if (list && list.children.length === 0) {
                        list.innerHTML = '<p style="color: rgba(255,255,255,0.5); font-size: 0.8rem; text-align: center; padding: 20px;">No tienes notificaciones nuevas</p>';
                    }
                }
            });
    }

    function marcarLeida(id, element) {
        fetch('/marcar_leida/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'X-CSRFToken': getCookie('csrftoken')
            },
            body: `noti_id=${id}`
        })
        .then(response => response.json())
        .then(data => {
            if (data.status === 'success') {
                if (element) {
                    element.style.opacity = '0.5';
                    element.style.background = 'rgba(255,255,255,0.02)';
                    element.style.borderColor = 'transparent';
                }
                checkAwards();
            }
        });
    }

    if (bell) {
        checkAwards();
        setInterval(checkAwards, 3000);
    }
});
