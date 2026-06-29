from django.shortcuts import render, redirect
from django.contrib.auth.decorators import login_required
from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login, logout
from django.contrib import messages

def home(request):
    if request.user.is_authenticated:
        return redirect('inicio')
    users = User.objects.all()
    return render(request, 'core/home.html', {'users': users})

@login_required
def inicio(request):
    return render(request, 'core/inicio.html')

@login_required
def integrantes(request):
    return render(request, 'core/integrantes.html')

@login_required
def rewind(request):
    users = User.objects.all()
    return render(request, 'core/rewind.html', {'users': users})

from .models import Category, Nominee, Vote, SystemSetting, Notification
from django.db.models import Count

@login_required
def votaciones(request):
    # Crear categorías base solo si la tabla está completamente vacía
    if not Category.objects.exists():
        categorias_nombres = [
            "Clip del año", "Funada del año", "Antiplay del año", 
            "Play del año", "Chacota del año", "Susto del año"
        ]
        for nombre in categorias_nombres:
            cat = Category.objects.create(title=nombre)
            # Crear 4 nominados por defecto para cada categoría
            for i in range(1, 5):
                Nominee.objects.create(
                    category=cat,
                    name=f"Clip {i}",
                    image_url="",
                    video_url="/static/core/vid/polanco-clip.mp4"
                )

    categories = Category.objects.all()
    categories_data = []

    for cat in categories:
        # Verificar si el usuario ya votó en esta categoría
        user_vote = Vote.objects.filter(user=request.user, category=cat).first()
        
        # Solo el admin puede ver los resultados reales
        results = []
        if request.user.is_superuser:
            results = Nominee.objects.filter(category=cat).annotate(
                vote_count=Count('vote')
            ).order_by('-vote_count')[:3]

        categories_data.append({
            'category': cat,
            'user_vote': user_vote,
            'results': results,
            'has_voted': user_vote is not None
        })

    # Obtener estado de votaciones (abiertas o cerradas)
    setting, created = SystemSetting.objects.get_or_create(key='votaciones_activas', defaults={'value': 'true'})
    votaciones_activas = setting.value == 'true'

    return render(request, 'core/votaciones.html', {
        'categories_data': categories_data,
        'votaciones_activas': votaciones_activas,
        'users': User.objects.all().order_by('username')
    })

@login_required
def emitir_voto(request):
    # Verificar si las votaciones están activas
    setting, created = SystemSetting.objects.get_or_create(key='votaciones_activas', defaults={'value': 'true'})
    votaciones_activas = setting.value == 'true'
    
    if not votaciones_activas:
        return redirect('votaciones')

    if request.method == 'POST':
        nominee_id = request.POST.get('nominee_id')
        nominee = Nominee.objects.get(id=nominee_id)
        
        if not nominee.category.is_active:
            return redirect('votaciones')
        
        # Crear el voto (unique_together se encarga de que no haya duplicados)
        Vote.objects.get_or_create(
            user=request.user,
            category=nominee.category,
            nominee=nominee
        )
        
    return redirect('votaciones')

def login_view(request):
    if request.method == 'POST':
        nickname = request.POST.get('nickname')
        password = request.POST.get('password')
        user = authenticate(request, username=nickname, password=password)
        if user is not None:
            login(request, user)
            return redirect('inicio')
        else:
            messages.error(request, "Credenciales incorrectas")
            return redirect('home')
    return redirect('home')

def register_view(request):
    if request.method == 'POST':
        first_name = request.POST.get('firstName')
        last_name = request.POST.get('lastName')
        nickname = request.POST.get('nickname')
        password = request.POST.get('password')
        confirm_password = request.POST.get('confirmPassword')

        if password != confirm_password:
            messages.error(request, "Las contraseñas no coinciden")
            return redirect('home')

        if User.objects.filter(username=nickname).exists():
            messages.error(request, "El nickname ya está en uso")
            return redirect('home')

        user = User.objects.create_user(
            username=nickname,
            password=password,
            first_name=first_name,
            last_name=last_name
        )
        
        # Guardar la foto si se subió una
        photo = request.FILES.get('photo')
        if photo:
            user.profile.photo = photo
            user.profile.save()

        login(request, user)
        messages.success(request, f"Bienvenido {nickname}!")
        return redirect('inicio')
    return redirect('home')

def logout_view(request):
    logout(request)
    return redirect('home')

from django.http import JsonResponse
from django.conf import settings
from django.core.files.storage import default_storage
from .models import Integrante

DEFAULT_INTEGRANTES = [
    {
        "name": "Matias",
        "nickname": "Gaffel",
        "role": "EDITOR",
        "integration": "2017",
        "image": "/static/core/img/polanco-img.png",
        "cover": "/static/core/img/polanco-cover.png",
        "desc": "aweoneitor",
        "video": "/static/core/vid/polanco-clip.mp4",
        "background_video": "",
    },
    {
        "name": "MIGUEL",
        "nickname": "MickeyTurbinas",
        "role": "MIGUEL",
        "integration": "2015",
        "image": "/static/core/img/miguel-img.png",
        "cover": "/static/core/img/miguel-cover.png",
        "desc": "SOY EL MIGUEL",
        "video": "https://www.w3schools.com/html/mov_bbb.mp4",
        "background_video": "/static/core/vid/miguel-bg.mp4",
    },
    {
        "name": "Camilo",
        "nickname": "JoePino",
        "role": "Rage baiter",
        "integration": "2015",
        "image": "/static/core/img/joepino-img.png",
        "cover": "/static/core/img/joepino-cover.png",
        "desc": "ULTRA GAY",
        "video": "https://www.w3schools.com/html/mov_bbb.mp4",
        "background_video": "",
    },
    {
        "name": "Moreno",
        "nickname": "Hiroi",
        "role": "OTAKU SUPREMO",
        "integration": "2017",
        "image": "/static/core/img/moreno-img.png",
        "cover": "/static/core/img/moreno-cover.png",
        "desc": "NEGRO OTAKU Y VIRGEN",
        "video": "https://www.w3schools.com/html/mov_bbb.mp4",
        "background_video": "",
    },
    {
        "name": "Juan Pablo",
        "nickname": "Waripo",
        "role": "Juan",
        "integration": "2015",
        "image": "/static/core/img/juan-img.png",
        "cover": "/static/core/img/juan-cover.png",
        "desc": "EL JUAN",
        "video": "https://www.w3schools.com/html/mov_bbb.mp4",
        "background_video": "",
    },
    {
        "name": "Italo",
        "nickname": "TORINO90Z",
        "role": "BOT",
        "integration": "2017",
        "image": "/static/core/img/italo-img.png",
        "cover": "/static/core/img/italo-cover.png",
        "desc": "THE BOT MAN / IRON MAN/ CIBORG",
        "video": "https://www.w3schools.com/html/mov_bbb.mp4",
        "background_video": "",
    }
]

def seed_integrantes_if_empty():
    if Integrante.objects.count() == 0:
        for data in DEFAULT_INTEGRANTES:
            Integrante.objects.create(
                name=data["name"],
                nickname=data["nickname"],
                role=data["role"],
                integration=data["integration"],
                image=data["image"],
                cover=data["cover"],
                desc=data["desc"],
                video=data["video"],
                background_video=data["background_video"]
            )

@login_required
def integrantes_list_api(request):
    seed_integrantes_if_empty()
    integrantes = Integrante.objects.all().order_by('id')
    data = []
    for person in integrantes:
        part_list = [p.strip() for p in person.participations.split(',') if p.strip()]
        data.append({
            'id': person.id,
            'name': person.name,
            'nickname': person.nickname,
            'role': person.role,
            'integration': person.integration,
            'image': person.image,
            'cover': person.cover,
            'desc': person.desc,
            'video': person.video,
            'backgroundVideo': person.background_video,
            'participations': part_list,
            'isHonorary': person.is_honorary
        })
    return JsonResponse(data, safe=False)

@login_required
def add_integrante_api(request):
    if not (request.user.is_staff or request.user.is_superuser):
        return JsonResponse({'error': 'No autorizado'}, status=403)
    
    if request.method == 'POST':
        try:
            name = request.POST.get('name')
            nickname = request.POST.get('nickname', '')
            role = request.POST.get('role')
            integration = request.POST.get('integration')
            desc = request.POST.get('desc')
            
            # Read multiple participations checked in the form
            checked_parts = request.POST.getlist('participations')
            participations = ', '.join(checked_parts) if checked_parts else 'Rancho Rewind V'
            
            # Save Foto Principal (Optional)
            image_file = request.FILES.get('image')
            if image_file:
                image_path = default_storage.save(f'integrantes/{image_file.name}', image_file)
                image_url = f'{settings.MEDIA_URL}{image_path}'
            else:
                image_url = "/static/core/img/logo.png"
            
            # Save Highlight Video (Optional)
            video_file = request.FILES.get('video')
            if video_file:
                video_path = default_storage.save(f'integrantes/videos/{video_file.name}', video_file)
                video_url = f'{settings.MEDIA_URL}{video_path}'
            else:
                video_url = "https://www.w3schools.com/html/mov_bbb.mp4"
            
            # Detect background modal file (Optional)
            background_file = request.FILES.get('background_file')
            cover_url = ""
            bg_video_url = ""
            if background_file:
                content_type = background_file.content_type or ""
                is_video = content_type.startswith('video/') or background_file.name.lower().endswith(('.mp4', '.webm', '.ogg', '.mov', '.avi'))
                
                if is_video:
                    bg_video_path = default_storage.save(f'integrantes/videos/{background_file.name}', background_file)
                    bg_video_url = f'{settings.MEDIA_URL}{bg_video_path}'
                else:
                    cover_path = default_storage.save(f'integrantes/covers/{background_file.name}', background_file)
                    cover_url = f'{settings.MEDIA_URL}{cover_path}'
            
            is_honorary = request.POST.get('is_honorary') == 'true'

            Integrante.objects.create(
                name=name,
                nickname=nickname,
                role=role,
                integration=integration,
                desc=desc,
                video=video_url,
                image=image_url,
                cover=cover_url,
                background_video=bg_video_url,
                participations=participations,
                is_honorary=is_honorary
            )
            return JsonResponse({'status': 'ok'})
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=500)
            
    return JsonResponse({'error': 'Método no permitido'}, status=405)

@login_required
def edit_integrante_api(request):
    if not (request.user.is_staff or request.user.is_superuser):
        return JsonResponse({'error': 'No autorizado'}, status=403)
    
    if request.method == 'POST':
        try:
            member_id = request.POST.get('id')
            integrante = Integrante.objects.get(id=member_id)
            
            integrante.name = request.POST.get('name')
            integrante.nickname = request.POST.get('nickname', '')
            integrante.role = request.POST.get('role')
            integrante.integration = request.POST.get('integration')
            integrante.desc = request.POST.get('desc')
            integrante.is_honorary = request.POST.get('is_honorary') == 'true'
            
            # Read multiple participations checked in the form
            checked_parts = request.POST.getlist('participations')
            integrante.participations = ', '.join(checked_parts) if checked_parts else 'Rancho Rewind V'
            
            # Optional file uploads
            image_file = request.FILES.get('image')
            if image_file:
                image_path = default_storage.save(f'integrantes/{image_file.name}', image_file)
                integrante.image = f'{settings.MEDIA_URL}{image_path}'
                
            video_file = request.FILES.get('video')
            if video_file:
                video_path = default_storage.save(f'integrantes/videos/{video_file.name}', video_file)
                integrante.video = f'{settings.MEDIA_URL}{video_path}'
                
            background_file = request.FILES.get('background_file')
            if background_file:
                # Detect whether background_file is image or video
                content_type = background_file.content_type or ""
                is_video = content_type.startswith('video/') or background_file.name.lower().endswith(('.mp4', '.webm', '.ogg', '.mov', '.avi'))
                
                if is_video:
                    bg_video_path = default_storage.save(f'integrantes/videos/{background_file.name}', background_file)
                    integrante.background_video = f'{settings.MEDIA_URL}{bg_video_path}'
                    integrante.cover = "" # Clear cover image if background is video
                else:
                    cover_path = default_storage.save(f'integrantes/covers/{background_file.name}', background_file)
                    integrante.cover = f'{settings.MEDIA_URL}{cover_path}'
                    integrante.background_video = "" # Clear background video if background is image
            
            integrante.save()
            return JsonResponse({'status': 'ok'})
        except Integrante.DoesNotExist:
            return JsonResponse({'error': 'Integrante no encontrado.'}, status=404)
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=500)
            
    return JsonResponse({'error': 'Método no permitido'}, status=405)

@login_required
def add_category_api(request):
    if not (request.user.is_staff or request.user.is_superuser):
        return JsonResponse({'error': 'No autorizado'}, status=403)
    if request.method == 'POST':
        try:
            title = request.POST.get('title')
            description = request.POST.get('description', '')
            if not title:
                return JsonResponse({'error': 'El título es requerido.'}, status=400)
            
            background_url = ""
            background_file = request.FILES.get('background_file')
            if background_file:
                bg_path = default_storage.save(f'votaciones/backgrounds/{background_file.name}', background_file)
                background_url = f'{settings.MEDIA_URL}{bg_path}'
                
            Category.objects.create(
                title=title,
                description=description,
                background_url=background_url
            )
            return JsonResponse({'status': 'ok'})
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=500)
    return JsonResponse({'error': 'Método no permitido'}, status=405)

@login_required
def edit_category_api(request):
    if not (request.user.is_staff or request.user.is_superuser):
        return JsonResponse({'error': 'No autorizado'}, status=403)
    if request.method == 'POST':
        try:
            cat_id = request.POST.get('id')
            category = Category.objects.get(id=cat_id)
            category.title = request.POST.get('title')
            category.description = request.POST.get('description', '')
            
            background_file = request.FILES.get('background_file')
            if background_file:
                bg_path = default_storage.save(f'votaciones/backgrounds/{background_file.name}', background_file)
                category.background_url = f'{settings.MEDIA_URL}{bg_path}'
                
            category.save()
            return JsonResponse({'status': 'ok'})
        except Category.DoesNotExist:
            return JsonResponse({'error': 'Categoría no encontrada.'}, status=404)
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=500)
    return JsonResponse({'error': 'Método no permitido'}, status=405)

@login_required
def delete_category_api(request):
    if not (request.user.is_staff or request.user.is_superuser):
        return JsonResponse({'error': 'No autorizado'}, status=403)
    if request.method == 'POST':
        try:
            cat_id = request.POST.get('id')
            category = Category.objects.get(id=cat_id)
            category.delete()
            return JsonResponse({'status': 'ok'})
        except Category.DoesNotExist:
            return JsonResponse({'error': 'Categoría no encontrada.'}, status=404)
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=500)
    return JsonResponse({'error': 'Método no permitido'}, status=405)

@login_required
def add_nominee_api(request):
    if not (request.user.is_staff or request.user.is_superuser):
        return JsonResponse({'error': 'No autorizado'}, status=403)
    if request.method == 'POST':
        try:
            category_id = request.POST.get('category_id')
            name = request.POST.get('name')
            if not category_id or not name:
                return JsonResponse({'error': 'Categoría y nombre son requeridos.'}, status=400)
                
            category = Category.objects.get(id=category_id)
            
            image_url = ""
            image_file = request.FILES.get('image_file')
            if image_file:
                img_path = default_storage.save(f'votaciones/nominees/{image_file.name}', image_file)
                image_url = f'{settings.MEDIA_URL}{img_path}'
                
            video_url = "/static/core/vid/polanco-clip.mp4" # default fallback
            video_file = request.FILES.get('video_file')
            if video_file:
                vid_path = default_storage.save(f'votaciones/videos/{video_file.name}', video_file)
                video_url = f'{settings.MEDIA_URL}{vid_path}'
                
            user_id = request.POST.get('user_id')
            associated_user = None
            if user_id:
                associated_user = User.objects.get(id=user_id)

            Nominee.objects.create(
                category=category,
                name=name,
                image_url=image_url,
                video_url=video_url,
                user=associated_user
            )
            return JsonResponse({'status': 'ok'})
        except Category.DoesNotExist:
            return JsonResponse({'error': 'Categoría no encontrada.'}, status=404)
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=500)
    return JsonResponse({'error': 'Método no permitido'}, status=405)

@login_required
def edit_nominee_api(request):
    if not (request.user.is_staff or request.user.is_superuser):
        return JsonResponse({'error': 'No autorizado'}, status=403)
    if request.method == 'POST':
        try:
            nom_id = request.POST.get('id')
            nominee = Nominee.objects.get(id=nom_id)
            nominee.name = request.POST.get('name')
            
            image_file = request.FILES.get('image_file')
            if image_file:
                img_path = default_storage.save(f'votaciones/nominees/{image_file.name}', image_file)
                nominee.image_url = f'{settings.MEDIA_URL}{img_path}'
                
            video_file = request.FILES.get('video_file')
            if video_file:
                vid_path = default_storage.save(f'votaciones/videos/{video_file.name}', video_file)
                nominee.video_url = f'{settings.MEDIA_URL}{vid_path}'
                
            user_id = request.POST.get('user_id')
            if user_id:
                nominee.user = User.objects.get(id=user_id)
            else:
                nominee.user = None

            nominee.save()
            return JsonResponse({'status': 'ok'})
        except Nominee.DoesNotExist:
            return JsonResponse({'error': 'Nominado no encontrado.'}, status=404)
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=500)
    return JsonResponse({'error': 'Método no permitido'}, status=405)

@login_required
def delete_nominee_api(request):
    if not (request.user.is_staff or request.user.is_superuser):
        return JsonResponse({'error': 'No autorizado'}, status=403)
    if request.method == 'POST':
        try:
            nom_id = request.POST.get('id')
            nominee = Nominee.objects.get(id=nom_id)
            nominee.delete()
            return JsonResponse({'status': 'ok'})
        except Nominee.DoesNotExist:
            return JsonResponse({'error': 'Nominado no encontrado.'}, status=404)
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=500)
    return JsonResponse({'error': 'Método no permitido'}, status=405)

@login_required
def toggle_votaciones_api(request):
    if not (request.user.is_staff or request.user.is_superuser):
        return JsonResponse({'error': 'No autorizado'}, status=403)
    if request.method == 'POST':
        try:
            setting, created = SystemSetting.objects.get_or_create(key='votaciones_activas', defaults={'value': 'true'})
            new_value = 'false' if setting.value == 'true' else 'true'
            setting.value = new_value
            setting.save()

            if new_value == 'false':
                # Las votaciones terminaron, calcular ganadores por categoría
                categories = Category.objects.all()
                for category in categories:
                    winner = Nominee.objects.filter(category=category).annotate(
                        vote_count=Count('vote')
                    ).order_by('-vote_count').first()
                    
                    if winner and winner.user:
                        Notification.objects.get_or_create(
                            user=winner.user,
                            category=category,
                            nominee=winner,
                            defaults={'is_read': False}
                        )

            return JsonResponse({'status': 'ok', 'active': new_value == 'true'})
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=500)
    return JsonResponse({'error': 'Método no permitido'}, status=405)

@login_required
def toggle_category_votaciones_api(request):
    if not (request.user.is_staff or request.user.is_superuser):
        return JsonResponse({'error': 'No autorizado'}, status=403)
    if request.method == 'POST':
        try:
            category_id = request.POST.get('category_id')
            category = Category.objects.get(id=category_id)
            category.is_active = not category.is_active
            category.save()
            
            if not category.is_active:
                winner = Nominee.objects.filter(category=category).annotate(
                    vote_count=Count('vote')
                ).order_by('-vote_count').first()
                
                if winner and winner.user:
                    Notification.objects.get_or_create(
                        user=winner.user,
                        category=category,
                        nominee=winner,
                        defaults={'is_read': False}
                    )
            
            return JsonResponse({'status': 'ok', 'active': category.is_active})
        except Category.DoesNotExist:
            return JsonResponse({'error': 'Categoría no encontrada.'}, status=404)
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=500)
    return JsonResponse({'error': 'Método no permitido'}, status=405)

@login_required
def verificar_notificaciones(request):
    notis = Notification.objects.filter(user=request.user).order_by('-created_at')[:10]
    unread_count = Notification.objects.filter(user=request.user, is_read=False).count()
    
    if notis.exists():
        noti_list = []
        for n in notis:
            noti_list.append({
                'id': n.id,
                'category': n.category.title,
                'nominee': n.nominee.name,
                'is_read': n.is_read
            })
        return JsonResponse({
            'winner': True,
            'unread_count': unread_count,
            'notifications': noti_list
        })
    else:
        return JsonResponse({
            'winner': False,
            'unread_count': 0,
            'notifications': []
        })

@login_required
def marcar_leida(request):
    if request.method == 'POST':
        noti_id = request.POST.get('noti_id')
        try:
            noti = Notification.objects.get(id=noti_id, user=request.user)
            noti.is_read = True
            noti.save()
            return JsonResponse({'status': 'success'})
        except Notification.DoesNotExist:
            return JsonResponse({'status': 'error', 'message': 'Notificación no encontrada'}, status=404)
    return JsonResponse({'status': 'error', 'message': 'Método no permitido'}, status=405)

@login_required
def user_awards_api(request):
    username = request.GET.get('username')
    if not username:
        return JsonResponse({'error': 'Usuario no especificado'}, status=400)
    
    try:
        user = User.objects.get(username=username)
    except User.DoesNotExist:
        return JsonResponse({'error': 'Usuario no encontrado'}, status=404)
        
    notifications = Notification.objects.filter(user=user).order_by('-created_at')
    
    awards_data = []
    for noti in notifications:
        awards_data.append({
            'category_title': noti.category.title,
            'nominee_name': noti.nominee.name,
            'date': noti.created_at.strftime('%d/%m/%Y')
        })
        
    return JsonResponse({'awards': awards_data})

@login_required
def ranking(request):
    # Obtener usuarios con la cuenta de notificaciones ganadas (premios)
    users_ranking = list(User.objects.annotate(
        awards_count=Count('notifications')
    ).order_by('-awards_count', 'username'))
    
    # Calcular el porcentaje para la barra de progreso relativo al total de premios
    total_awards = sum(u.awards_count for u in users_ranking)
    for u in users_ranking:
        if total_awards > 0:
            u.awards_percentage = int((u.awards_count / total_awards) * 100)
        else:
            u.awards_percentage = 0
    
    # Separar los primeros 3 para el podio
    podium = list(users_ranking[:3])
    while len(podium) < 3:
        podium.append(None)
        
    # Reordenar podio como [2º, 1º, 3º] para presentación horizontal clásica
    podium_ordered = [podium[1], podium[0], podium[2]]
    
    # Resto de los usuarios
    leaderboard = users_ranking[3:]
    
    return render(request, 'core/ranking.html', {
        'podium': podium_ordered,
        'leaderboard': leaderboard,
        'full_ranking': users_ranking,
    })

@login_required
def admin_panel(request):
    if not (request.user.is_staff or request.user.is_superuser):
        return redirect('inicio')
    
    users = User.objects.all().order_by('username')
    return render(request, 'core/admin_panel.html', {'admin_users': users})

@login_required
def edit_user_api(request):
    if not (request.user.is_staff or request.user.is_superuser):
        return JsonResponse({'error': 'No autorizado'}, status=403)
    
    if request.method == 'POST':
        try:
            user_id = request.POST.get('id')
            user = User.objects.get(id=user_id)
            
            user.first_name = request.POST.get('first_name', '')
            user.last_name = request.POST.get('last_name', '')
            user.is_staff = request.POST.get('is_staff') == 'true'
            user.save()
            
            # Campos del perfil
            rango = request.POST.get('rango', 'invitado')
            if rango in ['invitado', 'rewind', 'legado']:
                user.profile.rango = rango
                
            ano_integracion = request.POST.get('ano_integracion', '2026')
            user.profile.ano_integracion = ano_integracion
                
            photo_file = request.FILES.get('photo')
            if photo_file:
                user.profile.photo = photo_file
                
            user.profile.save()
            return JsonResponse({'status': 'ok'})
        except User.DoesNotExist:
            return JsonResponse({'error': 'Usuario no encontrado.'}, status=404)
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=500)
            
    return JsonResponse({'error': 'Método no permitido'}, status=405)



