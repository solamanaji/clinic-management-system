from django.db import models
from django.conf import settings
from pydantic import ValidationError
from doctors.models import Doctor, Slot
from datetime import date

class Appointment(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    patient_name = models.CharField(max_length=100)
    age = models.IntegerField()
    appointment_date = models.DateField()
    doctor = models.ForeignKey(Doctor, on_delete=models.CASCADE)
    slot = models.ForeignKey(Slot, on_delete=models.CASCADE)

    def clean(self):
        # Validation: Not in the past
        if self.appointment_date <= date.today():
            raise ValidationError("Appointment must be from tomorrow onward.")
        # Validation: not beyond 30 days
        if (self.appointment_date - date.today()).days > 30:
            raise ValidationError("Appointment cannot be booked beyond 30 days.")
