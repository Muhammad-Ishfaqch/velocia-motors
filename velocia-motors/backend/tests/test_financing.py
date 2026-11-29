import pytest


@pytest.mark.django_db
class TestFinancingCalculate:
    def test_standard_calculation_matches_amortization_formula(self, api_client):
        resp = api_client.post("/api/v1/financing/calculate/", {
            "vehicle_price": 145000, "down_payment": 29000, "loan_term": 48, "interest_rate": 4.9,
        }, format="json")
        assert resp.status_code == 200
        data = resp.json()["data"]
        # Hand-computed expected values for these exact inputs
        loan = 145000 - 29000
        monthly_rate = 4.9 / 100 / 12
        expected_payment = loan * monthly_rate * (1 + monthly_rate) ** 48 / ((1 + monthly_rate) ** 48 - 1)
        assert data["financed_amount"] == pytest.approx(loan, rel=1e-6)
        assert data["monthly_payment"] == pytest.approx(expected_payment, rel=1e-4)

    def test_zero_interest_rate_uses_simple_division(self, api_client):
        resp = api_client.post("/api/v1/financing/calculate/", {
            "vehicle_price": 100000, "down_payment": 10000, "loan_term": 36, "interest_rate": 0,
        }, format="json")
        assert resp.status_code == 200
        data = resp.json()["data"]
        assert data["monthly_payment"] == pytest.approx(90000 / 36, rel=1e-6)
        assert data["total_interest"] == pytest.approx(0, abs=1e-6)

    def test_down_payment_equal_to_price_rejected(self, api_client):
        resp = api_client.post("/api/v1/financing/calculate/", {
            "vehicle_price": 100000, "down_payment": 100000, "loan_term": 36, "interest_rate": 5,
        }, format="json")
        assert resp.status_code == 400

    def test_down_payment_greater_than_price_rejected(self, api_client):
        resp = api_client.post("/api/v1/financing/calculate/", {
            "vehicle_price": 100000, "down_payment": 150000, "loan_term": 36, "interest_rate": 5,
        }, format="json")
        assert resp.status_code == 400

    def test_negative_down_payment_rejected(self, api_client):
        resp = api_client.post("/api/v1/financing/calculate/", {
            "vehicle_price": 100000, "down_payment": -1000, "loan_term": 36, "interest_rate": 5,
        }, format="json")
        assert resp.status_code == 400

    def test_zero_or_negative_price_rejected(self, api_client):
        resp = api_client.post("/api/v1/financing/calculate/", {
            "vehicle_price": 0, "down_payment": 0, "loan_term": 36, "interest_rate": 5,
        }, format="json")
        assert resp.status_code == 400

    def test_zero_loan_term_rejected(self, api_client):
        resp = api_client.post("/api/v1/financing/calculate/", {
            "vehicle_price": 100000, "down_payment": 10000, "loan_term": 0, "interest_rate": 5,
        }, format="json")
        assert resp.status_code == 400

    def test_negative_interest_rate_rejected(self, api_client):
        resp = api_client.post("/api/v1/financing/calculate/", {
            "vehicle_price": 100000, "down_payment": 10000, "loan_term": 36, "interest_rate": -1,
        }, format="json")
        assert resp.status_code == 400

    def test_non_numeric_input_rejected_gracefully(self, api_client):
        resp = api_client.post("/api/v1/financing/calculate/", {
            "vehicle_price": "not-a-number", "down_payment": 10000, "loan_term": 36, "interest_rate": 5,
        }, format="json")
        assert resp.status_code == 400

    def test_client_cannot_override_calculated_total(self, api_client):
        """The backend must ignore any pre-computed totals the client tries to submit."""
        resp = api_client.post("/api/v1/financing/calculate/", {
            "vehicle_price": 100000, "down_payment": 10000, "loan_term": 36, "interest_rate": 5,
            "monthly_payment": 1, "total_cost": 1, "total_interest": 1,
        }, format="json")
        data = resp.json()["data"]
        assert data["monthly_payment"] != 1
        assert data["total_cost"] != 1
