from rest_framework import generics, permissions
from rest_framework.response import Response
from .serializers import TestDriveSerializer
class TestDriveCreateView(generics.CreateAPIView):
    serializer_class=TestDriveSerializer; permission_classes=[permissions.AllowAny]
    def create(self,request,*args,**kwargs):
        s=self.get_serializer(data=request.data); s.is_valid(raise_exception=True); obj=s.save(user=request.user if request.user.is_authenticated else None)
        return Response({"success":True,"data":self.get_serializer(obj).data,"message":"Test drive request submitted successfully."},status=201)
