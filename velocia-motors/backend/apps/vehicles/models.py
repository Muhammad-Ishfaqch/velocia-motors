from django.db import models
class Vehicle(models.Model):
    slug=models.SlugField(unique=True); name=models.CharField(max_length=120); brand=models.CharField(max_length=80,default="VÉLOCIA")
    category=models.CharField(max_length=50); price=models.DecimalField(max_digits=12,decimal_places=2); year=models.PositiveIntegerField(); mileage=models.CharField(max_length=40)
    power=models.CharField(max_length=40); torque=models.CharField(max_length=40); acceleration=models.CharField(max_length=40); top_speed=models.CharField(max_length=40)
    fuel_type=models.CharField(max_length=40); transmission=models.CharField(max_length=80); drive=models.CharField(max_length=30); range=models.CharField(max_length=40)
    engine=models.CharField(max_length=120,blank=True); battery=models.CharField(max_length=120,blank=True); description=models.TextField(); cargo_capacity=models.CharField(max_length=40,blank=True)
    featured=models.BooleanField(default=False); status=models.CharField(max_length=30,default="Available"); created_at=models.DateTimeField(auto_now_add=True); updated_at=models.DateTimeField(auto_now=True)
    class Meta: ordering=["-year","name"]; indexes=[models.Index(fields=["category"]),models.Index(fields=["fuel_type"]),models.Index(fields=["price"])]
    def __str__(self): return self.name
class VehicleImage(models.Model):
    vehicle=models.ForeignKey(Vehicle,related_name="image_objects",on_delete=models.CASCADE); url=models.URLField(); alt_text=models.CharField(max_length=255,blank=True); display_order=models.PositiveIntegerField(default=0); is_primary=models.BooleanField(default=False)
    class Meta: ordering=["display_order","id"]
class VehicleColor(models.Model):
    vehicle=models.ForeignKey(Vehicle,related_name="color_objects",on_delete=models.CASCADE); name=models.CharField(max_length=100); hex=models.CharField(max_length=20)
class VehicleFeature(models.Model):
    vehicle=models.ForeignKey(Vehicle,related_name="feature_objects",on_delete=models.CASCADE); name=models.CharField(max_length=200); category=models.CharField(max_length=50,default="general")
class VehicleConfiguration(models.Model):
    vehicle=models.ForeignKey(Vehicle,related_name="configuration_options",on_delete=models.CASCADE); category=models.CharField(max_length=50); name=models.CharField(max_length=150); price_adjustment=models.DecimalField(max_digits=10,decimal_places=2,default=0); active=models.BooleanField(default=True)
