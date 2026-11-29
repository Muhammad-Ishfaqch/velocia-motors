import pytest
from apps.bookings.models import TestDriveBooking


@pytest.mark.django_db
class TestTestDriveBooking:
    def test_valid_booking_succeeds(self, api_client, make_vehicle):
        v = make_vehicle(slug="aurelis-gt")
        resp = api_client.post("/api/v1/test-drives/", {
            "name": "Alexander Wright", "email": "alex@example.com", "phone": "+1 555 234 5678",
            "vehicle": v.slug, "date": "2026-09-01", "time": "10:00 AM",
            "location": "Beverly Hills Flagship Showroom",
        }, format="json")
        assert resp.status_code == 201
        body = resp.json()
        assert body["success"] is True
        assert body["data"]["status"] == "Pending"
        assert TestDriveBooking.objects.filter(email="alex@example.com").exists()

    def test_booking_missing_required_field_rejected(self, api_client, make_vehicle):
        v = make_vehicle(slug="aurelis-gt")
        resp = api_client.post("/api/v1/test-drives/", {
            "name": "", "email": "alex@example.com", "phone": "+1 555 234 5678",
            "vehicle": v.slug, "date": "2026-09-01", "time": "10:00 AM",
            "location": "Beverly Hills Flagship Showroom",
        }, format="json")
        assert resp.status_code == 400

    def test_booking_invalid_email_rejected(self, api_client, make_vehicle):
        v = make_vehicle(slug="aurelis-gt")
        resp = api_client.post("/api/v1/test-drives/", {
            "name": "Alexander Wright", "email": "not-an-email", "phone": "+1 555 234 5678",
            "vehicle": v.slug, "date": "2026-09-01", "time": "10:00 AM",
            "location": "Beverly Hills Flagship Showroom",
        }, format="json")
        assert resp.status_code == 400

    def test_booking_unknown_vehicle_rejected(self, api_client):
        resp = api_client.post("/api/v1/test-drives/", {
            "name": "Alexander Wright", "email": "alex@example.com", "phone": "+1 555 234 5678",
            "vehicle": "does-not-exist", "date": "2026-09-01", "time": "10:00 AM",
            "location": "Beverly Hills Flagship Showroom",
        }, format="json")
        assert resp.status_code == 400

    def test_anonymous_booking_has_no_user(self, api_client, make_vehicle):
        v = make_vehicle(slug="aurelis-gt")
        api_client.post("/api/v1/test-drives/", {
            "name": "Guest", "email": "guest@example.com", "phone": "555",
            "vehicle": v.slug, "date": "2026-09-01", "time": "10:00 AM",
            "location": "Beverly Hills Flagship Showroom",
        }, format="json")
        booking = TestDriveBooking.objects.get(email="guest@example.com")
        assert booking.user is None

    def test_authenticated_booking_attaches_user(self, auth_client, make_vehicle, customer_user):
        v = make_vehicle(slug="aurelis-gt")
        auth_client.post("/api/v1/test-drives/", {
            "name": "Jane Doe", "email": "jane@example.com", "phone": "555",
            "vehicle": v.slug, "date": "2026-09-01", "time": "10:00 AM",
            "location": "Beverly Hills Flagship Showroom",
        }, format="json")
        booking = TestDriveBooking.objects.get(email="jane@example.com")
        assert booking.user_id == customer_user.id

    def test_status_defaults_to_pending_and_is_not_client_settable(self, api_client, make_vehicle):
        v = make_vehicle(slug="aurelis-gt")
        resp = api_client.post("/api/v1/test-drives/", {
            "name": "Sneaky", "email": "sneaky@example.com", "phone": "555",
            "vehicle": v.slug, "date": "2026-09-01", "time": "10:00 AM",
            "location": "Showroom", "status": "Confirmed",
        }, format="json")
        assert resp.status_code == 201
        assert resp.json()["data"]["status"] == "Pending"
