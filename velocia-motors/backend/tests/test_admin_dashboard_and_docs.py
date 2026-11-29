import pytest


@pytest.mark.django_db
class TestAdminDashboard:
    def test_requires_authentication(self, api_client):
        resp = api_client.get("/api/v1/admin/dashboard/")
        assert resp.status_code in (401, 403)

    def test_requires_staff_not_just_login(self, auth_client):
        resp = auth_client.get("/api/v1/admin/dashboard/")
        assert resp.status_code == 403

    def test_admin_sees_correct_counts(self, admin_client, seeded_vehicles, make_vehicle):
        resp = admin_client.get("/api/v1/admin/dashboard/")
        assert resp.status_code == 200
        data = resp.json()["data"]
        assert data["total_vehicles"] == len(seeded_vehicles)
        for key in ("available_vehicles", "sold_vehicles", "reserved_vehicles",
                    "total_customers", "test_drive_bookings", "pending_inquiries",
                    "reviews_awaiting_approval"):
            assert key in data

    def test_pending_inquiries_count_reflects_new_inquiry(self, admin_client, api_client):
        api_client.post("/api/v1/inquiries/", {
            "name": "Dashboard Test", "email": "dash@example.com", "message": "Hi",
        }, format="json")
        resp = admin_client.get("/api/v1/admin/dashboard/")
        assert resp.json()["data"]["pending_inquiries"] == 1


@pytest.mark.django_db
class TestApiDocs:
    def test_schema_endpoint_serves_openapi_yaml(self, api_client):
        resp = api_client.get("/api/schema/")
        assert resp.status_code == 200

    def test_swagger_docs_page_loads(self, api_client):
        resp = api_client.get("/api/docs/")
        assert resp.status_code == 200

    def test_redoc_page_loads(self, api_client):
        resp = api_client.get("/api/redoc/")
        assert resp.status_code == 200
