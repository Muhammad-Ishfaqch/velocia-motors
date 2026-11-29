import pytest


@pytest.mark.django_db
class TestMatcher:
    def test_matcher_returns_a_vehicle_with_full_shape(self, api_client, seeded_vehicles):
        resp = api_client.post("/api/v1/matcher/", {
            "priority": "Performance", "budget": "100K+", "driving": "Highway",
        }, format="json")
        assert resp.status_code == 200
        body = resp.json()
        assert body["success"] is True
        assert "vehicle" in body["data"]
        assert "match_score" in body["data"]
        assert "why_it_matches" in body["data"]
        # Same shape the frontend already renders vehicle.name / .images[0] / .price from
        assert set(("id", "name", "images", "price")).issubset(body["data"]["vehicle"].keys())

    def test_performance_priority_favors_performance_category(self, api_client, seeded_vehicles):
        resp = api_client.post("/api/v1/matcher/", {
            "priority": "Performance", "budget": "100K+", "driving": "Highway",
        }, format="json")
        assert resp.json()["data"]["vehicle"]["category"] == "Performance"

    def test_luxury_priority_favors_luxury_category(self, api_client, seeded_vehicles):
        resp = api_client.post("/api/v1/matcher/", {
            "priority": "Luxury", "budget": "100K+", "driving": "Mixed",
        }, format="json")
        assert resp.json()["data"]["vehicle"]["category"] == "Luxury"

    def test_budget_under_60k_favors_cheap_vehicle(self, api_client, seeded_vehicles):
        resp = api_client.post("/api/v1/matcher/", {
            "priority": "Efficiency", "budget": "Under $60K", "driving": "City",
        }, format="json")
        assert resp.json()["data"]["vehicle"]["price"] < 60000

    def test_matcher_with_no_vehicles_returns_404_not_500(self, api_client):
        resp = api_client.post("/api/v1/matcher/", {
            "priority": "Performance", "budget": "100K+", "driving": "Highway",
        }, format="json")
        assert resp.status_code == 404
        assert resp.json()["success"] is False

    def test_matcher_uses_sane_defaults_when_fields_omitted(self, api_client, seeded_vehicles):
        resp = api_client.post("/api/v1/matcher/", {}, format="json")
        assert resp.status_code == 200
        assert resp.json()["success"] is True
