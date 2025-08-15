from rest_framework import serializers
from .models import Doctor, Slot,Leave

class SlotSerializer(serializers.ModelSerializer):
    class Meta:
        model = Slot
        fields = ['id', 'start_time', 'end_time']

class DoctorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Doctor
        fields = ['id', 'name', 'speciality', 'department']
class LeaveSerializer(serializers.ModelSerializer):
    slot = SlotSerializer()  # show slot times instead of ID
    doctor = DoctorSerializer()
    class Meta:
        model = Leave
        fields = '__all__'