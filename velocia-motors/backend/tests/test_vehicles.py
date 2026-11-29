import pytest
from apps.vehicles.models import Vehicle


@pytest.mark.django_db
class TestVehicleList:
    def test_list_returns_success_envelope(self, api_client, seeded_vehicles):
        resp = api_client.get("/api/v1/vehicles/")
        assert resp.status_code == 200
        body = resp.json()
        assert body["success"] is True
        assert "results" in body["data"]
        assert body["data"]["count"] == len(seeded_vehicles)

    def test_list_item_shape_matches_frontend_contract(self, api_client, seeded_vehicles):
        resp = api_client.get("/api/v1/vehicles/")
        item = resp.json()["data"]["results"][0]
        expected_keys = {
            "id", "name", "brand", "category", "price", "year", "mileage", "power",
            "torque", "acceleration", "topSpeed", "fuelType", "transmission", "drive",
            "range", "engine", "battery", "description", "images", "colors",
            "features", "cargoCapacity", "configurations",
        }
        assert expected_keys.issubset(item.keys())
        assert isinstance(item["price"], float)
        assert isinstance(item["images"], list)
        assert isinstance(item["colors"], list)

    def test_filter_by_category(self, api_client, seeded_vehicles):
        resp = api_client.get("/api/v1/vehicles/", {"category": "Electric"})
        results = resp.json()["data"]["results"]
        assert len(results) == 2
        assert all(r["category"] == "Electric" for r in results)

    def test_filter_by_fuel_type(self, api_client, seeded_vehicles):
        resp = api_client.get("/api/v1/vehicles/", {"fuelType": "Gasoline"})
        results = resp.json()["data"]["results"]
        assert len(results) == 2
        assert all(r["fuelType"] == "Gasoline" for r in results)

    def test_filter_category_all_returns_everything(self, api_client, seeded_vehicles):
        resp = api_client.get("/api/v1/vehicles/", {"category": "ALL"})
        assert resp.json()["data"]["count"] == len(seeded_vehicles)

    def test_min_max_price_filter(self, api_client, seeded_vehicles):
        resp = api_client.get("/api/v1/vehicles/", {"min_price": "100000", "max_price": "170000"})
        results = resp.json()["data"]["results"]
        assert all(100000 <= r["price"] <= 170000 for r in results)
        assert len(results) == 2  # vento-s (162000), titan-x-suv (155000)

    def test_invalid_price_param_is_ignored_not_500(self, api_client, seeded_vehicles):
        resp = api_client.get("/api/v1/vehicles/", {"min_price": "not-a-number"})
        assert resp.status_code == 200

    def test_search_by_name(self, api_client, seeded_vehicles):
        resp = api_client.get("/api/v1/vehicles/", {"search": "Aurelis"})
        results = resp.json()["data"]["results"]
        assert len(results) == 1
        assert results[0]["name"] == "Aurelis GT"

    def test_search_no_match_returns_empty_not_error(self, api_client, seeded_vehicles):
        resp = api_client.get("/api/v1/vehicles/", {"search": "NoSuchVehicleXYZ"})
        assert resp.status_code == 200
        assert resp.json()["data"]["count"] == 0

    def test_ordering_price_ascending(self, api_client, seeded_vehicles):
        resp = api_client.get("/api/v1/vehicles/", {"ordering": "price"})
        prices = [r["price"] for r in resp.json()["data"]["results"]]
        assert prices == sorted(prices)

    def test_ordering_price_descending(self, api_client, seeded_vehicles):
        resp = api_client.get("/api/v1/vehicles/", {"ordering": "-price"})
        prices = [r["price"] for r in resp.json()["data"]["results"]]
        assert prices == sorted(prices, reverse=True)

    def test_pagination_page_size(self, api_client, seeded_vehicles):
        resp = api_client.get("/api/v1/vehicles/", {"page_size": "2"})
        body = resp.json()["data"]
        assert len(body["results"]) == 2
        assert body["count"] == len(seeded_vehicles)
        assert body["next"] is not None


@pytest.mark.django_db
class TestVehicleDetail:
    def test_retrieve_by_slug(self, api_client, make_vehicle):
        make_vehicle(slug="aurelis-gt", name="Aurelis GT")
        resp = api_client.get("/api/v1/vehicles/aurelis-gt/")
        assert resp.status_code == 200
        body = resp.json()
        assert body["success"] is True
        assert body["data"]["id"] == "aurelis-gt"
        assert body["data"]["name"] == "Aurelis GT"

    def test_retrieve_nested_data(self, api_client, make_vehicle):
        make_vehicle(slug="aurelis-gt")
        resp = api_client.get("/api/v1/vehicles/aurelis-gt/")
        data = resp.json()["data"]
        assert len(data["images"]) == 1
        assert data["colors"][0]["name"] == "Obsidian Black"
        assert "Test Feature" in data["features"]
        assert len(data["configurations"]) == 3

    def test_retrieve_unknown_slug_404(self, api_client, seeded_vehicles):
        resp = api_client.get("/api/v1/vehicles/does-not-exist/")
        assert resp.status_code == 404


@pytest.mark.django_db
class TestVehiclePermissions:
    def test_anonymous_cannot_create_vehicle(self, api_client):
        resp = api_client.post("/api/v1/vehicles/", {
            "slug": "hacker-special", "name": "Hacker Special", "category": "Performance",
            "price": 1, "year": 2026, "mileage": "0", "power": "1 HP", "torque": "1 Nm",
            "acceleration": "1s", "topSpeed": "1", "fuelType": "Electric",
            "transmission": "Auto", "drive": "AWD", "range": "1", "description": "x",
        }, format="json")
        assert resp.status_code in (401, 403)
        assert not Vehicle.objects.filter(slug="hacker-special").exists()

    def test_authenticated_non_staff_cannot_create_vehicle(self, auth_client):
        resp = auth_client.post("/api/v1/vehicles/", {
            "slug": "customer-special", "name": "Customer Special", "category": "Performance",
            "price": 1, "year": 2026, "mileage": "0", "power": "1 HP", "torque": "1 Nm",
            "acceleration": "1s", "topSpeed": "1", "fuelType": "Electric",
            "transmission": "Auto", "drive": "AWD", "range": "1", "description": "x",
        }, format="json")
        assert resp.status_code == 403

    def test_admin_can_create_vehicle(self, admin_client):
        resp = admin_client.post("/api/v1/vehicles/", {
            "slug": "admin-special", "name": "Admin Special", "category": "Performance",
            "price": 200000, "year": 2026, "mileage": "0 km", "power": "800 HP", "torque": "900 Nm",
            "acceleration": "2.9s", "topSpeed": "340 km/h", "fuelType": "Electric",
            "transmission": "Direct-Drive", "drive": "AWD", "range": "600 km",
            "description": "An admin-only creation.",
        }, format="json")
        assert resp.status_code == 201
        assert Vehicle.objects.filter(slug="admin-special").exists()

    def test_anonymous_cannot_delete_vehicle(self, api_client, make_vehicle):
        v = make_vehicle(slug="protected-car")
        resp = api_client.delete(f"/api/v1/vehicles/{v.slug}/")
        assert resp.status_code in (401, 403)
        assert Vehicle.objects.filter(slug="protected-car").exists()

    def test_admin_can_delete_vehicle(self, admin_client, make_vehicle):
        v = make_vehicle(slug="deletable-car")
        resp = admin_client.delete(f"/api/v1/vehicles/{v.slug}/")
        assert resp.status_code == 204
        assert not Vehicle.objects.filter(slug="deletable-car").exists()
