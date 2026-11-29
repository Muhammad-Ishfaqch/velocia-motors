import pytest
from rest_framework.test import APIClient
from apps.vehicles.models import Vehicle, VehicleImage, VehicleColor, VehicleFeature, VehicleConfiguration
from apps.accounts.models import User


@pytest.fixture
def api_client():
    return APIClient()


@pytest.fixture
def make_vehicle(db):
    """Factory fixture: create a Vehicle with sane defaults, override via kwargs."""
    def _make(**kwargs):
        defaults = dict(
            slug="test-vehicle",
            name="Test Vehicle",
            brand="VÉLOCIA",
            category="Performance",
            price=100000,
            year=2026,
            mileage="10 km",
            power="500 HP",
            torque="600 Nm",
            acceleration="4.0s",
            top_speed="280 km/h",
            fuel_type="Electric",
            transmission="Automatic",
            drive="AWD",
            range="600 km",
            engine="Dual Motor EV",
            battery="100 kWh",
            description="A test vehicle.",
            cargo_capacity="500 L",
        )
        defaults.update(kwargs)
        vehicle = Vehicle.objects.create(**defaults)
        VehicleImage.objects.create(vehicle=vehicle, url="https://example.com/img.jpg", is_primary=True, display_order=0)
        VehicleColor.objects.create(vehicle=vehicle, name="Obsidian Black", hex="#111111")
        VehicleFeature.objects.create(vehicle=vehicle, name="Test Feature")
        VehicleConfiguration.objects.create(vehicle=vehicle, category="interior", name="Base Interior", price_adjustment=0)
        VehicleConfiguration.objects.create(vehicle=vehicle, category="interior", name="Premium Interior", price_adjustment=4200)
        VehicleConfiguration.objects.create(vehicle=vehicle, category="wheels", name="Sport Wheels", price_adjustment=3500)
        return vehicle
    return _make


@pytest.fixture
def seeded_vehicles(make_vehicle):
    """A small realistic fleet spanning categories/fuel types/price bands for filter & matcher tests."""
    return [
        make_vehicle(slug="aurelis-gt", name="Aurelis GT", category="Performance", fuel_type="Electric",
                     price=185000, year=2026, top_speed="330 km/h", range="620 km", power="750 HP"),
        make_vehicle(slug="vento-s", name="Vento S", category="Luxury", fuel_type="Gasoline",
                     price=162000, year=2025, top_speed="280 km/h", range="750 km", power="560 HP"),
        make_vehicle(slug="horizon-e", name="Horizon E-Cross", category="Electric", fuel_type="Electric",
                     price=99000, year=2026, top_speed="220 km/h", range="590 km", power="440 HP"),
        make_vehicle(slug="titan-x-suv", name="Titan X", category="SUV", fuel_type="Gasoline",
                     price=155000, year=2024, top_speed="280 km/h", range="680 km", power="650 HP"),
        make_vehicle(slug="budget-ev", name="Budget EV", category="Electric", fuel_type="Electric",
                     price=45000, year=2026, top_speed="200 km/h", range="500 km", power="300 HP"),
    ]


@pytest.fixture
def customer_user(db):
    user = User(username="customer@example.com", email="customer@example.com", first_name="Jane", last_name="Doe")
    user.set_password("StrongPass123")
    user.save()
    return user


@pytest.fixture
def admin_user(db):
    user = User(username="admin@example.com", email="admin@example.com", first_name="Admin", last_name="User",
                is_staff=True, is_superuser=True, role=User.Roles.ADMIN)
    user.set_password("StrongPass123")
    user.save()
    return user


@pytest.fixture
def auth_client(api_client, customer_user):
    api_client.force_authenticate(user=customer_user)
    return api_client


@pytest.fixture
def admin_client(api_client, admin_user):
    api_client.force_authenticate(user=admin_user)
    return api_client
