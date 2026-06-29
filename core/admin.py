from django.contrib import admin
from .models import Attendee, Category, Nominee, Vote, Integrante

@admin.register(Attendee)
class AttendeeAdmin(admin.ModelAdmin):
    list_display = ('name', 'nickname', 'is_confirmed')
    search_fields = ('name', 'nickname')

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('title',)
    search_fields = ('title',)

@admin.register(Nominee)
class NomineeAdmin(admin.ModelAdmin):
    list_display = ('name', 'category')
    list_filter = ('category',)
    search_fields = ('name',)

@admin.register(Vote)
class VoteAdmin(admin.ModelAdmin):
    list_display = ('user', 'category', 'nominee', 'created_at')
    list_filter = ('category', 'created_at')

@admin.register(Integrante)
class IntegranteAdmin(admin.ModelAdmin):
    list_display = ('name', 'nickname', 'role', 'integration')
    search_fields = ('name', 'nickname', 'role')
