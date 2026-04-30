from django.shortcuts import render

def home(request):
    return render(request, 'core/home.html')

def inicio(request):
    return render(request, 'core/inicio.html')

def integrantes(request):
    return render(request, 'core/integrantes.html')

def rewind(request):
    return render(request, 'core/rewind.html')

def votaciones(request):
    return render(request, 'core/votaciones.html')
