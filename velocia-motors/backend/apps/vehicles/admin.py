from django.contrib import admin
from .models import Vehicle,VehicleImage,VehicleColor,VehicleFeature,VehicleConfiguration
admin.site.register([Vehicle,VehicleImage,VehicleColor,VehicleFeature,VehicleConfiguration])
