from rest_framework import serializers
from .models import TestDriveBooking
from apps.vehicles.models import Vehicle
class TestDriveSerializer(serializers.ModelSerializer):
    vehicle=serializers.SlugRelatedField(slug_field="slug",queryset=Vehicle.objects.all())
    class Meta: model=TestDriveBooking; fields=("id","name","email","phone","vehicle","date","time","location","status","created_at"); read_only_fields=("id","status","created_at")
