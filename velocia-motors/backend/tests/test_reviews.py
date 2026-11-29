import pytest
from apps.reviews.models import Review


@pytest.mark.django_db
class TestReviews:
    def test_anonymous_cannot_submit_review(self, api_client, make_vehicle):
        v = make_vehicle(slug="aurelis-gt")
        resp = api_client.post("/api/v1/reviews/", {
            "vehicle": v.slug, "rating": 5, "title": "Amazing", "comment": "Loved it.",
        }, format="json")
        assert resp.status_code == 401

    def test_authenticated_user_can_submit_review(self, auth_client, make_vehicle, customer_user):
        v = make_vehicle(slug="aurelis-gt")
        resp = auth_client.post("/api/v1/reviews/", {
            "vehicle": v.slug, "rating": 5, "title": "Amazing", "comment": "Loved it.",
        }, format="json")
        assert resp.status_code == 201
        review = Review.objects.get(title="Amazing")
        assert review.user_id == customer_user.id
        assert review.approved is False  # requires admin approval

    def test_unapproved_review_not_publicly_visible(self, auth_client, api_client, make_vehicle):
        v = make_vehicle(slug="aurelis-gt")
        auth_client.post("/api/v1/reviews/", {
            "vehicle": v.slug, "rating": 4, "title": "Pending Review", "comment": "...",
        }, format="json")
        resp = api_client.get("/api/v1/reviews/")
        titles = [r["title"] for r in resp.json()["data"]["results"]] if "results" in resp.json()["data"] else [r["title"] for r in resp.json()["data"]]
        assert "Pending Review" not in titles

    def test_approved_review_is_publicly_visible(self, auth_client, api_client, make_vehicle):
        v = make_vehicle(slug="aurelis-gt")
        auth_client.post("/api/v1/reviews/", {
            "vehicle": v.slug, "rating": 5, "title": "Approved Review", "comment": "Great!",
        }, format="json")
        Review.objects.filter(title="Approved Review").update(approved=True)
        resp = api_client.get("/api/v1/reviews/")
        data = resp.json()["data"]
        titles = [r["title"] for r in (data["results"] if "results" in data else data)]
        assert "Approved Review" in titles

    def test_rating_out_of_range_rejected(self, auth_client, make_vehicle):
        v = make_vehicle(slug="aurelis-gt")
        resp = auth_client.post("/api/v1/reviews/", {
            "vehicle": v.slug, "rating": 7, "title": "Too High", "comment": "...",
        }, format="json")
        assert resp.status_code == 400

    def test_client_cannot_self_approve(self, auth_client, make_vehicle):
        v = make_vehicle(slug="aurelis-gt")
        resp = auth_client.post("/api/v1/reviews/", {
            "vehicle": v.slug, "rating": 5, "title": "Sneaky Approve", "comment": "...",
            "approved": True,
        }, format="json")
        assert resp.json()["data"]["approved"] is False
