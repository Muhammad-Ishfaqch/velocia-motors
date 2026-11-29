from django.conf import settings
from django.db import models
from apps.vehicles.models import Vehicle
class TestDriveBooking(models.Model):
    class Status(models.TextChoices): PENDING="Pending"; CONFIRMED="Confirmed"; COMPLETED="Completed"; CANCELLED="Cancelled"
    user=models.ForeignKey(settings.AUTH_USER_MODEL,null=True,blank=True,on_delete=models.SET_NULL); vehicle=models.ForeignKey(Vehicle,on_delete=models.PROTECT)
    name=models.CharField(max_length=150); email=models.EmailField(); phone=models.CharField(max_length=50); date=models.DateField(); time=models.CharField(max_length=30); location=models.CharField(max_length=150); status=models.CharField(max_length=20,choices=Status.choices,default=Status.PENDING); created_at=models.DateTimeField(auto_now_add=True)
