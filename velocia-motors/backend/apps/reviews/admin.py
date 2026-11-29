from django.contrib import admin
from .models import Review

@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ("id", "vehicle", "user", "rating", "title", "approved", "created_at")
    list_filter = ("approved", "rating")
    search_fields = ("title", "comment", "user__email", "vehicle__name")
    actions = ["approve_reviews"]

    @admin.action(description="Approve selected reviews")
    def approve_reviews(self, request, queryset):
        queryset.update(approved=True)
