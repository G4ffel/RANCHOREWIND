from django.urls import path
from . import views

urlpatterns = [
    path('', views.inicio, name='inicio'),
    path('home/', views.home, name='home'),
    path('integrantes/', views.integrantes, name='integrantes'),
    path('integrantes/api/', views.integrantes_list_api, name='integrantes_list_api'),
    path('integrantes/api/add/', views.add_integrante_api, name='add_integrante_api'),
    path('integrantes/api/edit/', views.edit_integrante_api, name='edit_integrante_api'),
    path('rewind/', views.rewind, name='rewind'),
    path('votaciones/', views.votaciones, name='votaciones'),
    path('votar/', views.emitir_voto, name='emitir_voto'),
    path('login/', views.login_view, name='login'),
    path('register/', views.register_view, name='register'),
    path('logout/', views.logout_view, name='logout'),
]
