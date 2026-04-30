// --------------------------------------------------------
// RADAR Y MENÚ DE NOTIFICACIONES
// --------------------------------------------------------
function checkAwards() {
    fetch('/verificar_notificaciones/')
        .then(response => response.json())
        .then(data => {
            const badge = document.getElementById('bellBadge');
            const list = document.getElementById('notificationList');
            
            if (data.winner) {
                if (badge) {
                    badge.innerText = data.notifications.length;
                    badge.style.display = 'block';
                }
                
                if (list) {
                    list.innerHTML = '';
                    data.notifications.forEach(noti => {
                        const item = document.createElement('div');
                        item.className = 'noti-item';
                        item.style = 'padding: 10px; border-radius: 8px; background: rgba(255,255,255,0.05); margin-bottom: 10px; cursor: pointer; border: 1px solid transparent; transition: 0.3s;';
                        item.innerHTML = `
                            <div style="display: flex; align-items: center; gap: 10px;">
                                <div style="font-size: 1.5rem;">🏆</div>
                                <div style="text-align: left;">
                                    <p style="color: #ffd700; font-size: 0.75rem; font-weight: 900; margin: 0;">${noti.category}</p>
                                    <p style="color: #fff; font-size: 0.85rem; margin: 0;">Ganaste con: ${noti.nominee}</p>
                                </div>
                            </div>
                        `;
                        item.onmouseover = () => item.style.borderColor = '#ffd700';
                        item.onmouseout = () => item.style.borderColor = 'transparent';
                        item.onclick = () => marcarLeida(noti.id, item);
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
            element.style.opacity = '0';
            setTimeout(() => {
                element.remove();
                checkAwards();
            }, 500);
            alert("¡Felicidades por tu premio!");
        }
    });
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

setInterval(checkAwards, 3000);

document.addEventListener('DOMContentLoaded', () => {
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
});
