import pytest
from apps.inquiries.models import CustomerInquiry


@pytest.mark.django_db
class TestInquiries:
    def test_valid_inquiry_succeeds(self, api_client):
        resp = api_client.post("/api/v1/inquiries/", {
            "name": "Alexander Wright", "email": "alex@example.com", "phone": "555-0100",
            "subject": "Pricing question", "message": "What is the lead time on the Aurelis GT?",
        }, format="json")
        assert resp.status_code == 201
        assert resp.json()["success"] is True
        assert CustomerInquiry.objects.filter(email="alex@example.com").exists()

    def test_inquiry_can_reference_a_vehicle(self, api_client, make_vehicle):
        v = make_vehicle(slug="aurelis-gt")
        resp = api_client.post("/api/v1/inquiries/", {
            "name": "Alexander Wright", "email": "alex@example.com",
            "message": "Interested in this vehicle.", "vehicle": v.slug,
        }, format="json")
        assert resp.status_code == 201

    def test_inquiry_missing_message_rejected(self, api_client):
        resp = api_client.post("/api/v1/inquiries/", {
            "name": "No Message", "email": "nomsg@example.com",
        }, format="json")
        assert resp.status_code == 400

    def test_inquiry_invalid_email_rejected(self, api_client):
        resp = api_client.post("/api/v1/inquiries/", {
            "name": "Bad Email", "email": "not-an-email", "message": "Hello",
        }, format="json")
        assert resp.status_code == 400

    def test_inquiry_status_defaults_to_new(self, api_client):
        api_client.post("/api/v1/inquiries/", {
            "name": "Status Check", "email": "status@example.com", "message": "Hi",
        }, format="json")
        inquiry = CustomerInquiry.objects.get(email="status@example.com")
        assert inquiry.status == "New"
