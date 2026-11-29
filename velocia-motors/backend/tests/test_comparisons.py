import pytest


@pytest.mark.django_db
class TestCompareVehicles:
    def test_compare_two_vehicles(self, api_client, seeded_vehicles):
        resp = api_client.post("/api/v1/vehicles/compare/", {
            "vehicle_ids": ["aurelis-gt", "vento-s"],
        }, format="json")
        assert resp.status_code == 200
        body = resp.json()
        assert body["success"] is True
        assert len(body["data"]) == 2

    def test_compare_preserves_requested_order(self, api_client, seeded_vehicles):
        resp = api_client.post("/api/v1/vehicles/compare/", {
            "vehicle_ids": ["horizon-e", "aurelis-gt"],
        }, format="json")
        ids = [v["id"] for v in resp.json()["data"]]
        assert ids == ["horizon-e", "aurelis-gt"]

    def test_compare_caps_at_three(self, api_client, seeded_vehicles):
        resp = api_client.post("/api/v1/vehicles/compare/", {
            "vehicle_ids": ["aurelis-gt", "vento-s", "horizon-e", "titan-x-suv"],
        }, format="json")
        assert len(resp.json()["data"]) == 3

    def test_compare_ignores_unknown_ids_without_error(self, api_client, seeded_vehicles):
        resp = api_client.post("/api/v1/vehicles/compare/", {
            "vehicle_ids": ["aurelis-gt", "does-not-exist"],
        }, format="json")
        assert resp.status_code == 200
        assert len(resp.json()["data"]) == 1

    def test_compare_empty_list_returns_empty_data(self, api_client, seeded_vehicles):
        resp = api_client.post("/api/v1/vehicles/compare/", {"vehicle_ids": []}, format="json")
        assert resp.status_code == 200
        assert resp.json()["data"] == []


@pytest.mark.django_db
class TestConfigureVehicle:
    def test_base_price_only_when_no_options_selected(self, api_client, make_vehicle):
        v = make_vehicle(slug="aurelis-gt", price=185000)
        resp = api_client.post(f"/api/v1/vehicles/{v.slug}/configure/", {"options": []}, format="json")
        assert resp.status_code == 200
        data = resp.json()["data"]
        assert data["base_price"] == 185000.0
        assert data["total_price"] == 185000.0

    def test_selected_options_are_added_to_total(self, api_client, make_vehicle):
        v = make_vehicle(slug="aurelis-gt", price=185000)
        resp = api_client.post(f"/api/v1/vehicles/{v.slug}/configure/", {
            "options": [{"category": "interior", "name": "Premium Interior"},
                        {"category": "wheels", "name": "Sport Wheels"}],
        }, format="json")
        data = resp.json()["data"]
        # fixture sets Premium Interior=+4200, Sport Wheels=+3500
        assert data["total_price"] == pytest.approx(185000 + 4200 + 3500)
        assert len(data["options"]) == 2

    def test_unknown_option_is_silently_skipped_not_priced(self, api_client, make_vehicle):
        v = make_vehicle(slug="aurelis-gt", price=185000)
        resp = api_client.post(f"/api/v1/vehicles/{v.slug}/configure/", {
            "options": [{"category": "interior", "name": "Nonexistent Trim"}],
        }, format="json")
        data = resp.json()["data"]
        assert data["total_price"] == 185000.0
        assert data["options"] == []

    def test_client_cannot_submit_arbitrary_total_price(self, api_client, make_vehicle):
        """Server must recompute the total rather than trust anything the client sends."""
        v = make_vehicle(slug="aurelis-gt", price=185000)
        resp = api_client.post(f"/api/v1/vehicles/{v.slug}/configure/", {
            "options": [], "total_price": 1,
        }, format="json")
        assert resp.json()["data"]["total_price"] == 185000.0

    def test_configure_unknown_vehicle_404(self, api_client):
        resp = api_client.post("/api/v1/vehicles/does-not-exist/configure/", {"options": []}, format="json")
        assert resp.status_code == 404
