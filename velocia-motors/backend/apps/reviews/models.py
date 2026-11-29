from django.conf import settings
from django.db import models
from apps.vehicles.models import Vehicle
class Review(models.Model):
 user=models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.CASCADE); vehicle=models.ForeignKey(Vehicle,on_delete=models.CASCADE); rating=models.PositiveSmallIntegerField(); title=models.CharField(max_length=150); comment=models.TextField(); approved=models.BooleanField(default=False); created_at=models.DateTimeField(auto_now_add=True)
