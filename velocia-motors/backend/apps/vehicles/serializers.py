from rest_framework import serializers
from .models import Vehicle
class VehicleSerializer(serializers.ModelSerializer):
    id=serializers.CharField(source="slug",read_only=True)
    slug=serializers.SlugField(write_only=True)
    price=serializers.FloatField()
    topSpeed=serializers.CharField(source="top_speed")
    fuelType=serializers.CharField(source="fuel_type")
    cargoCapacity=serializers.CharField(source="cargo_capacity", required=False, allow_blank=True)
    images=serializers.SerializerMethodField()
    colors=serializers.SerializerMethodField()
    features=serializers.SerializerMethodField()
    configurations=serializers.SerializerMethodField()
    class Meta:
        model=Vehicle; fields=("id","slug","name","brand","category","price","year","mileage","power","torque","acceleration","topSpeed","fuelType","transmission","drive","range","engine","battery","description","images","colors","features","cargoCapacity","configurations")
    def get_images(self,obj): return [x.url for x in obj.image_objects.all()]
    def get_colors(self,obj): return [{"name":x.name,"hex":x.hex} for x in obj.color_objects.all()]
    def get_features(self,obj): return [x.name for x in obj.feature_objects.all()]
    def get_configurations(self,obj): return [{"category":x.category,"name":x.name,"priceAdjustment":float(x.price_adjustment)} for x in obj.configuration_options.filter(active=True)]
