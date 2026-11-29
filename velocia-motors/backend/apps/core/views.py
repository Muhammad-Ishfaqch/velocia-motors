from django.http import JsonResponse
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAdminUser
from rest_framework.response import Response


def health(request): return JsonResponse({"status": "ok"})


@api_view(["GET"])
@permission_classes([IsAdminUser])
def admin_dashboard(request):
    from apps.vehicles.models import Vehicle
    from apps.accounts.models import User
    from apps.bookings.models import TestDriveBooking
    from apps.inquiries.models import CustomerInquiry
    from apps.reviews.models import Review

    data = {
        "total_vehicles": Vehicle.objects.count(),
        "available_vehicles": Vehicle.objects.filter(status="Available").count(),
        "sold_vehicles": Vehicle.objects.filter(status="Sold").count(),
        "reserved_vehicles": Vehicle.objects.filter(status="Reserved").count(),
        "total_customers": User.objects.filter(role=User.Roles.CUSTOMER).count(),
        "test_drive_bookings": TestDriveBooking.objects.count(),
        "pending_inquiries": CustomerInquiry.objects.filter(status="New").count(),
        "reviews_awaiting_approval": Review.objects.filter(approved=False).count(),
    }
    return Response({"success": True, "data": data, "message": "Dashboard statistics retrieved successfully."})


