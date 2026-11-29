import pytest
from apps.accounts.models import User


@pytest.mark.django_db
class TestRegistration:
    def test_register_creates_user_and_returns_tokens(self, api_client):
        resp = api_client.post("/api/v1/auth/register/", {
            "first_name": "Jane", "last_name": "Doe", "email": "jane@example.com",
            "phone": "+1 555 0100", "password": "StrongPass123",
        }, format="json")
        assert resp.status_code == 201
        body = resp.json()
        assert body["success"] is True
        assert "access" in body["data"]
        assert "refresh" in body["data"]
        assert body["data"]["user"]["email"] == "jane@example.com"
        assert User.objects.filter(email="jane@example.com").exists()

    def test_register_duplicate_email_fails(self, api_client, customer_user):
        resp = api_client.post("/api/v1/auth/register/", {
            "first_name": "Dup", "last_name": "User", "email": customer_user.email,
            "password": "StrongPass123",
        }, format="json")
        assert resp.status_code == 400

    def test_register_short_password_rejected(self, api_client):
        resp = api_client.post("/api/v1/auth/register/", {
            "first_name": "Short", "last_name": "Pw", "email": "short@example.com",
            "password": "abc",
        }, format="json")
        assert resp.status_code == 400

    def test_register_missing_email_rejected(self, api_client):
        resp = api_client.post("/api/v1/auth/register/", {
            "first_name": "No", "last_name": "Email", "password": "StrongPass123",
        }, format="json")
        assert resp.status_code == 400


@pytest.mark.django_db
class TestLogin:
    def test_login_with_valid_credentials(self, api_client, customer_user):
        resp = api_client.post("/api/v1/auth/login/", {
            "username": customer_user.email, "password": "StrongPass123",
        }, format="json")
        assert resp.status_code == 200
        assert "access" in resp.json()
        assert "refresh" in resp.json()

    def test_login_with_wrong_password_rejected(self, api_client, customer_user):
        resp = api_client.post("/api/v1/auth/login/", {
            "username": customer_user.email, "password": "WrongPassword",
        }, format="json")
        assert resp.status_code == 401

    def test_login_with_unknown_user_rejected(self, api_client):
        resp = api_client.post("/api/v1/auth/login/", {
            "username": "nobody@example.com", "password": "whatever123",
        }, format="json")
        assert resp.status_code == 401


@pytest.mark.django_db
class TestTokenRefresh:
    def test_refresh_returns_new_access_token(self, api_client, customer_user):
        login = api_client.post("/api/v1/auth/login/", {
            "username": customer_user.email, "password": "StrongPass123",
        }, format="json").json()
        resp = api_client.post("/api/v1/auth/refresh/", {"refresh": login["refresh"]}, format="json")
        assert resp.status_code == 200
        assert "access" in resp.json()

    def test_refresh_with_garbage_token_rejected(self, api_client):
        resp = api_client.post("/api/v1/auth/refresh/", {"refresh": "not-a-real-token"}, format="json")
        assert resp.status_code == 401


@pytest.mark.django_db
class TestMe:
    def test_me_requires_authentication(self, api_client):
        resp = api_client.get("/api/v1/auth/me/")
        assert resp.status_code == 401

    def test_me_returns_current_user(self, auth_client, customer_user):
        resp = auth_client.get("/api/v1/auth/me/")
        assert resp.status_code == 200
        body = resp.json()
        assert body["success"] is True
        assert body["data"]["email"] == customer_user.email

    def test_me_never_exposes_password(self, auth_client):
        resp = auth_client.get("/api/v1/auth/me/")
        assert "password" not in resp.json()["data"]
