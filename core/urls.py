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
    path('votaciones/api/category/add/', views.add_category_api, name='add_category_api'),
    path('votaciones/api/category/edit/', views.edit_category_api, name='edit_category_api'),
    path('votaciones/api/category/delete/', views.delete_category_api, name='delete_category_api'),
    path('votaciones/api/category/toggle/', views.toggle_category_votaciones_api, name='toggle_category_votaciones_api'),
    path('votaciones/api/nominee/add/', views.add_nominee_api, name='add_nominee_api'),
    path('votaciones/api/nominee/edit/', views.edit_nominee_api, name='edit_nominee_api'),
    path('votaciones/api/nominee/delete/', views.delete_nominee_api, name='delete_nominee_api'),
    path('votaciones/api/toggle/', views.toggle_votaciones_api, name='toggle_votaciones_api'),
    path('votar/', views.emitir_voto, name='emitir_voto'),
    path('verificar_notificaciones/', views.verificar_notificaciones, name='verificar_notificaciones'),
    path('marcar_leida/', views.marcar_leida, name='marcar_leida'),
    path('login/', views.login_view, name='login'),
    path('register/', views.register_view, name='register'),
    path('logout/', views.logout_view, name='logout'),
    path('perfil/api/premios/', views.user_awards_api, name='user_awards_api'),
    path('ranking/', views.ranking, name='ranking'),
    path('admin-panel/', views.admin_panel, name='admin_panel'),
    path('admin-panel/api/user/edit/', views.edit_user_api, name='edit_user_api'),
]

