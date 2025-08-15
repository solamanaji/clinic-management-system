from rest_framework.generics import ListAPIView
from .models import Doctor,Slot,Leave
from .serializers import DoctorSerializer, LeaveSerializer, SlotSerializer

class DoctorListView(ListAPIView):
    queryset = Doctor.objects.all()
    serializer_class = DoctorSerializer

class SlotListView(ListAPIView):
    queryset = Slot.objects.all()
    serializer_class = SlotSerializer
class DoctorLeaveListView(ListAPIView):
    serializer_class = LeaveSerializer

    def get_queryset(self):
        doctor_id = self.kwargs['doctor_id']
        return Leave.objects.filter(doctor_id=doctor_id)