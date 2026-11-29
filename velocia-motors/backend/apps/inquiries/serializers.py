from rest_framework import serializers
from .models import CustomerInquiry
from apps.vehicles.models import Vehicle
class InquirySerializer(serializers.ModelSerializer):
    vehicle=serializers.SlugRelatedField(slug_field="slug",queryset=Vehicle.objects.all(),required=False,allow_null=True)
    class Meta: model=CustomerInquiry; fields="__all__"; read_only_fields=("id","status","created_at")
