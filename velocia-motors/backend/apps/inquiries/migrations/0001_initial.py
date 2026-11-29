from django.db import migrations,models
import django.db.models.deletion
class Migration(migrations.Migration):
 initial=True
 dependencies=[('vehicles','0001_initial')]
 operations=[migrations.CreateModel(name='CustomerInquiry',fields=[('id',models.BigAutoField(auto_created=True,primary_key=True,serialize=False,verbose_name='ID')),('name',models.CharField(max_length=150)),('email',models.EmailField(max_length=254)),('phone',models.CharField(blank=True,max_length=50)),('subject',models.CharField(blank=True,max_length=200)),('message',models.TextField()),('status',models.CharField(default='New',max_length=30)),('created_at',models.DateTimeField(auto_now_add=True)),('vehicle',models.ForeignKey(blank=True,null=True,on_delete=django.db.models.deletion.SET_NULL,to='vehicles.vehicle'))])]
