from django.urls import path
from . import views

urlpatterns = [
    path('', views.inicio, name='inicio'),
    path('home/', views.home, name='home'),
    path('integrantes/', views.integrantes, name='integrantes'),
    path('rewind/', views.rewind, name='rewind'),
    path('votaciones/', views.votaciones, name='votaciones'),
]
