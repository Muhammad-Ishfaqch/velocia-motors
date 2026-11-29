from django.db import migrations,models
import django.db.models.deletion
from django.conf import settings
class Migration(migrations.Migration):
 initial=True
 dependencies=[('vehicles','0001_initial'),migrations.swappable_dependency(settings.AUTH_USER_MODEL)]
 operations=[migrations.CreateModel(name='TestDriveBooking',fields=[('id',models.BigAutoField(auto_created=True,primary_key=True,serialize=False,verbose_name='ID')),('name',models.CharField(max_length=150)),('email',models.EmailField(max_length=254)),('phone',models.CharField(max_length=50)),('date',models.DateField()),('time',models.CharField(max_length=30)),('location',models.CharField(max_length=150)),('status',models.CharField(choices=[('Pending','Pending'),('Confirmed','Confirmed'),('Completed','Completed'),('Cancelled','Cancelled')],default='Pending',max_length=20)),('created_at',models.DateTimeField(auto_now_add=True)),('user',models.ForeignKey(blank=True,null=True,on_delete=django.db.models.deletion.SET_NULL,to=settings.AUTH_USER_MODEL)),('vehicle',models.ForeignKey(on_delete=django.db.models.deletion.PROTECT,to='vehicles.vehicle'))])]
