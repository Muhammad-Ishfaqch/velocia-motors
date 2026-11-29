from rest_framework import serializers
from .models import Review
class ReviewSerializer(serializers.ModelSerializer):
    vehicle=serializers.SlugRelatedField(slug_field="slug",queryset=Review._meta.get_field("vehicle").related_model.objects.all())
    userName=serializers.SerializerMethodField()
    class Meta:
        model=Review; fields=("id","vehicle","userName","rating","title","comment","approved","created_at")
        read_only_fields=("id","approved","created_at")
    def get_userName(self,obj): return obj.user.get_full_name() or obj.user.email
    def validate_rating(self,value):
        if value<1 or value>5: raise serializers.ValidationError("Rating must be between 1 and 5.")
        return value
