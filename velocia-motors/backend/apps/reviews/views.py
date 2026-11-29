from rest_framework import generics, permissions
from rest_framework.response import Response
from .models import Review
from .serializers import ReviewSerializer


class ReviewListCreateView(generics.ListCreateAPIView):
    serializer_class = ReviewSerializer

    def get_permissions(self):
        if self.request.method == "POST":
            return [permissions.IsAuthenticated()]
        return [permissions.AllowAny()]

    def get_queryset(self):
        qs = Review.objects.filter(approved=True).select_related("user", "vehicle")
        vehicle_slug = self.request.query_params.get("vehicle")
        if vehicle_slug:
            qs = qs.filter(vehicle__slug=vehicle_slug)
        return qs.order_by("-created_at")

    def list(self, request, *args, **kwargs):
        resp = super().list(request, *args, **kwargs)
        return Response({"success": True, "data": resp.data, "message": "Reviews retrieved successfully."})

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        review = serializer.save(user=request.user, approved=False)
        return Response(
            {"success": True, "data": self.get_serializer(review).data,
             "message": "Review submitted. It will be visible once approved by our team."},
            status=201,
        )
