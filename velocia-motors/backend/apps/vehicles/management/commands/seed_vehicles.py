import json
from pathlib import Path
from django.core.management.base import BaseCommand
from apps.vehicles.models import Vehicle,VehicleImage,VehicleColor,VehicleFeature,VehicleConfiguration
class Command(BaseCommand):
    help="Seed VÉLOCIA fictional vehicle inventory from the frontend dataset"
    def handle(self,*args,**kwargs):
        path=Path(__file__).resolve().parents[4]/"seed_vehicles.json"
        data=json.loads(path.read_text(encoding="utf-8"))
        for item in data:
            v,_=Vehicle.objects.update_or_create(slug=item["id"],defaults={
                "name":item["name"],"brand":item.get("brand","VÉLOCIA"),"category":item["category"],"price":item["price"],"year":item["year"],"mileage":item["mileage"],"power":item["power"],"torque":item["torque"],"acceleration":item["acceleration"],"top_speed":item["topSpeed"],"fuel_type":item["fuelType"],"transmission":item["transmission"],"drive":item["drive"],"range":item["range"],"engine":item.get("engine",""),"battery":item.get("battery",""),"description":item.get("description",""),"cargo_capacity":item.get("cargoCapacity","")})
            v.image_objects.all().delete(); v.color_objects.all().delete(); v.feature_objects.all().delete()
            for i,url in enumerate(item.get("images",[])): VehicleImage.objects.create(vehicle=v,url=url,alt_text=item["name"],display_order=i,is_primary=i==0)
            for c in item.get("colors",[]): VehicleColor.objects.create(vehicle=v,name=c["name"],hex=c["hex"])
            for f in item.get("features",[]): VehicleFeature.objects.create(vehicle=v,name=f)
            if not v.configuration_options.exists():
                opts=[("interior","Obsidian Nappa Leather",0),("interior","Cognac Brown Semi-Aniline",4200),("interior","Artic White Vegan Alcantara",5100),("wheels","20-inch Aeroflow Alloy",0),("wheels","21-inch Forged Alloy",3500),("wheels","22-inch Monoblock Satin Bronze",6200),("package","Track Performance Package",8500),("package","Exterior Carbon Fiber Pack",12000)]
                for cat,name,price in opts: VehicleConfiguration.objects.create(vehicle=v,category=cat,name=name,price_adjustment=price)
        self.stdout.write(self.style.SUCCESS(f"Seeded {len(data)} vehicles."))
