import pytest


@pytest.mark.django_db
class TestCORS:
    def test_trusted_frontend_origin_allowed(self, api_client):
        resp = api_client.get("/api/v1/vehicles/", HTTP_ORIGIN="http://localhost:5173")
        assert resp.status_code == 200
        assert resp.get("Access-Control-Allow-Origin") == "http://localhost:5173"

    def test_untrusted_origin_not_granted_cors_header(self, api_client):
        resp = api_client.get("/api/v1/vehicles/", HTTP_ORIGIN="http://evil-site.com")
        assert resp.get("Access-Control-Allow-Origin") is None
