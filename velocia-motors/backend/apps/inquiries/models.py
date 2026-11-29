from django.db import models
from apps.vehicles.models import Vehicle
class CustomerInquiry(models.Model):
 name=models.CharField(max_length=150); email=models.EmailField(); phone=models.CharField(max_length=50,blank=True); subject=models.CharField(max_length=200,blank=True); message=models.TextField(); vehicle=models.ForeignKey(Vehicle,null=True,blank=True,on_delete=models.SET_NULL); status=models.CharField(max_length=30,default="New"); created_at=models.DateTimeField(auto_now_add=True)
