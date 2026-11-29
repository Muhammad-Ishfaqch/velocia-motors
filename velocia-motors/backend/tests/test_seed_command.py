import pytest
from io import StringIO
from django.core.management import call_command
from apps.vehicles.models import Vehicle


@pytest.mark.django_db
class TestSeedCommand:
    def test_seed_command_populates_vehicles(self):
        out = StringIO()
        call_command("seed_vehicles", stdout=out)
        assert Vehicle.objects.count() == 12
        assert "Seeded 12 vehicles." in out.getvalue()

    def test_seed_command_is_idempotent(self):
        call_command("seed_vehicles")
        call_command("seed_vehicles")
        assert Vehicle.objects.count() == 12  # update_or_create, not duplicated

    def test_seeded_vehicle_has_images_colors_features_and_config_options(self):
        call_command("seed_vehicles")
        v = Vehicle.objects.get(slug="aurelis-gt")
        assert v.image_objects.count() > 0
        assert v.color_objects.count() > 0
        assert v.feature_objects.count() > 0
        assert v.configuration_options.count() == 8  # 3 interior + 3 wheels + 2 packages
