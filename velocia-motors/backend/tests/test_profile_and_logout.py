import io
import pytest
from PIL import Image
from apps.accounts.models import User


def make_test_image():
    buf = io.BytesIO()
    Image.new("RGB", (10, 10), color="red").save(buf, format="JPEG")
    buf.seek(0)
    buf.name = "avatar.jpg"
    return buf


@pytest.mark.django_db
class TestRegistrationWithAvatar:
    def test_register_with_avatar_succeeds(self, api_client):
        resp = api_client.post("/api/v1/auth/register/", {
            "first_name": "Jane", "last_name": "Doe", "email": "jane.avatar@example.com",
            "password": "StrongPass123", "avatar": make_test_image(),
        }, format="multipart")
        assert resp.status_code == 201
        body = resp.json()
        assert body["data"]["user"]["avatar"] is not None
        assert body["data"]["user"]["avatar"].startswith("http")

    def test_register_without_avatar_still_succeeds(self, api_client):
        resp = api_client.post("/api/v1/auth/register/", {
            "first_name": "No", "last_name": "Avatar", "email": "no.avatar@example.com",
            "password": "StrongPass123",
        }, format="json")
        assert resp.status_code == 201
        assert resp.json()["data"]["user"]["avatar"] is None


@pytest.mark.django_db
class TestProfileUpdate:
    def test_update_name_and_phone(self, auth_client, customer_user):
        resp = auth_client.patch("/api/v1/auth/me/", {
            "first_name": "Updated", "phone": "+1 555 999 0000",
        }, format="multipart")
        assert resp.status_code == 200
        body = resp.json()
        assert body["data"]["first_name"] == "Updated"
        customer_user.refresh_from_db()
        assert customer_user.phone == "+1 555 999 0000"

    def test_update_avatar(self, auth_client):
        resp = auth_client.patch("/api/v1/auth/me/", {"avatar": make_test_image()}, format="multipart")
        assert resp.status_code == 200
        assert resp.json()["data"]["avatar"] is not None

    def test_unauthenticated_cannot_update_profile(self, api_client):
        resp = api_client.patch("/api/v1/auth/me/", {"first_name": "Hacker"}, format="multipart")
        assert resp.status_code == 401

    def test_profile_update_cannot_change_email(self, auth_client, customer_user):
        """Email is the login identifier — must not be silently changeable via this endpoint."""
        original_email = customer_user.email
        resp = auth_client.patch("/api/v1/auth/me/", {"email": "hijacked@example.com"}, format="multipart")
        assert resp.status_code == 200
        customer_user.refresh_from_db()
        assert customer_user.email == original_email


@pytest.mark.django_db
class TestLogout:
    def test_logout_requires_authentication(self, api_client):
        resp = api_client.post("/api/v1/auth/logout/", {}, format="json")
        assert resp.status_code == 401

    def test_logout_blacklists_refresh_token(self, api_client, customer_user):
        login = api_client.post("/api/v1/auth/login/", {
            "username": customer_user.email, "password": "StrongPass123",
        }, format="json").json()
        api_client.force_authenticate(user=customer_user)
        resp = api_client.post("/api/v1/auth/logout/", {"refresh": login["refresh"]}, format="json")
        assert resp.status_code == 200

        # The blacklisted refresh token must no longer mint new access tokens.
        api_client.force_authenticate(user=None)
        refresh_attempt = api_client.post("/api/v1/auth/refresh/", {"refresh": login["refresh"]}, format="json")
        assert refresh_attempt.status_code == 401

    def test_logout_without_refresh_token_still_succeeds(self, auth_client):
        resp = auth_client.post("/api/v1/auth/logout/", {}, format="json")
        assert resp.status_code == 200
