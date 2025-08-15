from rest_framework.generics import ListCreateAPIView
from rest_framework.permissions import IsAuthenticated
from .models import Appointment
from .serializers import AppointmentSerializer
from rest_framework.exceptions import ValidationError
from doctors.models import Leave

class AppointmentView(ListCreateAPIView):
    serializer_class = AppointmentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Appointment.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        doctor = self.request.data.get("doctor")
        appointment_date = self.request.data.get("appointment_date")
        slot = self.request.data.get("slot")

        # --- Check if doctor is on leave ---
        if Leave.objects.filter(doctor_id=doctor, date=appointment_date, slot_id=slot).exists():
            raise ValidationError({"detail": "Booking failed: Doctor is on leave."})

        # --- Save appointment ---
        serializer.save(user=self.request.user)
