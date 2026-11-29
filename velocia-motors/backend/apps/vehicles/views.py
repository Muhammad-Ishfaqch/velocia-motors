from decimal import Decimal, InvalidOperation
from django.db.models import Q
from rest_framework import viewsets, permissions, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from .models import Vehicle
from .serializers import VehicleSerializer
from .permissions import IsAdminOrReadOnly
class VehicleViewSet(viewsets.ModelViewSet):
    queryset=Vehicle.objects.prefetch_related("image_objects","color_objects","feature_objects","configuration_options").all()
    serializer_class=VehicleSerializer; permission_classes=[IsAdminOrReadOnly]; lookup_field="slug"
    search_fields=["name","brand","category","fuel_type","description"]; ordering_fields=["price","year","name","created_at","power"]
    def get_queryset(self):
        qs=super().get_queryset(); p=self.request.query_params
        for field,key in [("category","category"),("fuel_type","fuelType"),("transmission","transmission"),("drive","drive")]:
            val=p.get(key); 
            if val and val.upper()!="ALL": qs=qs.filter(**{field:val})
        try:
            if p.get("min_price"): qs=qs.filter(price__gte=Decimal(p["min_price"]))
            if p.get("max_price"): qs=qs.filter(price__lte=Decimal(p["max_price"]))
        except InvalidOperation: pass
        return qs
    def _response(self,data,message="Success",code=200): return Response({"success":True,"data":data,"message":message},status=code)
    def list(self,request,*args,**kwargs):
        r=super().list(request,*args,**kwargs); return Response({"success":True,"data":r.data,"message":"Vehicles retrieved successfully."})
    def retrieve(self,request,*args,**kwargs): return self._response(self.get_serializer(self.get_object()).data,"Vehicle retrieved successfully.")
    def create(self,request,*args,**kwargs):
        if not request.user.is_staff: return Response({"success":False,"message":"Admin access required."},status=403)
        return super().create(request,*args,**kwargs)
@api_view(["POST"])
def compare_vehicles(request):
    ids=request.data.get("vehicle_ids",[])
    qs=Vehicle.objects.prefetch_related("image_objects","color_objects","feature_objects").filter(slug__in=ids)
    found={v.slug:v for v in qs}; ordered=[found[x] for x in ids if x in found][:3]
    return Response({"success":True,"data":VehicleSerializer(ordered,many=True).data,"message":"Comparison generated."})
@api_view(["POST"])
def configure_vehicle(request,slug):
    try: vehicle=Vehicle.objects.prefetch_related("configuration_options").get(slug=slug)
    except Vehicle.DoesNotExist: return Response({"success":False,"message":"Vehicle not found."},status=404)
    base=Decimal(vehicle.price); selected=request.data.get("options",[]); total=base; breakdown=[]
    for item in selected:
        category=item.get("category"); name=item.get("name"); opt=vehicle.configuration_options.filter(category=category,name=name,active=True).first()
        if opt: total+=opt.price_adjustment; breakdown.append({"category":category,"name":name,"priceAdjustment":float(opt.price_adjustment)})
    return Response({"success":True,"data":{"base_price":float(base),"options":breakdown,"total_price":float(total)},"message":"Configuration priced successfully."})
@api_view(["POST"])
def matcher(request):
    priority=request.data.get("priority","Performance"); budget=request.data.get("budget","100K+"); driving=request.data.get("driving","Highway")
    vehicles=list(Vehicle.objects.all());
    def score(v):
        s=0
        if priority=="Performance" and v.category=="Performance": s+=5
        if priority=="Luxury" and v.category=="Luxury": s+=5
        if priority in ("Efficiency",) and v.fuel_type=="Electric": s+=5
        if priority=="Family" and v.category=="SUV": s+=5
        if priority=="Adventure" and v.category=="SUV": s+=4
        if budget=="Under $60K": s+=3 if v.price<60000 else 0
        elif budget=="$60K–$100K": s+=3 if 60000<=v.price<=100000 else 0
        else: s+=2 if v.price>100000 else 0
        if driving=="City" and v.fuel_type=="Electric": s+=2
        if driving=="Highway" and float(''.join(c for c in v.range if c.isdigit() or c=='.') or 0)>=700: s+=2
        if driving=="Mixed": s+=1
        return s
    best=max(vehicles,key=score) if vehicles else None
    if not best: return Response({"success":False,"message":"No vehicles available."},status=404)
    data=VehicleSerializer(best).data; return Response({"success":True,"data":{"vehicle":data,"match_score":score(best)*10,"why_it_matches":[f"Aligned with {priority} priority",f"Suitable for {driving} driving",f"Fits the selected {budget} budget profile"]},"message":"Recommendation generated."})
