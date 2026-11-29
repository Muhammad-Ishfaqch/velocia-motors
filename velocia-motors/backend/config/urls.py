from django.contrib import admin
from django.urls import include, path
from django.conf import settings
from django.conf.urls.static import static
from rest_framework_simplejwt.views import TokenRefreshView
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView, SpectacularRedocView
from apps.accounts.views import RegisterView, MeView, LogoutView
from apps.vehicles.views import VehicleViewSet, compare_vehicles, configure_vehicle, matcher
from apps.bookings.views import TestDriveCreateView
from apps.financing.views import financing_calculate
from apps.inquiries.views import InquiryCreateView
from apps.reviews.views import ReviewListCreateView
from apps.core.views import health, admin_dashboard
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView

router=DefaultRouter(); router.register("vehicles", VehicleViewSet, basename="vehicle")
urlpatterns=[
    path("admin/",admin.site.urls), path("api/health/",health),
    path("api/v1/admin/dashboard/",admin_dashboard),
    path("api/schema/",SpectacularAPIView.as_view(),name="schema"),
    path("api/docs/",SpectacularSwaggerView.as_view(url_name="schema"),name="docs"),
    path("api/redoc/",SpectacularRedocView.as_view(url_name="schema"),name="redoc"),
    path("api/v1/vehicles/compare/",compare_vehicles),
    path("api/v1/vehicles/<slug:slug>/configure/",configure_vehicle),
    path("api/v1/",include(router.urls)),
    path("api/v1/auth/register/",RegisterView.as_view()), path("api/v1/auth/login/",TokenObtainPairView.as_view()),
    path("api/v1/auth/refresh/",TokenRefreshView.as_view()), path("api/v1/auth/me/",MeView.as_view()),
    path("api/v1/auth/logout/",LogoutView.as_view()),
    path("api/v1/test-drives/",TestDriveCreateView.as_view()), path("api/v1/financing/calculate/",financing_calculate),
    path("api/v1/matcher/",matcher), path("api/v1/inquiries/",InquiryCreateView.as_view()),
    path("api/v1/reviews/",ReviewListCreateView.as_view()),
]
if settings.DEBUG: urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
