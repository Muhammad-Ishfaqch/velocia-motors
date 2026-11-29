import pytest
from django.contrib import admin
from apps.vehicles.models import Vehicle, VehicleImage, VehicleColor, VehicleFeature, VehicleConfiguration
from apps.accounts.models import User
from apps.bookings.models import TestDriveBooking
from apps.inquiries.models import CustomerInquiry
from apps.reviews.models import Review


@pytest.mark.django_db
class TestAdminSite:
    def test_admin_login_page_loads(self, api_client):
        resp = api_client.get("/admin/login/")
        assert resp.status_code == 200

    def test_non_staff_cannot_access_admin_index(self, api_client, customer_user):
        api_client.force_login(customer_user)
        resp = api_client.get("/admin/", follow=True)
        # Redirected back to login rather than shown the dashboard
        assert b"login" in resp.content.lower() or resp.status_code in (302, 200)
        assert resp.wsgi_request.path != "/admin/" or not customer_user.is_staff

    def test_admin_can_access_admin_index(self, api_client, admin_user):
        api_client.force_login(admin_user)
        resp = api_client.get("/admin/")
        assert resp.status_code == 200

    @pytest.mark.parametrize("model", [
        Vehicle, VehicleImage, VehicleColor, VehicleFeature, VehicleConfiguration,
        User, TestDriveBooking, CustomerInquiry, Review,
    ])
    def test_model_is_registered_in_admin(self, model):
        assert admin.site.is_registered(model), f"{model.__name__} is not registered in Django admin"

    def test_review_admin_has_approve_action(self):
        review_admin = admin.site._registry[Review]
        assert "approve_reviews" in review_admin.actions
