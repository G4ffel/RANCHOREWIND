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

@login_required
def votaciones(request):
    return render(request, 'core/votaciones.html')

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
