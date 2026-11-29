from rest_framework import generics
from rest_framework.response import Response
from .models import CustomerInquiry
from .serializers import InquirySerializer
class InquiryCreateView(generics.CreateAPIView):
 serializer_class=InquirySerializer
 def create(self,request,*args,**kwargs):
  s=self.get_serializer(data=request.data); s.is_valid(raise_exception=True); o=s.save(); return Response({"success":True,"data":self.get_serializer(o).data,"message":"Inquiry submitted successfully."},status=201)
