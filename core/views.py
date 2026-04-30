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

from .models import Category, Nominee, Vote
from django.db.models import Count

@login_required
def votaciones(request):
    # Crear categorías base si no existen
    categorias_nombres = [
        "Clip del año", "Funada del año", "Antiplay del año", 
        "Play del año", "Chacota del año", "Susto del año"
    ]
    
    for nombre in categorias_nombres:
        cat, created = Category.objects.get_or_create(title=nombre)
        
        # Si la categoría no tiene nominados, crear 4 por defecto
    for nombre in categorias_nombres:
        cat, created = Category.objects.get_or_create(title=nombre)
        
        # Si no hay 4 nominados, crearlos. Si los hay, asegurar el nombre "Clip X"
        nominees = cat.nominees.all().order_by('id')
        if nominees.count() < 4:
            # Si faltan, creamos los que faltan
            for i in range(nominees.count() + 1, 5):
                Nominee.objects.create(
                    category=cat,
                    name=f"Clip {i}",
                    image_url="",
                    video_url="/static/core/vid/polanco-clip.mp4"
                )
            nominees = cat.nominees.all().order_by('id')
        
        # Renombrar todos a "Clip X" y borrar imágenes
        for idx, nom in enumerate(nominees):
            nom.name = f"Clip {idx + 1}"
            nom.image_url = "" # Forzar vacio
            nom.save()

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

    return render(request, 'core/votaciones.html', {'categories_data': categories_data})

@login_required
def emitir_voto(request):
    if request.method == 'POST':
        nominee_id = request.POST.get('nominee_id')
        nominee = Nominee.objects.get(id=nominee_id)
        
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
