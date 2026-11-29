from django.contrib.auth.models import AbstractUser
from django.db import models
class User(AbstractUser):
    class Roles(models.TextChoices):
        CUSTOMER="customer","Customer"; SALES="sales","Sales Staff"; ADMIN="admin","Admin"
    email=models.EmailField(unique=True)
    phone=models.CharField(max_length=40,blank=True)
    role=models.CharField(max_length=20,choices=Roles.choices,default=Roles.CUSTOMER)
    avatar=models.ImageField(upload_to="avatars/",blank=True,null=True)
    def __str__(self): return self.email
