from django.db import models
from django.contrib.auth.models import User
from django.db.models.signals import post_save
from django.dispatch import receiver

class Profile(models.Model):
    ROLE_CHOICES = [
        ('invitado', 'Invitado'),
        ('rewind', 'Rewind'),
        ('legado', 'Legado'),
    ]
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    photo = models.ImageField(upload_to='profile_pics/', blank=True, null=True, verbose_name="Foto de Perfil")
    rango = models.CharField(max_length=20, choices=ROLE_CHOICES, default='invitado', verbose_name="Rango")
    ano_integracion = models.CharField(max_length=4, default="2026", verbose_name="Año de Integración")

    def __str__(self):
        return f"Perfil de {self.user.username}"

    class Meta:
        verbose_name = "Perfil"
        verbose_name_plural = "Perfiles"

@receiver(post_save, sender=User)
def create_user_profile(sender, instance, created, **kwargs):
    if created:
        Profile.objects.create(user=instance)

@receiver(post_save, sender=User)
def save_user_profile(sender, instance, **kwargs):
    if not hasattr(instance, 'profile'):
        Profile.objects.create(user=instance)
    instance.profile.save()

class Attendee(models.Model):
    name = models.CharField(max_length=100, verbose_name="Nombre")
    nickname = models.CharField(max_length=100, verbose_name="Apodo")
    photo_url = models.URLField(max_length=500, blank=True, null=True, verbose_name="URL de Foto")
    is_confirmed = models.BooleanField(default=True, verbose_name="Confirmado")

    def __str__(self):
        return f"{self.name} ({self.nickname})"

    class Meta:
        verbose_name = "Asistente"
        verbose_name_plural = "Asistentes"

class Category(models.Model):
    title = models.CharField(max_length=200, verbose_name="Título")
    description = models.TextField(blank=True, verbose_name="Descripción")
    background_url = models.URLField(max_length=500, blank=True, null=True, verbose_name="URL Fondo")
    is_active = models.BooleanField(default=True, verbose_name="¿Activa para votación?")

    def __str__(self):
        return self.title

    class Meta:
        verbose_name = "Categoría"
        verbose_name_plural = "Categorías"

class Nominee(models.Model):
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='nominees', verbose_name="Categoría")
    name = models.CharField(max_length=200, verbose_name="Nombre/Opción")
    image_url = models.URLField(max_length=500, blank=True, null=True, verbose_name="URL Imagen")
    video_url = models.URLField(max_length=500, blank=True, null=True, verbose_name="URL Video/Clip")
    user = models.ForeignKey(User, on_delete=models.SET_NULL, blank=True, null=True, related_name='nominations', verbose_name="Usuario Asociado")
    
    def __str__(self):
        return f"{self.name} - {self.category.title}"

    class Meta:
        verbose_name = "Nominado"
        verbose_name_plural = "Nominados"

class Vote(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, verbose_name="Usuario")
    category = models.ForeignKey(Category, on_delete=models.CASCADE, verbose_name="Categoría")
    nominee = models.ForeignKey(Nominee, on_delete=models.CASCADE, verbose_name="Nominado")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'category') # One vote per user per category
        verbose_name = "Voto"
        verbose_name_plural = "Votos"

    def __str__(self):
        return f"{self.user.username} votó por {self.nominee.name}"

class Notification(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='notifications', verbose_name="Usuario")
    category = models.ForeignKey(Category, on_delete=models.CASCADE, verbose_name="Categoría")
    nominee = models.ForeignKey(Nominee, on_delete=models.CASCADE, verbose_name="Nominado")
    is_read = models.BooleanField(default=False, verbose_name="¿Leída?")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Notificación"
        verbose_name_plural = "Notificaciones"

    def __str__(self):
        return f"Notificación para {self.user.username}: {self.category.title}"

class Integrante(models.Model):
    name = models.CharField(max_length=100, verbose_name="Nombre")
    nickname = models.CharField(max_length=100, blank=True, null=True, verbose_name="Apodo")
    role = models.CharField(max_length=100, verbose_name="Rol")
    integration = models.CharField(max_length=4, verbose_name="Año de Integración")
    image = models.CharField(max_length=500, verbose_name="Imagen Principal (Ruta o URL)")
    cover = models.CharField(max_length=500, blank=True, null=True, verbose_name="Imagen Cover (Ruta o URL)")
    desc = models.TextField(verbose_name="Descripción")
    video = models.CharField(max_length=500, default="https://www.w3schools.com/html/mov_bbb.mp4", verbose_name="Video Destacado (Ruta o URL)")
    background_video = models.CharField(max_length=500, blank=True, null=True, verbose_name="Video de Fondo (Opcional)")
    participations = models.TextField(default="Rancho Rewind I, Rancho Rewind II, Rancho Rewind III, Rancho Rewind IV, Rancho Rewind V", verbose_name="Participaciones (separadas por coma)")
    is_honorary = models.BooleanField(default=False, verbose_name="¿Mención Honorífica?")

    def __str__(self):
        return f"{self.name} ({self.nickname or self.role})"

    class Meta:
        verbose_name = "Integrante"
        verbose_name_plural = "Integrantes"

class SystemSetting(models.Model):
    key = models.CharField(max_length=100, unique=True, verbose_name="Clave")
    value = models.CharField(max_length=255, verbose_name="Valor")

    class Meta:
        verbose_name = "Configuración del Sistema"
        verbose_name_plural = "Configuraciones del Sistema"

    def __str__(self):
        return f"{self.key}: {self.value}"
